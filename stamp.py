#!/usr/bin/env python3
"""Rewrite the ?v=<hash> cache stamps in index.html.

GitHub Pages caches .css/.js for about ten minutes, so a changed file keeps serving the old
copy to anyone who already has it. Each local asset reference carries a short content hash;
run this before every push so the URLs change whenever the files do.

    python3 stamp.py
"""
import hashlib
import re

ASSETS = ["styles.css", "intro.css", "content.js", "app.js", "intro.js"]


def digest(name):
    with open(name, "rb") as fh:
        return hashlib.md5(fh.read()).hexdigest()[:8]


def main():
    with open("index.html", encoding="utf-8") as fh:
        html = fh.read()
    for asset in ASSETS:
        stamp = digest(asset)
        html = re.sub(
            r'(["\'])%s(?:\?v=[0-9a-f]+)?(["\'])' % re.escape(asset),
            r"\g<1>%s?v=%s\g<2>" % (asset, stamp),
            html,
        )
        print("%-12s v=%s" % (asset, stamp))
    with open("index.html", "w", encoding="utf-8") as fh:
        fh.write(html)


if __name__ == "__main__":
    main()
