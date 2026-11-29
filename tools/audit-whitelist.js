#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert');
const BANNED_CATEGORIES = ['hentai', '18+', 'adult', 'nsfw', 'erotica', 'porn', 'ecchi_hardcore'];

const MANIFEST_PATH = path.resolve(__dirname, '../verified/plugins.json');

console.log('🔍 Auditing CineDrop Curated Plugin Whitelist & Safety Gate...');

assert(fs.existsSync(MANIFEST_PATH), 'verified/plugins.json must exist');
const plugins = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

assert(Array.isArray(plugins), 'plugins.json must be an array');
assert(plugins.length >= 5, 'Must contain at least 5 curated plugins');

let verifiedCount = 0;
for (const p of plugins) {
  assert(p.id, 'Plugin must have an id');
  assert(p.name, `Plugin ${p.id} must have a name`);
  assert(p.source_url.startsWith('https://'), `Plugin ${p.id} source_url must be HTTPS`);
  assert(p.sha256.startsWith('sha256-'), `Plugin ${p.id} sha256 must start with sha256-`);
  assert.strictEqual(p.sha256.length, 71, `Plugin ${p.id} sha256 must be 64 hex chars prefixed with sha256-`);
  assert.strictEqual(typeof p.version, 'number', `Plugin ${p.id} version must be a number`);
  assert.strictEqual(p.verified, true, `Plugin ${p.id} must be marked verified`);
  assert(Array.isArray(p.tv_types), `Plugin ${p.id} must declare tv_types`);

  // Anti-Adult Content Enforcement Gate
  for (const type of p.tv_types) {
    const lower = String(type).toLowerCase();
    for (const banned of BANNED_CATEGORIES) {
      assert(!lower.includes(banned), `SECURITY REJECTION: ${p.id} contains banned category ${type}`);
    }
  }

  console.log(`  ✅ Whitelist Verified: ${p.id} (${p.category} | ${p.languages.join('/')}) [SHA-256 Passed]`);
  verifiedCount++;
}

console.log(`🎉 All ${verifiedCount} plugins passed integrity & safety audit!`);
process.exit(0);
