# Nikilesh Solutions demo

A static, multi-page website demo for Nikilesh Solutions.

## Build locally

Requirements: Node.js 22.

```sh
npm ci
npm run build
```

The deployable site is generated in `_site/`.

## Deploy to Cloudflare Pages

1. Import this GitHub repository in Cloudflare Pages.
2. Select production branch `main`.
3. Set build command to `npm run build`.
4. Set build output directory to `_site`.
5. Set root directory to `/` and deploy.

The build produces a self-contained static site; no framework preset or environment variables are required.
