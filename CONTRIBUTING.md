# Contributing to Sponsorship Fit

Thank you for taking an interest in this early-stage project. Contributions should improve correctness, accessibility, reproducibility, or the transparency of partnership research.

## Report an issue

Open a [GitHub issue](https://github.com/Liren17/sponsorship-fit/issues) for a reproducible bug, a transparent rule improvement, or a data correction. Include:

- the relevant club, brand, objective, or feature;
- what you observed and what you expected;
- steps to reproduce, and browser/version if applicable;
- for factual corrections, a public source URL, publication date (if available), and a short explanation of the evidence.

Do not post personal data, credentials, confidential commercial information, unpublished contracts, or unsupported claims. Avoid attaching materials you do not have permission to share.

## Submit a change

1. Fork the repository and create a focused branch.
2. Make the smallest relevant change. The application is currently in `index.html`; keep the static, browser-based workflow working.
3. Run `node --test tests/matching.test.cjs` (Node.js 20+) and manually exercise the affected browser workflow.
4. Update tests and documentation when the matching rule, evidence schema, or output changes.
5. Submit a pull request describing the problem, your change, and how you tested it.

## Data and matching rules

- Prefer primary public sources such as official club, brand or league announcements. Label historical or uncertain evidence honestly.
- Keep sourced facts separate from activation ideas and hypotheses.
- Do not infer deal availability, exclusivity, budget, or purchase intent from a listing or the absence of data.
- Use concise paraphrases and source links instead of copying third-party publications.
- Preserve explainability; document any change to the matching status semantics and add a test case.

Contributions must be yours to submit and are provided under the project's [MIT License](LICENSE). Third-party materials retain their own rights. The maintainer reviews submissions for accuracy and scope; a submitted issue or pull request is not a promise of implementation or merge.
