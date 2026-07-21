#!/usr/bin/env node
'use strict';

const acorn = require('acorn');
const walk = require('acorn-walk');

const SELECTOR_METHODS = new Set([
  'closest', 'getElementById', 'getElementsByClassName', 'getElementsByName',
  'getElementsByTagName', 'matches', 'querySelector', 'querySelectorAll',
]);
const EVENT_METHODS = new Set(['addEventListener', 'dispatchEvent', 'removeEventListener']);
const TECHNICAL_METHODS = new Set(['getAttribute', 'hasAttribute', 'removeAttribute', 'setAttribute']);
const TECHNICAL_BINDINGS = new Set([
  'class', 'className', 'color', 'event', 'href', 'id', 'key', 'method', 'name',
  're', 'selector', 'src', 'state', 'status', 'style', 'type',
]);

function memberName(node) {
  if (!node || node.type !== 'MemberExpression' || node.computed) return null;
  return node.property.type === 'Identifier' ? node.property.name : null;
}

function isProtectedContext(node, ancestors) {
  const parent = ancestors.at(-2);
  const grandparent = ancestors.at(-3);
  if (!parent) return false;

  if ((parent.type === 'Property' || parent.type === 'PropertyDefinition' || parent.type === 'MethodDefinition')
      && parent.key === node && !parent.computed) return true;
  if (parent.type === 'Property' && parent.value === node && !parent.computed) {
    const key = parent.key.type === 'Identifier' ? parent.key.name : parent.key.value;
    if (TECHNICAL_BINDINGS.has(key)) return true;
  }
  if (parent.type === 'VariableDeclarator' && parent.init === node
      && parent.id.type === 'Identifier' && TECHNICAL_BINDINGS.has(parent.id.name)) return true;
  if (parent.type === 'AssignmentExpression' && parent.right === node
      && parent.left.type === 'MemberExpression' && TECHNICAL_BINDINGS.has(memberName(parent.left))) return true;
  if (parent.type === 'MemberExpression' && parent.property === node && !parent.computed) return true;
  if (parent.type === 'ExpressionStatement' && parent.directive) return true;
  if (parent.type === 'TaggedTemplateExpression' && parent.quasi === node) return true;

  if (parent.type === 'CallExpression') {
    const argumentIndex = parent.arguments.indexOf(node);
    const method = memberName(parent.callee);
    if (SELECTOR_METHODS.has(method)) return true;
    if (EVENT_METHODS.has(method) && argumentIndex === 0) return true;
    if (method === 'classList' || method === 'setProperty') return true;
    if (TECHNICAL_METHODS.has(method) && argumentIndex === 0) return true;
  }

  if (parent.type === 'NewExpression' && parent.callee.type === 'Identifier'
      && ['Event', 'CustomEvent', 'RegExp'].includes(parent.callee.name)) return true;
  if (grandparent && grandparent.type === 'TaggedTemplateExpression' && grandparent.quasi === parent) return true;
  return false;
}

function extractLiterals(source) {
  const ast = acorn.parse(source, {
    allowHashBang: true,
    allowReturnOutsideFunction: true,
    ecmaVersion: 'latest',
    sourceType: 'script',
  });
  const literals = [];
  // Acorn offsets count UTF-16 code units; Python slices Unicode code points.
  // Convert offsets here so emoji before a literal cannot shift generated edits.
  const codePointOffset = index => Array.from(source.slice(0, index)).length;

  walk.ancestor(ast, {
    Literal(node, ancestors) {
      if (typeof node.value !== 'string' || node.regex || isProtectedContext(node, ancestors)) return;
      literals.push({
        kind: 'string',
        start: codePointOffset(node.start),
        end: codePointOffset(node.end),
        value: node.value,
      });
    },
    TemplateElement(node, ancestors) {
      const template = ancestors.at(-2);
      const value = node.value.cooked ?? node.value.raw;
      if (!value || isProtectedContext(template, ancestors.slice(0, -1))) return;
      literals.push({
        kind: 'template',
        start: codePointOffset(node.start),
        end: codePointOffset(node.end),
        value,
      });
    },
  });

  return literals.sort((left, right) => left.start - right.start);
}

module.exports = { extractLiterals };

if (require.main === module) {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => { input += chunk; });
  process.stdin.on('end', () => {
    try {
      process.stdout.write(`${JSON.stringify(extractLiterals(input))}\n`);
    } catch (error) {
      process.stderr.write(`${error.stack || error}\n`);
      process.exitCode = 1;
    }
  });
}
