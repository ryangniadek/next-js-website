This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Cloudflare Workers

The project uses the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare/get-started).
OpenNext and Wrangler are installed locally and pinned in the lockfile, so deployment does not need to run automatic framework migration.

In Cloudflare Workers Builds, configure:

- Build command: `npm run build:cloudflare`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Worker name: `next-js-website`

The build command runs `next build` and creates `.open-next/worker.js` and `.open-next/assets`.
It also extracts the slideshow's embedded JPEGs into separate files in the Worker output to meet Cloudflare's 25 MiB asset limit. The original self-contained `public/files/slideshow.html`, image bytes, slide order, and public slideshow URL are preserved.
The deploy command uploads that output using `wrangler.jsonc`. Do not use `.next` as the Worker entry point.
Prerendered pages use OpenNext's read-only static assets cache, so this site does not require an R2 bucket. Content updates require a new build and deployment.

For a local preview in the Workers runtime:

```sh
npm ci
npm run preview
```

Run `TEST_BASE_URL=http://localhost:8787 npm run test:agent-readiness` against the preview.
The adapter currently warns that Node.js middleware, including `proxy.ts`, is experimental. Verify Markdown negotiation in the Worker preview before deployment.

To build and deploy from an authenticated local environment, run `npm run deploy`.
After deployment, run `TEST_BASE_URL=https://gniadek.net npm run test:agent-readiness` to check the public host.

Contact [me](mailto:ryan@gniadek.net) with any questions!
