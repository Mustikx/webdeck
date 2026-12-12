<p align="center">
  <img src="webdeck-logo-transparent.png" width="80" height="80" alt="WebDeck logo">
</p>

<h1 align="center">WebDeck</h1>

<p align="center">A Steam-inspired library for the websites you use every day.</p>

<p align="center">
  <strong><a href="#installation">Download and install</a></strong> ·
  <a href="docs/GUIDE.md">Docs</a> ·
  <a href="https://github.com/arthur-devv/webdeck-launcher/issues/new">Report an issue</a>
</p>

![WebDeck with pinned favourites above the full website library](docs/images/library.png)

Put your watchlists, development tools and favourite sites on one shelf. Open a card in a new tab, then come back to the same collection in this browser. No account or build step is required.

## Features

- **Find a site.** Filter by category or search names, categories and descriptions.
- **Pin favourites.** Keep the first five above the grid and see the rest under Favourites.
- **Arrange the shelf.** Drag cards, move them with arrow keys or sort by name, category or favourite status.
- **Customise a card.** Pick an accent colour, upload an icon or add wide artwork.
- **Take a backup.** Export your cards and view preferences to JSON and merge them in another browser.

## Installation

**v0.1.0 public beta** · Static web app for modern browsers.

[Download ZIP](https://github.com/arthur-devv/webdeck-launcher/releases/download/v0.1.0/webdeck-0.1.0.zip) · [Download TAR.GZ](https://github.com/arthur-devv/webdeck-launcher/releases/download/v0.1.0/webdeck-0.1.0.tar.gz) · [SHA-256 checksums](https://github.com/arthur-devv/webdeck-launcher/releases/download/v0.1.0/SHA256SUMS)

Both archives contain the same files. [Verify the archive](INSTALL.md#verify-a-download), extract it and run this command in the folder containing `index.html` with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows use `py -3` in place of `python3`. Open [WebDeck](http://127.0.0.1:8000/) and bookmark that exact address. A static host also works. [Installation and updates](INSTALL.md) covers changing versions and moving a library.

## Getting started

1. Choose **Add website** or try one of the 17 starter cards.
2. Star a card to pin it. Use its three-dot menu to edit, move or delete it.
3. Press **/** to search. Press **Esc** to leave the field, then **1–9** to launch a visible result.
4. Open **Library tools → Export backup** before clearing site data or changing browsers.

<details>
<summary>See Library tools</summary>

![Export and merge controls in Library tools](docs/images/backup.png)

</details>

## Documentation

[User guide](docs/GUIDE.md) · [Installation](INSTALL.md) · [Changes](CHANGELOG.md) · [Roadmap](ROADMAP.md) · [Security](SECURITY.md)

## Contributing

[Contributing](CONTRIBUTING.md) explains the code layout, test suite and beginner tasks. Pick a [good first issue](https://github.com/arthur-devv/webdeck-launcher/issues?q=is%3Aopen+label%3A%22good+first+issue%22) or join [Discussions](https://github.com/arthur-devv/webdeck-launcher/discussions). Keep personal backups private.

## Licence, artwork and branding

Original WebDeck material is available under the [MIT licence](LICENSE). See [credits](THIRD_PARTY.md) for font terms and artwork details. WebDeck is independent of Valve and the services shown.
