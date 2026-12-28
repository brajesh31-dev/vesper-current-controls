# Vesper Current Controls

A hand-inked magnetic energy workshop with original turquoise, copper and vermilion mechanics. A control library designed around actual application state, articulated moving artwork and native input semantics, not static screenshots.

**[Try the live interactive gallery](https://brajesh31-dev.github.io/vesper-current-controls/)** · [Design](docs/design.md) · [Integration](docs/integration.md) · [Accessibility](docs/accessibility.md) · [Testing](docs/testing.md)

## What is included

- Standalone `vesper-*` ES modules in `controls/` (one file per component).
- Original transparent WebP layers in `assets/`, embedded in standalone modules.
- Searchable, categorized living gallery with bounded controls, input validation, reversible actions and real local file operations.
- GitHub Actions source checking and GitHub Pages deployment.

**233 distinct implemented controls · 387 original WebP artwork layers · zero runtime dependencies.** The source collection is complete. Release validation and registry publication are separate gates; check the [release checklist](docs/package-distribution.md) for current distribution status.

## Contents

- [Quick start](#quick-start)
- [Full control catalog](docs/catalog.md)
- [Architecture](#architecture)
- [Quality gates](#quality-gates)
- [Distribution](docs/package-distribution.md)

## Featured mechanisms

| Control | Interaction | Application
| --- | --- | --- |
| [Flux latch](https://brajesh31-dev.github.io/vesper-current-controls/#control-flux-latch) | Reversible magnetic pin | Boolean state |
| [Counterbalance](https://brajesh31-dev.github.io/vesper-current-controls/#control-counterbalance) | Coupled opposing sweeps | Conserved allocation |
| [Histogram chamber](https://brajesh31-dev.github.io/vesper-current-controls/#control-histogram-chamber) | Physical bin tokens | Bounded data inspection |
| [Calibration cassette](https://brajesh31-dev.github.io/vesper-current-controls/#control-calibration-cassette) | Layered cartridge and lock | Atomic drafts, apply, undo and redo |

## Quick start

No runtime dependencies or build step. Clone the repository and serve it locally with:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/` or directly import an individual module into your application:

```html
<script type="module" src="./controls/flux-latch.mjs"></script>
<vesper-flux-latch></vesper-flux-latch>
```

To enumerate every available module, category, documented purpose and literal event name, run `node scripts/control-catalog.mjs` (or add `--json` for an application-readable inventory).

See each gallery specimen's Implementation disclosure for its custom element, standalone module, and a direct fragment link. For example, [open Coupled Tracks](https://brajesh31-dev.github.io/vesper-current-controls/#control-coupled-tracks).

## Architecture

```text
Native input / gesture → control state → artwork choreography
                               │
                               ├─ accessible state and status
                               └─ composed custom event → consumer application
```

All stateful interactions are real within the demo: reset, undo, selection, numeric calculation, actual local files, clipboard and downloads. Production device action or authentication is outside the library scope. Sound is optional and off by default; the audition uses an original, nonmusical synthesized noise click.

## Quality gates

- Native keyboard, pointer and touch entry points where appropriate.
- Mechanism reverses from its current state.
- Reduced-motion support without missing state information.
- Static and live browser tests, mobile verification prior to release.
- Individually usable and umbrella distribution verified before publication.

Run all source checks with `node --test tests/*.test.mjs`. See [package distribution and release gates](docs/package-distribution.md) for local package source preparation and proposed short install names.

See [contributing](CONTRIBUTING.md), [community standards](CODE_OF_CONDUCT.md), [security](SECURITY.md), [artwork notice](NOTICE.md), [changelog](CHANGELOG.md) and [MIT license](LICENSE).
