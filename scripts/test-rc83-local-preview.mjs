// Test the built static homepage over loopback only. No publication.
import {createServer} from 'node:http';
import {readFileSync,existsSync} from 'node:fs';
import {once} from 'node:events';
import assert from 'node:assert/strict';
const path=['dist/client/index.html','dist/index.html'].find(x=>existsSync(x));
assert.ok(path,'Missing built homepage');
const html=readFileSync(path);
const server=createServer((req,res)=>{
 if(req.url!=='/'||req.method!=='GET'){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Robots-Tag':'noindex'});
 res.end(html);
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
try{
 const r=await fetch('http://127.0.0.1:'+server.address().port+'/',{redirect:'error',signal:AbortSignal.timeout(5000)});
 assert.equal(r.status,200);
 const src=await r.text();
 assert.equal((src.match(/<title\b[^>]*>/ig)||[]).length,1);
 assert.equal((src.match(/<h1\b/ig)||[]).length,1);
 const title=src.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1].trim();
 const description=src.match(/<meta\b[^>]*name="description"[^>]*>/i)?.[0].match(/content="([^"]+)"/i)?.[1];
 const canonical=src.match(/<link\b[^>]*rel="canonical"[^>]*>/i)?.[0].match(/href="([^"]+)"/i)?.[1];
 assert.ok(title?.includes('AMPHON TRADING'));
 assert.ok(description?.length>40);
 assert.match(canonical||'',/^https:\/\/(www\.)?amphon\.co\.th\/?$/);
 console.log('RC83_LOCAL_PREVIEW_OK',JSON.stringify({path,status:r.status,title,description,canonical,h1:1}));
}finally{server.close();server.closeAllConnections()}
