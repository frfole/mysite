---
id: 000-002-feed-for-data-gov-cz
title: RSS feed for data.gov.cz
createdAt: 2026-11-17
description: Create RSS feed for new, changed and removed datasets in National Catalogue of Open Data.
---

## Context

Law [106/1999 Sb.](https://e-sbirka.gov.cz/sb/1999/106/2025-08-19) introduced Národní katalog otevřených dat, which is a registry of open data of all required subjects.

Currently (2026-11-17), it does not provide list of changes to the catalogue, only list of datasets (available at https://data.gov.cz/datov%C3%A1-sada?iri=https%3A%2F%2Fdata.gov.cz%2Fzdroj%2Fdatov%C3%A9-sady%2F17651921%2F464176b975928a3102369abead2a335e).

## Idea

Periodically pull list of datasets and find new, changed and removed datasets. The diff could be published using rss feed.

## Use Cases

- Discover new datasets for:
  - OpenStreetMap mapping
