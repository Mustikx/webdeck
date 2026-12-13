"""Build portable static archives from an explicit list, with stable timestamps."""
import gzip
import hashlib
import io
import json
from pathlib import Path
import tarfile
import zipfile

root = Path(__file__).resolve().parents[1]
dist = root / "dist"
dist.mkdir(exist_ok=True)
name = "webdeck-" + json.loads((root / "package.json").read_text())["version"]
files = [
    "index.html", "script.js", "style.css", "site.webmanifest", "sw.js",
    "webdeck-logo-transparent.png", "webdeck-transparent-16.png",
    "webdeck-transparent-32.png", "webdeck-transparent-touch.png",
    "webdeck-transparent.ico", "fonts/LICENSE", "fonts/manrope-latin-wght-normal.woff2",
    "THIRD_PARTY.md", "INSTALL.md", "SECURITY.md", "CHANGELOG.md",
]
files.append("LICENSE")
files.extend(f"icons/{name}.svg" for name in (
    "anilist backloggd calendar canva chatgpt claude drive figma github "
    "gmail letterboxd linkedin notion reddit spotify vscode youtube"
).split())

archives = [dist / (name + suffix) for suffix in (".zip", ".tar.gz")]
with (
    zipfile.ZipFile(archives[0], "w") as z,
    archives[1].open("wb") as output,
    gzip.GzipFile(filename="", mode="wb", fileobj=output, mtime=0) as gz,
    tarfile.open(fileobj=gz, mode="w") as tar,
):
    for file in sorted(files):
        data = (root / file).read_bytes()
        entry = name + "/" + file
        info = zipfile.ZipInfo(entry)
        info.create_system = 3
        info.external_attr = 0o100644 << 16
        z.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED)
        member = tarfile.TarInfo(entry)
        member.size = len(data)
        tar.addfile(member, io.BytesIO(data))

with (dist / "SHA256SUMS").open("w", encoding="ascii", newline="\n") as sums:
    for archive in archives:
        print(hashlib.sha256(archive.read_bytes()).hexdigest(), archive.name, sep="  ", file=sums)
