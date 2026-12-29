# Field Rule Press

![Original registration proof](site/art/cover.svg)

An original fictional editorial form-design studio, with a functioning local-only native conditional validation workbench. Explore **five specimen fields and four invented rules** without any real order or personal information. See [the live site](https://brajesh31-dev.github.io/field-rule-press/) once hosted verification and deployment finish.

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

See [testing](docs/TESTING.md) and [model](docs/MODEL.md). Node tests enumerate the full 192 valid-domain input space with an independent accepted-set construction, verify exact conflicts and malformed values, and verify change semantics. Hosted browser fixture visits the actual home route and native link, tests eight width/motion journeys, actual proof coordinates and fills, conditional disabled and required properties, native checkValidity, invalid summary focus, draft isolation, history, presets, even-folded marks, empty and out-of-range number, undo/reset, keyboard and touch, strict page width, 404, request locality and page errors. The pinned Pages workflow deploys only after verification. CodeQL analyzes JavaScript and workflows with the documented full JavaScript extraction setting. Actual hosted run outcomes must be recorded only after they pass.

## Accessibility and privacy

Explicit native labels, required hints, error references and aria-invalid state help identify the choices that need correction. A programmatically focusable summary contains links to invalid inputs. Native keyboard handling is preserved. Feedback is text, not color alone. The SVG has a descriptive accessible name and exact applied receipt alongside it. No automatic motion, audio, external script, user tracking, account, storage or data transmission is implemented. Standard static-host request logs may exist. This prototype is not a server-side security boundary.

## Provenance

- [W3C WAI Validating Input](https://www.w3.org/WAI/tutorials/forms/validation/) provides primary guidance on required controls, accessible validation, undo and confirmation. No examples or text were copied into source.
- [Framer Halden marketplace listing](https://www.framer.com/marketplace/templates/halden/) informed broad editorial type and image hierarchy only. No template export, asset, layout or text was copied.

Everything in the specimen system is original fictional study material. No real names, contact details, payment, order, service, affiliation or claim of a real commercial practice. No third-party template licensing or registry/release is granted here.

## Project files

[Design](docs/DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md) · [Model](docs/MODEL.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)
