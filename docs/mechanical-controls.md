# Mechanical interactions and event contracts

These modules are individually usable with no build step. Import the matching ES module before placing its custom element in a document. All events listed below bubble and cross the shadow boundary. Values describe the local demonstration, not a real electrical device.

| Control | Input / reverse path | Event | Detail |
| --- | --- | --- | --- |
| Capsule sort | Drag the capsule to either station; destination buttons are accessible alternatives; return to bench | vesper-capsule-sort | station: station name or null |
| Drawer inventory | Open/close the drawer; selected items persist while closed; clear | vesper-drawer-inventory | open, selected: string array |
| Turret mode | Native radio group; arrow keys change the selected mode | vesper-turret-mode | mode, index |
| Lens inspect | Pointer or keys move the lens; change magnification; center | vesper-lens-inspect | x, y: percent coordinates; zoom |
| Proof stamp | Approve the current nonempty note; edit invalidates approval; remove approval | vesper-proof-stamp | approved, revision |
| Hook menu | Press to open, choose an action or Escape; focus returns to latch | vesper-hook-menu | mark: string or null |
| Relay acknowledge | Supply a local status, then acknowledge; a changed status clears acknowledgement | vesper-relay-acknowledge | status, acknowledged, resolved |
| Caliper fit | Adjust jaw with keyboard or pointer, enter target; fit target | vesper-caliper-fit | gap, target (or null), clearance (or null), measured in mm |
| Chronometer lap | Start/pause/resume, mark up to five cumulative lap readings, reset | vesper-chronometer-lap | running, elapsed, laps, measured in ms |
| Punch register | Select part and quantity, punch, undo or clear | vesper-punch-register | records: part/quantity objects; total |
| Spool sequence | Add up to eight colors; undo or clear | vesper-spool-sequence | sequence: array of color names |
| Shield preview | Mask fictional fields individually or all; reveal original placeholders | vesper-shield-preview | hidden: boolean array; preview: string array |
| Detent lock | Move illustrated lever to disable or enable local setting editing | vesper-detent-lock | locked, value or null |
| Keyframe carriage | Scrub, select a named sample stage or step forward/back | vesper-keyframe-carriage | frame: 0–3, stage |
| Archive canister | Archive selected sample records, open lid, restore one/all | vesper-archive-canister | available, archived: string arrays |
| Terminal pair | Choose distinct sockets, remove the connection | vesper-terminal-pair | source, destination: socket names or null |
| Blueprint pin | Pointer/keyboard marker, save local text and coordinates, remove | vesper-blueprint-pin | x, y, annotation: saved snapshot or null |
| Inspection crop | Change central image crop and create local PNG download | vesper-inspection-crop | percent/width/height or exportPrepared/width/height |
| Preset cover | Lift cover, apply preset, customize, restore default | vesper-preset-cover | preset, intensity, damping, open |
| Iris aperture | Adjust blade aperture using pointer or keyboard; restore 50% | vesper-iris-aperture | diameter, area as percentages |
| Tally target | Record observed samples, compare expected count, undo/reset | vesper-tally-target | observed, target or null, difference or null |
| Ratio gauge | Validated completed/total ratio and moving needle | vesper-ratio-gauge | completed, total, percent or null |
| Week ticket | Select date and navigate real Monday-Sunday weeks | vesper-week-ticket | selected, start, end in ISO date format |
| Relay cartridge order | Drag or use move buttons, restore initial sequence | vesper-relay-cartridge-order | order, selected or null |
| Selector fieldset | Choose a display mode, edit only its enabled setting | vesper-selector-fieldset | mode, setting |
| Report clip | Select notes, preview and copy text, clear | vesper-report-clip | notes, text |
| Coupled tracks | Change two positions independently or with a conserved linked delta | vesper-coupled-tracks | positions, linked |
| Pendulum motion | Choose timing/easing, play/stop explicit preview or skip | vesper-pendulum-motion | duration in ms, easing, reduced, status |
| Recurrence plate | Select weekday pattern and start date, calculate next four dates locally | vesper-recurrence-plate | weekdays, start or null, dates |
| Threshold filter | Filter supplied local readings with inclusive numeric comparison | vesper-threshold-filter | threshold, relation, readings |
| Lookup tag | Filter, keyboard or pointer select a specimen, clear | vesper-lookup-tag | selected or null |
| Register edit | Edit sample quantities, save validated draft or discard | vesper-register-edit | saved, draft or null, dirty |
| Trace nib | Draw local pointer/keyboard strokes; undo or clear | vesper-trace-nib | strokes: arrays of canvas x/y points |
| Case die | Transform exact local input and copy output; restore original mode | vesper-case-die | mode, original, transformed |
| Jumper logic | Set two Boolean inputs and calculate an actual AND/OR/XOR result | vesper-jumper-logic | a, b, operation, result |
| Draft lockbox | Select two in-memory slots, save/restore/erase snapshots | vesper-draft-lockbox | open, selected, occupied, draft |
| Currency drum | Format supplied amount using currency locale (not exchange) | vesper-currency-drum | amount or null, currency, formatted |
| Byte reservoir | Measure actual UTF-8 byte size and compare limit | vesper-byte-reservoir | bytes, limit, over |
| Zone clock | Convert explicit UTC timestamp into selected IANA zone | vesper-zone-clock | utc or null, zone, formatted |
| Chroma vessel | Set RGB channels and produce exact hex | vesper-chroma-vessel | red, green, blue, hex |
| Month register | Select date using calendar/keyboard with bounded month navigation | vesper-month-register | date |
| Linkage accordion | Open real sections, exclusive or multiple, close all | vesper-linkage-accordion | exclusive, open |
| Dedup rack | Stable first-occurrence line deduplication, case option | vesper-dedup-rack | unique, removed, ignoreCase |
| Collation wheel | Sort actual sample names with Intl.Collator | vesper-collation-wheel | locale, descending, names |
| Fraction disk | Reduce a valid nonnegative integer fraction | vesper-fraction-disk | numerator, denominator, reduced |
| Document seal | Check local document name, MIME, size; select/remove | vesper-document-seal | file metadata or null, accepted |
| Hammer pattern | Explicit opt-in to original mechanical noise clicks, stop/mute | vesper-hammer-pattern | enabled, status |
| Flow nozzle | Choose real text wrapping CSS mode | vesper-flow-nozzle | mode, whiteSpace, overflowWrap |
| Bead quota | Select up to three individual beads, remove or clear | vesper-bead-quota | selected, remaining |
| Revision compare | Compute a real short-line LCS diff, toggle changes-only | vesper-revision-compare | valid, rows, added, removed, changesOnly (when valid) |
| Tape scroll | Synchronize actual viewport scroll and percentage slider | vesper-tape-scroll | percentage, scrollTop, maxScroll |
| Density jaws | Change actual grid column count | vesper-density-jaws | columns, rows |
| Matrix transpose | Transpose and restore actual sample matrix | vesper-matrix-transpose | transposed, matrix |
| Match loupe | Literal local text matches and highlight count | vesper-match-loupe | query, matchCase, count |
| Sample keypad | Fictional keypad entry, backspace and clear; no persistence, no verification | vesper-sample-keypad | length, complete |
| Focus contour | Adjust actual focus outline and activation count | vesper-focus-contour | width, offset, activations |
| Space blotter | Normalize whitespace and choose outer trim | vesper-space-blotter | normalized, removed, trim |
| Column shutter | Hide optional table columns and restore | vesper-column-shutter | columns |
| Filter bypass | Multi-facet local record filtering using intersection or union | vesper-filter-bypass | material, status, rule, records |
| Ticket review | Validate local draft, review snapshot, confirm/cancel/reset | vesper-ticket-review | draft, confirmed |
| Batch clipboard | Check individual or all records, mark selection, undo | vesper-batch-clipboard | records, selected, canUndo |
| Viewport clamp | Drag or arrow keys/Home/End; three preset widths | vesper-viewport-clamp | width: CSS pixels |
| CSV spool | Parse quoted/escaped CSV, reject malformed shape, restore | vesper-csv-spool | valid, headers, rows or error/pending |
| Grouping rail | Radio grouping by material/status/unified; stable membership | vesper-grouping-rail | groupBy, groups |
| Rounding dial | Decimal slider and direction; signed finite value; reset | vesper-rounding-dial | valid, input, decimals, mode, result, formatted |
| Swatch fan | Select/edit color token, exact CSS copy, reset | vesper-swatch-fan | name, color, css, colors |
| Identifier stencil | Local ASCII normalization, separator choice, copy/reset | vesper-identifier-stencil | title, separator, identifier, valid |
| Duration wheel | Whole seconds; actual clock/minutes/ISO formatting; restore | vesper-duration-wheel | valid, seconds, format, formatted |
| State plunger | Physical press cycles null/true/false, radio direct choice, left/Home/End | vesper-state-plunger | answer, state |
| Line cassette | Join actual source lines with delimiter, preserve/skip empties, reset | vesper-line-cassette | delimiter, skipEmpty, lines, result |
| Spacing caliper | Actual CSS row/column gaps, linked or independent, reset | vesper-spacing-caliper | rowGap, columnGap, linked |
| Slide orientation | Actual reversible CSS rotation and independent mirror booleans | vesper-slide-orientation | angle, mirrorHorizontal, mirrorVertical |
| Chart brush | Drag/keyboard moves conserved interval; native endpoints; actual subset/mean | vesper-chart-brush | start, end, samples, mean |
| Slide carousel | Swipe art or native controls, actual note/position, bounded and reversible | vesper-slide-carousel | index, label, note |
| Format magazine | Roving toolbar focus, click/Space activate one actual format, reset | vesper-format-magazine | mode, text |
| Tab dock | Native tab semantics, arrows, Delete, close/restore exact position; reset | vesper-tab-dock | open, active, canRestore |
| JSON lens | Parse local object/array, choose path to depth2, typed exact preview | vesper-json-lens | valid, path, value, type or message |
| Note popover | Native light-dismiss contextual note, Escape, pin/unpin local state | vesper-note-popover | open, pinned |
| Workslot rail | Valid contiguous slots, unavailable time excluded, drag/keyboard start and length, reset | vesper-workslot-rail | start, end, duration, available |
| Blend plate | Actual alpha and CSS blend mode using independent original raster layers | vesper-blend-plate | opacity, mode |
| Record drawer | Illustrated handle/row button expand associated actual detail row, multiple open, close all | vesper-record-drawer | open: ordered specimen names |
| Spring joystick | Pointer axes with circular bound/dead zone, focused arrows, release/blur/Escape neutral | vesper-spring-joystick | x, y, active (local demonstration only) |
| Swipe tray | Art swipe reveals actions only, explicit local archive, Keep/Escape close, Undo | vesper-swipe-tray | open, archived, record |
| Snap ruler | Art cursor drag, increment1/5/10, bounded numeric input and keys, reset | vesper-snap-ruler | position, increment |
| Page-size booth | Change page length while retaining old first record in visible page; bounded navigation | vesper-page-size-booth | page, pageSize, total, startIndex, items |
| Text press | Actual CSS line clamp 1–4, expanded text keeps limit, reset | vesper-text-press | expanded, lineLimit |
| Weekday wheel | Inclusive UTC calendar weekday count; optional single excluded date, bounded and validated | vesper-weekday-wheel | valid, start, end, exclude, businessDays, calendarDays, excluded |
| Path traveler | Navigate a small local directory hierarchy using genuine ancestor buttons and contained destinations. Return through the path rather than merely switching a visual tab. | vesper-path-traveler | path: string array, current: string, children: string array |
| Editor crossbar | Resize the actual multiline editor vertically using the moving crossbar, or a native keyboard-operable height control. Text remains intact throughout. | vesper-editor-crossbar | height, value |
| Fit specimen | Change the actual object-fit of a raster specimen inside a fixed frame. Contain, cover and fill have visibly different results; the lens frame follows the specimen orientation. | vesper-fit-specimen | fit, aspect |
| Selection jaw | Select a range of actual editable text with the pointer or keyboard. The brass jaws track selection length, enabling an exact local copy or a selection-only uppercase transformation. | vesper-selection-jaw | start, end, text, selected, copied (on success) |
| Replace shuttle | Find literal text, replace the first or every case-sensitive match, and undo the last actual edit. An empty search or unsuccessful match never changes source. | vesper-replace-shuttle | source, match, replacement, count, changed |
| Validation tower | Review a three-field local form. The illuminated marker reflects the number of valid fields; error-summary links focus the precise invalid field, and correcting it updates the summary. | vesper-validation-tower | valid, errors: object, record (only valid) |
| Paged latches | Select genuine records on different pages. The physical latches reflect only the visible page; selections remain conserved when navigating, and select-page and clear-all have distinct scopes. | vesper-paged-latches | page, selected: string array, visible: string array |
| Typeahead rail | Choose a specimen with a native single-select listbox using pointer, arrows or built-in letter search. The brass optical cursor follows the selected record and the actual value is exposed. | vesper-typeahead-rail | selected, index |
| Inspection tooltip | Inspect a short contextual explanation on mouse hover or keyboard focus. Escape dismisses it without removing focus; touch or explicit click toggles it, with no modal or unrelated action. | vesper-inspection-tooltip | open, reason |
| Grid range socket | Select a rectangular range of actual sample cells, with Shift-click or Shift-arrow extension. Focus moves independently with unmodified arrows; selection, bounds and clear remain explicit. | vesper-grid-range-socket | anchor, endpoint, cells: string array |
| Filename die | Compose a local file name with an explicit extension. Reject empty names, path separators and common reserved device names rather than silently changing the input. Copy the exact proposed name; no file is written. | vesper-filename-die | valid, filename, extension, copied (on success) |
| Gradient stop rail | Set two actual gradient colors and their ordered stop positions. Drag native ranges, inspect the real CSS preview and copy the exact declaration. Crossing is constrained without changing the other color. | vesper-gradient-stop-rail | left, right, leftColor, rightColor, css, copied (on success) |
| Line guide | Navigate actual lines of an editable multiline note. The marker follows the caret, and the chosen line can be selected without altering its characters. Empty lines count; go-to-line is bounded to the current text. | vesper-line-guide | line, total, text, selected |
| Parameter coupler | Compose a local URL query with two named fields using actual URLSearchParams encoding. Empty values are optional, duplicate keys remain distinct, and the exact query can be copied without opening or sending it. | vesper-parameter-coupler | query, entries: array, valid, copied (on success) |
| Notation wheel | Format a finite local number in decimal, compact, scientific or engineering notation. Choose precision and locale; the underlying value remains unchanged and invalid input clears the display. | vesper-notation-wheel | valid, value, notation, locale, digits, formatted |
| Aspect clamp | Set real image-frame dimensions with an optional aspect lock. Changing either dimension with the lock engaged preserves the chosen ratio to the nearest pixel; unlocked adjustments are independent. | vesper-aspect-clamp | width, height, locked, ratio, valid |
| Paper wrap | Change actual CSS white-space behavior for editable specimen text, preserving spaces and line breaks where selected. A fixed-width viewport exposes genuine wrap and overflow differences without modifying the source. | vesper-paper-wrap | mode, text, width, overflowing |
| Date imprint | Format an actual selected calendar date in short, medium, long or full styles using the chosen locale. UTC preserves the calendar day independent of browser timezone; invalid date clears the imprint. | vesper-date-imprint | valid, date, style, locale, formatted, copied (on success) |
| Middle shutter | Shorten a displayed label to a bounded number of graphemes while retaining its start, end, or both. The original text is preserved and the full label can be revealed without altering the saved limit. | vesper-middle-shutter | original, displayed, limit, placement, expanded, graphemes |
| Grapheme reservoir | Count user-perceived characters with actual Unicode grapheme segmentation rather than bytes or code units. Adjust the budget and explicitly trim to its boundary without splitting an emoji sequence; undo restores the exact previous text. | vesper-grapheme-reservoir | graphemes, budget, remaining, text |
| Record elevator | Jump to a named record inside a real bounded scrollable list, with keyboard or native selection. Direct scrolling synchronizes the nearest record and the mechanical lift without changing record order. | vesper-record-elevator | index, selected, scrollTop |
| Comparison rack | Select two distinct sample records and compare their actual mass, count and material. Differences are signed relative to the first record; swap reverses the comparison without changing the data. | vesper-comparison-rack | left, right, differences, valid |
| Type caliper | Adjust actual CSS letter spacing and word spacing independently, including slight negative tracking. The illustrated caliper shifts with tracking while the editable specimen remains unchanged. | vesper-type-caliper | letterSpacing, wordSpacing, text |
| Entity press | Preview HTML entity encoding for literal text and copy the exact encoded value. The preview is always rendered as plain text; no markup is interpreted or executed. The original text remains editable. | vesper-entity-press | original, encoded, copied (on success) |
| Delta counter | Compare an original and revised nonnegative quantity, with a signed absolute change and real percentage change. A zero original has no defined relative change; swapping reverses the comparison. | vesper-delta-counter | valid, original, revised, difference, percent |
| Interval coupler | Compare two independent non-crossing numeric intervals. The overlap is a genuine intersection, including a touching endpoint; the two original intervals always remain intact. | vesper-interval-coupler | a, b, intersection, length |
| Affix fold | Add an explicit prefix and suffix to each source line, with empty lines optionally preserved unmodified. Review and copy the actual resulting text without modifying the original. | vesper-affix-fold | source, prefix, suffix, output, copied (on success) |
| Filter lens | Choose grayscale, sepia, saturation or brightness and adjust actual CSS filter strength on a colored specimen. Compare the source by bypassing the active filter without losing its setting. | vesper-filter-lens | filter, intensity, bypass, css |
| Prerequisite sockets | Enable local preparation steps with an actual prerequisite relationship. Calibration selects Inspection if needed; removing Inspection clears Calibration but keeps independent Documentation untouched. | vesper-prerequisite-sockets | inspection, calibration, documentation |
| Column carriage | Move an actual selected table column left or right using keyboard-accessible controls. Headers and each corresponding row value keep their identity; the order can be restored without changing data. | vesper-column-carriage | order: string array, selected |
| Rating distributor | Edit a five-bin rating count distribution and compute the actual mean weighted by votes. Each bin stays independent; zero total has no average and invalid counts are rejected. | vesper-rating-distributor | valid, counts, total, mean |
| Corner jaw | Adjust each actual CSS corner radius separately, or link all four corners. The preview is a real styled sample; the exact four-value CSS declaration updates and can be copied. | vesper-corner-jaw | corners: number array, linked, css, copied (on success) |
| JSON format drum | Parse a local JSON specimen, then format it with compact, two-space, four-space or tab indentation. Invalid input clears the output; successful output uses a real JSON serializer and can be copied. | vesper-json-format-drum | valid, source, indentation, formatted, copied (on success) |
| Shadow lamp | Adjust horizontal and vertical shadow offsets, blur and inset mode on a real CSS specimen. Inspect and copy the exact declaration; resetting restores the original light study. | vesper-shadow-lamp | x, y, blur, inset, css, copied (on success) |
| HSL roulette | Adjust hue directly by dragging the illustrated inner wheel or using native range controls. Independent saturation and lightness update a real HSL specimen and exact CSS color value. | vesper-hsl-roulette | hue, saturation, lightness, css, copied (on success) |
| Dual dock | Move either of two reusable specimen capsules to a named dock. Assigning an occupied dock swaps the prior capsule to its former location, or releases it to the bench. Pointer drag and explicit accessible buttons share the same state; undo restores the previous assignment. | vesper-dual-dock | left, right, selected, bench |
| Direction tablet | Change the actual text direction of a mixed-language specimen and independently choose logical start, center or end alignment. Auto direction follows the first strong character; source text is never reordered. | vesper-direction-tablet | direction, alignment, text |
| Storage scale | Convert a nonnegative byte count to decimal SI or binary IEC storage units using their correct bases. Auto chooses the largest supported unit, and explicit units keep the original byte count intact. | vesper-storage-scale | valid, bytes, system, unit, converted |
| Shift clock | Calculate the real duration between two local clock times. For overnight shifts, explicitly add the next calendar day; subtract an optional break, reject impossible order or break, and preserve both entered times. | vesper-shift-clock | valid, start, end, overnight, breakMinutes, durationMinutes, netMinutes |
| Indent press | Indent or outdent the selected complete lines in an editable local text area. The selected width is explicit; Undo restores both exact prior text and selection. Unselected lines remain unchanged. | vesper-indent-press | text, indentation, selectionStart, selectionEnd |
| Font specimen | Preview actual system serif, sans-serif or monospace typography with independent weight and size. All choices apply to the exact editable specimen; no external fonts are downloaded. | vesper-font-specimen | family, weight, size, text |
| Autosize spring | Let a real editable text area grow with its content between a bounded minimum and maximum height. Disable automatic sizing to hold its current height; re-enabling recalculates without changing the text. | vesper-autosize-spring | auto, height, text, overflow |
| Page jumper | Navigate a longer sample collection with first/last, adjacent pages and direct numeric entry. The actual records change with the selected page and the compact pagination keeps the current page visible without inventing unseen records. | vesper-page-jumper | page, totalPages, items |
| Date preset drum | Choose a reference calendar date, then derive offsets of one day, seven days or one calendar month. The actual target date uses UTC calendar arithmetic and clamps month-end day numbers instead of rolling into the next month. | vesper-date-preset-drum | valid, reference, preset, target |
| Sort priority arm | Sort actual sample records with two independent ordered keys, including ascending or descending quantity. Ties retain their original order; choose a distinct secondary key or none and restore the original table. | vesper-sort-priority-arm | primary, secondary, descending, sorted: string array |
| Alignment coupler | Choose a real horizontal and vertical flexbox alignment by selecting one of nine sockets on the illustrated alignment bed. The puck moves to the corresponding corner, edge or center; the two exact CSS values can be copied. Arrow keys navigate the physical matrix. | vesper-alignment-coupler | justifyContent, alignItems |
| Spacing jaws | Move the specimen plate by setting the actual CSS padding and margin independently. Nested boundaries reveal the different spaces, including zero values. Copy the exact declarations without changing the visual sample. | vesper-spacing-jaws | padding, margin |
| Easing plotter | Set the two control points of a normalized cubic Bézier timing curve. A real graph and the predicted progress of an animated specimen update together. Scrub time or play the exact current curve; changing settings cancels playback and reset reverses it. | vesper-easing-plotter | x1, y1, x2, y2, time, progress |
| Column width rail | Drag the threaded stop along the illustrated rail or use its native range equivalent to adjust the first column of an actual fixed-width table. The companion column takes the remaining space, and the records stay intact. | vesper-column-width-rail | width, remainingWidth |
| Row density rack | Choose compact, standard or roomy table density. The illustrated spacer moves between the three rack stops while the actual row height and cell spacing change; no data is hidden or reordered. | vesper-row-density-rack | density, rowHeight |
| Image anchor ring | Drag within the illustrated optical ring to set a real image focal position, or adjust either axis with native sliders. The specimen is cropped at its natural size, so different positions expose different regions without altering the image. Copy the exact object-position declaration. | vesper-image-anchor-ring | x, y, objectPosition |
| Alpha cell | Adjust the actual transparency of a colored optical filter on a light or dark substrate. The glass artwork becomes transparent with the color sample; the displayed blended RGB is calculated from the selected foreground, alpha and substrate. Copy the exact RGBA color. | vesper-alpha-cell | foreground, alpha, background, composite |
| Line height beam | Adjust actual line height on three editable lines without changing the font size or text. The illustrated measurement beam moves as the baseline spacing expands or contracts. Restore the original sample or copy the exact line-height declaration. | vesper-line-height-beam | lineHeight, pixels, text |
| Snap stop | Move between three real horizontally scrollable specimen pages using the illustrated stop rail or native scrolling. Turn CSS scroll snapping off for free positioning and back on to align to the nearest page. The carriage follows the actual current page. | vesper-snap-stop | page, scrollLeft, snapping |
| Angle unit wheel | Drag the illustrated index needle to set an angle or enter degrees, radians or turns. Units convert from a retained canonical angle without accumulating rounding error when switched. Signed and full-turn quantities are preserved while the pointer shows their wrapped direction. | vesper-angle-unit-wheel | degrees, radians, turns, unit, valid |
| Border press | Choose the actual border width, style and color of a specimen plate. The press closes as thickness increases; solid, dashed, dotted, double and none map to actual CSS border styling without changing the outer dimensions. Copy the exact declaration. | vesper-border-press | width, style, color |
| Grid span crane | Place the illustrated lifting pallet in a real 3×3 CSS grid. Set its row and column spans independently; the start position clamps at the boundary so it cannot leave the grid. The exact resulting placement can be copied as CSS. | vesper-grid-span-crane | row, column, rowSpan, columnSpan |
| Log scale gear | Switch between linear and base-10 logarithmic mapping of the same positive range from 1 to 1000. Drag the engraved scale or use the native range. The numeric value is preserved when switching modes; the marker moves to its mathematically corresponding position. | vesper-log-scale-gear | value, scale, position |
| Summary balance | Select actual specimen measurements and choose their sum, mean, minimum or maximum. Weight artwork moves toward the balance as more records enter the calculation. Clear produces an explicit empty state rather than a misleading numeric result. | vesper-summary-balance | selected, operation, result |
| Overflow gate | Choose clipped content, a real fixed-height scroll area or expanding height on the same editable notes. The mechanical shutter moves with the selected mode; readout reports the actual visible versus full content height. No text is destroyed. | vesper-overflow-gate | mode, text, viewportHeight, contentHeight |
| Skew gimbal | Shear the illustrated specimen plate independently on both axes. The real CSS skew transform updates with signed angles; flip either axis or restore the flat specimen. Copy the exact transform declaration. | vesper-skew-gimbal | x, y, transform |
| Transform origin socket | Choose a pivot socket on the nine-position illustrated base, then rotate the actual asymmetric pointer specimen about that point. The CSS transform-origin is applied to the element itself, keyboard selection changes the pivot, and reset restores center and zero rotation. | vesper-transform-origin-socket | originX, originY, rotation |
| Unit ruler | Convert between px, rem and em using explicit root and local font sizes. The specimen bar has the actual calculated pixel width, and changing either reference size updates the relative unit without changing its numeric input. Unit switches preserve the current pixel length. | vesper-unit-ruler | amount, unit, rootSize, localSize, pixels, valid |
| Box sizing press | Switch an actual specimen between content-box and border-box, then independently vary padding and border width. The physical dimensions respond as the CSS box model dictates, with measured outer and inner size shown. | vesper-box-sizing-press | boxSizing, padding, border, outerWidth, innerWidth |
| Flex wrap carriage | Choose no wrap, wrap or wrap-reverse for five actual payloads in a width-adjustable flex layout. The illustrated pods move into additional rows without changing item order; the real CSS rule can be copied. | vesper-flex-wrap-carriage | wrap, width, rows |
| Shape aperture | Choose circle, inset, diamond or hexagon to clip the same illustrated optical specimen using an actual CSS clip-path. Adjust an independent scale to reveal the selected shape without changing the original image. | vesper-shape-aperture | shape, amount, clipPath |
| Flex load piston | Distribute free width between three real flex items. Independently set growth weights and narrow the housing; measured widths are taken directly from the items. | vesper-flex-load-piston | weights, width, itemWidths |
| Grid flow tray | Switch an actual 3 by 3 layout between row and column placement; choose sparse or dense packing with two spanning payloads aligned to the flow. No DOM reorder occurs. | vesper-grid-flow-tray | flow, dense, placements |
| Width limit track | Adjust preferred, minimum and maximum width. A real CSS width constraint changes the illustrated carriage; crossing limits is prevented. | vesper-width-limit-track | minimum, preferred, maximum, actualWidth |
| Sticky bracket | Slide an actual sticky header within a bounded scroll specimen. Select a top offset or disable sticking; the physical bracket follows real scrolling and returns to its initial position. | vesper-sticky-bracket | enabled, offset, scrollTop, observedTop |
| Detent quantizer | Convert a raw signed quantity into the nearest, lower or upper multiple of a chosen positive step. The pointer moves to the resulting quantized value; source and signed rounding error remain visible. | vesper-detent-quantizer | raw, step, method, value, error |
| Radix register | Enter a bounded nonnegative decimal integer, then read its real binary, octal, decimal or hexadecimal representation. Switching base preserves the same number; the register and copy value show the exact converted digits. | vesper-radix-register | value, base, digits, valid |
| Underline press | Choose real underline style and thickness, adjust its offset and ink color on editable specimen text, then copy the exact declarations. The copper bar moves to track the selected offset. | vesper-underline-press | text, style, thickness, offset, color |
| Distribution rail | Enter five independent measurements, then read the actual median, range and population standard deviation. Weight tokens move to each value on the bounded number line; repeated values remain separate observations. | vesper-distribution-rail | values, median, range, populationSD, valid |
| Inset shuttle | Move a real absolutely positioned specimen by selecting a reference corner and independent horizontal and vertical inset distances. Native range and keyboard controls preserve the reference; copy the exact applied CSS. | vesper-inset-shuttle | corner, horizontal, vertical, css |
| Column balance tray | Set the column count and gap of an actual flowing text specimen. The dividing blade travels across the rack as the gap changes; reset and copy preserve the exact CSS. | vesper-column-balance-tray | columns, gap, css |
| Perspective hinge | Tilt the illustrated hinged plate through signed angles and change actual perspective distance. The specimen has a true 3D rotation about its hinge; reverse, flatten and copy the resulting declarations. | vesper-perspective-hinge | angle, distance, css |
| Writing tablet | Switch an editable inscription between horizontal and vertical writing modes, independently select mixed or upright glyph orientation. The illustrated print carriage rotates with the true text layout. | vesper-writing-tablet | text, writingMode, orientation, css |
| Layer register | Choose a specimen and bring it forward or backward in the actual overlapping layer stack. The physical cartridges have real CSS z-index values; restore order or copy the exact index map. | vesper-layer-register | order, indices, selected |
| Slice ruler | Select a bounded start and exclusive end in editable text and extract a real Unicode grapheme range without splitting emoji or combining marks. The copper bracket tracks the actual selected span; copy or reset. | vesper-slice-ruler | text, start, end, selection |
| Chromatic mixer | Blend two selected colors with an exact weighted interpolation in encoded sRGB channels. The optical filter visibly shifts between the endpoints, swap preserves the mixture, and copy yields the computed hex color. | vesper-chromatic-mixer | first, second, weight, hex |
| Price balance | Compare two actual purchase prices per 100 g using integer cents and gram quantities. The specimen weights indicate the less expensive option, ties are exact, and invalid or zero masses are rejected. | vesper-price-balance | priceA, gramsA, priceB, gramsB, unitA, unitB, cheaper |
| Type tally | Count actual Unicode word-like segments in an editable inscription, toggle exact case sensitivity, and inspect the five most frequent words. Type slugs rise in proportion to real frequency; ties preserve first occurrence. | vesper-type-tally | words, unique, caseSensitive, frequency |
| Normalization rack | Normalize five actual signed numeric readings to the interval zero to one. The moving tokens track the normalized values, reversed order is available, and equal readings are explicitly mapped to zero. | vesper-normalization-rack | values, minimum, maximum, normalized, reversed |
| Hysteresis relay | Drive a simulated state with two strictly ordered thresholds. The relay closes at the upper threshold and opens at the lower threshold; readings between them retain the previous state. Adjust either boundary without crossing, then reset. | vesper-hysteresis-relay | reading, lower, upper, closed |
| Histogram chamber | Enter six bounded readings and inspect their actual distribution across four fixed bins. Tokens move between engraved chambers; select a bin to inspect member readings, or copy exact bin counts. | vesper-histogram-chamber | values, counts, selected, members |
| Interpolation sight | Set two independent endpoint readings and slide the sight across the actual interpolated line. The cursor follows the generated SVG line, endpoint reversal preserves the sampled value, and the exact reading can be copied. | vesper-interpolation-sight | start, end, position, value |
| Rolling lens | Slide a three-reading window over six independent signed measurements. The optical carriage follows the exact selected values; previous and next are bounded and the moving average is computed and copyable. | vesper-rolling-lens | values, start, window, mean |
| Union clamp | Adjust two bounded intervals independently. Engraved jaws mark both ranges, overlap is counted only once, and the real merged intervals and total covered length can be copied as JSON. Crossed endpoints are clamped. | vesper-union-clamp | intervalA, intervalB, union, length |
| Factor engine | Enter an integer from two to 625 and examine its exact prime decomposition. Each distinct prime appears on an illustrated gear with its exponent. Verified multiplication restores the original integer; prime input stays one gear. | vesper-factor-engine | value, factors, product, isPrime |
| Calibration cassette | Edit three independent local calibration settings under a shared budget of 100. A real draft stays separate from committed values; applying seats the layered cartridge, discard restores the committed state, undo and redo restore exact snapshots, and copying always yields the committed configuration. | vesper-calibration-cassette | action, draft, committed, valid, dirty, canUndo, canRedo |

## Example: receive a local measurement

```html
<script type="module" src="./controls/caliper-fit.mjs"></script>
<vesper-caliper-fit></vesper-caliper-fit>
<script>
  document.querySelector('vesper-caliper-fit').addEventListener(
    'vesper-caliper-fit',
    ({ detail }) => {
      // A null target means validation failed.
      if (detail.target !== null) {
        console.log(detail.gap, detail.clearance);
      }
    }
  );
</script>
```

## Integration boundaries

- The components demonstrate local UI state and are not machine-control, safety-interlock, or security products.
- Relay acknowledgement does not resolve a fault. Shield preview illustrates masking fictional text; it is not a redaction or confidentiality guarantee.
- Use an application's own validation and persistence when using event details for actual business actions.
- The gallery tests demonstrate individual browser operations; do not infer full accessibility certification from them.
