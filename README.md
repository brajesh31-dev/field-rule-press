# Field Rule Press

![Original registration proof](site/art/cover.svg)

An original fictional editorial form-design studio, with a functioning local-only native conditional validation workbench. Explore **five specimen fields and four invented rules** without any real order or personal information. See [the live site](https://brajesh31-dev.github.io/field-rule-press/) now that hosted verification and deployment have passed.

## Contents

- [What you can study](#what-you-can-study)
- [Rules and receipts](#rules-and-receipts)
- [Transaction model](#transaction-model)
- [Run locally](#run-locally)
- [Verification](#verification)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Provenance](#provenance)

## What you can study

Four canonical documents provide an editorial cover, three visual specimen studies, a working form laboratory, and a method page. The fifth HTML document is a custom not-found response and is not canonical. The original navy, warm paper, verdigris and stamped red identity is rendered with local SVG and system type; nothing is downloaded at runtime from a design library.

The specimen choices are intentionally small and symbolic. The user sees a proof of the currently applied state as real individual SVG paper rectangles. Ink color, foil color, stock tint and fold marks are derived from applied values, not decorative badges. Invalid drafts are visible without replacing the applied proof.

## Rules and receipts

| Field | Values |
|---|---|
| Stock | Cotton or vellum |
| Finish | Ink or foil |
| Count | Integer 1–8 |
| Tone | Blank, copper, silver |
| Fold | Flat or folded |

The four conditional rules are invented for this exercise, not advice for physical printing. Foil is compatible only with cotton; foil requires a tone and ink has no foil tone; foil is limited to four specimens; folded studies need an even specimen count. Native select and number constraints enforce the finite domain. The pure model rejects unknown enumerated values and invalid numeric counts. For an in-domain tuple, it reports all applicable conditional failures rather than the first failure.

Initial state: cotton / ink / 2 / no foil / flat. Its SVG contains two warm paper specimens at x16 and x96, y22. Selecting foil activates and requires tone; selecting ink clears and disables it. The copper proof preset is valid and renders four copper strips. The conflict preset makes four named rule violations: incompatible stock, missing tone, count above four, odd folded count. The odd folded preset has one violation. All presets affect only draft state.

All 192 complete in-domain tuples are enumerated by the model test. A separate constructive accepted-set oracle predicts 36 valid settings: 24 ink and 12 foil settings. This is an exact finite exercise, not a claim about genuine production.

## Transaction model

```mermaid
flowchart TD
  Start[Initial applied proof] --> Edit[Native draft edits or preset]
  Edit --> Check[Model and native validity]
  Check -->|Invalid| Feedback[Error fields and summary]
  Feedback --> Edit
  Check -->|Valid changed| Commit[Apply and record previous proof]
  Check -->|Valid unchanged| Edit
  Commit --> Proof[Render actual applied specimen SVG]
  Proof --> Edit
  Proof --> Undo[Restore previous applied and draft]
  Undo --> Edit
  Edit --> Reset[Restore initial and clear history]
```

Input events update draft and validation feedback only. Apply is the form's local submit handler; default submission is prevented. It checks the shared model and native validity independently. A failed Apply focuses its summary and leaves applied state and history untouched. A valid but unchanged Apply is a no-op. Successful Apply pushes the preceding applied configuration and redraws the proof. Undo restores both draft and applied state from history; Reset clears history and returns to the initial model. No persistence or browser storage exists.

## Run locally

Requires a current Node version for tests. The static source has no runtime dependencies. Serve the site from a local static web server whose document root is site/ (or inspect the same paths as the deployed project). Use the site's home navigation to enter the lab. File URLs are not appropriate for browser module loading on all browsers.

```sh
npm test
```

The repository is private only in its package.json sense (not a registry distribution). The GitHub repository and Pages site are public. The browser fixture is a development-only check using pinned Playwright and a pre-existing Chromium executable.

## Verification

See [testing](docs/TESTING.md) and [model](docs/MODEL.md). Node tests enumerate the full 192 valid-domain input space with an independent accepted-set construction, verify exact conflicts and malformed values, and verify change semantics. Hosted browser fixture visits the actual home route and native link, tests eight width/motion journeys, actual proof coordinates and fills, conditional disabled and required properties, native checkValidity, invalid summary focus, draft isolation, history, presets, even-folded marks, empty and out-of-range number, undo/reset, keyboard and touch, strict page width, 404, request locality and page errors. The pinned Pages workflow deploys only after verification. CodeQL analyzes JavaScript and workflows with the documented full JavaScript extraction setting. Actual hosted results are documented below.

## Accessibility and privacy

Explicit native labels, required hints, error references and aria-invalid state help identify the choices that need correction. A programmatically focusable summary contains links to invalid inputs. Native keyboard handling is preserved. Feedback is text, not color alone. The SVG has a descriptive accessible name and exact applied receipt alongside it. No automatic motion, audio, external script, user tracking, account, storage or data transmission is implemented. Standard static-host request logs may exist. This prototype is not a server-side security boundary.

## Provenance

- [W3C WAI Validating Input](https://www.w3.org/WAI/tutorials/forms/validation/) provides primary guidance on required controls, accessible validation, undo and confirmation. No examples or text were copied into source.
- [Framer Halden marketplace listing](https://www.framer.com/marketplace/templates/halden/) informed broad editorial type and image hierarchy only. No template export, asset, layout or text was copied.

Everything in the specimen system is original fictional study material. No real names, contact details, payment, order, service, affiliation or claim of a real commercial practice. No third-party template licensing or registry/release is granted here.

## Project files

[Design](docs/DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) · [Model](docs/MODEL.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)

## Verified live checkpoint — 2026-12-29

[Source commit ddf8905](https://github.com/brajesh31-dev/field-rule-press/commit/ddf89058b0ee56dc89ee208f33472a8627fe77fd) matched all 33 frozen files (46,387 bytes). [Pages verify and deploy](https://github.com/brajesh31-dev/field-rule-press/actions/runs/52589287995) and [CodeQL](https://github.com/brajesh31-dev/field-rule-press/actions/runs/52589287982) succeeded. Hosted Node passed all three model tests; the hosted Chromium test exited successfully after eight width/motion journeys. CodeQL reported 4/4 JavaScript, 2/2 Actions and 2/2 extracted HTML files; both analysis jobs uploaded results. Separately, the uploaded model was verified against a constructive accepted-set and exact error-key oracle: 192 in-domain tuples, exactly 36 accepted, and 979 assertions including immutability, conditional tone clearing, receipts and malformed values.

Direct live verification observed initial cotton / ink / 2 / no foil / flat with two actual specimens at x16 and x96, y22; tone was disabled and not required. The four-conflict preset produced actual invalid stock, count, tone and fold fields with four linked messages. Applying it focused the error summary and preserved the original SVG/history. The tone error link focused the actual native tone select. Copper proof produced four real foil strips, fill #a45137, and four specimens at x16,96,176,256. Selecting folded added four fold lines at x51,131,211,291. Switching draft finish to ink cleared and disabled tone. Count 0 was natively invalid, summarized, and left the applied folded proof intact. Undo restored the flat copper proof; Reset restored the opening state. Odd folded count showed exactly one fold error. Four canonical pages and custom 404 rendered, all four displayed original images loaded, and no page-origin console error or tested horizontal overflow. About, homepage, 16 topics, Discussions and main-only were verified; zero displayed code, dependency, malware and secret alerts, and no open PRs/issues at this checkpoint. This local fictional exercise is not a server-side security boundary, accessibility certification, actual printing recommendation or real order service.
