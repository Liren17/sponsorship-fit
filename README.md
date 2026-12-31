# Sponsorship Fit

Sponsorship Fit is a lightweight, browser-based prototype for exploring football sponsorship opportunities using public information and transparent matching rules. It is designed to help football commercial teams, brands, researchers, and students structure an initial partnership discovery process.

**[Open the live demo](https://liren17.github.io/sponsorship-fit/)** · [Methodology](docs/methodology.md) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md)

## Status

Early-stage independent educational MVP, dating from December 2026. The current pilot catalog contains five Russian First League clubs and ten brands. The application interface and sample data are in Russian; the project documentation is in English. No club, league, or brand has endorsed this tool. Broad adoption or real-world commercial validation has not yet been established.

## What it does

- **Two-sided discovery:** explore potential brands from a club's perspective, or clubs from a brand's perspective.
- **Business-objective filters:** local awareness, sales and matchday, technology and services, community and education, or operational partnerships.
- **Explainable screening:** inspect geographic evidence, sector fit, known partnerships, and potential category conflicts.
- **Evidence catalog:** browse source links, dates, and notes for clubs and brands.
- **Partnership briefs:** structure suggested activation ideas, KPIs, evidence, and due-diligence questions. Save briefs locally or export them as HTML.

The labels indicate preliminary screening status, not a probability of signing a sponsorship deal. Historical and incomplete evidence is treated separately from confirmed information.

## Why this project exists

Early-stage sponsorship research is often fragmented across club websites, announcements, and public business sources. This prototype makes the reasoning behind an initial shortlist visible and reusable rather than presenting a black-box score. Its open code can serve as a starting point for experimentation with explainable matching in sports business.

## Quick start

No backend, API key, account, build step, or JavaScript dependencies are required for the application itself.

1. Clone the repository:

   ```bash
   git clone https://github.com/Liren17/sponsorship-fit.git
   cd sponsorship-fit
   ```

2. Open `index.html` in a modern browser. Alternatively, if Python 3 is installed, serve the repository locally:

   ```bash
   python3 -m http.server 8000
   ```

3. Open http://localhost:8000.

## How it works

The current MVP is a single static HTML application containing CSS, JavaScript, the sample catalog, the matching rules, and the interface. It runs in the browser. Saved briefs are stored in browser local storage; there is no server-side database or automated outreach.

The matching rules examine the goal's sector compatibility, geographic evidence, an already known relationship, sport-partnership evidence, and possible sector overlap. See the [methodology](docs/methodology.md) for precise status semantics and limitations.

## Development and testing

With Node.js 20 or newer, run the dependency-free matching logic and catalog checks from the repository root:

```bash
node --test tests/matching.test.cjs
```

The tests exercise the actual data and matching scripts embedded in `index.html`. They do not simulate browser interactions or verify all external data.

## Data and limitations

- The sample dataset was checked on 25 December 2026; it is a point-in-time demonstration rather than a live or exhaustive market feed.
- Source links are included in the catalog. Missing information is not proof that a relationship or regional presence does not exist.
- The tool does not verify sponsorship inventory, exclusivity, rights, prices, budgets, or ROI. Verify these directly with the parties before acting.
- Third-party names, trademarks, linked publications, and other third-party materials remain subject to their respective rights. The MIT license covers the project-owned software and documentation, not third-party materials or implied affiliations.

## Contributing

Issues and constructive pull requests are welcome. Read the [contribution guide](CONTRIBUTING.md) and [roadmap](ROADMAP.md). Useful contributions include reproducible bugs, better documentation, rule tests, accessibility fixes, and well-sourced catalog corrections.

## Maintainer

Nikita Nikolaev ([@Liren17](https://github.com/Liren17)) is the project creator and repository maintainer.

## License

Project-owned software and documentation are released under the [MIT License](LICENSE).
