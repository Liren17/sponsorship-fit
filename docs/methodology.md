# Matching methodology

Sponsorship Fit is a preliminary discovery tool. Every result is a hypothesis or a documented relationship, not an endorsement, valuation, prediction, or verified opportunity.

## Inputs

- The selected club or brand and relevant business objective.
- Optional industry-sector or geographic filter.
- Point-in-time public club and brand records with source links.
- A catalog of known partnerships, sports-partnership evidence, and geographic evidence.

The current data and rules reside in the first two JavaScript sections of `index.html` (`SF_DATA` and `SF_LOGIC`).

## Geography

| State | Meaning |
| --- | --- |
| `confirmed` | Regional presence is recorded. |
| `engagement` | A regional connection or engagement is recorded, rather than necessarily a confirmed operating presence. |
| `historical` | Only historical evidence is recorded. |
| `unknown` | Regional evidence is incomplete or absent in the catalog. |

The default logic can include uncertain geography; turning it off retains only confirmed or engagement records. Geography alone does not establish a sponsorship relationship.

## Rule order

For each candidate pair, `evaluate` checks the following:

1. A recorded relationship between the club and brand that is not marked historical yields `existing`. This includes listed or announced future relationships; dates, availability and contractual terms require verification.
2. If no such relationship exists and the brand sector does not match the selected objective, the result is `notfit`.
3. If the objective fits, the geographic state is confirmed or engagement, sports-partnership evidence exists, and no known non-historical same-sector partner is recorded, the result is `potential`.
4. Other objective-compatible candidates are marked `review`.

Known same-sector relationships flag a possible conflict; they do not prove exclusivity. A historical relationship does not count as a current relationship. Results are ordered by screening status (potential, review, existing, notfit), confirmed geography, then name.

## Brief generation

Briefs assemble the club and brand names, business objective, selected activation ideas and KPIs, source-linked facts, and questions for due diligence. Ideas and KPIs are hypotheses, not observed performance. Saved briefs remain in browser local storage and can be copied or exported as HTML.

## Data quality and caveats

- The pilot catalog is small and not exhaustive.
- A recorded relationship may have changed; the current version includes a data-check date and individual references where available.
- Source links are provided for inspection; the application does not independently verify them in real time.
- The rules are deterministic; they are not a statistical or machine-learning model.
- The tool does not predict commercial success, provide legal advice, verify available rights, price sponsorship packages, estimate ROI, or contact counterparties.
- Validate candidate eligibility, rights, budgets, category restrictions, and KPI definitions with clubs and brands before using any output commercially.

See [how to contribute](../CONTRIBUTING.md) for evidence requirements for catalog corrections.
