---
id: 000-001-lsp-for-mapcss
title: Create LSP server for MapCSS
createdAt: 2026-11-17
description: Create Language Syntax Protocol server for MapCSS
---

## Context

[MapCSS](https://wiki.openstreetmap.org/wiki/MapCSS) is language similar to CSS that is intended to provide unified way to style maps derived from [OpenStreetMap](https://www.openstreetmap.org/).

Some of the notable tools that support MapCSS are:
- [JOSM](https://josm.openstreetmap.de/) - editor for OSM
- [overpass turbo](https://overpass-turbo.eu/) - data mining tool

Currently (2026-11-17), there is only one tool that provides support for editing MapCSS files. [MapCSS Syntax Highlighter](https://marketplace.visualstudio.com/items?itemName=whammo.mapcss-syntax) extension for Visual Studio Code. The extension provides only syntax highlighting via TextMate-like grammars, it does not any other nice to have features like autocompletion and refactoring.

Language Syntax Protocol is a protocol that defines communication between editor/IDE and LSP server. It includes syntax highlighting, autocompletion and much more. When the protocol is employed, language processing and more is done by the LSP server instead of IDE.

## The Idea

- Create LSP server for MapCSS
- Add support for MapCSS variants
  - JOSM base: https://josm.openstreetmap.de/wiki/Help/Styles/MapCSSImplementation
  - JOSM validator: https://josm.openstreetmap.de/wiki/Help/Validator/MapCSSTagChecker

## Sources

- WIKIPEDIA CONTRIBUTORS. *Language Server Protocol*. 2026-10-24. In: Wikipedia. Available at: https://en.wikipedia.org/w/index.php?title=Language_Server_Protocol&oldid=1381801644 \[accessed 2026-11-17]
- OPENSTREETMAP WIKI CONTRIBUTORS. *MapCSS*. 2024-03-30. In: OpenStreetMap Wiki. Available at: https://wiki.openstreetmap.org/w/index.php?title=MapCSS&oldid=2714333 \[accessed 2026-11-17]
