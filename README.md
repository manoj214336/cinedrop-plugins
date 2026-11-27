# CineDrop Curated Plugin Whitelist & Governance (B1)

## Architecture: Why .cs3 is Native DEX Bytecode, NOT JavaScript

CloudStream extensions (`.cs3`) are renamed ZIP archives containing native Android Dalvik Executable bytecode:

```
Plugin.cs3 (Renamed ZIP)
├── classes.dex   ← Compiled Kotlin/Java Android bytecode
└── manifest.json ← Plugin metadata, API version & tvTypes
```

### Key Performance & Battery Implications
- **Low CPU & Battery Overhead**: Android's `DexClassLoader` executes compiled DEX instructions natively with hardware acceleration. There is zero JavaScript engine interpretation or JIT overhead (unlike JS-based WebView plugins).
- **Isolation**: Each plugin is loaded into its own independent `DexClassLoader`. A crash in one provider cannot terminate the host app or other providers.
- **Integrity Guarantee**: Every plugin in `verified/plugins.json` is anchored by a cryptographic SHA-256 hash. If an upstream binary changes, the app rejects execution until verified by the curation pipeline.

## Whitelisted Providers Overview

| Plugin ID | Category | Language | Verified SHA-256 | Description |
|---|---|---|---|---|
| `MultiMoviesProvider` | Movies/Series | Hindi / English | `sha256-3a7d8...` | Bollywood, Hindi Dubbed & Hollywood |
| `HiAnime` | Anime | English (Sub/Dub) | `sha256-1609c...` | Fast anime streaming with episode guide |
| `AnimePahe` | Anime | English (Sub/Dub) | `sha256-f39e2...` | High-efficiency 720p/1080p anime |
| `HDhub4u` | Movies/Series | Hindi / Dual Audio | `sha256-a8e13...` | Indian theatrical & regional releases |
| `AnimeDekhoProvider` | Anime | Hindi Dub | `sha256-75f36...` | Dedicated Hindi anime dubs |
| `FourKHDHub` | Movies | English (4K) | `sha256-9d324...` | Pristine UHD WEB-DL remuxes |
| `TorraStream` | Torrent | English (4K) | `sha256-5541b...` | Sequential 4K torrent streaming |
| `StremioX` | Torrent | English | `sha256-2dbfa...` | Multi-provider Stremio addon resolver |

## Security Policy: Anti-Adult Content Filtering
All plugins are scanned using `tools/verify-plugin.js`. Any plugin declaring categories such as `Hentai`, `Adult`, `18+`, `NSFW`, or `Erotica` is strictly blocked and rejected from the whitelist.
