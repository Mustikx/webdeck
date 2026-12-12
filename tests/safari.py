"""Smoke test Apple's Safari via the local W3C WebDriver endpoint on macOS."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import subprocess
import sys
from threading import Thread
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


def command(path, data=None, method=None):
    request = Request("http://127.0.0.1:4444" + path,
                      data=json.dumps(data).encode() if data is not None else None,
                      headers={"Content-Type": "application/json"}, method=method)
    try:
        with urlopen(request, timeout=30) as response:
            return json.load(response)["value"]
    except HTTPError as error:
        raise RuntimeError(error.read().decode()) from error


def smoke():
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler,
                                                    directory=sys.argv[1])) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        for _ in range(30):
            try:
                command("/status")
                break
            except URLError:
                time.sleep(0.5)
        session = command("/session", {"capabilities": {"alwaysMatch": {"browserName": "safari"}}})
        print("Safari", session["capabilities"]["browserVersion"])
        base = "/session/" + session["sessionId"]
        try:
            command(base + "/url", {"url": f"http://127.0.0.1:{server.server_port}/"})
            result = command(base + "/execute/sync", {"args": [], "script": """
                const count = () => document.querySelectorAll('#websiteGrid article').length;
                const total = count();
                const search = document.querySelector('#searchInput');
                search.value = 'AniList';
                search.dispatchEvent(new Event('input'));
                const filtered = count();
                document.querySelector('#websiteGrid .card-star').click();
                const stored = JSON.parse(localStorage.getItem('webdeck-library-v3'));
                document.querySelector('#libraryToolsButton').click();
                return [total, filtered, stored.find(x => x.id === 'anilist').favorite,
                        document.querySelector('#toolsDialog').open];
            """})
            if result != [17, 1, True, True]:
                raise RuntimeError(result)
            print("Safari starter cards, search, saved favourite and tools dialog passed")
        finally:
            command(base, method="DELETE")
            server.shutdown()


if __name__ == "__main__":
    driver = subprocess.Popen(["safaridriver", "-p", "4444"])
    try:
        smoke()
    finally:
        driver.terminate()
        driver.wait(timeout=10)
