import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

// This smoke test starts a disposable LOCAL Worker. It never deploys or edits DNS.
const host = 'http://127.0.0.1:8791';
const out = 'artifacts/cloudflare-migration/local-production-candidate-smoke.json';
const generatedHeaderFile = fs.readFileSync('dist/client/_headers', 'utf8');
assert.doesNotMatch(generatedHeaderFile, /^\s*X-Robots-Tag:\s*[^\n]*\bnoindex\b/im,
  'Production static _headers must not contain noindex');
const localConfig = 'dist/server/wrangler.production-local-test.json';
const originalConfig = JSON.parse(fs.readFileSync('dist/server/wrangler.json', 'utf8'));
fs.writeFileSync(localConfig, JSON.stringify({
  ...originalConfig, compatibility_date: '2026-06-18',
}, null, 2) + '\n');

const worker = spawn(process.execPath, [
  'node_modules/wrangler/bin/wrangler.js',
  'dev', '--config', localConfig, '--local', '--ip', '127.0.0.1', '--port', '8791',
], {
  env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let logs = '';
for (const stream of [worker.stdout, worker.stderr]) {
  stream.on('data', d => {logs = (logs + String(d)).slice(-6000);});
}
const report = { checkedAt: new Date().toISOString(), origin: host, routes: [], failed: [] };
async function request(route) {
  try {
    const res = await fetch(host + route, { redirect: 'manual', signal: AbortSignal.timeout(10000) });
    const body = (res.headers.get('content-type') || '').includes('text/html')
      ? (await res.text()).slice(0, 200000)
      : '';
    return { route, status: res.status, robots: res.headers.get('x-robots-tag') || '',
      location: res.headers.get('location') || '', body };
  } catch(e) { return { route, status: 0, robots: '', location: '', error: String(e?.message || e) }; }
}
try {
  let ready = false;
  for (let i = 0; i < 25; i++) {
    if (worker.exitCode !== null) throw new Error('Local Wrangler exited: '+logs.slice(-1400));
    const r = await request('/robots.txt');
    if (r.status === 200) {ready = true; break;}
    await sleep(500);
  }
  assert.ok(ready, 'Local Cloudflare production-candidate Worker failed to start: '+logs.slice(-1400));

  const guide="/guides/mac-mini-storage-check",links=["/บริการ/รับซื้อ-mac-mini","/blog/mac-mini-m4-มือสอง"],site="https://amphon.co.th";
links.push("/blog/imac-mac-mini-มือสอง-ขายอย่างไรให้ประเมินง่าย");
  const pages = [guide,...links,
    '/', '/about', '/contact', '/บริการ/รับซื้อโน๊ตบุ๊ค',
    '/บริการ/รับซื้อคอมพิวเตอร์', '/บริการ/รับซื้อ-macbook',
    '/บริการ/รับซื้อคอมบริษัท', '/บริการ/รับเหมาประมูลอุปกรณ์ไอที',
    '/พื้นที่ให้บริการ/ภูเก็ต', '/robots.txt', '/sitemap-index.xml',
  ];
  for (const route of pages) {
    const r = await request(route);
if([guide,'/',...links].includes(route)){
 assert.equal(r.status,200,route);
 assert.equal((r.body.match(/<h1\b/gi)||[]).length,1,route);
 const canon=r.body.match(/<link\b[^>]*rel=["']canonical["'][^>]*>/i)?.[0].match(/href=["']([^"']+)["']/i)?.[1];
 assert.equal(new URL(canon).href,new URL(site+route).href);
 assert.doesNotMatch(r.body,/<meta\b[^>]*name=["'](?:robots|googlebot)["'][^>]*noindex/i);
 const content=route===guide?r.body.match(/<article[^>]*seller-guide[^>]*>([\s\S]*?)<\/article>/i)?.[1]:r.body;
 assert.ok(content,route);
 const refs=[...content.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)].map(m=>decodeURI(new URL(m[1],site).pathname));
 if(route==='/')assert.equal(refs.filter(x=>x===guide).length,1);
 if(route===guide){assert.equal((content.match(/<h2\b/gi)||[]).length,4);assert.ok(content.includes("เทียบ Mac mini ชิปเดียวกันสองเครื่อง")&&content.includes("เครื่องที่มี SSD มากกว่าจะได้ราคาสูงกว่าเสมอไหม"));for(const l of links)assert.equal(refs.filter(x=>x===l).length,1);assert.ok(r.body.includes("ขาย Mac mini มือสอง ดูความจุ SSD ตรงไหนเมื่อมีไดรฟ์ภายนอก"));}
 console.log("RC92 Preview OK",route);
 }
    report.routes.push({route, status:r.status, noindex:/noindex/i.test(r.robots)});
    if (r.status!==200) report.failed.push(route+' expected 200 got '+r.status);
    if (/noindex/i.test(r.robots)) report.failed.push(route+' has forbidden Production X-Robots-Tag noindex');
    if (/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(r.body||'')) {
      report.failed.push(route+' has forbidden HTML meta robots noindex');
    }
  }

  for (const route of ['/about/', '/บริการ/รับซื้อโน๊ตบุ๊ค/', '/พื้นที่ให้บริการ/ภูเก็ต/']) {
    const r = await request(route);
    report.routes.push({route,status:r.status,location:r.location});
    if(r.status!==308) report.failed.push(route+' expected 308 got '+r.status);
  }
  for (const route of [
    '/บริการ/รับซื้อกล้องฟิลัม',
    '/บริการ/รับซื้อกล้องฟีล์ม',
    '/บริการ/รับซื้อกล้องฟิล์ล',
  ]) {
    const r=await request(route);
    report.routes.push({route,status:r.status,location:r.location});
    if(r.status!==308 || !r.location) report.failed.push(route+' expected 308 with Location');
  }
  for(const route of ['/__amp_invalid_production_smoke__','/บริการ/__amp_invalid_production_smoke__']) {
    const r=await request(route);
    report.routes.push({route,status:r.status});
    if(r.status!==404) report.failed.push(route+' expected 404 got '+r.status);
  }

  // Runtime regression: exercise every Vercel exact redirect in the generated
  // LOCAL Cloudflare Worker rather than trusting only static _redirects parity.
  // No production request, DNS or worker deployment is performed.
  const originalRules = JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects;
  const exactRules = originalRules.filter(rule => rule.source !== '/:path+/');
  const dynamicRules = originalRules.filter(rule => rule.source === '/:path+/');
  assert.equal(exactRules.length, 260, 'Expected 260 Vercel exact redirect sources');
  assert.equal(dynamicRules.length, 1, 'Expected one dynamic legacy redirect rule');
  let exactChecked = 0;
  const exactRedirectFailures = [];
  function targetPath(value) {
    if (!value) return '';
    const url = new URL(value, host);
    // Normalize percent-encoded UTF-8 without losing a deliberately escaped slash.
    return decodeURI(url.pathname);
  }
  for (let start = 0; start < exactRules.length; start += 8) {
    const batch = exactRules.slice(start, start + 8);
    const results = await Promise.all(batch.map(async rule => {
      const r = await request(rule.source);
      const expectedStatus = rule.statusCode ?? (rule.permanent ? 308 : 307);
      const actualTarget = targetPath(r.location);
      const expectedTarget = targetPath(rule.destination);
      return { source: rule.source, status: r.status, expectedStatus,
        target: actualTarget, expectedTarget, ok: r.status === expectedStatus &&
          actualTarget === expectedTarget };
    }));
    for (const result of results) {
      exactChecked++;
      if (!result.ok) {
        exactRedirectFailures.push(result);
        report.failed.push('legacy redirect mismatch ' + result.source +
          ' ' + result.status + '/' + result.expectedStatus +
          ' ' + result.target + '/' + result.expectedTarget);
      }
    }
  }
  const dynamicRuleResponse = await request('/about/');
  const dynamicPassed = dynamicRuleResponse.status === 308 &&
    targetPath(dynamicRuleResponse.location) === '/about';
  if (!dynamicPassed) {
    report.failed.push('dynamic catch-all trailing-slash redirect mismatch: ' +
      dynamicRuleResponse.status + ' ' + (dynamicRuleResponse.location || ''));
  }
  report.legacyRedirectParity = {
    totalSourceRules: originalRules.length, exactChecked,
    exactFailed: exactRedirectFailures.length,
    dynamicRules: dynamicRules.length, dynamicPassed,
    failures: exactRedirectFailures,
  };
  console.log('AMPHON_261_RUNTIME_REDIRECT_QA ' + JSON.stringify({
    total: originalRules.length, exactChecked, exactFailed: exactRedirectFailures.length,
    dynamicChecked: 1, dynamicPassed, failedSample: exactRedirectFailures.slice(0, 8),
  }));

  const api=await request('/api/google-reviews');
  report.routes.push({route:api.route,status:api.status,robots:api.robots});
  // API-only noindex is intentionally allowed for Google Reviews JSON, not HTML pages.
  if(api.status!==503 || !/noindex/i.test(api.robots)) {
    report.failed.push('local Google Reviews API must fail safely without secrets');
  }

  console.log(JSON.stringify({pass:report.failed.length===0,
    checked:report.routes.length,failed:report.failed,
    pagesIndexable:pages.length,
  },null,2));
  assert.equal(report.failed.length,0,report.failed.join('\n'));
} finally {
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n','utf8');
  worker.kill('SIGTERM');
  await sleep(450);
  if(worker.exitCode===null)worker.kill('SIGKILL');
  worker.stdout.destroy();
  worker.stderr.destroy();
}

