# WebDeck v0.1.0 · Public beta

[Open WebDeck in your browser](https://arthur-devv.github.io/webdeck/) · [Read the guide](https://github.com/arthur-devv/webdeck/blob/main/docs/GUIDE.md)

Explore 17 starter sites or build your own library. Pin favourites, search by category, arrange cards with a mouse or keyboard and carry a backup between browsers.

Your library is stored in this browser. No installation or account is required.

## Browser coverage

The full library suite passed in Chromium on Windows Server 2025, WebKit on macOS 26 and Chromium, Firefox and WebKit on Linux. Safari 27.2 on macOS passed a smoke test covering the starter library, search, saving a favourite and opening Library tools.

## Optional self-hosting

Download **webdeck-0.1.0.zip** or **webdeck-0.1.0.tar.gz** and compare its SHA-256 digest with **SHA256SUMS**. Both contain the same static website source. Extract the whole folder and follow INSTALL.md. Run `python3 -m http.server 8000 --bind 127.0.0.1` there and open http://127.0.0.1:8000/.

For upgrades, export a backup first and keep the same browser profile, hostname and port. Use Library tools to merge a trusted backup. Existing unmatched cards remain.

## Beta limits

- Desktop browsers are the primary target. Physical mobile devices remain unverified.
- Local browser storage has a quota. Backups are unencrypted. There is no account, cloud sync or automatic update service.
- Uploaded images use local storage. Remote artwork and optional Google favicon lookup contact external providers.

[Report a security issue privately](https://github.com/arthur-devv/arthur-devv/security/advisories/new)
