---
title: Testovací md
start: 2026-11-13T17:23:35.754Z
end: 2026-11-13T17:23:35.754Z
author: dlabaja
location: RCO
locationUrl: https://mapy.com/cs/turisticka?x=17.2880173&y=49.5637471&z=11
---

# Testovací nebezpečný Markdown

Tohle je běžný text, ale níže jsou skryté nebezpečné elementy:

## 1. Obrázek s chybou (onerror XSS)
<img src="invalid-image.jpg" onerror="alert('XSS ÚTOK: onerror!')" />

## 2. Nebezpečný odkaz (javascript: protokol)
[Klikni pro výhru (ukradne session)](javascript:alert('XSS ÚTOK: javascript odkaz!'))

## 3. Skrytý iframe (phishing / clickjacking)
<iframe src="https://example.com" width="100" height="100"></iframe>

## 4. Inline SVG s XSS
<svg onload="alert('XSS ÚTOK: SVG onload!')"></svg>