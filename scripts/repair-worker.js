#!/usr/bin/env node
'use strict';

// Narrow, verified repair for the broken multiline WOLF_JS string.
// Refuse to edit if the surrounding source no longer matches exactly.
const fs = require('node:fs');
const path = require('node:path');

const file = path.resolve(__dirname, '..', 'panel-silence-worker.js');
const source = fs.readFileSync(file, 'utf8');
const lines = source.split(/\r?\n/);
const start = lines.findIndex((line) => line.startsWith('  const WOLF_JS = "'));
if (start < 0) throw new Error('Expected WOLF_JS string was not found; refusing to modify source.');

const marker = "ساخته شده با قدرت توسط مستر یوسف";
const footer = lines[start].includes(marker)
  ? start
  : lines.findIndex((line, index) => index > start && line.includes(marker));
if (footer < 0) throw new Error('Expected MASTER YOUSEF footer marker was not found; refusing to modify source.');

const next = lines[footer + 1] || '';
if (!next.startsWith('        + \'<div class=\\"wolf-foot-sub\\" style=')) {
  throw new Error('Unexpected line after WOLF_JS footer; refusing to modify source.');
}

if (lines[footer].endsWith('\\')) {
  process.stdout.write('WOLF_JS line continuation already present; no change needed.\\n');
  process.exit(0);
}
if (!lines[footer].endsWith("'")) {
  throw new Error('Footer line does not end at the expected string boundary; refusing to modify source.');
}

lines[footer] += '\\';
fs.writeFileSync(file, lines.join('\n'), 'utf8');
process.stdout.write('Applied one verified line-continuation repair to WOLF_JS.\\n');
