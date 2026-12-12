# Security

## Reporting privately

Use [Report a vulnerability on the maintainer’s profile repository](https://github.com/arthur-devv/arthur-devv/security/advisories/new). Sign in to GitHub and start the title with **[WebDeck]**. This private form is intentionally hosted on the profile repository. Include the affected version, browser, impact and minimal steps with fictional data. Do not post details in public issues or Discussions. Never attach your real library, tokens or signed URLs.

## Scope and data

The current beta is the security maintenance target. There is no automatic updater.

Use a dedicated origin. Pages on the same origin share browser storage, including across different paths. Backups are plain JSON with URLs, timestamps, preferences and potentially embedded images. Avoid saving secret links. Import only trusted files. A merge can change destinations and load remote images. Check the destination before opening a card.

The starter deck uses local assets. User-supplied image URLs contact external servers. Optional favicon lookup sends the site's origin to Google. Existing libraries and backups may already contain Google lookup URLs. Clearing site data removes local edits.
