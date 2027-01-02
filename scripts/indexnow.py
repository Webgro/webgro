#!/usr/bin/env python3
"""Tell IndexNow (Bing, and through it Copilot and ChatGPT search, plus Yandex and others) which pages changed.

  python3 scripts/indexnow.py https://webgro.co.uk/the-gro/some-article [more URLs]
  python3 scripts/indexnow.py --sitemap        # every URL in the live sitemap, after a big change

The key is public by design: IndexNow checks it at https://webgro.co.uk/<key>.txt.
If Python can't verify certificates on this Mac, run it with SSL_CERT_FILE=/etc/ssl/cert.pem.
Row W2-6 in the Webgro SEO plan.
"""
import json
import re
import sys
import urllib.request

HOST = "webgro.co.uk"
KEY = "20957a41e70d5c2d64f898f92c3ec134"  # also public/20957a41e70d5c2d64f898f92c3ec134.txt


def sitemap_urls():
    with urllib.request.urlopen(f"https://{HOST}/sitemap.xml", timeout=30) as r:
        return re.findall(r"<loc>(.*?)</loc>", r.read().decode())


def submit(urls):
    urls = [u for u in urls if u.startswith(f"https://{HOST}/") or u == f"https://{HOST}"]
    if not urls:
        print("IndexNow: no webgro.co.uk URLs given")
        return 0
    body = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"content-type": "application/json; charset=utf-8"})
    with urllib.request.urlopen(req, timeout=30) as r:
        print(f"IndexNow: {len(urls)} URLs submitted, status {r.status}")
        return r.status


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    submit(sitemap_urls() if args == ["--sitemap"] else args)
