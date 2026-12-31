# VeriBulletin Open Source Catalog & Benchmarks

Public source catalog, parser-conformance benchmarks, and OPML feed directory for [VeriBulletin](https://veribulletin.com/) ([live benchmarks page](https://veribulletin.com/benchmarks)).

VeriBulletin monitors **20 English-only public regulatory, safety, infrastructure, environmental, and open-science bulletin channels** across **97 official government, standards, and open-science upstream sources**, publishing structured RSS 2.0, Atom 1.0, JSON Feed 1.1, and iCalendar (`.ics`) endpoints.

## Contents

- `benchmarks/benchmarks-ci.json` — Machine-readable catalog of all 20 portals, 97 upstream sources, polling cadences, and parser conformance checks.
- `feeds/veribulletin-feeds.opml` — OPML 2.0 subscription bundle for all 20 bulletin channels.
- `SPEC.md` — Endpoint, feed format, and upstream licensing specification.
- `scripts/validate.mjs` — Zero-dependency Node.js validator for the public manifest and OPML catalog.

## Channels

| ID | Channel | Cluster | Cadence | Upstream Sources |
|---|---|---|---|---|
| `1-01` | [Home Medical Device Recalls](https://devicerecalls.veribulletin.com/) | A | `daily` | 4 |
| `1-02` | [Pool & Splash Pad Safety](https://poolsafety.veribulletin.com/) | A | `daily` | 6 |
| `1-03` | [Compounding Pharmacy](https://compounding.veribulletin.com/) | A | `daily` | 6 |
| `1-04` | [UK PRoW Closures](https://ukprow.veribulletin.com/) | A | `daily` | 5 |
| `1-05` | [ParkWater](https://parkwater.veribulletin.com/) | A | `daily` | 7 |
| `1-06` | [Greenways & Bike Trail Detours](https://greenways.veribulletin.com/) | A | `daily` | 7 |
| `1-07` | [Retracted Open Datasets](https://retracteddata.veribulletin.com/) | A | `daily` | 5 |
| `1-08` | [ANSI Standards Action](https://standards.veribulletin.com/) | B | `weekly` | 4 |
| `1-09` | [Strict-CC0 3D Scans](https://cc0-3d.veribulletin.com/) | B | `weekly` | 4 |
| `1-10` | [Frost Laws](https://frostlaws.veribulletin.com/) | B | `daily` | 6 |
| `1-11` | [Australia Trades AMR](https://au-trades.veribulletin.com/) | B | `weekly` | 7 |
| `1-12` | [UK MCA M-Notices](https://mca-notices.veribulletin.com/) | B | `daily` | 3 |
| `1-13` | [ROCm GFX Matrix](https://rocm-matrix.veribulletin.com/) | B | `daily` | 4 |
| `1-14` | [Board Game Errata](https://bg-errata.veribulletin.com/) | B | `daily` | 4 |
| `1-15` | [Dark Sky & LED Skyglow](https://darksky.veribulletin.com/) | C | `weekly` | 3 |
| `1-16` | [Apostille & e-Apostille](https://apostille.veribulletin.com/) | C | `daily` | 5 |
| `1-17` | [Accessible Live Arts & Museums](https://accessiblearts.veribulletin.com/) | C | `daily` | 6 |
| `1-18` | [Clean-Heat Subsidies](https://heatrebates.veribulletin.com/) | C | `daily` | 5 |
| `1-19` | [Spray Window & Cutoffs](https://spraywindow.veribulletin.com/) | C | `2h` | 2 |
| `1-20` | [UK River Low-Flow & S57](https://lowflow.veribulletin.com/) | C | `2h` | 4 |

## Run Standalone Validation

```bash
node scripts/validate.mjs
```

## Live Reference

- Directory: https://veribulletin.com/
- Benchmarks & source inventory: https://veribulletin.com/benchmarks
- Machine-readable manifest: https://veribulletin.com/benchmarks.json
- OPML feed bundle: https://veribulletin.com/feeds.opml
- OpenAPI 3.1 catalog & APIs.json (v0.26, all 20 channels): https://veribulletin.com/apis.json | https://veribulletin.com/openapi.json
- Agent discovery (A2A v0.3.0 / AOD v0.1 / AGENTS.md): https://veribulletin.com/.well-known/agent-card.json | https://veribulletin.com/.well-known/api-onboarding | https://veribulletin.com/AGENTS.md

## External Verification & Entity Anchors

- **Zenodo Archival DOI**: https://doi.org/10.5281/zenodo.25624391
- **APIs.io Provider Profile**: https://apis.io/providers/veribulletin-com/
- **SaaSHub Profile**: https://www.saashub.com/veribulletin
- **Postman Public API Network (20 APIs / 108 keyless GET requests)**: https://www.postman.com/punnk-1379198/veribulletin-public-records-compliance-apis/collection/pv7rrek/veribulletin-20-public-records-compliance-apis
