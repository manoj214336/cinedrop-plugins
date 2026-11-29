# CineDrop Curated JS Extensions & Integrity Registry

## Architecture: Pure JavaScript (QuickJS-NG) Extensions

All CineDrop extensions are pure ES2020+ JavaScript files (`extensions/*.js`) executed cross-platform inside Flutter via `quickjs_engine` (QuickJS-NG), with zero native `.cs3` DEX or `.apk` extension binaries:

```
extensions/<plugin_id>.js
├── SOURCE_INFO       ← id, name, version, types (['movie','tv'] | ['anime'])
├── getStreams(...)   ← resolves stream/embed URLs via proxyGet(url)
└── healthCheck()     ← live probe verifying upstream availability
```

### Key Security & Performance Guarantees
- **Zero Native Bytecode**: Pure `.js` extensions run sandboxed inside QuickJS-NG on Android & iOS without `DexClassLoader` crashes or GPL lock-in.
- **CORS Proxy Routing**: `proxyGet(url)` routes requests through `cinedrop-stream-resolver.cinedrop-api.workers.dev/proxy?url=...` gated by `X-CineDrop-Token`.
- **SHA-256 Integrity**: Every extension in `verified/plugins.json` is pinned by its exact SHA-256 hash and verified before execution.

## Verified Active Extensions (Live-Tested)

| Plugin ID | Category | Types | Domain |
|---|---|---|---|
| `vidlink` | Movies & Series | `Movie`, `TvSeries` | `vidlink.pro` |
| `twoembed` | Movies & Series | `Movie`, `TvSeries` | `2embed.cc` |
| `vidprime` | Movies & Series | `Movie`, `TvSeries` | `vidprime.top` |
| `vidsrc` | Movies & Series | `Movie`, `TvSeries` | `vidsrc-embed.ru` |
| `vidsrc_su` | Movies & Series | `Movie`, `TvSeries` | `vidsrc.su` |
| `nontongo` | Movies & Series | `Movie`, `TvSeries` | `nontongo.win` |
| `vidlink_anime` | Anime | `Anime` (Sub/Dub) | `vidlink.pro/anime` |

## Audit & Safety Policy
Run `node tools/audit-whitelist.js` to validate HTTPS URLs, SHA-256 hashes, and strict SFW category filtering (`hentai`, `18+`, `adult`, `nsfw`, `erotica`, `porn`, `ecchi_hardcore` are rejected).
