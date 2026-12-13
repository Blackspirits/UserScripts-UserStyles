<a id="top"></a>

<p align="center">
  <a href="https://github.com/BlackSpirits/UserScripts-UserStyles" rel="noopener noreferrer">
    <picture>
      <source srcset="./assets/readme-hero.svg" type="image/svg+xml" />
      <img src="./assets/readme-hero.webp" alt="BlackSpirits — UserScripts & UserStyles banner" width="100%">
    </picture>
  </a>
</p>

<h3 align="center">Small browser enhancements. Thoughtful by design.</h3>

<p align="center">
  Practical userscripts and userstyles for cleaner interfaces, accessible workflows,
  media tools and everyday browsing. Built and maintained by
  <a href="https://github.com/BlackSpirits"><strong>BlackSpirits</strong></a>.
</p>

<p align="center">
  <a href="https://github.com/BlackSpirits/UserScripts-UserStyles/stargazers" aria-label="See repository stars"><img alt="GitHub stars (live count)" height="26" src="https://img.shields.io/github/stars/BlackSpirits/UserScripts-UserStyles?style=flat&amp;label=Stars&amp;logo=github&amp;logoColor=cba6f7&amp;labelColor=232334&amp;color=45475a" /></a>
  <a href="https://github.com/BlackSpirits/UserScripts-UserStyles/issues" aria-label="See open GitHub issues"><img alt="Open GitHub issues (live count)" height="26" src="https://img.shields.io/github/issues/BlackSpirits/UserScripts-UserStyles?style=flat&amp;label=Open%20issues&amp;logo=github&amp;logoColor=f9e2af&amp;labelColor=232334&amp;color=45475a" /></a>
  <a href="./LICENSE"><img alt="MIT License" height="26" src="https://img.shields.io/badge/License-MIT-45475a?style=flat&amp;labelColor=232334" /></a>
</p>

<div align="center"><img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%" /></div>

<p align="center">
  <a href="#catalog">Browse projects</a> &nbsp;·&nbsp;
  <a href="#install">Installation</a> &nbsp;·&nbsp;
  <a href="#screenshots">Screenshots</a> &nbsp;·&nbsp;
  <a href="#contributing">Contributing</a> &nbsp;·&nbsp;
  <a href="#support">Support</a>
</p>

<a id="-available-scripts--styles"></a>
<a id="catalog"></a>
## <sub><img src="./assets/icons/work.svg" alt="" width="22" /></sub> Explore the collection

Select **UserScript** or **UserStyle** under **Install**. Click a project name to view its source on GitHub. Published UserScripts open on Greasy Fork; you'll need a compatible browser extension.

| Project | What it does | Install |
|:--------|:-------------|:--------|
| **[Netflix — Subtitle Downloader](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/netflix/netflix-subtitle-downloader.user.js)** | SRT/WebVTT/TTML subtitles, language presets and resumable batches. | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://greasyfork.org/pt/scripts/605588-netflix-subtitle-downloader) |
| **[Subtitle Downloaders — 16 more services](#subtitle-downloaders)** | The same menu and features for Apple TV, Crunchyroll, Disney+, Prime Video, HBO Max, Viki and more. | [See the list](#subtitle-downloaders) |
| **[IMDb — Catppuccin Mocha Theme](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userstyles/imdb/imdb-catppuccin-mocha.user.css)** | A Catppuccin Mocha dark theme for IMDb. | [![Install UserStyle](./assets/buttons/install-userstyle.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userstyles/imdb/imdb-catppuccin-mocha.user.css) |
| **[UserStyles.world — Catppuccin Theme](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userstyles/userstyles-world/userstyles-world-catppuccin.user.css)** | Catppuccin palettes with refined layouts and contrast. | [![Install UserStyle](./assets/buttons/install-userstyle.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userstyles/userstyles-world/userstyles-world-catppuccin.user.css) |
| **[IMDb — Ad & IMDbPro Cleaner](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/imdb/imdb-adpro-cleaner.user.js)** | Hides ads, sponsored labels and IMDbPro prompts. | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://greasyfork.org/pt/scripts/545323) |
| **[Torrenting — Show torrent posters](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/torrenting/torrenting-show-posters.user.js)** | Adds movie and TV posters to listings on Torrenting.org and Torrenting.com. | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://greasyfork.org/pt/scripts/540357-torrenting-show-torrent-posters) |
| **[Google — Secret Message](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/google/google-secret-message.user.js)** | Personalised search cards and animated surprise pages. | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/google/google-secret-message.user.js) |

<div align="center"><img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%" /></div>

<a id="-netflix--subtitle-downloader"></a>
<a id="netflix"></a>
## <sub><img src="./assets/icons/recent.svg" alt="" width="22" /></sub> Netflix — Subtitle Downloader

<img alt="Supported browsers: Chrome, Firefox and Edge" height="26" src="https://img.shields.io/badge/Browsers-Chrome%20%7C%20Firefox%20%7C%20Edge-45475a?style=flat&amp;labelColor=232334">

Downloads the subtitles of the Netflix film or episode you are watching. A small button at the top of the player opens the menu: pick the languages and click **Download**.

**Features**
- Saves SRT, WebVTT, the original WebVTT/TTML, or SRT and original; TTML is converted when needed
- Lists the available text subtitle tracks, including those whose download addresses Netflix only provides on request
- Default languages ticked automatically on every title
- Season and whole-series batches in a single ZIP, with pause, resume and automatic retry when Netflix stalls
- SRT keeps italics, bold, underline, colours and top positioning (`{\an8}`); white, the player default, is left out unless you choose otherwise
- Japanese furigana written after the word in SRT, `漢字(かんじ)`, or left out
- File names with optional episode title and service tag (`Netflix` or `NF`)
- Warns when Netflix changes something the script depends on, with an exportable diagnostic (no cookies, addresses or subtitle text)
- Menu in 13 languages, following the Netflix interface language

**Known limitations**
- Image-only subtitle tracks and forced tracks without a download address cannot be saved
- Tracks fetched on request briefly change the subtitle shown in the player; your own choice is restored afterwards
- Downloading every language for a whole series in "SRT and original" can exceed the 384 MB batch limit; the batch then pauses and offers the ZIP done so far

Found a problem? Use **Export diagnostic** in the settings and attach the file to an [issue](https://github.com/BlackSpirits/UserScripts-UserStyles/issues).

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="subtitle-downloaders"></a>
## <sub><img src="./assets/icons/recent.svg" alt="" width="22" /></sub> Subtitle Downloaders — 16 more services

The Netflix downloader, for other services: one script per service, all built from the same core, so the menu, settings and batches work the same way everywhere.

| Service | Formats | Code | Install |
|:--------|:--------|:-----|:--------|
| Apple TV | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/appletv/appletv-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/appletv/appletv-subtitle-downloader.user.js) |
| Crunchyroll | SRT, WebVTT, ASS | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/crunchyroll/crunchyroll-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/crunchyroll/crunchyroll-subtitle-downloader.user.js) |
| Disney+ | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/disneyplus/disneyplus-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/disneyplus/disneyplus-subtitle-downloader.user.js) |
| Filmin | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/filmin/filmin-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/filmin/filmin-subtitle-downloader.user.js) |
| HBO Max | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/hbomax/hbomax-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/hbomax/hbomax-subtitle-downloader.user.js) |
| iQIYI | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/iqiyi/iqiyi-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/iqiyi/iqiyi-subtitle-downloader.user.js) |
| KOCOWA+ | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/kocowa/kocowa-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/kocowa/kocowa-subtitle-downloader.user.js) |
| OPTO | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/opto/opto-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/opto/opto-subtitle-downloader.user.js) |
| Prime Video | SRT, WebVTT, TTML | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/primevideo/primevideo-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/primevideo/primevideo-subtitle-downloader.user.js) |
| Rakuten TV | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/rakuten/rakuten-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/rakuten/rakuten-subtitle-downloader.user.js) |
| RTP Play | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/rtpplay/rtpplay-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/rtpplay/rtpplay-subtitle-downloader.user.js) |
| SkyShowtime | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/skyshowtime/skyshowtime-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/skyshowtime/skyshowtime-subtitle-downloader.user.js) |
| TVI Player | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/tviplayer/tviplayer-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/tviplayer/tviplayer-subtitle-downloader.user.js) |
| Viki | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/viki/viki-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/viki/viki-subtitle-downloader.user.js) |
| WeTV | SRT, WebVTT | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/wetv/wetv-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/wetv/wetv-subtitle-downloader.user.js) |
| Youku | SRT, WebVTT, ASS | [Source](https://github.com/BlackSpirits/UserScripts-UserStyles/blob/main/userscripts/youku/youku-subtitle-downloader.user.js) | [![Install UserScript](./assets/buttons/install-userscript.svg)](https://raw.githubusercontent.com/BlackSpirits/UserScripts-UserStyles/main/userscripts/youku/youku-subtitle-downloader.user.js) |

**What they share with the Netflix script**
- Default languages ticked on every title; European Portuguese is ticked by default where the service has it
- Season and whole-series batches in a single ZIP, with pause and resume (Rakuten TV has films only)
- SRT keeps italics, colours and top positioning; "Original" saves the service's own file; "WebVTT" converts TTML or ASS where the service does not deliver WebVTT
- Japanese furigana written after the word in SRT, `漢字(かんじ)`, or left out
- Warnings when a service changes, with an exportable diagnostic, and a menu in 13 languages

**Known limitations**
- Only subtitles your account can already watch: an episode it cannot watch stops a batch, and the ZIP done so far can be saved (Apple TV leaves such episodes out of the batch instead)
- Subtitles burnt into the picture cannot be saved
- Crunchyroll subtitles need a Premium account, so they have only been tested with sample files

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-imdb--catppuccin-mocha-theme"></a>
<a id="imdb-catppuccin"></a>
## <sub><img src="./assets/icons/tech.svg" alt="" width="22" /></sub> IMDb — Catppuccin Mocha Theme

Full dark theme for IMDb built on the **Catppuccin Mocha** palette.

**Features**
- Catppuccin Mocha palette applied across all IMDb pages
- Transparent **hero rating bar** with unified hover and border-radius
- Styled header flyouts (User / Language) and **autosuggest dropdown**
- **Awards** highlights and consistent subnav spacing
- Unified link styling for "Cast & crew", "Company credits", "All topics" — peach with lavender hover
- **Full Credits**: single container with soft dividers; actor names in mauve, character names in peach
- **Filmography accordions**: transparent headers with a single bottom divider
- Icon and ribbon contrast fixed for dark backgrounds

**Support**  
Bug reports and feature requests → [GitHub Issues](https://github.com/BlackSpirits/UserScripts-UserStyles/issues)

<details>
  <summary><b>Changelog (latest: v2.8)</b></summary>
  <br>
  <ul>
    <li><b>v2.8</b> — Minor palette refinements and selector updates.</li>
    <li><b>v2.7</b> — Completed dark-mode coverage for Contribution & Help pages; improved metadata contrast.</li>
    <li><b>v2.6</b> — Refined Full Credits layout; improved Filmography accordions.</li>
    <li><b>v2.5</b> — Unified menu backgrounds; refined hover and focus states.</li>
    <li><b>v2.0</b> — Major refresh with Catppuccin Mocha palette.</li>
  </ul>
  <p><sub>Full detailed changelog: <a href="https://userstyles.world/style/23644/imdb-catppuccin-mocha-theme">UserStyles.world</a></sub></p>
</details>

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-userstylesworld--catppuccin-theme"></a>
<a id="userstyles-world"></a>
## <sub><img src="./assets/icons/tech.svg" alt="" width="22" /></sub> UserStyles.world — Catppuccin Theme

**Features**
- Supports all Catppuccin variants: Latte, Frappé, Macchiato, Mocha
- Unified cards, headers, and navigation styling
- Improved contrast and spacing for listings and metadata
- Consistent hover and focus states throughout

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-imdb--ad--imdbpro-cleaner"></a>
<a id="imdb-cleaner"></a>
## <sub><img src="./assets/icons/userscripts.svg" alt="" width="22" /></sub> IMDb — Ad & IMDbPro Cleaner

Hides ads, sponsored labels and IMDbPro upsells on IMDb without removing any page content.

**Features**
- Hides IMDb ad slots and sponsored labels
- Hides IMDbPro links, badges and upsell panels
- CSS only: no page content is removed, no text matching, no changes to IMDb's own scripts
- Works on content loaded later (client-side navigation, expanded sections) with no extra processing

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-torrentingcom--auto-posters"></a>
<a id="torrenting-posters"></a>
## <sub><img src="./assets/icons/userscripts.svg" alt="" width="22" /></sub> Torrenting — Show torrent posters

Displays movie and series posters in torrent listings on Torrenting.org and Torrenting.com.

**Features**
- Supports all page types: featured, browse, requests, torrent details
- Poster cache keyed by torrent ID — no redundant fetches on navigation
- Debounced `MutationObserver` for minimal performance overhead
- SVG placeholder for missing posters
- Lazy loading and async decoding for performance
- Same-origin fetch — no external requests

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-google--secret-message"></a>
<a id="google-message"></a>
## <sub><img src="./assets/icons/userscripts.svg" alt="" width="22" /></sub> Google — Secret Message

<img alt="Supported browsers: Chrome, Firefox and Edge" height="26" src="https://img.shields.io/badge/Browsers-Chrome%20%7C%20Firefox%20%7C%20Edge-45475a?style=flat&amp;labelColor=232334">

Injects a personalised card above Google search results whenever a trigger keyword is searched, and opens a beautiful full-screen animated surprise page when clicked.  
All settings are managed through the **Tampermonkey / Violentmonkey menu** — no code editing required.

<details>
  <summary><b>Built-in message types</b></summary>

**6 built-in types** — one `type` field changes everything: colour, icon, particles, animated shape, and keywords.

| Type | Colour | Icon | Shape outline | Ideal for |
|------|--------|------|---------------|-----------|
| `"love"` | 🌹 Rose pink | ❤️ | Heart | Romantic partner |
| `"friendship"` | 💛 Amber | 💛 | Star | Best friend |
| `"family"` | 💚 Teal | 💚 | Hexagon | Sibling, child, family |
| `"parents"` | 💜 Purple | 💜 | Flower | Mum, dad, grandparent |
| `"pets"` | 🧡 Orange | 🐾 | Paw | Dog, cat, any pet |
| `"custom"` | ✏️ Your choice | ✏️ | Infinity | Full manual control |

</details>

**Features**
- Compact card injected above results — icon/photo, message, and surprise button
- Full-screen glassmorphism surprise page with floating particles, animated shape outline, and live counter
- **Settings panel** via the userscript manager menu — configure everything without editing code
- `alwaysShow` toggle — show card on every Google search regardless of keywords
- Any field left blank (`""`) automatically uses the type's built-in default
- Auto browser language detection (`lang: "auto"`) — **29 languages**, **45+ regional variants**
- Adapts to Google's **dark mode** automatically
- Works on all **191 Google country domains**
- No external JavaScript dependencies
- Resilient injection via multiple CSS selectors + `MutationObserver` for Google's SPA navigation

<details>
  <summary><b>Advanced configuration example</b></summary>

**Quick-start CONFIG** — only 3 fields are required; everything else is optional:

```js
const CONFIG = {
    type:              "love",      // "love" | "friendship" | "family" | "parents" | "pets" | "custom"
    recipientName:     "Emma",      // name shown on the card and surprise page
    senderName:        "James",     // your name, shown on the signature

    // Optional — leave "" to use the type's built-in defaults:
    message:           "",
    buttonLabel:       "",
    counterLabel:      "",          // override the "Together for" label
    photoUrl:          "",          // direct image URL
    photoStyleCard:    "circle",    // "circle" | "square" | "rounded" | "portrait"
    photoStyleSurprise:"circle",
    since:             "",          // "2023-06-21T19:00:00" — shows a live counter
    lang:              "auto",      // "auto" reads the browser language
    accentColor:       "",          // override the type's colour
    icon:              "",          // override the type's emoji
    alwaysShow:        false,       // true = show on every Google search
};
```

</details>

<details>
  <summary><b>Type examples across languages</b></summary>
  <br>

  **💖 Love**
  | 🌍 | `recipientName` | `senderName` | `message` | `lang` |
  |----|-----------------|--------------|-----------|--------|
  | 🇬🇧 | Emma | James | Every moment with you feels like home 🌟 | `"en"` |
  | 🇵🇹 | Sofia | Tiago | O teu sorriso ilumina o meu mundo 🌟 | `"pt-PT"` |
  | 🇫🇷 | Camille | Léo | Chaque instant à tes côtés est un cadeau 🌟 | `"fr"` |
  | 🇪🇸 | Lucía | Marcos | Contigo el mundo tiene más sentido 🌟 | `"es"` |
  | 🇩🇪 | Mia | Leon | Mit dir ist jeder Tag ein Geschenk 🌟 | `"de"` |

  **💛 Friendship**
  | 🌍 | `recipientName` | `message` |
  |----|-----------------|-----------| 
  | 🇬🇧 | Alex | Lucky to have you in my life 🌟 |
  | 🇵🇹 | Margarida | Tenho muita sorte por te ter na minha vida 🌟 |
  | 🇫🇷 | Théo | Chanceux de t'avoir dans ma vie 🌟 |

  **💜 Parents**
  | 🌍 | `recipientName` | `message` |
  |----|-----------------|-----------| 
  | 🇬🇧 | Mum | Thank you for everything — I love you 💜 |
  | 🇵🇹 | Mãe | Obrigado por tudo — amo-te 💜 |
  | 🇪🇸 | Mamá | Gracias por todo — te quiero 💜 |

  **🐾 Pets**
  | 🌍 | `recipientName` | `message` |
  |----|-----------------|-----------| 
  | 🇬🇧 | Buddy | You make every day brighter, little one 🐾 |
  | 🇵🇹 | Bolinha | Tornas cada dia mais feliz 🐾 |

</details>

<details>
  <summary><b>Changelog (latest: v1.2.0)</b></summary>
  <br>
  <ul>
    <li><b>v1.2.0</b> — Per-type animated shape outlines (heart, star, hexagon, flower, paw, infinity). Settings panel via userscript menu. <code>alwaysShow</code> toggle. Photo shape selector. 29 languages.</li>
    <li><b>v1.1.0</b> — 6 built-in types (love, friendship, family, parents, pets, custom). Per-type accent colour, icon, particles, and keywords. 191 Google domains. Auto dark/light mode.</li>
    <li><b>v1.0.0</b> — Initial release. Universal rewrite. Replaces google-love-message (removed from repo).</li>
  </ul>
</details>

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-installation"></a>
<a id="install"></a>
## <sub><img src="./assets/icons/about.svg" alt="" width="22" /></sub> Installation

### UserScripts (.user.js)
1. Install a manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. In the **Install** column, select **UserScript** for the project and confirm in your script manager. For published scripts, this takes you to Greasy Fork; **Source** provides the repository-hosted file.

### UserStyles (.user.css)
1. Install [Stylus](https://add0n.com/stylus.html).
2. In the **Install** column, select **UserStyle** for the project and enable it in Stylus.

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-browser-support"></a>
<a id="browser-support"></a>
## <sub><img src="./assets/icons/tech.svg" alt="" width="22" /></sub> Browser support

| Browser | UserScripts | UserStyles |
|---------|-------------|------------|
| Chrome  | ✔️ Tampermonkey / Violentmonkey | ✔️ Stylus |
| Firefox | ✔️ Works | ✔️ Works |
| Edge    | ✔️ Works | ✔️ Works |
| Safari  | 🧪 Not tested | 🧪 Not tested |

<sub>Legend: ✔️ works · ⚠️ partial · 🧪 not tested · ✖️ no support<br>
Independent community project, not affiliated with Netflix, IMDb, Amazon, Torrenting.org, Torrenting.com or other referenced services. All trademarks belong to their respective owners.</sub>

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="️-screenshots"></a>
<a id="screenshots"></a>
## <sub><img src="./assets/icons/work.svg" alt="" width="22" /></sub> Screenshots

### Netflix — Subtitle Downloader

<p><img src="./assets/screenshots/netflix-subtitle-downloader.webp" alt="Netflix Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

### Subtitle Downloaders — 16 more services

<details>
<summary>Show the 16 screenshots</summary>

<p><img src="./assets/screenshots/appletv-subtitle-downloader.webp" alt="Apple TV Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/crunchyroll-subtitle-downloader.webp" alt="Crunchyroll Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/disneyplus-subtitle-downloader.webp" alt="Disney+ Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/filmin-subtitle-downloader.webp" alt="Filmin Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/hbomax-subtitle-downloader.webp" alt="HBO Max Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/iqiyi-subtitle-downloader.webp" alt="iQIYI Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/kocowa-subtitle-downloader.webp" alt="KOCOWA+ Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/opto-subtitle-downloader.webp" alt="OPTO Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/primevideo-subtitle-downloader.webp" alt="Prime Video Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/rakuten-subtitle-downloader.webp" alt="Rakuten TV Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/rtpplay-subtitle-downloader.webp" alt="RTP Play Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/skyshowtime-subtitle-downloader.webp" alt="SkyShowtime Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/tviplayer-subtitle-downloader.webp" alt="TVI Player Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/viki-subtitle-downloader.webp" alt="Viki Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/wetv-subtitle-downloader.webp" alt="WeTV Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

<p><img src="./assets/screenshots/youku-subtitle-downloader.webp" alt="Youku Subtitle Downloader — subtitle selection and settings menus" width="800" loading="lazy"></p>

</details>

### Torrenting — Show torrent posters

<p><img src="./assets/screenshots/torrenting-show-posters.webp" alt="Torrenting.org listings with poster thumbnails added by the userscript" width="800" loading="lazy"></p>

### IMDb — Catppuccin Mocha Theme

<details>
  <summary>Before / After</summary>

| Before | After |
|--------|-------|
| <img src="./assets/imdb-default.webp" alt="IMDb default theme" width="600" loading="lazy"> | <img src="./assets/imdb-catppuccin.webp" alt="IMDb Catppuccin Mocha theme" width="600" loading="lazy"> |

</details>

### UserStyles.world — Catppuccin Theme

<details>
  <summary>Before / After</summary>

| Default | Catppuccin (Latte · Frappé · Macchiato · Mocha) |
|---------|--------------------------------------------------|
| <img src="./assets/userstyles-default.png" alt="UserStyles.world default theme" width="600" loading="lazy"> | <img src="./assets/userstyles-catppuccin.png" alt="UserStyles.world Catppuccin theme" width="600" loading="lazy"> |

</details>

### Google — Secret Message

<details>
  <summary>Screenshots</summary>

| Settings panel | Card in Google results |
|----------------|------------------------|
| <img src="./assets/google-secret-message/secret-message-settings.png" alt="Secret Message settings panel" width="400" loading="lazy"> | <img src="./assets/google-secret-message/secret-message-card.png" alt="Secret Message card in Google results" width="400" loading="lazy"> |

| Surprise page |
|---------------|
| <img src="./assets/google-secret-message/secret-message-surprise.png" alt="Secret Message surprise page" width="400" loading="lazy"> |

</details>

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-releases--changelog"></a>
<a id="changelog"></a>
## <sub><img src="./assets/icons/recent.svg" alt="" width="22" /></sub> Releases & changelog

See **[Releases](https://github.com/BlackSpirits/UserScripts-UserStyles/releases)** for full change logs or browse [CHANGELOG.md](./CHANGELOG.md) for detailed version history.

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="️-contributing--feedback"></a>
<a id="contributing"></a>
## <sub><img src="./assets/icons/userscripts.svg" alt="" width="22" /></sub> Contributing & feedback

- Found a bug or have a suggestion? Open an [issue](https://github.com/BlackSpirits/UserScripts-UserStyles/issues).
- Want to improve a script or add a new one? Read the [Contributing Guide](./CONTRIBUTING.md) and send a pull request.

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-support-the-project"></a>
<a id="support"></a>
## <sub><img src="./assets/icons/support.svg" alt="" width="22" /></sub> Support the project

If this saves you time or makes your browsing better, a coffee is always appreciated.

<p align="center">
  <a href="https://donate.stripe.com/00w14peB0gBx1tBeOz3Nm00" rel="noopener noreferrer"><img src="./assets/buttons/stripe.svg" alt="Stripe" height="38" /></a>
  <a href="https://www.paypal.com/paypalme/filipemota" rel="noopener noreferrer"><img src="./assets/buttons/paypal.svg" alt="PayPal" height="38" /></a>
  <a href="https://ko-fi.com/blackspirits" rel="noopener noreferrer"><img src="./assets/buttons/kofi.svg" alt="Ko-fi" height="38" /></a>
  <a href="https://buymeacoffee.com/blackspirits28" rel="noopener noreferrer"><img src="./assets/buttons/buy-me-a-coffee.svg" alt="Buy Me a Coffee" height="38" /></a>
  <a href="mailto:blackspirits@gmail.com" rel="noopener noreferrer"><img src="./assets/buttons/email.svg" alt="Email" height="38" /></a>
</p>

<img src="./assets/divider.svg" alt="" aria-hidden="true" width="100%">

<a id="-license"></a>
<a id="license"></a>
## <sub><img src="./assets/icons/about.svg" alt="" width="22" /></sub> License

Released under the [MIT License](./LICENSE).  
© 2025–2026 [BlackSpirits](https://github.com/BlackSpirits).

<p align="right"><a href="#top">↑ Back to top</a></p>
