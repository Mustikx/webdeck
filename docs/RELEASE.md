# WebDeck v0.2.0 · Website logos

[Open WebDeck in your browser](https://arthur-devv.github.io/webdeck/) · [Read the guide](https://github.com/arthur-devv/webdeck/blob/main/docs/GUIDE.md)

Cards now show each website’s real logo. WebDeck looks for the site’s own high-resolution app icon, falls back to its favicon and keeps the built-in illustration when no logo is available.

## What’s new

- **Real logos.** Each card loads its logo from the website itself, without a referrer. No logos are bundled and no third-party service is required.
- **Choose a logo.** The editor’s new Logo section offers the automatic website logo, a custom upload or URL, a list of the icons a site provides, or the built-in icon.
- **Graceful fallbacks.** Missing, broken and unreachable logos fall back to the illustration or an initial. A logo that stops loading is looked up again.
- **Offline.** Lookups are cached in the browser, and a service worker keeps the app and the logos you have seen available offline.
- **Your choice.** Library tools can turn website logos off or refresh them.

Existing libraries, custom icons, settings and backups carry over unchanged.

## Privacy

With website logos on (the default), each card contacts its own website, or the icon host that service uses, to fetch its logo. Turn **Website logos** off in Library tools to keep the deck fully local. The optional Google lookup in Find logos shares the site origin with Google.

## Browser coverage

The full library and logo suites passed in Chromium and Firefox on Linux.

## Optional self-hosting

Download **webdeck-0.2.0.zip** or **webdeck-0.2.0.tar.gz** and compare its SHA-256 digest with **SHA256SUMS**. Both contain the same static website source. Extract the whole folder and follow INSTALL.md. Run `python3 -m http.server 8000 --bind 127.0.0.1` there and open http://127.0.0.1:8000/.

For upgrades, export a backup first and keep the same browser profile, hostname and port.

## Beta limits

- Desktop browsers are the primary target. Physical mobile devices remain unverified.
- Local browser storage has a quota. Backups are unencrypted. There is no account, cloud sync or automatic update service.
- Some sites only publish small favicons at standard locations. Use **Custom** in the editor to choose a sharper logo.

[Report a security issue privately](https://github.com/arthur-devv/arthur-devv/security/advisories/new)
