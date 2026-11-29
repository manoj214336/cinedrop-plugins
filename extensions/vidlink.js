// CineDrop JS Extension — VidLink Pro (QuickJS-NG)
const SOURCE_INFO = {
  id: 'vidlink',
  name: 'VidLink Pro',
  version: 1,
  types: ['movie', 'tv']
};

function _extractStreams(html, referer) {
  const out = [];
  const seen = new Set();
  const m3u8Re = /https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/gi;
  const mp4Re = /https?:\/\/[^\s"'<>\\]+\.mp4[^\s"'<>\\]*/gi;
  for (const m of html.match(m3u8Re) || []) {
    if (!seen.has(m)) {
      seen.add(m);
      out.push({ sourceName: 'VidLink Pro', url: m, quality: '1080p', isHls: true, headers: { Referer: referer } });
    }
  }
  for (const m of html.match(mp4Re) || []) {
    if (!seen.has(m)) {
      seen.add(m);
      out.push({ sourceName: 'VidLink Pro', url: m, quality: '1080p', isHls: false, headers: { Referer: referer } });
    }
  }
  return out;
}

async function getStreams(contentId, contentType, season, episode) {
  const target = contentType === 'movie'
    ? `https://vidlink.pro/movie/${contentId}`
    : `https://vidlink.pro/tv/${contentId}/${season || 1}/${episode || 1}`;
  const html = await proxyGet(target);
  if (!html) return [];
  const extracted = _extractStreams(html, target);
  return extracted.length > 0 ? extracted : [{ sourceName: 'VidLink Pro', url: target, quality: 'Auto', isHls: false, headers: { Referer: 'https://vidlink.pro/' } }];
}

async function healthCheck() {
  const html = await proxyGet('https://vidlink.pro/movie/550');
  return Boolean(html && html.length > 0);
}
