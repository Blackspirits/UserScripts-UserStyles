// ==UserScript==
// @name         IMDb — Ad/Pro Cleaner
// @name:pt-PT   IMDb — Sem anúncios nem IMDbPro
// @name:pt-BR   IMDb — Sem anúncios nem IMDbPro
// @name:es      IMDb — Sin anuncios ni IMDbPro
// @name:fr      IMDb — Sans publicités ni IMDbPro
// @namespace    blackspirits.github.io/
// @version      1.7.0
// @description  Hide IMDb ad slots, sponsored labels and IMDbPro upsells with CSS only, and close the gaps they leave. Never removes page content.
// @description:pt-PT  Esconde os espaços de publicidade, os rótulos de conteúdo patrocinado e as promoções do IMDbPro, e fecha os buracos que deixam. Só usa CSS e nunca retira conteúdo da página.
// @description:pt-BR  Oculta os espaços de anúncios, os rótulos de conteúdo patrocinado e as promoções do IMDbPro, e fecha os buracos que deixam. Usa apenas CSS e nunca remove conteúdo da página.
// @description:es     Oculta los espacios publicitarios, las etiquetas de contenido patrocinado y las promociones de IMDbPro, y cierra los huecos que dejan. Solo usa CSS y nunca elimina contenido de la página.
// @description:fr     Masque les emplacements publicitaires, les mentions de contenu sponsorisé et les promotions IMDbPro, et comble les vides laissés. Uniquement en CSS, sans jamais retirer de contenu.
// @author       BlackSpirits
// @license      MIT
// @homepageURL  https://github.com/BlackSpirits/UserScripts-UserStyles
// @supportURL   https://github.com/BlackSpirits/UserScripts-UserStyles/issues
// @icon         https://www.google.com/s2/favicons?sz=64&domain=imdb.com
// @match        *://*.imdb.com/*
// @exclude      *://pro.imdb.com/*
// @exclude      *://help.imdb.com/*
// @run-at       document-start
// @noframes
// @grant        none
// @downloadURL  https://update.greasyfork.org/scripts/545323/IMDb%20%E2%80%94%20AdPro%20Cleaner.user.js
// @updateURL    https://update.greasyfork.org/scripts/545323/IMDb%20%E2%80%94%20AdPro%20Cleaner.meta.js
// ==/UserScript==

/*
 * Design: hide, never remove.
 * IMDb is a React/Next.js app. Removing nodes it renders breaks hydration and drops legitimate
 * content (observed with 1.5.0: full filmography 733 -> 91 rows). A stylesheet applies to content
 * added later (client-side navigation, lazy sections) on its own, so no MutationObserver, no text
 * matching and no changes to page globals or history are needed.
 *
 * 1.7.0 (checked on live pages on 2026-12-12 and 2026-12-23):
 *  - Some IMDbPro links carry page information: the production status in filmographies
 *    ("Post-production", "Released"...) and the "Projects in development" heading. They keep
 *    their text and look like it, and a click no longer opens IMDbPro; 1.6.0 hid them.
 *    CSS cannot turn a link into text, so they stay reachable with the keyboard.
 *  - The gaps left behind are closed: the empty row under the credits, "Get more at IMDbPro",
 *    and the empty column next to "Featured today" on the home page and on "What to Watch".
 *  - Links are matched by the address they open, not by "pro.imdb.com" anywhere in it.
 *  - Off on pro.imdb.com and help.imdb.com, where those links are the page itself.
 */
(() => {
    'use strict';

    const STYLE_ID = 'imdb-adpro-cleaner';

    // Links that open pro.imdb.com. The address has to start with the host: a search for
    // "pro.imdb.com" on IMDb itself is a regular link.
    const PRO = `:is(${['https:', 'http:', ''].flatMap(scheme => [
        `[href="${scheme}//pro.imdb.com" i]`,
        ...['/', '?', '#'].map(next => `[href^="${scheme}//pro.imdb.com${next}" i]`),
    ]).join(', ')})`;

    // IMDbPro links whose text belongs to the page: section headings, filmography status and
    // links inside written text (reviews, FAQ, trivia).
    const WITH_TEXT = [
        '.ipc-title-link-wrapper',
        '.ipc-metadata-list-summary-item__li',
        '.ipc-html-content a',
    ];
    const UNLINK = WITH_TEXT.map(selector => `${selector}${PRO}`);

    const HIDE = [
        // Ad slots: IMDb's ad framework puts every slot in .nas-slot > .slot_wrapper
        // (#inline20/40/50/60/80/bottom, #provider_promotion, #adhesion_bottom ..._responsive_wrapper).
        '.nas-slot',
        '.slot_wrapper',
        // Fixed 100px bottom bar ("Bottom Sponsored Advertisement" + close button) that wraps the
        // adhesion slot; CSS-module class, so match the stable name prefix.
        '[class*="AdhesionAdSlot_shell__"]',
        '.sponsored_label',
        '.inline20-page-background',
        'iframe[id^="sis_pixel"]',

        // IMDbPro wrappers that contain nothing else.
        '.navbar__imdbpro',
        '.pro-upsell',
        '[data-testid$="-proupsell"]',
        '[data-testid="hero-subnav-bar-imdb-pro-link"]',
        '[data-testid="nm_flmg_in_dev_pro_upsell"]',
        '[data-testid="imdb-pro-sidebar-widget"]',
        '[data-testid="imdb-pro-sidebar-widget-m"]',
        '#name-filmography-pro-chip',
    ];

    const HIDE_LINKS = [
        // Every other link to IMDbPro.
        `a${PRO}:not(${WITH_TEXT.join(', ')})`,
        // Arrow of a heading that no longer opens anything.
        `.ipc-title-link-wrapper${PRO} .ipc-title-link-chevron`,
    ];

    // Hidden through their neighbours.
    const HIDE_NEAR = [
        // Second of the two dividers around the IMDbPro link, next to "All topics".
        'div:has(> [data-testid="hero-subnav-bar-imdb-pro-link"])::after',
        // "Get more at IMDbPro", under the heading that links to IMDbPro.
        `[data-testid="projectsInDevelopment-title"]:has(> .ipc-title-link-wrapper${PRO}) > .ipc-title__description`,
    ];

    // Rows left empty once their IMDbPro links are hidden (e.g. "More at IMDbPro" + contact/agent
    // links). They lose their box (space, divider, bullet) but are not hidden: CSS cannot see loose
    // text, so if a row has any, it still shows. Rows with a regular link, or with a link that keeps
    // its text, stay as they are.
    const NOT_HIDDEN = `:not([hidden], ${HIDE.join(', ')})`;
    const EMPTY_ROWS = `:is(${[
        `li.ipc-metadata-list__item:has(> a.ipc-metadata-list-item__label${PRO})`,
        'li.ipc-metadata-list__item:has(> .ipc-metadata-list-item__content-container > .pro-upsell)',
        `li.ipc-inline-list__item:has(> a${PRO})`,
    ].join(', ')}):not(:has(${WITH_TEXT.join(', ')}, a:not(${PRO}))):not(.ipc-html-content *)${NOT_HIDDEN}`;

    // Two-item grids whose second item is an ad: the real content takes the whole row.
    const FULL_WIDTH = ['.ipc-page-grid:has(> .nas-slot:nth-child(2):last-child) > .ipc-page-grid__item--span-2'];

    const rule = (list, body) => `${list.join(',\n')} { ${body} }`;
    // Separate rules: a browser that does not know a selector drops only the rule that has it.
    const css = [
        rule(HIDE, 'display: none !important;'),
        rule(HIDE_LINKS, 'display: none !important;'),
        rule(UNLINK, 'color: inherit !important; text-decoration: none !important; cursor: inherit !important; pointer-events: none !important;'),
        rule(HIDE_NEAR, 'display: none !important;'),
        rule([EMPTY_ROWS, `${EMPTY_ROWS} :is(div, ul, li)${NOT_HIDDEN}`], 'display: contents !important;'),
        rule([`${EMPTY_ROWS}::before`, `${EMPTY_ROWS}::after`], 'display: none !important;'),
        rule(FULL_WIDTH, 'grid-column: 1 / -1 !important;'),
    ].join('\n');

    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    // documentElement exists at document-start; <head> may not yet.
    (document.head || document.documentElement).appendChild(style);
})();
