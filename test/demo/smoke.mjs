// Serves the built Angular demo, loads it with a stubbed identity provider, and checks that sign in starts a PKCE redirect.
// Usage: node test/demo/smoke.mjs demos/angular-capacitor/www
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import { chromium } from 'playwright';

const root = resolve(process.argv[2]);
const contentTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};
const server = createServer(async (request, response) => {
  const path = join(root, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
  // Angular routes like /landing have no file, so they get index.html.
  const file = path.startsWith(root) && extname(path) ? path : join(root, 'index.html');
  try {
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((started) => server.listen(0, 'localhost', started));
const baseUrl = `http://localhost:${server.address().port}`;
const issuer = 'https://localhost:5001';
const failures = [];
const check = (ok, message) => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${message}`);
  if (!ok) failures.push(message);
};

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});
page.on('pageerror', (error) => errors.push(error.message));

await page.route(`${issuer}/**`, (route) => {
  if (route.request().url().endsWith('/.well-known/openid-configuration')) {
    return route.fulfill({
      json: {
        issuer,
        authorization_endpoint: `${issuer}/connect/authorize`,
        token_endpoint: `${issuer}/connect/token`,
        end_session_endpoint: `${issuer}/connect/endsession`,
        userinfo_endpoint: `${issuer}/connect/userinfo`,
        revocation_endpoint: `${issuer}/connect/revocation`,
      },
    });
  }
  return route.fulfill({ contentType: 'text/html', body: '<h1>Authorize</h1>' });
});

await page.goto(baseUrl);
const signIn = page.locator('ion-button', { hasText: 'Sign In' });
const landed = await signIn.waitFor({ timeout: 30000 }).then(
  () => true,
  () => false,
);
check(landed, `app starts and shows the landing page (at ${page.url()})`);

if (landed) {
  await Promise.all([page.waitForURL(/\/connect\/authorize/, { timeout: 30000 }).catch(() => {}), signIn.click()]);
  const url = new URL(page.url());
  check(
    url.origin + url.pathname === `${issuer}/connect/authorize`,
    `sign in redirects to the authorization endpoint (at ${url.origin}${url.pathname})`,
  );
  check(url.searchParams.get('code_challenge_method') === 'S256', 'sign in sends a PKCE challenge');
  check(context.pages().length === 1, 'sign in stays in the same window');
}
check(errors.length === 0, `no console errors${errors.length ? ': ' + errors.join(' | ') : ''}`);

await browser.close();
server.close();
if (failures.length) process.exit(1);
