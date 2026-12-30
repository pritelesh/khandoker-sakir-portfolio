import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import chromePath from './chrome-path.mjs';

const root = process.cwd();
function fontFace(family, pkg, file, weightRange) {
  const base64 = fs
    .readFileSync(path.join(root, 'node_modules', '@fontsource-variable', pkg, 'files', file))
    .toString('base64');
  return `@font-face{font-family:"${family}";font-style:normal;font-weight:${weightRange};src:url(data:font/woff2;base64,${base64}) format("woff2-variations");}`;
}

const fonts = [
  fontFace('Inter', 'inter', 'inter-latin-wght-normal.woff2', '100 900'),
  fontFace('Plus Jakarta Sans', 'plus-jakarta-sans', 'plus-jakarta-sans-latin-wght-normal.woff2', '200 800'),
].join('\n');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${fonts}
*{box-sizing:border-box;margin:0;padding:0}
body{width:1200px;height:630px;overflow:hidden;font-family:"Inter",sans-serif;color:#f3f6fa;background:#070a0f}
.card{position:relative;width:1200px;height:630px;padding:58px 64px 52px;overflow:hidden;
background:
 radial-gradient(46% 65% at 91% 4%, rgba(255,138,31,.32), transparent 66%),
 radial-gradient(35% 50% at 4% 100%, rgba(56,189,248,.08), transparent 70%),
 radial-gradient(50% 55% at 70% 105%, rgba(251,191,36,.10), transparent 70%),
 linear-gradient(135deg,#0c121b 0%,#070a0f 55%,#080c12 100%);}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.045) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse 85% 85% at 65% 15%,#000 10%,transparent 76%)}
.ring{position:absolute;right:-180px;top:-230px;width:760px;height:760px;border-radius:50%;border:1px dashed rgba(255,255,255,.13)}
.ring.two{right:-110px;top:-160px;width:620px;height:620px;border-style:solid;border-color:rgba(255,255,255,.07)}
.inner{position:relative;z-index:2;display:flex;flex-direction:column;height:100%}
.top{display:flex;align-items:center;justify-content:space-between}
.logo{font-family:"Plus Jakarta Sans",sans-serif;font-size:35px;font-weight:800;letter-spacing:-.06em;line-height:1}
.logo span{color:#ff8a1f}
.top-note{font-size:14px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#9aa7b8}
.main{display:grid;grid-template-columns:1.35fr .65fr;gap:42px;align-items:center;flex:1;padding:20px 0 14px}
.badge{display:inline-flex;align-items:center;gap:11px;padding:11px 17px;border:1px solid rgba(255,255,255,.11);border-radius:999px;background:rgba(18,25,36,.62);font-size:15.5px;font-weight:500;color:#d7dfe9;box-shadow:inset 0 1px 0 rgba(255,255,255,.07)}
.dot{width:9px;height:9px;border-radius:50%;background:#34d399;box-shadow:0 0 14px rgba(52,211,153,.85)}
.badge i{display:inline-block;width:5px;height:5px;border-radius:50%;background:#ff8a1f;margin:0 2px}
h1{margin-top:24px;font-family:"Plus Jakarta Sans",sans-serif;font-size:84px;font-weight:800;line-height:.96;letter-spacing:-.055em}
h1 span{display:block;padding-bottom:6px;background:linear-gradient(100deg,#ffc16b 0%,#ff8a1f 48%,#ffd166 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.roles{margin-top:20px;font-family:"Plus Jakarta Sans",sans-serif;font-size:17.5px;font-weight:600;letter-spacing:-.015em;color:#dbe3ed;white-space:nowrap}
.roles b{color:#ff982f;font-weight:500;margin:0 9px}
.summary{margin-top:15px;max-width:670px;font-size:17px;line-height:1.62;color:#93a1b4}
.summary strong{color:#dfe6ef;font-weight:600}
.side{display:flex;flex-direction:column;gap:13px;transform:rotate(-1.2deg)}
.kpi{position:relative;padding:18px 20px 17px;border:1px solid rgba(255,255,255,.09);border-radius:22px;background:linear-gradient(160deg,rgba(24,33,47,.86),rgba(11,16,24,.72));box-shadow:0 22px 50px rgba(0,0,0,.36),inset 0 1px 0 rgba(255,255,255,.09);backdrop-filter:blur(14px)}
.kpi:first-child{border-color:rgba(255,138,31,.35)}
.kpi .label{font-size:11px;font-weight:700;letter-spacing:.19em;text-transform:uppercase;color:#93a1b4}
.kpi .value{margin-top:8px;font-family:"Plus Jakarta Sans",sans-serif;font-size:38px;font-weight:800;letter-spacing:-.05em;line-height:1;color:#f3f6fa}
.kpi .value em{font-style:normal;color:#ff8a1f}
.kpi .sub{margin-top:6px;font-size:13.5px;color:#a6b2c2}
.chip{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:5px 9px;border-radius:7px;border:1px solid rgba(255,255,255,.09);font-size:9.5px;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:#93a1b4}
.chip.hot{border-color:rgba(255,138,31,.34);background:rgba(255,138,31,.12);color:#f3f6fa}
.foot{display:flex;align-items:center;justify-content:space-between;padding-top:18px;border-top:1px solid rgba(255,255,255,.08);font-size:13.5px;color:#7f8da1}
.foot b{color:#cad5e2;font-weight:600}
</style></head><body><div class="card">
<div class="grid"></div><div class="ring"></div><div class="ring two"></div>
<div class="inner">
  <div class="top">
    <div class="logo">KSH<span>.</span></div>
    <div class="top-note">Executive Portfolio · 2026</div>
  </div>
  <div class="main">
    <div>
      <div class="badge"><span class="dot"></span>Open to Opportunities<i></i>Malaysia &amp; International</div>
      <h1>Khandoker<span>Sakir Hussain</span></h1>
      <div class="roles">IT Service Management<b>|</b>IT Operations<b>|</b>Partner &amp; Procurement Operations</div>
      <p class="summary"><strong>12+ years</strong> driving operational excellence across IT service desks, Oracle ERP controls, and partner governance—including <strong>9+ years at bKash</strong>, Bangladesh's leading fintech.</p>
    </div>
    <div class="side">
      <div class="kpi">
        <div class="label">IT Operations &amp; ITSM</div>
        <div class="value">12<em>+</em> Years</div>
        <div class="sub">Service desks, operations &amp; governance</div>
      </div>
      <div class="kpi">
        <div class="label">Fintech tenure</div>
        <div class="value">9<em>+</em> Years</div>
        <div class="sub">Fintech at bKash · Bangladesh's leading fintech</div>
      </div>
      <div class="kpi">
        <div class="label">Enterprise systems</div>
        <div class="value">Oracle <em>ERP</em></div>
        <div style="margin-top:4px"><span class="chip">Migrate</span> <span class="chip hot">Control</span> <span class="chip">Assure</span></div>
      </div>
    </div>
  </div>
  <div class="foot"><span><b>Service reliability</b> · <b>ERP controls</b> · <b>Partner governance</b></span><span>ITSM · IT Operations · Procurement</span></div>
</div></div></body></html>`;

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(root, 'public', 'og-image.png') });
await browser.close();
console.log('OG image written');
