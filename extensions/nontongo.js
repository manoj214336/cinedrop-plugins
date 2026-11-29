// CineDrop JS Extension — NontonGo (QuickJS-NG)
const SOURCE_INFO = {
  id: 'nontongo',
  name: 'NontonGo',
  version: 1,
  types: ['movie', 'tv']
};

async function getStreams(contentId, contentType, season, episode) {
  const target = contentType === 'movie'
    ? `https://www.nontongo.win/embed/movie/${contentId}`
    : `https://www.nontongo.win/embed/tv/${contentId}/${season || 1}/${episode || 1}`;
  const html = await proxyGet(target);
  if (!html) return [];
  const m3u8 = html.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/gi) || [];
  if (m3u8.length > 0) {
    return m3u8.map(u => ({ sourceName: 'NontonGo', url: u, quality: '1080p', isHls: true, headers: { Referer: target } }));
  }
  return [{ sourceName: 'NontonGo', url: target, quality: 'Auto', isHls: false, headers: { Referer: 'https://www.nontongo.win/' } }];
}

async function healthCheck() {
  const html = await proxyGet('https://www.nontongo.win/embed/movie/550');
  return Boolean(html && html.length > 0);
}
