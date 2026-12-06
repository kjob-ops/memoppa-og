export default {
  async fetch(request) {
    const url = new URL(request.url);
    const title = url.searchParams.get('title') || 'プロンプトシェア専用メモ帳';
    const preview = url.searchParams.get('preview') || '今日はパクる側。いつか、パクられる側。';

    const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#0a1628"/>
      <rect x="0" y="0" width="6" height="630" fill="#0F6E56"/>
      <text x="88" y="180" font-family="Arial" font-size="18" fill="#5DCAA5">memoppa</text>
      <text x="88" y="300" font-family="Arial" font-size="52" font-weight="bold" fill="white">${title.slice(0, 22)}</text>
      <text x="88" y="380" font-family="Arial" font-size="26" fill="#9FE1CB">${preview.slice(0, 38)}</text>
      <text x="88" y="595" font-family="Arial" font-size="16" fill="rgba(255,255,255,0.3)">memoppa.app</text>
    </svg>`;

    return new Response(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
        'Cache-Control': 'public, max-age=300',
      },
    });
  },
};