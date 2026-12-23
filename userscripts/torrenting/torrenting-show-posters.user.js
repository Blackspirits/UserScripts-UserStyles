// ==UserScript==
// @name         Torrenting — Show torrent posters
// @name:en      Torrenting - Torrent posters
// @name:pt-PT   Torrenting - Cartazes dos torrents
// @name:pt-BR   Torrenting - Pôsteres dos torrents
// @name:es      Torrenting - Carteles de los torrents
// @name:fr      Torrenting - Affiches des torrents
// @name:de      Torrenting - Poster der Torrents
// @name:it      Torrenting - Locandine dei torrent
// @namespace    blackspirits.github.io/
// @version      2.4.4
// @description  Adds one poster to each torrent row on Torrenting.org and Torrenting.com, with a cache and few requests to the site.
// @description:pt-PT Junta um cartaz a cada linha de torrents no Torrenting.org e no Torrenting.com, com cache e poucos pedidos ao site.
// @description:pt-BR Adiciona um pôster a cada linha de torrents no Torrenting.org e no Torrenting.com, com cache e poucas solicitações ao site.
// @description:es Añade un cartel a cada fila de torrents en Torrenting.org y Torrenting.com, con caché y pocas peticiones al sitio.
// @description:fr Ajoute une affiche à chaque ligne de torrents sur Torrenting.org et Torrenting.com, avec un cache et peu de requêtes au site.
// @description:de Zeigt auf Torrenting.org und Torrenting.com zu jeder Torrent-Zeile ein Poster, mit Zwischenspeicher und wenigen Anfragen.
// @description:it Aggiunge una locandina a ogni riga di torrent su Torrenting.org e Torrenting.com, con cache e poche richieste al sito.
// @description:ja Torrenting.org と Torrenting.com の一覧の各行にポスターを表示します。キャッシュを使い、サイトへのリクエストを抑えます。
// @description:ko Torrenting.org와 Torrenting.com 목록의 각 행에 포스터를 표시합니다. 캐시를 사용해 사이트 요청을 줄입니다.
// @description:zh-CN 在 Torrenting.org 和 Torrenting.com 的每一行种子旁显示海报，使用缓存并减少对网站的请求。
// @description:zh-TW 在 Torrenting.org 和 Torrenting.com 的每一列種子旁顯示海報，使用快取並減少對網站的請求。
// @description:ru Показывает постер в каждой строке торрентов на Torrenting.org и Torrenting.com, с кэшем и малым числом запросов к сайту.
// @description:uk Показує постер у кожному рядку торентів на Torrenting.org і Torrenting.com, з кешем і малою кількістю запитів до сайту.
// @author       BlackSpirits
// @license      MIT
// @icon         https://www.google.com/s2/favicons?sz=64&domain=torrenting.org
// @homepageURL  https://github.com/BlackSpirits/UserScripts-UserStyles
// @supportURL   https://github.com/BlackSpirits/UserScripts-UserStyles/issues
// @downloadURL  https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/torrenting/torrenting-show-posters.user.js
// @updateURL    https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/torrenting/torrenting-show-posters.user.js
// @match        *://*.torrenting.com/featured.php*
// @match        *://*.torrenting.com/browse.php*
// @match        *://*.torrenting.com/requests.php*
// @match        *://*.torrenting.com/t*
// @match        *://*.torrenting.com/torrent.php*
// @match        *://*.torrenting.org/featured.php*
// @match        *://*.torrenting.org/browse.php*
// @match        *://*.torrenting.org/requests.php*
// @match        *://*.torrenting.org/t*
// @match        *://*.torrenting.org/torrent.php*
// @exclude      *://*.torrenting.com/movies*
// @exclude      *://*.torrenting.com/tv*
// @exclude      *://*.torrenting.org/movies*
// @exclude      *://*.torrenting.org/tv*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  const POSTER_CLASS = 'capa-torrent';
  const POSTER_SELECTOR = 'img.' + POSTER_CLASS;
  const MAX_CONCURRENT_REQUESTS = 4;
  const LINK_SELECTOR = 'a[href*="details.php"], a[href*="torrent.php"], a[href^="/t/"], a[href^="t/"]';
  const ROW_SELECTOR = 'tr, li, article, .torrent-row, .torrent-item, .torrent-card';
  const EMPTY_IMAGE = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="120" viewBox="0 0 80 120">' +
    '<rect width="80" height="120" rx="8" fill="#eef2f7" stroke="#d7dce3"/>' +
    '<rect x="12" y="26" width="56" height="56" rx="6" fill="#d9dee7" stroke="#c9cfda"/>' +
    '<circle cx="28" cy="42" r="6" fill="#9aa3b2"/>' +
    '<path d="M16 76 36 52 48 64 60 56 68 76Z" fill="#9aa3b2"/></svg>'
  );

  // id -> Promise<string|null>. A resolved null means "page loaded, no poster" and stays cached.
  // Network/HTTP failures are evicted and retried a few times, with a growing pause.
  const posterRequests = new Map();
  const pendingRows = new WeakMap(); // row -> ID being loaded
  const failures = new Map(); // ID -> { count, next }
  const MAX_ATTEMPTS = 3;
  const RETRY_DELAY = 15000;

  // Small FIFO limiter: a listing has ~35 rows; firing them all at once is unnecessary load on the tracker.
  let activeRequests = 0;
  const requestQueue = [];
  function limited(task) {
    return new Promise((resolve, reject) => {
      requestQueue.push({ task, resolve, reject });
      pumpQueue();
    });
  }
  function pumpQueue() {
    while (activeRequests < MAX_CONCURRENT_REQUESTS && requestQueue.length) {
      const { task, resolve, reject } = requestQueue.shift();
      activeRequests++;
      Promise.resolve()
        .then(task)
        .then(resolve, reject)
        .finally(() => { activeRequests--; pumpQueue(); });
    }
  }

  function parseDetailsLink(href) {
    if (!href) return null;
    try {
      const url = new URL(href, location.href);
      if (url.origin !== location.origin || !['http:', 'https:'].includes(url.protocol)) return null;
      const path = url.pathname;
      let id = null;
      let primary;
      let address;
      if (/^\/(?:details|torrent)\.php$/i.test(path)) {
        id = url.searchParams.get('id');
        primary = !url.hash && [...url.searchParams.keys()].every(key => key === 'id');
        address = `${url.origin}${path}?id=${id}`;
      } else {
        // Only /t/123 or /t/123-name. Paths such as /t/123/bookmark are actions: skipped.
        const match = path.match(/^\/t\/(\d+)(-[^/]*)?\/?$/i);
        id = match && match[1];
        primary = !url.hash && !url.search;
        address = match ? `${url.origin}/t/${match[1]}${match[2] || ''}` : null;
      }
      if (!id || !/^\d+$/.test(id) || !address) return null;
      // "primary" = the plain details link (title), not ?bookmark / ?page=0#startcomments helpers.
      // The request goes to the plain details page, rebuilt from the ID, never to the link as
      // written: a helper link with ?bookmark, ?thanks… could perform an action.
      return { id, url: address, primary };
    } catch {
      return null;
    }
  }

  function normaliseImageSrc(src, pageUrl) {
    if (!src || /^(?:data:|blob:|javascript:)/i.test(src.trim())) return null;
    try {
      const url = new URL(src.trim(), pageUrl);
      // A torrent's page is not an image, and loading it could perform an action.
      if (/(?:^|\.)torrenting\.(?:com|org)$/i.test(url.hostname) && /^\/(?:t\/|(?:details|torrent)\.php)/i.test(url.pathname)) return null;
      return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  function extractPosterSrc(html, pageUrl) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const posters = doc.querySelectorAll('img.poster, .poster img, img[alt*="poster" i]');
    for (const img of posters) {
      for (const attr of ['data-src', 'data-original', 'src']) {
        const src = normaliseImageSrc(img.getAttribute(attr), pageUrl);
        if (src) return src;
      }
    }
    return null;
  }

  function fetchPoster(details) {
    if (posterRequests.has(details.id)) return posterRequests.get(details.id);
    if (!mayRetry(details.id)) return Promise.resolve({ src: null, retry: true });
    const outcome = limited(async () => {
      try {
        const response = await fetch(details.url, { credentials: 'same-origin' });
        if (!response.ok || new URL(response.url || details.url).origin !== location.origin) {
          return { src: null, retry: true };
        }
        return { src: extractPosterSrc(await response.text(), details.url), retry: false };
      } catch {
        return { src: null, retry: true };
      }
    });
    const promise = outcome.then(({ src, retry }) => {
      if (retry) {
        posterRequests.delete(details.id);
        const count = (failures.get(details.id)?.count || 0) + 1;
        failures.set(details.id, { count, next: Date.now() + RETRY_DELAY * count });
        if (count < MAX_ATTEMPTS) setTimeout(run, RETRY_DELAY * count + 50);
      } else {
        failures.delete(details.id);
      }
      return { src, retry };
    });
    posterRequests.set(details.id, promise);
    return promise;
  }

  function mayRetry(id) {
    const failure = failures.get(id);
    return !failure || (failure.count < MAX_ATTEMPTS && Date.now() >= failure.next);
  }

  // One entry per row; prefer the plain title link over helper links that share the same ID.
  function collectRows() {
    // On a torrent's own page, links to that same torrent are its action links: skip them.
    const currentId = parseDetailsLink(location.href)?.id;
    const rows = new Map();
    document.querySelectorAll(LINK_SELECTOR).forEach(link => {
      const details = parseDetailsLink(link.getAttribute('href'));
      if (!details || details.id === currentId) return;
      const row = link.closest(ROW_SELECTOR);
      if (!row) return;
      const current = rows.get(row);
      if (!current || (details.primary && !current.details.primary)) rows.set(row, { link, details });
    });
    // A row inside another one of the same torrent, such as a list of its actions, needs no poster.
    for (const [row, { details }] of rows) {
      let outer = row;
      while ((outer = outer.parentElement?.closest(ROW_SELECTOR))) {
        if (rows.get(outer)?.details.id === details.id) {
          rows.delete(row);
          break;
        }
      }
    }
    return rows;
  }

  // Only what belongs to the row itself, not to a row inside it.
  const findOwn = (row, selector) => [...row.querySelectorAll(selector)].find(el => el.closest(ROW_SELECTOR) === row);

  function targetFor(row, link) {
    if (link === row) return row;
    if (row.tagName === 'TR') return findOwn(row, 'td.t_label') || link.closest('td, th');
    return findOwn(row, '.torrent-title, .torrent-name, .title') || link.parentElement;
  }

  function insertAfterCategoryIcon(target, img) {
    const category = target.querySelector('a > img:not(.' + POSTER_CLASS + '), img:not(.' + POSTER_CLASS + ')');
    const anchor = category && category.closest('a');
    if (anchor && anchor.parentNode === target) target.insertBefore(img, anchor.nextSibling);
    else if (category && category.parentNode === target) target.insertBefore(img, category.nextSibling);
    else target.insertBefore(img, target.firstChild);
  }

  function needsPoster(row, id) {
    const poster = findOwn(row, POSTER_SELECTOR);
    return !poster || poster.dataset.torrentId !== id || ('failed' in poster.dataset && mayRetry(id));
  }

  async function showPoster(row, details) {
    const { id } = details;
    if (pendingRows.get(row) === id || !needsPoster(row, id)) return;
    pendingRows.set(row, id);
    try {
      const { src, retry } = await fetchPoster(details);
      // The page may have changed meanwhile: the row can be gone or hold another torrent.
      const current = collectRows().get(row);
      if (!current) return;
      if (current.details.id !== id) {
        showPoster(row, current.details);
        return;
      }
      const target = targetFor(row, current.link);
      if (!target) return;
      findOwn(row, POSTER_SELECTOR)?.remove();
      const img = document.createElement('img');
      img.className = POSTER_CLASS;
      img.dataset.torrentId = id;
      if (retry) img.dataset.failed = '';
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.src = src || EMPTY_IMAGE;
      img.addEventListener('error', () => { img.src = EMPTY_IMAGE; }, { once: true });
      insertAfterCategoryIcon(target, img);
    } finally {
      if (pendingRows.get(row) === id) pendingRows.delete(row);
    }
  }

  function run() {
    const rows = collectRows();
    // A row that no longer needs a poster loses it, such as one of the torrent now open.
    document.querySelectorAll(POSTER_SELECTOR).forEach(img => {
      const row = img.closest(ROW_SELECTOR);
      if (row && !rows.has(row)) img.remove();
    });
    rows.forEach(({ details }, row) => showPoster(row, details));
  }

  function start() {
    if (!document.body) return;
    const style = document.createElement('style');
    style.textContent = `
      img.${POSTER_CLASS} {
        width: 80px; height: 120px; object-fit: cover;
        border: 1px solid #ccc; border-radius: 8px;
        margin: 2px 6px; vertical-align: middle;
        display: inline-block; overflow: hidden;
      }
      tr.torrentsTableTr td, tr.torrentsTableTR td { vertical-align: middle; }
      /* Current /t layout (table.t1): take the poster out of the flow and let the cell's own
         vertical-align centre the title block; the poster is centred independently. */
      table.t1 td:has(> img.${POSTER_CLASS}) {
        position: relative; height: 136px; vertical-align: middle;
        padding: 0 0 0 94px !important;
      }
      table.t1 td > img.${POSTER_CLASS} {
        position: absolute; left: 4px; top: 50%; transform: translateY(-50%); margin: 0;
      }
    `;
    (document.head || document.documentElement).appendChild(style);

    let timer = null;
    const schedule = () => {
      clearTimeout(timer);
      timer = setTimeout(run, 250);
    };
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    window.addEventListener('popstate', schedule);
    window.addEventListener('pageshow', schedule);
    run();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
