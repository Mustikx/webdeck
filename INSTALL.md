# Self-hosting WebDeck

[Open WebDeck online](https://arthur-devv.github.io/webdeck/) to use the hosted version. The instructions below are for running your own copy.

The ZIP and tar.gz are interchangeable. Use a modern browser with JavaScript and local storage enabled. The app runs as static files. Python 3 is only a convenient local server. Node.js is only for development.

## Verify a download

Get the archive and SHA256SUMS from the same GitHub release. In that download directory run the command for your platform. Compare the complete digest for the matching filename. Stop if it differs.

| Platform | Command for the ZIP |
| --- | --- |
| Linux | `sha256sum webdeck-0.2.0.zip` |
| macOS | `shasum -a 256 webdeck-0.2.0.zip` |
| Windows PowerShell | `Get-FileHash .\webdeck-0.2.0.zip -Algorithm SHA256` |

For tar.gz, substitute its filename. Checksums detect damaged downloads. The archives are unsigned.

## Static hosting

Extract either archive and serve its contents with index.html at the root of the desired directory. Keep the fonts and icons folders alongside it. Use HTTPS, allow JavaScript and serve the manifest as application/manifest+json. A subdirectory works without path changes. All sites on the same origin can read that origin’s local storage, so choose an origin you trust.

## Run

1. Extract the whole archive. Open a terminal inside the extracted folder containing `index.html`.
2. Run `python3 -m http.server 8000 --bind 127.0.0.1` on Linux or macOS, or `py -3 -m http.server 8000 --bind 127.0.0.1` on Windows.
3. Visit [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Leave the terminal open while using the app. Stop with Ctrl+C and repeat the command next time.

Keep this address dedicated to WebDeck. If the port is busy, use another free port consistently. Opening the HTML file directly can give inconsistent storage. For hosting, serve only the extracted files on a trusted, dedicated HTTPS origin. The manifest supports subdirectories. Over HTTPS or on localhost a service worker keeps the app and its logos available offline. It fetches app files from the server first, so updates appear on the next load. There is no background updater.

## Update and recover

Export a backup from Library tools first. Stop the server, verify and extract the new archive to a separate folder, then start it on the same address and port. Reload the page. Keep the old folder until you have checked your cards. To roll back, stop the new server and restart the old one.

If the starter deck appears unexpectedly, check the browser profile, protocol, host and port first. In a new profile, Import & merge adds or updates cards and retains unmatched starters. It does not restore exact deletions or reorder existing cards. If storage is blocked or full, allow site data or use smaller images. Keep any existing backup before clearing data.

To remove a local copy, stop the server and remove the extracted folder. Browser site data remains until you clear it separately.
