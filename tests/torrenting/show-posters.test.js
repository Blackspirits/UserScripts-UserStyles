'use strict';
// Run with: node tests/torrenting/show-posters.test.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const SCRIPT = path.join(__dirname, '../../userscripts/torrenting/torrenting-show-posters.user.js');
const code = fs.readFileSync(SCRIPT, 'utf8');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

/** Loads a page with the script. `pages` maps an address to its HTML; null makes the request fail. */
async function load(body, { url = 'https://www.torrenting.com/browse.php', pages = () => '', speed = 1, delay = 5 } = {}) {
  const dom = new JSDOM(`<!doctype html><body>${body}</body>`, { url, runScripts: 'outside-only', pretendToBeVisual: true });
  const { window } = dom;
  const requests = [];
  window.fetch = async address => {
    requests.push(address.replace(window.location.origin, ''));
    await wait(delay);
    const html = pages(address, requests.length);
    return { ok: html !== null, url: address, text: async () => html };
  };
  const timeout = window.setTimeout.bind(window);
  window.setTimeout = (task, ms) => timeout(task, ms / speed);
  const start = Date.now();
  window.Date.now = () => start + (Date.now() - start) * speed;
  window.eval(code);
  await wait(60);
  return { window, document: window.document, requests, dom };
}
const table = rows => `<table><tbody>${rows.map(r => `<tr><td class="t_label">${r}</td></tr>`).join('')}</tbody></table>`;
const cover = src => `<img class="poster" src="${src}">`;
const posters = document => [...document.querySelectorAll('img.capa-torrent')].map(i => i.src.startsWith('data:') ? 'empty' : i.src);

const tests = {
  async 'asks for the plain page, never for the link as written'() {
    const { requests } = await load(table([
      '<a href="/t/11-Name?bookmark">x</a>', '<a href="details.php?id=12&thanks">x</a>',
      '<a href="/t/13/bookmark">x</a>', '<a href="/t/14-Name/thanks">x</a>',
      '<a href="//other.invalid/details.php?id=15">x</a>', '<a href="/t/16-Name">x</a>',
    ]));
    assert.deepEqual(requests, ['/t/11-Name', '/details.php?id=12', '/t/16-Name']);
  },
  async 'prefers the title over the other links of the row'() {
    const { requests } = await load(table(['<a href="/t/21?bookmark">x</a><a href="/t/21-Name">Name</a>']));
    assert.deepEqual(requests, ['/t/21-Name']);
  },
  async 'one request per torrent and one poster per row'() {
    const { document, requests } = await load(table(['<a href="/t/31-A">A</a>', '<a href="/t/31-A">A</a>']), { pages: () => cover('https://img.invalid/31.jpg') });
    assert.equal(requests.length, 1);
    assert.deepEqual(posters(document), ['https://img.invalid/31.jpg', 'https://img.invalid/31.jpg']);
    await wait(600);
    assert.equal(posters(document).length, 2);
  },
  async 'ignores a poster address that is a torrent page'() {
    for (const src of ['/details.php?id=41&amp;thanks', '/t/41/bookmark', '?bookmark', 'https://torrenting.com/t/41-A']) {
      const { document } = await load(table(['<a href="/t/41-A">A</a>']), { pages: () => cover(src) });
      assert.deepEqual(posters(document), ['empty'], src);
    }
    const { document } = await load(table(['<a href="/t/41-A">A</a>']), { pages: () => cover('/pic/41.jpg') });
    assert.deepEqual(posters(document), ['https://www.torrenting.com/pic/41.jpg']);
  },
  async 'skips the torrent of the page itself, also after going back'() {
    const page = await load(table(['<a href="/t/51-A">A</a>', '<a href="/t/52-B">B</a>']),
      { url: 'https://www.torrenting.com/t/51-A', pages: a => cover(`https://img.invalid/${a.match(/\d+/)[0]}.jpg`) });
    assert.deepEqual(posters(page.document), ['https://img.invalid/52.jpg']);
    page.dom.reconfigure({ url: 'https://www.torrenting.com/t/52-B' });
    page.window.dispatchEvent(new page.window.Event('popstate'));
    await wait(400);
    assert.deepEqual(posters(page.document), ['https://img.invalid/51.jpg']);
  },
  async 'a row that changes to another torrent changes poster'() {
    const pages = a => cover(`https://img.invalid/${a.match(/\d+/)[0]}.jpg`);
    const page = await load(table(['<a href="/t/61-A">A</a>']), { pages });
    page.document.querySelector('td a').setAttribute('href', '/t/62-B');
    await wait(400);
    assert.deepEqual(posters(page.document), ['https://img.invalid/62.jpg']);
  },
  async 'a row that changes while the page loads never gets the old poster'() {
    const page = await load(table(['<a href="/t/71-A">A</a>']), { delay: 150, pages: a => cover(`https://img.invalid/${a.match(/\d+/)[0]}.jpg`) });
    page.document.querySelector('td a').setAttribute('href', '/t/72-B');
    await wait(130);
    assert.deepEqual(posters(page.document), []);
    await wait(250);
    assert.deepEqual([page.requests, posters(page.document)], [['/t/71-A', '/t/72-B'], ['https://img.invalid/72.jpg']]);
  },
  async 'tries a failed page again, three times in all'() {
    const back = await load(table(['<a href="/t/81-A">A</a>']), { speed: 100, pages: (a, n) => n < 2 ? null : cover('https://img.invalid/81.jpg') });
    await wait(500);
    assert.deepEqual([back.requests.length, posters(back.document)], [2, ['https://img.invalid/81.jpg']]);
    const never = await load(table(['<a href="/t/82-A">A</a>']), { speed: 100, pages: () => null });
    await wait(1200);
    assert.deepEqual([never.requests.length, posters(never.document)], [3, ['empty']]);
  },
  async 'a new row of a failed torrent waits for the next attempt'() {
    const page = await load(table(['<a href="/t/83-A">A</a>']), { pages: () => null });
    page.document.body.insertAdjacentHTML('beforeend', table(['<a href="/t/83-A">A</a>']));
    await wait(400);
    assert.deepEqual([page.requests.length, posters(page.document)], [1, ['empty', 'empty']]);
  },
  async 'rows inside rows each keep their own poster, and nothing repeats'() {
    const inner = cell => `<table><tbody><tr>${cell}</tr></tbody></table>`;
    const outer = content => `<table><tbody><tr id="outer"><td><a href="/t/91-A">A</a>${content}</td></tr></tbody></table>`;
    const pages = a => cover(`https://img.invalid/${a.match(/\d+/)[0]}.jpg`);
    const seen = async body => {
      const { document, requests } = await load(body, { pages });
      await wait(900);
      return [requests.length, posters(document).map(src => src.match(/\d+/)[0])];
    };
    assert.deepEqual(await seen(outer(inner('<td class="t_label">z</td>'))), [1, ['91']]);
    assert.deepEqual(await seen(outer(inner('<td class="t_label"><a href="/t/92-B">B</a></td>'))), [2, ['91', '92']]);
    assert.deepEqual(await seen(outer(inner('<th><a href="/t/92-B">B</a></th>'))), [2, ['91', '92']]);
    assert.deepEqual(await seen(outer('<ul><li><a href="/t/91-A?bookmark">+</a></li></ul>')), [1, ['91']]);
    assert.deepEqual(await seen(outer(inner('<td><ul><li><a href="/t/91-A?bookmark">+</a></li></ul></td>'))), [1, ['91']]);
    assert.deepEqual(await seen('<div><a class="torrent-card" href="/t/93-C">C</a></div>'), [1, ['93']]);
    assert.deepEqual(await seen('<ul><li><a href="/t/94-D">D</a></li><li>x</li></ul>'), [1, ['94']]);
  },
  async 'a copied row gets the poster of its own torrent'() {
    const page = await load(table(['<a href="/t/95-A">A</a>']), { pages: a => cover(`https://img.invalid/${a.match(/\d+/)[0]}.jpg`) });
    const copy = page.document.querySelector('tr').cloneNode(true);
    copy.querySelector('a').setAttribute('href', '/t/96-B');
    page.document.querySelector('tbody').append(copy);
    await wait(400);
    assert.deepEqual(posters(page.document), ['https://img.invalid/95.jpg', 'https://img.invalid/96.jpg']);
  },
};

(async () => {
  let failed = 0;
  for (const [name, test] of Object.entries(tests)) {
    try { await test(); console.log(`ok   ${name}`); } catch (error) { failed++; console.log(`FAIL ${name}\n     ${error.message}`); }
  }
  console.log(`${Object.keys(tests).length - failed}/${Object.keys(tests).length}`);
  process.exit(failed ? 1 : 0);
})();
