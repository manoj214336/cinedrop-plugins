// CineDrop JS Extension — VidPrime (QuickJS-NG)
const SOURCE_INFO = {
  id: 'vidprime',
  name: 'VidPrime',
  version: 1,
  types: ['movie', 'tv']
};

async function getStreams(contentId, contentType, season, episode) {
  const target = contentType === 'movie'
    ? `https://vidprime.top/movie/${contentId}`
    : `https://vidprime.top/tv/${contentId}/${season || 1}/${episode || 1}`;
  const html = await proxyGet(target);
  if (!html) return [];
  const m3u8 = html.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/gi) || [];
  if (m3u8.length > 0) {
    return m3u8.map(u => ({ sourceName: 'VidPrime', url: u, quality: '1080p', isHls: true, headers: { Referer: target } }));
  }
  return [{ sourceName: 'VidPrime', url: target, quality: 'Auto', isHls: false, headers: { Referer: 'https://vidprime.top/' } }];
}

async function healthCheck() {
  const html = await proxyGet('https://vidprime.top/movie/550');
  return Boolean(html && html.length > 0);
}
