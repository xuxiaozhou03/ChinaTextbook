import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('opens the built-in grade 2 textbook sample without asking for an upload', () => {
  assert.match(html, /人教版 · 小学数学二年级上册/);
  assert.match(html, /assets\/grade2-time\/page-95\.jpg/);
  assert.match(html, /pdf:100/);
  assert.doesNotMatch(html, /type="file"/);
  assert.doesNotMatch(html, /选择一本 PDF|打开 PDF/);
});

test('textbook pages link to meaningful learning explorations', () => {
  for (const id of ['minute', 'five', 'daily', 'read', 'schedule', 'quarter']) {
    assert.match(html, new RegExp('id:"' + id + '"'));
  }
  assert.match(html, /data-point/);
  assert.match(html, /function openPoint\(/);
});

test('interactive clock lets learners manipulate the minute hand', () => {
  assert.match(html, /id="clockFace"/);
  assert.match(html, /id="minuteRange"/);
  assert.match(html, /function setClockFromPointer\(/);
  assert.match(html, /function drawClock\(/);
  assert.match(html, /分针走过一个小格，表示经过1分钟/);
  assert.match(html, /经过60分钟，就是1小时/);
});

test('reader includes page navigation and responsive mobile layout', () => {
  for (const id of ['prev', 'next', 'pageIndex', 'progressBar', 'hotspots']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /@media\(max-width:680px\)/);
});
