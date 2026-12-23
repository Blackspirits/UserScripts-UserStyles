# Changelog

All notable changes to this project are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## Subtitle Downloaders (16 services)

### v1.0.0
- Initial public release for Apple TV, Crunchyroll, Disney+, Filmin, HBO Max, iQIYI, KOCOWA+, OPTO, Prime Video, Rakuten TV, RTP Play, SkyShowtime, TVI Player, Viki, WeTV and Youku
- Same menu and settings as the Netflix script: default languages, SRT, the original file or both, file names with episode title and service tag (a colon in a title becomes ` - `), colours in SRT, furigana in SRT and a menu in 13 languages
- "WebVTT" format where the service delivers TTML or ASS (Prime Video, Crunchyroll, Youku)
- Season and whole-series batches in one ZIP, with pause and resume; episodes without subtitles are listed in `NO SUBTITLES.txt`, as are episodes whose listed subtitle file is missing on the service
- A batch stops at once, with the reason, on an episode the account cannot watch (Youku and iQIYI VIP episodes); the ZIP done so far can be saved
- Warns when a service changes something the script depends on, with an exportable diagnostic

---

## Netflix — Subtitle Downloader

### v1.2.1
- New format "WebVTT": always saves a `.vtt` file, converting the TTML when Netflix delivers nothing else
- Fixed: Japanese furigana lost its brackets in SRT files converted from TTML (`親父おやじ` instead of `親父(おやじ)`); SRT files now carry the same text whether Netflix delivers WebVTT or TTML
- New setting "Furigana in SRT", on by default; turn it off to leave the readings out. The original WebVTT/TTML file is never changed
- The script is now built from the core shared with the other BlackSpirits subtitle downloaders; settings are kept
- The language-code column in the menu widens to fit longer codes such as `zh-Hant` instead of cutting them
- Fixed: a subtitle line that ends when it starts no longer makes the whole track fail; the line is left out
- The menu follows the page language when a site sets it only after the menu appears
- Fixed: the menu stayed on screen after leaving the player
- File names: a colon in a title becomes ` - ` instead of `_` (`Title - Part.S01E01.srt`)

### v1.0.1
- Initial public release
- Downloads Netflix subtitles as SRT, original WebVTT/TTML, or both
- Lists the available text subtitle tracks, including those whose download addresses Netflix only provides on request
- Default languages ticked automatically on every title
- Season and whole-series batches in one ZIP, with pause, resume and automatic retry when Netflix stalls
- SRT keeps italics, bold, underline, colours and top positioning (`{\an8}`); white, the player default, is left out unless set otherwise
- Warns when Netflix changes something the script depends on, with an exportable diagnostic (no cookies, addresses or subtitle text)
- Menu in 13 languages

---

## Google — Secret Message

### v1.2.1
- Name in 7 languages and description in 13
- Clearer icon

### v1.2.0
- Per-type animated shape outlines: heart (love), star (friendship), hexagon (family), flower (parents), paw (pets), infinity (custom)
- Settings panel via Tampermonkey/Violentmonkey menu — no code editing required
- Multilingual suggestions for all 6 types inside the settings panel
- `alwaysShow` toggle — show card on every Google search regardless of keywords
- Photo shape selector — circle, square, rounded, portrait (independently for card and surprise page)
- Type/shape/language dropdown options translate live when language is changed
- 29 languages fully supported in UI strings and suggestions
- Replaces `google-love-message` (removed from repo)

### v1.1.0
- 6 built-in types: love, friendship, family, parents, pets, custom
- Per-type accent colour, icon, particles, and keyword sets
- 191 Google country domains
- Auto dark/light mode detection

### v1.0.0
- Initial release

---

## IMDb — Catppuccin Mocha Theme

### v3.0.1
- Rewritten on IMDb's own colour variables instead of its generated class names: 458 style rules become about 220, new and redesigned pages are covered, and a site update breaks less
- Every page now follows one set of colour roles, listed at the top of the file so they are easy to change
- Better contrast for secondary and hint text, placeholders, chips, buttons under the pointer and the Metacritic score
- Keyboard focus is visible in the search box and on its buttons
- Contribution pages (`contribute.imdb.com`) restyled: forms, tables, alerts by severity, rejected items and pagination
- Covers IMDb Scout Mod's dark reference view
- No longer hides rows that have other content next to an IMDbPro upsell
- Respects the system's high-contrast mode on the contribution pages

### v2.9
- Search box restyled; the note on AI review summaries and the "Track" button are readable again

### v2.8
- Minor palette refinements and selector updates

### v2.7
- Completed dark-mode coverage for Contribution & Help pages
- Improved metadata contrast

### v2.6
- Refined Full Credits layout
- Improved Filmography accordions

### v2.5
- Unified menu backgrounds
- Refined hover and focus states

### v2.0
- Major refresh with Catppuccin Mocha palette

---

## UserStyles.world — Catppuccin Theme

### v1.x
- Full support for Latte, Frappé, Macchiato, Mocha variants
- Unified cards, headers, and navigation styling

---

## IMDb — Ad & IMDbPro Cleaner

### v1.7.0
- Fixed: the production status in filmographies ("Post-production", "Released"…), the "Projects in development" heading and links inside reviews disappeared because they lead to IMDbPro; their text now stays, and a click no longer opens IMDbPro
- Closes the gaps left behind: the empty row under the credits, "Get more at IMDbPro", and the empty column next to "Featured today" on the home page and on "What to Watch"
- IMDbPro links are recognised by the site they open, so a link that only mentions `pro.imdb.com` in its address stays
- A row that mixes IMDbPro with text or other links keeps them: rows left empty lose their space instead of being hidden
- Off on `pro.imdb.com` and `help.imdb.com`, where those links are the page itself
- Name and description in Portuguese, Spanish and French
- More regression tests; the selector check no longer splits selectors at commas inside `:not()`

### v1.6.0
- Rewritten as a CSS-only cleaner: ad slots, sponsored labels and IMDbPro upsells are hidden, never removed from the page
- Fixes legitimate content disappearing: 1.5.0 could remove large page containers (full filmography, full credits, home page sections, sidebar lists/polls) because its text scan matched "IMDbPro"/"Sponsored" anywhere inside them
- Selectors are exact (`.slot_wrapper`, `.sponsored_label`, IMDbPro links and `*-proupsell` test IDs) instead of broad `[class*="sponsor"]`/text matching
- No longer patches `history.pushState`/`replaceState` or overrides `doWithAds`/`ad_utils`; no `MutationObserver` (CSS also applies to content loaded later)
- A row is hidden as a whole only when every link in it points to IMDbPro; rows that mix IMDbPro with other links keep their regular content
- Added regression tests (`npm test`, jsdom) covering preserved content, mixed rows and hidden promotions

### v1.5.0
- Replaced broad `querySelectorAll('a, button, span, div')` and `querySelectorAll('div, section, article, li')` with a lightweight `TreeWalker`-based scan
- Monkey-patched `history.pushState` and `history.replaceState` to dispatch a real `locationchange` event — replaced dead `pushstate`/`replacestate` listeners
- Bumped to v1.5.0

### v1.x
- Removes ads, IMDbPro upsell banners, and layout noise
- Safe-zone protection for credit accordions
- Throttled requestAnimationFrame for minimal performance impact

---

## Torrenting.com — Auto Posters

### v2.4.4
- Fixed: a link that performs an action (`/t/123/bookmark`, `details.php?id=123&thanks`…) could be requested as if it were the torrent's page. The address is now rebuilt from the torrent's ID
- On a torrent's own page, links to that same torrent no longer get a poster
- A poster address that is really a torrent's page is ignored
- A row reused for another torrent no longer keeps the old poster
- When a page fails to load, the poster is tried again (three attempts in all)
- Name in 7 languages and description in 13

### v2.1.0
- Added `Map`-based poster cache keyed by torrent ID — no re-fetch on repeated MutationObserver cycles
- `MutationObserver` callback now debounced (250 ms) instead of firing `run()` on every mutation
- Replaced generic `a.b` selector with explicit `a[href*="details.php?id="]` / `a[href*="torrent.php?id="]`
- Moved inline `td` styles to the injected `<style>` block

### v1.x
- Displays posters in torrent listings
- SVG placeholder for missing posters
- Lazy loading and async decoding
