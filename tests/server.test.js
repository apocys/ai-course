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

test('canonical English index exposes all 43 sessions and translated learner routes under /en', async () => {
  const indexResponse = await fetch(`${baseUrl}/en/`);
  const index = await indexResponse.text();
  assert.equal(indexResponse.status, 200);
  assert.match(index, /<html lang="en">/);
  assert.equal((index.match(/class="session"/g) || []).length, 43);
  assert.equal((index.match(/class="support-link/g) || []).length, 215);

  const lessonResponse = await fetch(`${baseUrl}/en/beginner/session-01/webpage/index.html`);
  assert.equal(lessonResponse.status, 200);
  assert.match(await lessonResponse.text(), /<html\b[^>]*lang="en"/i);

  const retiredAcademyData = await fetch(`${baseUrl}/en/data/llms.js`);
  assert.equal(retiredAcademyData.status, 404, 'the former 129-topic academy must not remain the English product');
});

test('three systems sessions and all four interactives are served', async () => {
  for (const locale of ['fr', 'en']) {
    for (let index = 1; index <= 3; index += 1) {
      const response = await fetch(`${baseUrl}/systems/${locale}/session-0${index}/course.html`);
      const html = await response.text();
      assert.equal(response.status, 200);
      assert.match(html, new RegExp(`<html lang="${locale}">`));
      assert.match(html, /<details class="answer">/);
    }
  }
  for (const slug of ['tokenizer', 'cpu-gpu', 'quantization', 'kv-cache']) {
    assert.equal((await fetch(`${baseUrl}/interactives/${slug}.html`)).status, 200);
  }
});

test('all 130 additive bilingual support routes and eight curriculum labs are served', async () => {
  const sessions = {
    beginner: [11],
    intermediate: [11],
    advanced: Array.from({ length: 11 }, (_, index) => index + 11),
  };
  const supports = ['webpage/index.html', 'doc-prof/guide.html', 'exercises/exercises.html', 'quiz/quiz.html', 'slides/slides.html'];
  const routes = [];
  for (const locale of ['fr', 'en']) for (const [level, numbers] of Object.entries(sessions)) {
    for (const number of numbers) for (const support of supports) {
      routes.push(`/${locale}/${level}/session-${String(number).padStart(2, '0')}/${support}`);
    }
  }
  const results = await Promise.all(routes.map(async route => ({ route, status: (await fetch(baseUrl + route)).status })));
  assert.equal(routes.length, 130);
  assert.deepEqual(results.filter(item => item.status !== 200), []);
  for (const slug of ['training-step', 'pretraining-pipeline', 'optimizer-checkpoint', 'qkv-attention', 'linear-delta-memory', 'chunk-gate-memory', 'cache-mla-comparison', 'moe-attnres']) {
    assert.equal((await fetch(`${baseUrl}/interactives/curriculum/${slug}.html`)).status, 200);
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
