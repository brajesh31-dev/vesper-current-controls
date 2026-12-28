# Integration guide

Each control lives in one ES module containing its original raster layers, styles, markup and behavior. It defines a uniquely prefixed `vesper-*` custom element. The gallery loads modules by content-hashed URLs to prevent stale cached code.

```html
<script type="module" src="./controls/counterbalance.mjs"></script>
<vesper-counterbalance value="50"></vesper-counterbalance>
<script>
  document.addEventListener('vesper-input', (event) => {
    const { azure, ember } = event.detail;
    // Connect these values to your application's state.
    console.log(azure, ember);
  });
</script>
```

Custom events bubble and are composed so consumers outside the shadow root can listen. Event detail is a small explicit object; inspect the standalone module to see its exact contract. Controls that demonstrate real clipboard, download, local file or local preference operations report the actual local outcome and do not pretend to communicate with a server.

The gallery has no dependencies, and source files can be served by a local static HTTP server. The separately named distribution packages and umbrella package remain a future release gate; the live gallery is not evidence that registry publication has happened.

Run `node scripts/control-catalog.mjs --json` from the project root for a complete machine-readable inventory of module paths, purposes, categories and literal custom event names. The Markdown default renders the same inventory as a table. The event list is generated from source, including variations such as `vesper-input`, rather than assuming every event matches the element name. A control can intentionally declare no custom event.

See the [mechanical control event contracts](mechanical-controls.md) for the direct-manipulation controls, timing, records and reversible previews.
