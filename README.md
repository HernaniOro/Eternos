This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Publishing

Every push to `main` runs the [Deploy to GitHub Pages](.github/workflows/deploy.yml) workflow. It builds the static site with `npm run build` and publishes the `out` folder to <https://hernanioro.github.io/Eternos/>. The same workflow can be started by hand from the Actions tab to publish `main` again.

The workflow needs two repository settings: the Pages source set to **GitHub Actions** (Settings → Pages), and the `github-pages` environment allowing deployments from `main`.

`Eternos.apk` is the Android build. The workflow does not rebuild it, so it is only as new as its last commit.
