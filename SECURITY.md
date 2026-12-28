# Security and privacy

Vesper is a static control demonstration, not a device controller or identity system. It does not make network requests for user-entered text, files, demo preferences or concealed sample input. File readers validate type and size; local preview uses escaped text or decoded image rendering without executing uploaded scripts. Browser-dependent features such as clipboard and audio report actual failures.

Use only non-sensitive preferences in local storage. The concealed field example should not be used as a credential manager. Application integration must enforce authorization and validation on its own server.

Please report a reproducible vulnerability privately using the repository's available GitHub security reporting channel if enabled. Include the affected version, impact and minimal reproduction; avoid public sensitive data.
