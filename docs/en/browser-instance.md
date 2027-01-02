# Browser demo

[Português](../pt-BR/browser-instance.md)

The **Demo** link opens `/play/` with the original Gravewright 0.6.2 tabletop and a
private Moonfall Vigil campaign. One visitor is the only participant and the
GM. No registration, application server, shared campaign or installation is
required. The website serves application files; it does not receive campaign
commands, sheets, chat messages, rolls or uploaded media.

The original views, templates, JavaScript, CSS, domain services and Channels
consumer are bundled from the public commit pinned in
`scripts/browser-lock.json`. JavaScript starts a dedicated Web Worker containing
Pyodide/WebAssembly. The original Python application and SQLite execute in that
worker, on the visitor's computer. This is not a JavaScript rewrite of the VTT
or a remote Python server.

`gravewright-browser-sw.js` routes the native interface's HTTP requests through
message ports to that worker. `native-transport.js` adapts its WebSocket transport
to the same local Channels consumer. No real network socket is opened for the
campaign. Native static files are copied byte-for-byte except for the recorded
Pixi compatibility rebuild described below; the rendered host page
receives only a transport bootstrap script. The service worker identifies the
VTT frames so that ordinary product pages continue to work normally. Frame
routing survives service-worker suspension. External requests from the VTT
frame are blocked, including by its content security policy.

Static responses preserve the native `/static/` URL while reading their bytes
from `/play/static/`. Relative imports must stay in the host import map's
namespace so the actor panel and tabletop share one drag/drop module. Returning
the fetched asset response directly changes its base URL and creates separate
module instances, silently preventing actor placement. The same public asset
mapping serves native module workers. The launcher waits for a new routing
worker to activate before opening the tabletop.

SQLite, uploaded media, package installations, configuration and the local secret
are stored under `/host/data` in the worker's virtual filesystem, persisted by
IDBFS to **IndexedDB in the visitor's browser profile**. Responses that report
changes are delivered after flushing storage. A Web Lock prevents separate tabs
from overwriting the same database. A different browser profile gets a different
campaign. Clearing this site's browser data removes the local campaign; private
browsing and browser eviction policies also affect retention. There is no cloud
backup. A storage failure is displayed and further changes are stopped.

The initial campaign uses the site's existing authorized artwork. It includes
Moonfall Abbey, the original three characters with editable mapped PDF sheets,
doors, walls, lights, a treasure chest, a six-page field guide, a quest, a roll
table, Lantern Watch and Trail to the archive. The abbey is inside the Isle of
Lanterns, a hexagonal map with regions, places and travel ready to use. It is created on first use, never reset on ordinary
reloads. All edits then use the native host's services and persistence.

The official Translator 0.2.2 package is bundled with its MIT license and
installed through the native package installer. `?lang=pt-BR` selects Portuguese
on first use; later visits preserve the visitor’s saved language choice.

A campaign saved by an earlier demo build opens in the current one. The native
migrations run on the visitor's database, and an older bundled Translator is
replaced through the same installer. A visitor who removed it keeps that choice.

## Wall detection on first use

Wall detection needs scikit-learn and SciPy, about 19 MB; NumPy already loads with the tabletop, which uses it for token sight. Opening the
tabletop does not download them. The first click on **Detect walls** shows a
download notice, keeps the tabletop usable and opens the native tool when the
libraries are ready. The adapter defers only the import of that host service;
its source, limits and results are unchanged. The files come from `play/runtime/`.

## Browser boundary

The demo runs the native tabletop locally. Multiplayer, a listening MCP server,
external assistant/ComfyUI processes, native installers and operating-system
subprocesses require the downloadable application. The browser cannot launch
those processes. Marketplace networking and automatic release checks are
unconfigured in this local profile. These constraints do not replace the native
interface with simulated tools. The browser needs WebAssembly, IndexedDB,
Service Workers, Web Locks and WebGL, served over HTTPS (or localhost).

Group messages use an in-memory channel layer that delivers without helper tasks,
because synchronous host code cannot wait for other tasks in this worker.

Daphne's TCP listener is unnecessary. The adapter runs synchronous Python work
serially in the dedicated worker instead of a thread pool; the native durable
automation-delay loop is started. `DJANGO_ALLOW_ASYNC_UNSAFE` is confined to this
single-worker browser profile. HTTP uses Django's in-process Client and its
private cookie jar, with local authentication; it does not expose a network
endpoint. No host security setting is changed in the downloadable VTT.

The current runtime uses CPython 3.14.2 / Pyodide 314.0.8. Pure-Python dependency
versions match the locked host environment. Emscripten wheels supply Pillow
12.2.0, cryptography 47.0.0, MarkupSafe 3.0.3, rpds-py 0.30.0, scikit-learn 1.8.0,
SciPy 1.18.0 and NumPy 2.4.6, plus the tzdata 2025.3 time zones. Pillow,
cryptography and the analysis libraries differ from the desktop environment's versions; browser
compatibility must be tested when updating either the host or runtime.

## Rebuild and verify

Use the Python environment of the pinned public host checkout, with its locked
dependencies installed. The builder reads only tracked source from the specified
commit, never that checkout's `.env`, database, media or installed extensions.
All downloaded runtime files have pinned SHA-256 checksums. Included dependency
licenses remain in their distributions; runtime licenses are under
`play/runtime/`. `play/host-provenance.json` records source and archive hashes.

The 0.6.2 host includes the Pixi zero-count draw correction in its native build.
The browser distribution uses those committed assets directly, without an
additional source patch. The retained historical patch documents the earlier
0.4.0 browser build; it is no longer applied. Source and archive hashes are
recorded in `host-provenance.json`.
The build also fingerprints the launcher, worker, Python adapters and archives.
The launcher passes that version to the worker's application downloads so an
existing visitor cannot keep using a cached host archive from an earlier build.

```sh
/path/to/host/.venv/bin/python scripts/build-browser.py --host /path/to/host --node /path/to/node
npm test
/path/to/python-with-playwright scripts/test-browser.py --browser /path/to/chromium
/path/to/python-with-playwright scripts/test-browser-tokens.py --browser /path/to/chromium
/path/to/python-with-playwright scripts/test-browser-upgrade.py --browser /path/to/chromium --previous /path/to/earlier-site
```

The browser test starts a **static file server**, opens the native interface,
uses real actions and restarts the browser with the same profile to verify
persistence. Its server request log distinguishes application-file downloads
from local virtual HTTP requests: campaign commands must never reach the static
server. WebGL invalid-operation warnings fail the test in every browser context,
including after restart and for a separate visitor. Test profiles and artifacts
stay under ignored `test-results/`.
The token scenario uses actual pointer drags from Actors on Moonfall, a new
empty map and a dungeon generated through Map Builder's procedural controls.
It checks rendered token targets, persisted records and restoration in a new
browser process. `--origin https://gravewright.com` repeats it on the deployed
demo using a disposable browser profile; its campaign stays local.

The upgrade scenario creates a campaign with an earlier demo build, then opens the
current build in the same browser profile. It checks the saved chat and tokens,
uploads a map, downloads the analysis libraries on demand, detects and confirms
walls, and opens a Portuguese table. Extract the earlier build with `git archive`
into an ignored directory; omit `--previous` to test only the current build.

Generated `play/host.zip`, `play/dependencies.zip`, `play/runtime/` and
`play/static/` are public application artifacts, not user data. GitHub Pages must
serve `.mjs` as JavaScript and `.wasm` as WebAssembly. Keep `.nojekyll` and the root
service worker; its scope must include the native host's `/game`, `/api`,
`/inside` and `/static` paths. The production domain serves this site at its root.
