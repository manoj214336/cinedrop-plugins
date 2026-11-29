// CineDrop JS Extension — VidLink Anime (QuickJS-NG)
const SOURCE_INFO = {
  id: 'vidlink_anime',
  name: 'VidLink Anime',
  version: 1,
  types: ['anime']
};

async function getStreams(contentId, contentType, season, episode) {
  const ep = episode || 1;
  const subUrl = `https://vidlink.pro/anime/${contentId}/${ep}/sub`;
  const dubUrl = `https://vidlink.pro/anime/${contentId}/${ep}/dub`;
  const html = await proxyGet(subUrl);
  if (!html) return [];
  const m3u8 = html.match(/https?:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/gi) || [];
  if (m3u8.length > 0) {
    return m3u8.map(u => ({ sourceName: 'VidLink Anime', url: u, quality: '1080p', isHls: true, headers: { Referer: subUrl } }));
  }
  return [
    { sourceName: 'VidLink Anime · Sub', url: subUrl, quality: 'Auto', isHls: false, headers: { Referer: 'https://vidlink.pro/' } },
    { sourceName: 'VidLink Anime · Dub', url: dubUrl, quality: 'Auto', isHls: false, headers: { Referer: 'https://vidlink.pro/' } }
  ];
}

async function healthCheck() {
  const html = await proxyGet('https://vidlink.pro/anime/21/1/sub');
  return Boolean(html && html.length > 0);
}
