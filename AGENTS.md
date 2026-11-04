# Project instructions for agents

## Scope

This is Ryan Gniadek's personal website, built with Next.js Pages Router and MDX. Preserve the existing visual design, static-page behavior, redirects, and external destination URLs unless the user explicitly asks for a product change.

Do not use em dashes in user-facing writing or new project documentation.

## Agent-readiness contract

The following behaviors are intentional and must remain true:

- The homepage must render meaningful content in the initial HTML response without JavaScript. It must contain one visible `<h1>` with `Ryan Gniadek` and at least 500 characters of readable text.
- Unknown paths must return HTTP 404. The 404 page must include links to `/`, `/projects`, `/experience`, `/contact`, `/sitemap.xml`, and `/llms.txt` so an agent can recover.
- Requests that explicitly accept Markdown, such as `Accept: text/markdown`, must receive a Markdown representation for supported content routes. The response must use `Content-Type: text/markdown` and `Vary: Accept, Accept-Encoding`.
- HTML responses must also vary on `Accept` because HTML and Markdown share canonical URLs.
- The homepage must include Person JSON-LD with Ryan's name, description, canonical URL, job title, employer, and identity links.
- `public/llms.txt` and `public/sitemap.xml` are public machine-readable files. Keep their URLs, route list, canonical domain, and identity links aligned with the site.

## Required updates when changing content

Whenever a page, route, redirect, canonical URL, contact method, employer, social profile, project, or work-history item changes:

1. Update the visible page content.
2. Update the corresponding Markdown in `proxy.ts` if the route is Markdown-negotiated.
3. Update `public/llms.txt` when the change affects the site's identity, primary pages, projects, work history, or contact details.
4. Update `public/sitemap.xml` when a public indexable route is added or removed. Do not add external redirect destinations as sitemap URLs.
5. Update the JSON-LD in `components/layout.tsx` when identity, employer, job title, canonical URL, or `sameAs` links change.
6. Update the 404 recovery links if the set of primary navigation routes changes.
7. Run `npm run build` and `npm run test:agent-readiness` against the built server.

Do not claim that search ranking or brand-name discoverability is fixed by source changes alone. Ranking still requires indexing, consistent external identity signals, and possibly verified listings or press links.

## Verification

From the project root:

```sh
npm run build
npm run start
npm run test:agent-readiness
```

The readiness test checks server-rendered homepage content, JSON-LD, the real 404 response, Markdown negotiation and caching headers, and both machine-readable public files. For a non-default server, use `TEST_BASE_URL`, for example `TEST_BASE_URL=http://localhost:3001 npm run test:agent-readiness`.

When reviewing a change, also inspect exact responses with:

```sh
curl -i https://gniadek.net/
curl -i -H 'Accept: text/markdown' https://gniadek.net/
curl -i https://gniadek.net/path-that-does-not-exist
curl -i https://gniadek.net/llms.txt
curl -i https://gniadek.net/sitemap.xml
```

If the built server or production host differs from the expected result, fix the implementation or report the deployment/configuration gap. Do not silently weaken the test.
