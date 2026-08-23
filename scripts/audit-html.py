#!/usr/bin/env python3
"""Auditoria sem dependências para os contratos HTML do Framework Premium."""
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
import sys

class Auditor(HTMLParser):
    def __init__(self):
        super().__init__(); self.headings=[]; self.images=[]; self.ids=[]; self.invalid_links=[]
    def handle_starttag(self, tag, attrs):
        attributes=dict(attrs)
        if tag in {"h1","h2","h3","h4","h5","h6"}: self.headings.append(tag)
        if tag == "img": self.images.append(attributes)
        if "id" in attributes: self.ids.append(attributes["id"])
        if tag == "a" and attributes.get("href") == "#" and "data-link" not in attributes and "portfolio-card__link" not in attributes.get("class", ""):
            self.invalid_links.append(self.getpos()[0])

document=Path(__file__).resolve().parents[1] / "index.html"
auditor=Auditor(); auditor.feed(document.read_text(encoding="utf-8")); errors=[]
if auditor.headings.count("h1") != 1: errors.append("A página deve possuir exatamente um h1.")
if any("alt" not in image for image in auditor.images): errors.append("Toda imagem deve possuir atributo alt.")
if any("width" not in image or "height" not in image for image in auditor.images): errors.append("Toda imagem deve declarar width e height.")
if duplicates := [value for value,count in Counter(auditor.ids).items() if count > 1]: errors.append(f"IDs duplicados: {', '.join(duplicates)}.")
if auditor.invalid_links: errors.append(f"Links com href='#' nas linhas: {', '.join(map(str, auditor.invalid_links))}.")
if errors:
    print("AUDITORIA REPROVADA"); print("\n".join(f"- {error}" for error in errors)); sys.exit(1)
print("AUDITORIA APROVADA: headings, imagens, IDs e links verificados.")
