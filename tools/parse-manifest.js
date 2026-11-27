#!/usr/bin/env node
/**
 * CineDrop Manifest Parser Utility
 * 
 * Safely extracts and validates manifest.json metadata from CloudStream .cs3 packages.
 */

const fs = require('node:fs');
const path = require('node:path');

function extractManifestFromZipBuffer(buffer) {
  // Simple in-memory search for manifest.json within the uncompressed or stored ZIP directory
  const manifestStringPattern = '"name"';
  const bufferString = buffer.toString('utf-8', 0, Math.min(buffer.length, 65536));
  
  const manifestIndex = bufferString.indexOf(manifestStringPattern);
  if (manifestIndex === -1) {
    return null;
  }

  // Find enclosing JSON braces
  const startBrace = bufferString.lastIndexOf('{', manifestIndex);
  if (startBrace === -1) return null;

  let openBraces = 0;
  let endBrace = -1;

  for (let i = startBrace; i < bufferString.length; i++) {
    if (bufferString[i] === '{') openBraces++;
    if (bufferString[i] === '}') {
      openBraces--;
      if (openBraces === 0) {
        endBrace = i;
        break;
      }
    }
  }

  if (endBrace !== -1) {
    try {
      const jsonSnippet = bufferString.substring(startBrace, endBrace + 1);
      return JSON.parse(jsonSnippet);
    } catch {
      return null;
    }
  }

  return null;
}

module.exports = {
  extractManifestFromZipBuffer
};
