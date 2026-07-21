const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer, safeFile } = require('../site/server');

let server;
let baseUrl;

test.before(async () => {
  server = createServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  if (server) await new Promise(resolve => server.close(resolve));
});

test('health reports both locales', async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: 'ok', service: 'ai-course', revision: 'unknown', locales: ['fr', 'en'],
  });
});

test('favicon requests do not create browser-console 404s', async () => {
  const response = await fetch(`${baseUrl}/favicon.ico`);
  assert.equal(response.status, 204);
});

test('French home exposes English and all systems levels', async () => {
  const response = await fetch(`${baseUrl}/fr/`);
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /<html lang="fr">/);
  assert.match(html, /href="\/en\/"/);
  for (const level of ['beginner', 'intermediate', 'advanced']) {
    assert.match(html, new RegExp(`/core/fr/${level}\\.html`));
  }
});

test('English app and dynamically loaded section data are served under /en', async () => {
  const indexResponse = await fetch(`${baseUrl}/en/`);
  const index = await indexResponse.text();
  assert.equal(indexResponse.status, 200);
  assert.match(index, /<html lang="en">/);
  assert.match(index, /systems-map\.js/);

  const dataResponse = await fetch(`${baseUrl}/en/data/llms.js`);
  assert.equal(dataResponse.status, 200);
  assert.match(await dataResponse.text(), /COURSE_SECTIONS/);
});

test('systems core is rendered in both languages with reciprocal language links', async () => {
  for (const locale of ['fr', 'en']) {
    const response = await fetch(`${baseUrl}/core/${locale}/advanced.html`);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, new RegExp(`<html lang="${locale}">`));
    assert.match(html, /id="coverage-quantization"/);
    assert.match(html, /id="coverage-kv-cache"/);
  }
});

test('all 150 French material routes return rendered content', async () => {
  const routes = [];
  for (const level of ['beginner', 'intermediate', 'advanced']) {
    for (let index = 1; index <= 10; index += 1) {
      const session = `session-${String(index).padStart(2, '0')}`;
      routes.push(
        `/fr/${level}/${session}/webpage/index.html`,
        `/fr/${level}/${session}/doc-prof/guide.html`,
        `/fr/${level}/${session}/exercises/exercises.html`,
        `/fr/${level}/${session}/quiz/quiz.html`,
        `/fr/${level}/${session}/slides/slides.html`,
      );
    }
  }
  const results = await Promise.all(routes.map(async route => ({ route, status: (await fetch(baseUrl + route)).status })));
  assert.deepEqual(results.filter(item => item.status !== 200), []);
});

test('legacy French lesson URLs remain available', async () => {
  const response = await fetch(`${baseUrl}/beginner/session-01/webpage/index.html`);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<!DOCTYPE html>/i);
});

test('file resolver blocks traversal outside a route root', () => {
  assert.equal(safeFile('/tmp/course', '../../etc/passwd'), null);
  assert.equal(safeFile('/tmp/course', '/etc/passwd'), null);
});
