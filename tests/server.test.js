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
  for (let index = 1; index <= 3; index += 1) {
    assert.match(html, new RegExp(`/systems/fr/session-0${index}/course\\.html`));
  }
});

test('canonical English index and translated learner route are served under /en', async () => {
  const indexResponse = await fetch(`${baseUrl}/en/`);
  const index = await indexResponse.text();
  assert.equal(indexResponse.status, 200);
  assert.match(index, /<html lang="en">/);
  assert.equal((index.match(/class="session"/g) || []).length, 30);
  assert.equal((index.match(/class="support-link/g) || []).length, 150);

  const lessonResponse = await fetch(`${baseUrl}/en/beginner/session-01/webpage/index.html`);
  assert.equal(lessonResponse.status, 200);
  assert.match(await lessonResponse.text(), /<html\b[^>]*lang="en"/i);

  const retiredAcademyData = await fetch(`${baseUrl}/en/data/llms.js`);
  assert.equal(retiredAcademyData.status, 404, 'the former 129-topic academy must not remain the English product');
});

test('three systems sessions and all five interactives are served', async () => {
  for (const locale of ['fr', 'en']) {
    for (let index = 1; index <= 3; index += 1) {
      const response = await fetch(`${baseUrl}/systems/${locale}/session-0${index}/course.html`);
      const html = await response.text();
      assert.equal(response.status, 200);
      assert.match(html, new RegExp(`<html lang="${locale}">`));
      assert.match(html, /<details class="answer">/);
    }
  }
  for (const slug of ['tokenizer', 'cpu-gpu', 'quantization', 'kv-cache', 'attention-memory-lab']) {
    assert.equal((await fetch(`${baseUrl}/interactives/${slug}.html`)).status, 200);
  }
});

test('French fusion assets are served from the shared asset namespace', async () => {
  const response = await fetch(`${baseUrl}/assets/fusion/wave-3/assets/world-model-loop.svg`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type') || '', /^image\/svg\+xml/);
  assert.match(await response.text(), /<svg\b/i);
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

test('all 150 canonical English material routes return rendered content', async () => {
  const routes = [];
  for (const level of ['beginner', 'intermediate', 'advanced']) {
    for (let index = 1; index <= 10; index += 1) {
      const session = `session-${String(index).padStart(2, '0')}`;
      routes.push(
        `/en/${level}/${session}/webpage/index.html`,
        `/en/${level}/${session}/doc-prof/guide.html`,
        `/en/${level}/${session}/exercises/exercises.html`,
        `/en/${level}/${session}/quiz/quiz.html`,
        `/en/${level}/${session}/slides/slides.html`,
      );
    }
  }
  const results = await Promise.all(routes.map(async route => ({ route, status: (await fetch(baseUrl + route)).status })));
  assert.deepEqual(results.filter(item => item.status !== 200), []);
});

test('French lesson routes remain available with reciprocal English links', async () => {
  for (const route of [
    '/fr/beginner/session-01/webpage/index.html',
    '/beginner/session-01/webpage/index.html',
  ]) {
    const response = await fetch(`${baseUrl}${route}`);
    const html = await response.text();
    assert.equal(response.status, 200);
    assert.match(html, /<!DOCTYPE html>/i);
    assert.match(html, /hreflang="en"/i);
    assert.match(html, /href="\/en\/beginner\/session-01\/webpage\/index\.html"/i);
  }
});

test('file resolver blocks traversal outside a route root', () => {
  assert.equal(safeFile('/tmp/course', '../../etc/passwd'), null);
  assert.equal(safeFile('/tmp/course', '/etc/passwd'), null);
});
