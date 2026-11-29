// CineDrop JS Extension — VidSrc (QuickJS-NG)
const SOURCE_INFO = {
  id: 'vidsrc',
  name: 'VidSrc',
  version: 1,
  types: ['movie', 'tv']
};

async function getStreams(contentId, contentType, season, episode) {
  const target = contentType === 'movie'
    ? `https://vidsrc-embed.ru/embed/movie/${contentId}`
    : `https://vidsrc-embed.ru/embed/tv/${contentId}/${season || 1}/${episode || 1}`;
  const html = await proxyGet(target);
  if (!html) return [];
  const m3u8 = html.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/gi) || [];
  if (m3u8.length > 0) {
    return m3u8.map(u => ({ sourceName: 'VidSrc', url: u, quality: '1080p', isHls: true, headers: { Referer: target } }));
  }
  return [{ sourceName: 'VidSrc', url: target, quality: 'Auto', isHls: false, headers: { Referer: 'https://vidsrc-embed.ru/' } }];
}

async function healthCheck() {
  const html = await proxyGet('https://vidsrc-embed.ru/embed/movie/550');
  return Boolean(html && html.length > 0);
}
