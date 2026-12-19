import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderStreamMarkdown, looksLikeMarkdown } from '../scripts/render-markdown.mjs';

test('表格、粗體、清單渲染成 HTML', () => {
  const html = renderStreamMarkdown('| 甲 | 乙 |\n|---|---|\n| 1 | **2** |\n\n- 一\n- 二');
  assert.match(html, /<table>/);
  assert.match(html, /<strong>2<\/strong>/);
  assert.match(html, /<ul>/);
});

test('內文裡的 HTML 當字面文字跳脫，不會執行', () => {
  const html = renderStreamMarkdown('<script>alert(1)</script> <img src=x onerror=alert(1)>');
  assert.ok(!/<script|<img|onerror=/.test(html.replace(/&lt;[^]*?&gt;/g, '')), html);
  assert.match(html, /&lt;script&gt;/);
});

test('連結只放行 http(s)、mailto 與站內相對網址，javascript: 與 data: 只留文字', () => {
  assert.match(renderStreamMarkdown('[好](https://example.com/a)'), /<a href="https:\/\/example\.com\/a"/);
  const bad = renderStreamMarkdown('[壞](javascript:alert(1)) [圖](data:text/html;base64,AAA)');
  assert.ok(!/href="javascript|href="data/.test(bad), bad);
  assert.match(bad, /壞/);
});

test('遠端圖片不載入，只留圖說', () => {
  const html = renderStreamMarkdown('![封面](https://example.com/x.png)');
  assert.ok(!/<img/.test(html), html);
  assert.match(html, /封面/);
});

test('單行換行保留，純文字短記不被判成 Markdown', () => {
  assert.match(renderStreamMarkdown('第一行\n第二行'), /<br>/);
  assert.equal(looksLikeMarkdown('今天天氣很好，我去走路。'), false);
  assert.equal(looksLikeMarkdown('# 標題'), true);
  assert.equal(looksLikeMarkdown('| a | b |\n|---|---|'), true);
});
