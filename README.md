# Vesper Current Controls

A work-in-progress independent interactive control library: a hand-inked energy workshop with turquoise magnetic fields and vermilion recoil. Each control performs a concrete application action and uses articulated energy or mechanical artwork to communicate its state. The gallery is for trying actual controls, not screenshots.

Target: 233 controls. The inventory lists only implemented controls. Every file is self-contained, with zero runtime dependencies, native input semantics, explicit labels and motion preferences. Images are original artwork; no third-party code or assets were incorporated.

## Use locally

Serve this directory with `python -m http.server 8000` and open `http://localhost:8000/`. Individual custom element modules appear in `controls/`; use the usage snippets on each gallery entry. No build step. No npm release is claimed before actual verification.

## Quality gates

- Real keyboard, mouse and touch operation; appropriate native inputs.
- Opposite state reverses the mechanism, not just the text.
- No sound without opt-in. Reduced motion preserves the end state.
- Browser interaction, mobile and reduced-motion tests prior to release.
- Per-control source package and umbrella package, verified before release.

See [Design notes](docs/design.md) for the original visual language. MIT license for original code.
