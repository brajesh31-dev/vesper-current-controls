# Package distribution and release gate

The gallery can be used before the registry release. Package source generation is local-only, independent from publishing, and does not contact a registry.

```sh
node scripts/prepare-packages.mjs ./new-package-output
node --test tests/package-source.test.mjs
```

The output directory must not exist; this protects existing release artifacts. Each independent module is copied byte for byte into its own package source folder. The umbrella exposes subpath imports so consumers do not need to load the entire collection. Both carry the MIT code license and original artwork notice. No runtime dependencies are declared.

| Package | Proposed installation once published | Import |
| --- | --- | --- |
| Individual module | `npm install @brajesh31-dev/vesper-flux-latch` | `import "@brajesh31-dev/vesper-flux-latch"` |
| Umbrella | `npm install @brajesh31-dev/vesper-current-controls` | `import "@brajesh31-dev/vesper-current-controls/flux-latch"` |

The package source names are candidates, not a claim that these versions are available in either registry. See the [verified candidate checkpoint](release-checkpoint.md) for actual offline archive and installation results.

## Release checks

1. Complete and verify all 233 controls.
2. Generate fresh release source: `node scripts/prepare-packages.mjs ./new-release-output --release`. The script rejects an incomplete catalog.
3. Confirm package names and versions are available, create archives using the supported package manager, and verify clean installs and byte-level integrity.
4. Complete desktop/mobile, keyboard/touch, and reduced-motion browser checks.
5. Use an authorized release path, retaining notices and checksums. Verify actual release assets and registry versions before reporting a release.

Do not publish candidates, overwrite tags, or bypass approval or registry restrictions. A successful Pages deployment is not a successful package release.
