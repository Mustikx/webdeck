# Changelog

## 0.2.0 · Website logos

- Cards show each website’s own logo, preferring high-resolution app icons over small favicons. Logos load from the website without a referrer and nothing is bundled.
- Added a Logo section to the editor: automatic website logo, a custom upload or URL, a list of the logos a site offers, or the built-in icon.
- Missing, broken and unreachable logos fall back to the built-in illustration or an initial. A logo that stops loading is looked up again.
- Lookups are cached in the browser and a service worker keeps the app and its logos available offline.
- Library tools can turn website logos off or refresh them. Existing cards, custom icons and backups are unchanged.

## 0.1.0 · Public beta

- First packaged version of the 17-site library with search, favourites, categories, four sort modes, compact view, drag and keyboard ordering, custom artwork and JSON backups.
- Made the greeting generic, added first-use guidance and fixed installation under a subdirectory.
- Preserved empty libraries and existing v3 edits. Failed saves roll back. Unreadable libraries open read-only.
- Validated saved and imported destinations, kept shortcut numbers on the main grid and corrected menu positioning.
- Bundled Manrope and made external favicon lookup optional for new cards.
- Replaced service logos with original illustrations and kept earlier local icon paths compatible.
