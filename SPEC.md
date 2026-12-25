# VeriBulletin Public Catalog & Feed Specification

## Portal Endpoints

Every channel at `https://<slug>.veribulletin.com/` provides:

- `/` — Server-rendered bulletin directory with faceted search and canonical pagination (`?page=N`).
- `/item/<id>` — Server-rendered canonical record permalink with upstream source citation.
- `/feed.xml` — RSS 2.0 feed.
- `/atom.xml` — Atom 1.0 feed.
- `/feed.json` — JSON Feed 1.1.
- `/deadlines.ics` — iCalendar schedule (on deadline/comment-window portals).
- `/api/items` — Read-only JSON query endpoint.
- `/benchmarks` & `/benchmarks.json` — Per-portal source health and parser conformance manifest.
- `/llms.txt` & `/llms-full.txt` — Machine-readable channel summary for AI retrieval systems.

## Upstream Licensing

VeriBulletin indexes only publicly available government, regulatory, standards, and open-science publications and preserves source-level attribution and license identifiers (including US Public Domain, UK OGL v3.0, OGL Canada, CC BY 4.0, and CC0 1.0).
