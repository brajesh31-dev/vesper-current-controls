# Release candidate verification — 28 December 2026

This is a record of verified results, not a published v0.1.0 release.

| Gate | Result |
| --- | --- |
| Independent controls | 233/233 source modules and 233 loaded custom elements in the deployed desktop gallery |
| Original artwork | 387 source WebP assets |
| Source tests | Three passing suites; catalog, embedded artwork and package source verification |
| Pages | Deployment workflow 52295355583 successful |
| Source quality | Workflow 52295355531 successful |
| Package source | 233 individual packages plus one umbrella |
| Local packaging | 234 actual npm pack archives created offline; contents match source byte for byte |
| Local installs | All 234 packages installed from local tarballs with npm, scripts disabled; directory contents checked byte for byte |
| SHA-256 | All 234 archive checksums verified |
| Full browser matrix | Pending; the local Chromium executable is unavailable |
| GitHub Packages / npmjs | Not published or verified |
| Final release tag | Not created |

The archives are kept as an unpublished release candidate. Local install verification does not imply public registry availability. No package has runtime dependencies. The current source is available in the public repository and the gallery is deployed via Actions. Remaining browser and registry gates must be verified before creating a release tag.
