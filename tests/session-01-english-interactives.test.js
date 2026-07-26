const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const pagePath = path.resolve(__dirname, '../canonical/en/intermediate/session-01/webpage/index.html');
const page = fs.readFileSync(pagePath, 'utf8');

function block(start, end) {
  const from = page.indexOf(start);
  const to = page.indexOf(end, from);
  assert.notEqual(from, -1, `missing block start: ${start}`);
  assert.notEqual(to, -1, `missing block end: ${end}`);
  return page.slice(from, to);
}

test('English Session 1 tokenizer presets and embedding labels are English', () => {
  assert.match(page, /value="Artificial intelligence transforms our work\."/);
  assert.match(page, /data-txt="the cat sleeps"/);
  assert.match(page, /data-txt="counterrevolutionaries"/);
  assert.match(page, /data-txt="recieve \(with a typo\)"/);

  const clusters = block('const CLUSTERS={', '\n\n  let view=');
  for (const word of ['rabbit', 'horse', 'bird', 'fish', 'cow', 'mouse', 'red', 'blue', 'green', 'yellow', 'lawyer', 'baker', 'architect', 'nurse', 'king', 'queen', 'man', 'woman']) {
    assert.match(clusters, new RegExp(`"${word}"`), `missing English embedding label: ${word}`);
  }
  assert.doesNotMatch(clusters, /"(?:lapin|cheval|oiseau|poisson|vache|souris|rouge|bleu|vert|jaune|avocat|boulanger|architecte|infirmier|roi|reine|homme|femme)"/);
});

test('English Session 1 attention examples are coherent English sentences', () => {
  const attention = block('const SENTENCES=[', '\n\n  let current=');
  assert.match(attention, /words:\["The","trophy","does","not","fit","in","the","suitcase","because","it","is","too","large"\]/);
  assert.match(attention, /words:\["The","bat","flew","past","the","old","baseball","bat"\]/);
  assert.match(page, /Sentence 2: one word, two meanings/);
  assert.doesNotMatch(attention, /"(?:trophée|ne|rentre|valise|car|est|trop|grand|L'|avocat|mange|bien|mûr|wall)"/i);
  assert.doesNotMatch(attention, /<strong>(?:il|trophée|rentre|avocat|mange|mûr)<\/strong>/i);
});

test('English Session 1 learner prose uses natural English terminology', () => {
  assert.match(page, />3 · Attention</);
  assert.match(page, /assigns an <strong>importance weight<\/strong>/);
  assert.match(page, /Click a word to see where its attention is focused\./);
  assert.match(page, /The complete pipeline/);
  assert.doesNotMatch(page, /difficult for him|a point for reading|<span class="badge">Synthesis<\/span>|The complete channel/);
});
