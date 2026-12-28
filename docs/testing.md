# Verification

## Static suite

`node --test tests/source.test.mjs` checks each source file's syntax, catalog-module count and matching links, native labels/ARIA evidence, standalone module structure, no external URL imports and original WebP bytes. This proves source consistency, not interaction behavior.

## Browser checks

After deployment through GitHub Actions, exercise each new control in the actual Pages gallery, including reversal and boundary conditions. Examples:

- Switch: off → on → off.
- Hold: early release cancels; sustained hold confirms; reset.
- Range: Home/End; lower cannot exceed upper; real split widths.
- Input: valid, invalid, duplicate, empty and reset states as applicable.
- File: use a small known local fixture, reject an invalid file, verify decoded bytes/dimensions, remove.
- Download: wait for a real download and compare parsed JSON/CSV records.
- History: undo, redo, then branch history with a new change.
- Modal: cancel and confirm; Undo restores state and focus.
- Storage: save explicit non-sensitive preferences; reload; restore and clear.
- Audio: verify muted default, opt-in, actual local sound action, mute again.

Perform keyboard, pointer, touch/mobile layout and reduced-motion checks before marking the kit released. Record exact test environment and resulting failures, and do not count tests that could not run.

## Deployment

Actions copies only the static gallery, modules and original assets. Verify the current source and deployment commit, live control inventory, source bytes and CI outcomes. Package installation and registry release are separate verified gates.
