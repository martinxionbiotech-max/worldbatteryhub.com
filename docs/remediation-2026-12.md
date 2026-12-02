# World Battery Hub — Remediation Log

**Date:** 2026-12-02  
**Scope:** `worldbatteryhub.com` main site, 217 built pages.  
**Baseline:** `docs/audit-2026-12-content.md` (content score 43.3/100).

## What changed

### 1. Product template: remove the laboratory/reagent FAQ

`src/pages/lead-acid/products/[product].astro`

- Removed the visible FAQ block containing:
  - `for human use`
  - `laboratory research only`
  - `HPLC chromatogram`
  - `COA` / `MS confirmation`
- Removed the corresponding `FAQPage` JSON-LD.
- The site itself never contained peptide content; the problem was a laboratory/reagent-style template residue on 35 battery product pages.

### 2. Product template: remove fabricated price and stock claim

- Removed `priceUsd = 30 + capacity × 0.6`.
- Removed `Indicative price` from product pages.
- Removed the unsupported `Offer.price` and `availability: InStock` from Product JSON-LD.
- Product pages now point to `Request a quote`, matching `/contact/`.

### 3. Product pages: specific editorial notes

Added `src/data/product-notes.ts` with 35 SKU-specific fitment/substitution notes. The notes use only data already present in `products.json` (capacity, CCA, dimensions, chemistry, applications, equivalents) and clearly flag that fitment must be confirmed.

Product pages now render:

- **Fitment and substitution** — unique note per SKU
- The generic `Our Read` block has been removed.

### 4. Metadata

`src/layouts/BaseLayout.astro`

- Brand suffix is added only when the total title stays within 60 characters.
- Overlong titles are capped at a word boundary at 60 characters.
- Descriptions are capped at 155 characters at a sentence/word boundary.
- Added `src/data/description-overrides.ts` for 26 short editorial descriptions.
- Product descriptions are generated from the product's own name, category, capacity, CCA, and applications, then fit to 140–155 characters.

### 5. Short titles

- `/about/`: `About World Battery Hub — Method & Disclosure`
- `/contact/`: `Contact World Battery Hub — RFQ & Corrections`

## Before → after

| Metric | Baseline | After |
|---|---:|---:|
| HTML pages | 217 | **217** |
| title >60 | 177 | **0** |
| title <30 | 2 | **0** |
| description outside 140–155 | 111 | **0** |
| description <140 | 11 | **0** |
| product pages with lab/reagent FAQ | 35 | **0** |
| `HPLC chromatogram` occurrences | 35 pages | **0** |
| `laboratory research only` occurrences | 35 pages | **0** |
| `Indicative price` pages | 35 | **0** |
| product Product JSON-LD with `price` | 35 | **0** |
| product pairs >0.5 (body `<main>`) | 514 | **1**（0.501） |
| highest product pair | 0.867 | **0.501** |
| FAQPage pages | 172 | **137** |
| orphan pages | 0 | **0** |
| broken internal links | 0 | **0** |
| duplicate title / description / canonical | 0 / 0 / 0 | **0 / 0 / 0** |
| H1 != 1 | 0 | **0** |
| noindex | 0 | **0** |

> The 35 product FAQ pages no longer emit `FAQPage` until the owner supplies
> battery-specific questions and verified answers. That is intentional: a missing
> FAQ is better than a wrong answer in structured data.

## Still open

### Owner input required

1. Replace `/contact/` placeholder addresses with working inboxes.
2. Confirm whether the operator's legal address, registration number, and phone may be published, or publish a clear verification path.
3. Confirm which product claims (ISO 9001, warranty, MOQ, lead time, fitment) are approved and what source documents support them.
4. Confirm whether the Powsea OEM catalogue may be presented under the current commercial-section wording.

### Not changed in this pass

- 595 product pairs still exceed 0.12 on the body 5-gram measure because the
  product pages share a specification/table/CTA skeleton. The **high-duplicate**
  band (>0.5) is now 1 pair at 0.501, and the maximum is 0.501. Further reduction requires either
  more unique per-SKU prose or merging genuinely identical variants.
- Real external citations are still almost absent (the baseline found one external
  link across the site). Do not invent sources; add official standards/manufacturer
  documents page by page.
- Eight hub pages remain thin (for example `/technology/` 217 words and
  `/market/` 236 words). They need decision-entry content, not 1,800-word padding.
- Editorial stance is still concentrated in lead-acid; the 19 repeated
  `My view as an editor...` lines are not counted as independent stance.
- `llms.txt` remains markdown-first; it lists the 217 `.md` sidecars, not the 217
  canonical HTML URLs. Decide and document the intended AIO contract.

## Verification

```bash
cd /home/ubuntu/work/worldbatteryhub.com
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```

Expected current result:

```text
html pages: 217
title out of range: 0
description out of range: 0
h1 != 1: 0
noindex: 0
orphan pages: 0
broken internal links: 0
```
