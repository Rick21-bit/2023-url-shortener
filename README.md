# url-shortener

a tiny url shortener api built with node, typescript and express.

## endpoints

- `POST /shorten` body `{ "url": "https://example.com" }` returns short code.
- `GET /:code` redirects to the original url.
- `GET /stats/:code` returns visit count.

## run

```bash
npm install
npm run build
npm start
```

links are stored in `links.json`.
