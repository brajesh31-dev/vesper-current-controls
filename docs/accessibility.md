# Accessibility and interaction contract

Vesper controls are custom elements using native controls inside open shadow roots. Artwork is decorative unless an image comparison or preview communicates meaningful content. Native labels and visible state text are the source of truth, rather than the movement itself.

| Pattern | Interaction | State announcement |
|---|---|---|
| Switch, checklist, radio | Tab, Space; native radio group arrow keys | Checked/selected state and readable status |
| Range and numeric inputs | Arrow keys, Home/End for ranges, native number input | Values, bounds and descriptive units |
| Tabs | Arrow keys, Home/End; roving focus, active real panel | Selected tab and panel label |
| Modal confirmation | Native modal focus containment, Escape, explicit cancellation | Local outcome and Undo |
| Hold confirmation | Pointer or focused Space/Enter; early release, cancellation and blur stop it | Text indicates charging, confirmation or cancellation |
| Sort and reorder | Labeled buttons, disabled end stops | Real row order or sort direction |
| File preview | Native file chooser; remove; visible error or decoded dimensions | No file upload: local-only preview |
| Shortcut recorder | Only while its own button is focused and recording | Escape cancels, clear restores empty value |
| Sound audition | Muted by default, explicit opt-in and button activation | Short nonmusical noise click, never a soundtrack |

All animated controls include reduced-motion handling and state changes remain understandable without movement. The gallery is responsive and supports keyboard filtering. Manual desktop tests have been performed in the hosted gallery; mobile/reduced-motion matrix and assistive technology checks are still release gates, not claims of completed certification.

## Integration

- Give the containing page a logical heading structure and sufficient contrast.
- Listen to the documented composed custom events and update actual app state only after the intended action.
- Keep confirmation and demo data separate from real production actions. Never treat a local validation example as an authorization check.
- Preserve native focus outlines, labels, disabled indicators and error/status messages when customizing.
