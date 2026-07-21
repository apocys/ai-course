#!/usr/bin/env node
const translate = require('google-translate-api-x');
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { input += chunk; });
process.stdin.on('end', async () => {
  try {
    const text = JSON.parse(input);
    const result = await translate(text, { from: 'fr', to: 'en', forceBatch: true, rejectOnPartialFail: true });
    const output = Array.isArray(result) ? result.map(item => item.text) : result.text;
    process.stdout.write(JSON.stringify(output));
  } catch (error) {
    process.stderr.write(`${error.stack || error}\n`);
    process.exitCode = 1;
  }
});
