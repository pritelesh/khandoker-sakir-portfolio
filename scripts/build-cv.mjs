import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import chromePath from './chrome-path.mjs';

const root = process.cwd();
const output = path.join(root, 'public', 'Khandoker-Sakir-Hussain-CV.pdf');
const previewDir = path.join(root, 'shots');

function fontFace(family, file, weightRange) {
  const fontPath = path.join(root, 'node_modules', '@fontsource-variable', file[0], 'files', file[1]);
  const base64 = fs.readFileSync(fontPath).toString('base64');
  return `@font-face {
    font-family: "${family}";
    font-style: normal;
    font-display: block;
    font-weight: ${weightRange};
    src: url(data:font/woff2;base64,${base64}) format("woff2-variations");
  }`;
}

const inter = fontFace(
  'Inter',
  ['inter', 'inter-latin-wght-normal.woff2'],
  '100 900',
);
const jakarta = fontFace(
  'Plus Jakarta Sans',
  ['plus-jakarta-sans', 'plus-jakarta-sans-latin-wght-normal.woff2'],
  '200 800',
);

let html = fs.readFileSync(path.join(root, 'cv', 'cv.html'), 'utf8');
html = html.replace('/*__FONT_INTER__*/', inter).replace('/*__FONT_JAKARTA__*/', jakarta);

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
});

const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });

fs.mkdirSync(path.dirname(output), { recursive: true });
await page.pdf({
  path: output,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '0', right: '0', bottom: '0', left: '0' },
});

if (process.env.CV_PREVIEW === '1') {
  fs.mkdirSync(previewDir, { recursive: true });
  await page.setViewportSize({ width: 794, height: 1123 });
  await page.emulateMedia({ media: 'screen' });
  await page.screenshot({ path: path.join(previewDir, 'cv-preview.png'), fullPage: true });
}

await browser.close();
console.log(`CV written to ${output}`);
