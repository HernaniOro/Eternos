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

The same run builds the Android app from `main` and publishes it with the site, at <https://hernanioro.github.io/Eternos/Eternos.apk>. Each build carries a higher version number and the same signature, so a phone installs it over the build it already has. If the Android build fails, the run publishes nothing and the site stays as it was.

The workflow needs these repository settings:

- the Pages source set to **GitHub Actions** (Settings → Pages), and the `github-pages` environment allowing deployments from `main`;
- two Actions secrets holding the app's signing key: `ETERNOS_KEYSTORE_BASE64`, a PKCS #12 keystore encoded as base64 with its key under the alias `eternos`, and `ETERNOS_KEYSTORE_PASSWORD`, its password.

The signing key is kept nowhere else. Android accepts an update only from the key that signed the installed app, so the workflow refuses to publish an APK signed with any other key. Replacing a lost key means changing the certificate fingerprint in the workflow, and every phone then has to remove the app and install it again.

The APK that used to sit in this repository, built in April 2026, has another app id (`com.mirabiles.app`) and another signature. The published app (`com.eternos.app`) installs beside it and starts empty; the old one can then be removed.
