import { chromium } from '/home/jashan/.local/lib/node_modules/@playwright/mcp/node_modules/playwright/index.mjs';
import fs from 'fs';

const out = '/tmp/gleec_research/capture';
const browser = await chromium.launch({ headless: true, executablePath: '/home/jashan/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome', args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
const page = await ctx.newPage();
const reqs = [];
page.on('request', r => { reqs.push({ url: r.url(), method: r.method(), type: r.resourceType(), post: r.postData() ? r.postData().slice(0,500) : undefined }); });
page.on('console', m => { console.log('[console]', m.type(), m.text().slice(0,300)); });
page.on('pageerror', e => { console.log('[pageerror]', String(e).slice(0,500)); });
page.on('response', async r => { const u = r.url(); if (!/\.(png|jpg|jpeg|webp|glb|bin|mp3|woff2?|ttf|svg)(\?|$)/i.test(u)) { try { const ct = r.headers()['content-type']||''; if (/json|javascript|text/.test(ct)) { const t = await r.text(); fs.appendFileSync(out+'/responses.log', `\n=== ${r.status()} ${u}\n${t.slice(0,3000)}\n`); } } catch(e){} } });
await page.goto('https://gleec.com/', { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(e => console.log('goto err', e.message));
for (let i=0;i<12;i++) { await page.waitForTimeout(2500); await page.screenshot({ path: `${out}/load_${i}.png` }); console.log('shot', i); }
fs.writeFileSync(out+'/requests.json', JSON.stringify(reqs, null, 2));
console.log('total requests', reqs.length);
await browser.close();
