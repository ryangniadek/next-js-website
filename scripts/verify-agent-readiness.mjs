import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const baseUrl = process.env.TEST_BASE_URL ?? 'http://localhost:3000';

const llms = await readFile(new URL('../public/llms.txt', import.meta.url), 'utf8');
const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
for (const path of ['/', '/projects', '/experience', '/contact']) {
  assert.match(llms, new RegExp(`https://gniadek\\.net${path === '/' ? '/' : path}`), `llms.txt should document ${path}`);
  assert.match(sitemap, new RegExp(`<loc>https://gniadek\\.net${path === '/' ? '/' : path}</loc>`), `sitemap.xml should document ${path}`);
}
assert.match(llms, /Ryan Gniadek/, 'llms.txt should contain the site identity');
assert.match(llms, /https:\/\/linkedin\.com\/in\/ryangniadek/, 'llms.txt should contain the canonical LinkedIn profile');

async function get(path, headers = {}) {
  return fetch(new URL(path, baseUrl), { headers });
}

const home = await get('/');
const homeHtml = await home.text();
assert.equal(home.status, 200, 'homepage should return 200');
assert.match(home.headers.get('vary') ?? '', /(^|,\s*)Accept(,|$)/i, 'HTML homepage should vary on Accept');
assert.match(homeHtml, /<h1[^>]*>Ryan Gniadek<\/h1>/, 'homepage should contain a server-rendered H1');
assert.ok(homeHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length >= 500, 'homepage should contain at least 500 characters of raw text');
assert.match(homeHtml, /application\/ld\+json/, 'homepage should contain JSON-LD');
assert.match(homeHtml, /schema\.org/, 'homepage JSON-LD should use schema.org');

const missing = await get('/agent-readiness-missing-page');
const missingBody = await missing.text();
assert.equal(missing.status, 404, 'missing page should return 404');
assert.match(missingBody, /sitemap\.xml/, '404 should point agents to the sitemap');
assert.match(missingBody, /llms\.txt/, '404 should point agents to llms.txt');

const markdown = await get('/', { Accept: 'text/markdown' });
const markdownBody = await markdown.text();
assert.equal(markdown.status, 200, 'markdown homepage should return 200');
assert.match(markdown.headers.get('content-type') ?? '', /^text\/markdown(?:;|$)/i, 'markdown response should use text/markdown');
assert.match(markdown.headers.get('vary') ?? '', /(^|,\s*)Accept(,|$)/i, 'markdown response should vary on Accept');
assert.match(markdownBody, /^# Ryan Gniadek/m, 'markdown response should have a markdown heading');

for (const path of ['/llms.txt', '/sitemap.xml']) {
  const response = await get(path);
  assert.equal(response.status, 200, `${path} should return 200`);
  assert.match(response.headers.get('content-type') ?? '', path.endsWith('.xml') ? /application\/xml|text\/xml/i : /text\/plain/i, `${path} should have a machine-readable content type`);
}

console.log('Agent readiness checks passed.');
