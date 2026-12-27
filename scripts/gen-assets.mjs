import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("/workspace/site10-research/enc/node_modules/playwright");

const rhd700 = readFileSync(resolve("fonts/red-hat-display-latin-700-normal.woff2")).toString("base64");
const golos400 = readFileSync(resolve("fonts/golos-text-latin-400-normal.woff2")).toString("base64");
const golos600 = readFileSync(resolve("fonts/golos-text-latin-600-normal.woff2")).toString("base64");
const mono600 = readFileSync(resolve("fonts/azeret-mono-latin-600-normal.woff2")).toString("base64");

const ogHtml = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
@font-face { font-family: "Red Hat Display"; src: url("data:font/woff2;base64,${rhd700}") format("woff2"); font-weight: 700; }
@font-face { font-family: "Golos Text"; src: url("data:font/woff2;base64,${golos400}") format("woff2"); font-weight: 400; }
@font-face { font-family: "Golos Text"; src: url("data:font/woff2;base64,${golos600}") format("woff2"); font-weight: 600; }
@font-face { font-family: "Azeret Mono"; src: url("data:font/woff2;base64,${mono600}") format("woff2"); font-weight: 600; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  width: 1200px; height: 630px; background: #F7F1E3;
  font-family: "Golos Text", sans-serif; color: #151B28;
  display: flex; align-items: center; justify-content: center;
}
.board {
  width: 1136px; height: 566px; background: #FFFDF8;
  border: 2px solid #DDD3BF; border-radius: 18px; overflow: hidden;
  display: flex; flex-direction: column;
}
.top {
  background: #162B5C; color: #FFFDF8; padding: 28px 36px;
  border-bottom: 4px solid #C96A14; display: flex; justify-content: space-between; align-items: center;
}
.brand { font-family: "Red Hat Display", sans-serif; font-size: 40px; font-weight: 700; letter-spacing: -0.02em; }
.sub { color: #FDE7C8; font-size: 18px; margin-top: 6px; }
.pill { background: #156B45; color: #FFFDF8; padding: 10px 20px; border-radius: 999px; font-size: 16px; font-weight: 600; }
.rows { padding: 22px 36px; display: flex; flex-direction: column; gap: 14px; flex: 1; justify-content: center; }
.row {
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
  border: 1.5px solid #DDD3BF; border-radius: 10px; padding: 14px 20px; background: #FFFFFF;
}
.row.base { background: #F7F1E3; border-color: #C96A14; }
.city { font-family: "Red Hat Display", sans-serif; font-size: 24px; font-weight: 700; width: 220px; }
.time { font-family: "Azeret Mono", monospace; font-size: 26px; font-weight: 600; color: #162B5C; width: 150px; }
.ribbon {
  flex: 1; height: 34px; border-radius: 6px; border: 1px solid #DDD3BF; position: relative;
  background: linear-gradient(90deg, #162B5C 0% 25%, #FDE7C8 25% 34%, #FFFDF8 34% 72%, #FDE7C8 72% 82%, #162B5C 82% 100%);
  overflow: hidden;
}
.ov { position: absolute; top: 0; left: 42%; width: 22%; height: 6px; background: #156B45; }
.line { position: absolute; top: 0; bottom: 0; left: 52%; width: 4px; background: #C96A14; }
.foot {
  padding: 14px 36px; border-top: 1.5px solid #DDD3BF; display: flex; justify-content: space-between;
  font-size: 16px; color: #4A5568;
}
.url { font-family: "Azeret Mono", monospace; font-weight: 600; color: #162B5C; }
</style>
</head>
<body>
  <div class="board">
    <div class="top">
      <div>
        <div class="brand">Hoursweep</div>
        <div class="sub">World Clock, IANA Time Zone Converter &amp; Meeting Overlap Planner</div>
      </div>
      <div class="pill">100% Browser-Side · IANA Intl</div>
    </div>
    <div class="rows">
      <div class="row base"><div class="city">New York</div><div class="time">09:00 EST</div><div class="ribbon"><div class="ov"></div><div class="line"></div></div></div>
      <div class="row"><div class="city">London</div><div class="time">14:00 GMT</div><div class="ribbon"><div class="ov"></div><div class="line"></div></div></div>
      <div class="row"><div class="city">New Delhi</div><div class="time">19:30 IST</div><div class="ribbon"><div class="ov"></div><div class="line"></div></div></div>
      <div class="row"><div class="city">Tokyo</div><div class="time">23:00 JST</div><div class="ribbon"><div class="ov"></div><div class="line"></div></div></div>
    </div>
    <div class="foot">
      <span>24-Hour Celestial Meridian Ribbon · DST &amp; Half-Hour Offsets · .ics + PNG Export</span>
      <span class="url">hoursweep.vercel.app</span>
    </div>
  </div>
</body>
</html>`;

const iconSvg = readFileSync(resolve("favicon.svg"), "utf8");

const browser = await chromium.launch({ executablePath: "/opt/google/chrome/chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(ogHtml, { waitUntil: "networkidle" });
await page.screenshot({ path: resolve("og.jpg"), type: "jpeg", quality: 92 });

for (const size of [192, 512]) {
  const p = await browser.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<!doctype html><html><body style="margin:0;width:${size}px;height:${size}px;display:flex">${iconSvg.replace('width="64" height="64"', `width="${size}" height="${size}"`)}</body></html>`);
  await p.screenshot({ path: resolve(`icon-${size}.png`), type: "png" });
  await p.close();
}

await browser.close();
console.log("Generated og.jpg, icon-192.png, icon-512.png.");
