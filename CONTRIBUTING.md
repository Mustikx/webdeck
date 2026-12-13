# Contributing to WebDeck

Feedback and synthetic test cases are welcome. Submit only work you can share under the [MIT licence](LICENSE). Provide authorship and licence details for artwork. Do not include third-party logos or personal data.

## Local development

Follow [Local hosting](INSTALL.md#run) in a checkout. Edit the files and refresh. The DOM and dialogs live in index.html, presentation in style.css and starter data, local storage, rendering and event handlers in script.js. Keep the v3 storage key compatible. Use a fresh browser profile for starter data changes.

For automated tests use Node.js 20+ and npm. Run `npm ci`, `npx playwright install chromium firefox` and `npm test`. Tests start a temporary loopback server under a subdirectory and use disposable profiles. tests/logos.cjs serves fake websites on other loopback ports to cover logo lookup, custom logos, fallbacks and the offline cache without contacting real services. Set `SCREENSHOTS=1` to refresh the two README images from Chromium. The suite keeps logo lookups offline, so those images show the built-in illustrations. Run `python3 scripts/package.py` with Python 3.10+ to build both archives and SHA256SUMS in dist. Set WEBDECK_ROOT to the extracted directory when running npm test to exercise a package.

For platform checks, the manually triggered Packaged browser checks workflow runs the extracted ZIP on Windows and macOS. For WebKit locally, install it with `npx playwright install webkit` and set `ENGINE=webkit` when running npm test. The separate Safari smoke test requires macOS with Safari automation enabled.

## Website deployment

The WebDeck website workflow is manual. Leave **publish** unchecked to test and stage a Pages artifact without deploying. To deploy an approved version, configure Pages with GitHub Actions as the source, then run that workflow on the public main branch with **publish** checked. It tests the same static files included in the self-hosting archives. Node and Python are build and test tools only.

## Good first issues

1. **Cover sidebar counts.** Add checks for zero, one and two cards in tests/library.cjs. Verify “1 website” and the plural form in both the sidebar and library heading.
2. **Document browser zoom.** Test 200% zoom in a fresh desktop profile. Record browser version, viewport, how to reach categories and whether save and cancel remain visible. Add a short guide note or a minimal bug report if a control is unreachable.
3. **Test the fifth pin boundary.** Star two more starter cards. Assert five pinned cards and six results in the Favourites category. Unstar one pinned card and verify the next favourite appears.

Discuss broad changes first. Keep each pull request focused, explain how to reproduce the original behaviour and include the tests you ran. Use example.com in fixtures. Report security concerns [privately](SECURITY.md).
