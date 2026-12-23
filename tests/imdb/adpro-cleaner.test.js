'use strict';
// Regression tests for userscripts/imdb/imdb-adpro-cleaner.user.js (jsdom, simulated DOM).
// Run: npm install && npm test
// Fixtures mirror markup observed on imdb.com (2026-11-15 and 2026-12-23). Passing here does not prove live behaviour.
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { JSDOM } = require('jsdom');
const F = require('./adpro-cleaner.fixtures');

const SCRIPT = path.resolve(__dirname, '../../userscripts/imdb/imdb-adpro-cleaner.user.js');
const SOURCE = fs.readFileSync(SCRIPT, 'utf8');

function load(html, url) {
    const dom = new JSDOM(html, { url, runScripts: 'outside-only', pretendToBeVisual: true });
    const w = dom.window;
    const nativePush = w.history.pushState;
    // Observer callbacks run later, so removals are read from its queue as well.
    let removed = 0;
    const count = list => { for (const m of list) removed += m.removedNodes.length; };
    const observer = new w.MutationObserver(count);
    observer.observe(w.document.documentElement, { childList: true, subtree: true });
    w.eval(SOURCE);
    return { w, d: w.document, nativePush, removed: () => { count(observer.takeRecords()); return removed; } };
}

// Splits a selector list at its top-level commas: those inside (), [] or quotes belong to a selector.
function splitSelectors(list) {
    const out = [''];
    let depth = 0;
    let quote = '';
    for (const c of list) {
        if (quote) { if (c === quote) quote = ''; } else if (c === '"' || c === "'") quote = c;
        else if (c === '(' || c === '[') depth++;
        else if (c === ')' || c === ']') depth--;
        if (c === ',' && !depth && !quote) out.push(''); else out[out.length - 1] += c;
    }
    return out.map(s => s.trim()).filter(Boolean);
}
const PSEUDO_ELEMENT = /::(before|after)$/;
const sheetRules = d => [...d.getElementById('imdb-adpro-cleaner').textContent.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .map(m => ({ selectors: splitSelectors(m[1]), body: m[2].trim() }));

// Hidden = display:none on the element or an ancestor.
function hidden(w, el) {
    assert.ok(el, 'fixture element missing');
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
        if (w.getComputedStyle(n).display === 'none') return true;
    }
    return false;
}

// Text that still shows inside an element, and whether the element gave up its own box.
function shownText(w, el) {
    const walker = w.document.createTreeWalker(el, w.NodeFilter.SHOW_TEXT);
    const out = [];
    while (walker.nextNode()) if (!hidden(w, walker.currentNode.parentElement)) out.push(walker.currentNode.data);
    return out.join('').replace(/\s+/g, ' ').trim();
}
const collapsed = (w, el) => !hidden(w, el) && [el, ...el.querySelectorAll('div, ul, li')].filter(e => !hidden(w, e))
    .every(e => w.getComputedStyle(e).display === 'contents');

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

const name = () => load(F.namePage, 'https://www.imdb.com/name/nm0000151/');
const title = () => load(F.titlePage, 'https://www.imdb.com/title/tt0111161/');
const $ = (d, s) => d.querySelector(s);

// --- legitimate content stays visible (regression for 1.5.0 removing page sections) ---
test('keeps filmography accordion and credits', () => {
    const { w, d } = name();
    for (const el of [$(d, '.ipc-accordion__item'), ...d.querySelectorAll('li.ipc-metadata-list-summary-item')]) assert.ok(!hidden(w, el));
});
test('keeps sidebar Editorial lists, User lists and User polls', () => {
    const { w, d } = name();
    for (const t of ['DynamicFeature_EditorialLists', 'DynamicFeature_UserLists', 'SidebarPolls']) assert.ok(!hidden(w, $(d, `[data-testid="${t}"]`)), t);
});
test('keeps text that merely mentions "IMDbPro" or "Sponsored"', () => {
    const { w, d } = name();
    assert.ok(!hidden(w, $(d, '#bio')));
    const t = title();
    assert.ok(!hidden(t.w, $(t.d, '#review')));
});
test('keeps In development content and the Born row', () => {
    const { w, d } = name();
    assert.ok(!hidden(w, $(d, '[data-testid="projectsInDevelopment-section"] a[href^="/title/"]')));
    assert.ok(!hidden(w, $(d, '#born-row')));
});
test('keeps cast, full credits link, budget and the "thought-provoking" chip', () => {
    const { w, d } = title();
    for (const s of ['a[href="/name/nm0000209/"]', 'a[href$="/fullcredits/"]', '#budget', '[data-testid="theme-chip-thought-provoking"]']) assert.ok(!hidden(w, $(d, s)), s);
});
test('a row mixing IMDbPro and regular links keeps the regular link visible', () => {
    const { w, d } = name();
    assert.ok(!hidden(w, $(d, '#mixed-row')), 'metadata row hidden');
    assert.ok(!hidden(w, $(d, '#mixed-inline')), 'inline item hidden');
    assert.ok(!hidden(w, $(d, '#mixed-legit')), 'regular link hidden');
    assert.ok(hidden(w, $(d, '#mixed-inline a[href*="pro.imdb.com"]')), 'IMDbPro link inside mixed row still visible');
});

// --- IMDbPro links that carry page text (1.7.0) ---
test('keeps the filmography status, the development heading and links in written text', () => {
    const { w, d } = name();
    for (const s of ['#status', '#status-item', '#status-mixed', '#indev-heading']) assert.ok(!hidden(w, $(d, s)), s);
    assert.ok(hidden(w, $(d, '#status-mixed-pro')), 'IMDbPro link next to a status still visible');
    assert.ok(hidden(w, $(d, '#indev-heading .ipc-title-link-chevron')), 'chevron');
    assert.strictEqual(shownText(w, $(d, '#indev-heading')), 'Projects in development');
    const t = title();
    for (const s of ['#review-link', '#review-item-link', '#review-row a']) assert.ok(!hidden(t.w, $(t.d, s)), s);
    assert.ok(!collapsed(t.w, $(t.d, '#review-row')), 'row in written text collapsed');
});
test('those links ignore clicks but keep the address, so the keyboard still reaches them', () => {
    for (const [{ w, d }, s] of [[name(), '#status'], [name(), '#indev-heading'], [title(), '#review-link']]) {
        assert.strictEqual(w.getComputedStyle($(d, s)).pointerEvents, 'none', s);
        assert.ok($(d, s).href.startsWith('https://pro.imdb.com/'), s);
    }
});
test('closes the upsell row under the credits, and never hides text next to an upsell', () => {
    const { w, d } = name();
    assert.strictEqual(shownText(w, $(d, '#credits-pro-row')), '');
    assert.ok(collapsed(w, $(d, '#credits-pro-row')));
    assert.strictEqual(shownText(w, $(d, '#text-and-upsell-row')), 'Professions: actor');
    assert.strictEqual(shownText(w, $(d, '#text-and-label-row')), 'Loose Actor');
    assert.strictEqual(shownText(w, $(d, '#text-and-inline')), '(since 1990)');
    for (const el of d.querySelectorAll('.pro-upsell')) assert.ok(hidden(w, el));
});
test('hides "Get more at IMDbPro" and keeps the other descriptions', () => {
    const { w, d } = name();
    assert.ok(hidden(w, $(d, '#indev-description')));
    assert.ok(!hidden(w, $(d, '#lists-description')));
    $(d, '#indev-heading').href = '/name/nm0000151/projects/';
    assert.ok(!hidden(w, $(d, '#indev-description')), 'description under a regular heading');
    assert.notStrictEqual(w.getComputedStyle($(d, '#indev-heading')).pointerEvents, 'none', 'regular heading ignores clicks');
});
test('goes by the host a link opens, not by the text of its address', () => {
    const { w, d } = title();
    for (const s of ['#search-link', '#other-host-link']) assert.ok(!hidden(w, $(d, s)), s);
    for (const a of d.querySelectorAll('.pro-form')) assert.ok(hidden(w, a), a.getAttribute('href'));
});
test('content next to an ad takes the whole row, other grids stay as they are', () => {
    const { w, d } = title();
    const wide = s => $(d, s).matches(sheetRules(d).find(r => r.body === 'grid-column: 1 / -1 !important;').selectors.join(','));
    assert.ok(hidden(w, $(d, '#ad-grid-slot')));
    assert.ok(!hidden(w, $(d, '#ad-grid-main')));
    assert.ok(wide('#ad-grid-main'));
    assert.ok(!wide('#plain-grid-main'));
    $(d, '#ad-grid-main').parentElement.append(d.createElement('div'));
    assert.ok(!wide('#ad-grid-main'), 'grid with a third item');
});

// --- promotional elements are hidden ---
test('hides ad slots, sponsored label, adhesion bar, inline20 background and pixel', () => {
    const { w, d } = name();
    for (const s of ['#inline40_responsive_wrapper', '#inline40_sponsored', '#sis_pixel_sitewide']) assert.ok(hidden(w, $(d, s)), s);
    const t = title();
    for (const s of ['#provider_promotion_responsive_wrapper', '#bg-ad', '#adhesion', '#lone-sponsored']) assert.ok(hidden(t.w, $(t.d, s)), s);
});
test('hides IMDbPro navbar, subnav link, chip, upsells and widget', () => {
    const { w, d } = name();
    for (const s of ['.navbar__imdbpro', '[data-testid="hero-subnav-bar-imdb-pro-link"]', '#name-filmography-pro-chip', '[data-testid="nm_flmg_in_dev_pro_upsell"]', '[data-testid="imdb-pro-sidebar-widget"]']) assert.ok(hidden(w, $(d, s)), s);
    const t = title();
    for (const tid of ['hero-proupsell', 'title-cast-styling-proupsell', 'title-boxoffice-proupsell']) assert.ok(hidden(t.w, $(t.d, `[data-testid="${tid}"]`)), tid);
});
test('closes a row that only holds IMDbPro links, and an inline item with nothing else', () => {
    const { w, d } = name();
    assert.strictEqual(shownText(w, $(d, '#pro-row')), '');
    assert.ok(collapsed(w, $(d, '#pro-row')));
    const item = d.createElement('li');
    item.className = 'ipc-inline-list__item';
    item.innerHTML = '<a href="https://pro.imdb.com/">IMDbPro</a>';
    $(d, '#page').append(item);
    assert.strictEqual(w.getComputedStyle(item).display, 'contents');
    for (const s of ['#mixed-row', '#mixed-inline', '#status-item', '#born-row']) assert.ok(!collapsed(w, $(d, s)), s);
});

// --- non-invasive behaviour ---
test('never removes nodes, patches history or defines ad globals', () => {
    for (const l of [name(), title()]) {
        assert.strictEqual(l.removed(), 0);
        assert.strictEqual(l.w.history.pushState, l.nativePush);
        assert.strictEqual(l.w.doWithAds, undefined);
        assert.strictEqual(l.w.ad_utils, undefined);
    }
});
test('the check for removed nodes notices a removal', () => {
    const l = name();
    $(l.d, '#bio').remove();
    assert.strictEqual(l.removed(), 1);
});
test('is idempotent and applies to content added later', () => {
    const { w, d } = title();
    w.eval(SOURCE);
    assert.strictEqual(d.querySelectorAll('#imdb-adpro-cleaner').length, 1);
    const ad = d.createElement('div'); ad.className = 'slot_wrapper'; d.body.appendChild(ad);
    const legit = d.createElement('section'); legit.textContent = 'Sponsored IMDbPro in legit content'; d.body.appendChild(legit);
    assert.ok(hidden(w, ad));
    assert.ok(!hidden(w, legit));
});
test('every selector is valid on its own and every rule is there', () => {
    const { d } = title();
    const rules = sheetRules(d);
    const valid = s => { try { d.querySelector(s.replace(PSEUDO_ELEMENT, '')); return true; } catch { return false; } };
    assert.deepStrictEqual(rules.map(r => r.body.split(':')[0]), ['display', 'display', 'color', 'display', 'display', 'display', 'grid-column']);
    for (const { selectors } of rules) for (const s of selectors) assert.ok(valid(s), s);
    assert.ok(!valid('.a)'), 'the check accepts an invalid selector');
    // jsdom drops a rule it cannot parse, so its own count has to match.
    assert.strictEqual(d.getElementById('imdb-adpro-cleaner').sheet.cssRules.length, rules.length);
});
test('ads stay hidden in a browser without :has(), :is() or selector lists in :not()', () => {
    const { d } = title();
    const plain = sheetRules(d)[0].selectors;
    assert.ok(plain.includes('.nas-slot') && plain.includes('.slot_wrapper'));
    for (const s of plain) assert.ok(!/:(has|is|not)\(/.test(s), s);
});
test('keeps the published identity and update metadata', () => {
    const meta = k => [...SOURCE.matchAll(new RegExp(`^// @${k}[ \\t]+(\\S.*)$`, 'gm'))].map(m => m[1].trim());
    assert.deepStrictEqual(meta('name'), ['IMDb — Ad/Pro Cleaner']);
    assert.deepStrictEqual(meta('namespace'), ['blackspirits.github.io/']);
    assert.deepStrictEqual(meta('match'), ['*://*.imdb.com/*']);
    assert.deepStrictEqual(meta('exclude'), ['*://pro.imdb.com/*', '*://help.imdb.com/*']);
    for (const l of ['pt-PT', 'pt-BR', 'es', 'fr']) for (const k of ['name', 'description']) assert.strictEqual(meta(`${k}:${l}`).length, 1, `${k}:${l}`);
    const file = 'https://update.greasyfork.org/scripts/545323/IMDb%20%E2%80%94%20AdPro%20Cleaner';
    assert.deepStrictEqual(meta('updateURL'), [`${file}.meta.js`]);
    assert.deepStrictEqual(meta('downloadURL'), [`${file}.user.js`]);
    const [maj, min] = meta('version')[0].split('.').map(Number);
    assert.ok(maj > 1 || (maj === 1 && min >= 7), 'version must be newer than 1.6.0');
});

let failed = 0;
for (const { name: n, fn } of tests) {
    try { fn(); console.log(`PASS  ${n}`); } catch (e) { failed++; console.log(`FAIL  ${n}\n      ${e.message}`); }
}
console.log(`\n${tests.length - failed}/${tests.length} passed`);
process.exit(failed ? 1 : 0);
