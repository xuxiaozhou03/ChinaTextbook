import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('flipbook uses PDF.js and reads selected files locally', () => {
  assert.match(html, /pdfjs\.getDocument/);
  assert.match(html, /file\.arrayBuffer\(\)/);
  assert.match(html, /type="file"[^>]*accept="application\/pdf/);
});

test('knowledge point annotations are independent and locally persisted', () => {
  assert.match(html, /localStorage\.getItem/);
  assert.match(html, /localStorage\.setItem/);
  assert.match(html, /function pins\(/);
  assert.match(html, /function edit\(/);
  assert.match(html, /function add\(/);
});

test('reader includes navigation, zoom and responsive layout', () => {
  for (const id of ['prev', 'next', 'current', 'minus', 'plus', 'mark']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /@media\(max-width:640px\)/);
});

test('PDF bytes are not posted to a server', () => {
  assert.doesNotMatch(html, /fetch\([^)]*method\s*:\s*['"]POST/i);
  assert.doesNotMatch(html, /XMLHttpRequest/);
});
