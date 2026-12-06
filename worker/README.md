# Cloudflare Worker 版 memoppa-og

リポジトリ直下の `pages/api/og.js` は Vercel（Next.js）版です。
`worker/` は Cloudflare に公開中の Worker「memoppa-og」をそのまま取り出したものです（バックアップ）。
memoppa 本体の OG 画像は現在、静的な og-card.png を使っているため、この Worker は自動デプロイしていません。
