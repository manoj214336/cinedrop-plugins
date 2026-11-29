// CineDrop JS Extension — 2Embed (QuickJS-NG)
const SOURCE_INFO = {
  id: 'twoembed',
  name: '2Embed',
  version: 1,
  types: ['movie', 'tv']
};

async function getStreams(contentId, contentType, season, episode) {
  const target = contentType === 'movie'
    ? `https://www.2embed.cc/embed/${contentId}`
    : `https://www.2embed.cc/embedtv/${contentId}&s=${season || 1}&e=${episode || 1}`;
  const html = await proxyGet(target);
  if (!html) return [];
  const m3u8 = html.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/gi) || [];
  if (m3u8.length > 0) {
    return m3u8.map(u => ({ sourceName: '2Embed', url: u, quality: '1080p', isHls: true, headers: { Referer: target } }));
  }
  return [{ sourceName: '2Embed', url: target, quality: 'Auto', isHls: false, headers: { Referer: 'https://www.2embed.cc/' } }];
}

async function healthCheck() {
  const html = await proxyGet('https://www.2embed.cc/embed/550');
  return Boolean(html && html.length > 0);
}
