#!/usr/bin/env node
/**
 * CineDrop Source Discovery Utility (Reference-Only, Zero APK Downloads)
 *
 * Fetches upstream index.min.json catalogs to extract clean, SFW, non-torrent
 * streaming source names, languages, and baseUrls into `reference/discovered-sources.json`
 * so you can author pure `.js` extensions in `extensions/` without bundling APKs.
 */
const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');

const REPOS = [
  {
    id: 'yuzono',
    url: 'https://raw.githubusercontent.com/yuzono/anime-repo/repo/index.min.json',
  },
  {
    id: 'secozzi',
    url: 'https://raw.githubusercontent.com/Secozzi/aniyomi-extensions/repo/index.min.json',
  },
];

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'CineDrop-Source-Fetcher/1.0' } }, (res) => {
      if (res.statusCode !== 200) {
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      let raw = '';
      res.on('data', (chunk) => { raw += chunk; });
      res.on('end', () => {
        try {
          resolve(JSON.parse(raw));
        } catch (err) {
          reject(err);
        }
      });
    }).on('error', reject);
  });
}

async function main() {
  const discovered = [];
  const seenUrls = new Set();

  for (const repo of REPOS) {
    try {
      const list = await fetchJson(repo.url);
      if (!Array.isArray(list)) continue;

      for (const item of list) {
        if (item.nsfw !== 0 || item.torrent !== 0) continue;
        const name = String(item.name || '');
        if (name.toLowerCase().includes('outdated app')) continue;

        const sources = Array.isArray(item.sources) ? item.sources : [];
        for (const src of sources) {
          const baseUrl = String(src.baseUrl || '').trim();
          if (!baseUrl.startsWith('https://')) continue;
          const key = `${src.name || name}|${baseUrl}`;
          if (seenUrls.has(key)) continue;
          seenUrls.add(key);

          discovered.push({
            name: String(src.name || name).replace(/^Aniyomi:\s*/i, '').trim(),
            lang: String(src.lang || item.lang || 'en'),
            baseUrl,
            repoOrigin: repo.id,
          });
        }
      }
    } catch (err) {
      console.warn(`Skipped ${repo.id}: ${err.message}`);
    }
  }

  const outDir = path.resolve(__dirname, '../reference');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'discovered-sources.json');
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        note: 'Reference-only SFW non-torrent baseUrls for authoring pure .js extensions. No APKs downloaded.',
        count: discovered.length,
        sources: discovered,
      },
      null,
      2
    ) + '\n'
  );
  console.log(`Saved ${discovered.length} clean SFW source baseUrls to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
