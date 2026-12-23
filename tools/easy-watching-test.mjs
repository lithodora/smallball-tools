// 😌 Easy watching (club-kit/extension/easywatch.js) on SmallBall's real game engine: its own demo game (/training?demo),
// no account and no real game. Checks: off to start, waiting at 8×, pitches and plays at 1×, the same final score, never past
// the live moment, off on On Air, the play chips and their switch.  usage: node tools/easy-watching-test.mjs [easywatch.js]
// The page and its pictures are fetched once with curl into the temp folder (delete it to read SmallBall's newest page).
import fs from "fs"; import os from "os"; import path from "path"; import url from "url"; import { createRequire } from "module"; import { execFileSync } from "child_process";
const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), ".."), C = path.join(os.tmpdir(), "sbx-easy-test"); fs.mkdirSync(C, { recursive: true });
let pw; for (const p of ["playwright-core", "/opt/npm-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright-core", "/opt/node-tools/node_modules/playwright"]) { try { pw = createRequire(import.meta.url)(p); break; } catch (_) {} }
if (!pw) { console.error("playwright-core not found"); process.exit(2); }
const get = (u) => { const f = path.join(C, encodeURIComponent(u.slice(8)).slice(0, 180)); if (!fs.existsSync(f)) execFileSync("curl", ["-sf", "-m", "40", "-o", f, u]); return f; };
const html = fs.readFileSync(get("https://play.smallball.com/training?demo"), "utf8"), chromium = pw.chromium;
async function open(q,init,vp={width:1180,height:760}){ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const c=await b.newContext({viewport:vp}); const p=await c.newPage();
 await p.route('**/*',async x=>{const u=x.request().url(); if(u.startsWith('data:')||u.startsWith('blob:'))return x.continue(); if(new URL(u).pathname==='/training')return x.fulfill({contentType:'text/html',body:html}); const pa=new URL(u).pathname; if(/^\/(game|img|sprite|msgbar|audio|sounds?|fonts)/.test(pa)&&u.includes('smallball.com')){let f;try{f=get(u);}catch(e){return x.fulfill({status:404,body:""})}
  const ct=f.includes('.json')?'application/json':f.includes('.js')?'text/javascript':f.includes('.webp')?'image/webp':f.includes('.png')?'image/png':f.includes('.jpg')?'image/jpeg':'application/octet-stream'; return x.fulfill({contentType:ct,path:f});}
 return x.fulfill({status:404,contentType:'application/json',body:'{}'});});
 if(process.env.DBG){p.on('console',m=>console.log('C',m.text().slice(0,300)));p.on('pageerror',e=>console.log('E',String(e.stack).slice(0,500)));p.on('request',q=>console.log('R',q.url().slice(0,120)));}
 if(init)await p.addInitScript(init); await p.goto('https://play.smallball.com/training?'+q,{waitUntil:'load'}); await p.waitForFunction(()=>window.smallball,null,{timeout:10000}); return {b,p}; }
const src=fs.readFileSync(process.argv[2]||path.join(root,'club-kit/extension/easywatch.js'),'utf8');
const ws=fs.readFileSync(path.join(root,'club-kit/extension/watchspeed.js'),'utf8');
let bad=0;const ok=(c,m,x)=>{console.log((c?'  ok   ':'  FAIL ')+m+(x===undefined?'':'  '+JSON.stringify(x)));if(!c)bad++;};
const pre=`window.__sbHarness=1;window.__now=0;`+`{const r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>window.__man?((window.__q=window.__q||[]).push(f),1):r(f);}`;
async function pg(q,game,extra='',vp,wsOn=true){ const o=await open('demo&watch=0'+q,`${pre}${game?`{const F=window.fetch;window.fetch=async function(u){if(String(u).includes('/games/0')){const g=(${game})();return new Response(JSON.stringify(g),{status:200});}return F.apply(this,arguments);};}`:''}${extra}\n;${wsOn?ws:''}\n;${src}`,vp); await o.p.waitForTimeout(1500); return o;}
const run=async(p,frames,seed)=>{await p.evaluate(()=>{window.__man=1});await p.waitForTimeout(200);return p.evaluate(([n,seed])=>{const e=smallball;window.__man=1;window.__fast=n>600;if(seed){e.seed=seed;e.reset('watch');}
 const ph={},lab=[];let t=window.__t||performance.now();const seen=new Set([...document.querySelectorAll('#sbx-ez-chips span')]);let f0=e.feedback,res=[];
 for(let i=0;i<n&&!e.gameOver;i++){t+=1000/60;const b=e.phase,c0=e.clock;const q=window.__q||[];window.__q=[];for(const f of q){if(window.__fast&&!/waiting\(|lvCss\(/.test(String(f))){window.__held=f;continue;}f(t);}if(window.__fast){window.__ac=(window.__ac||0)+1000/60*1.6;while(window.__ac>=16){e.step(16);window.__ac-=16;}}const k=b+(e.pickoff?'P':'')+(b==='result'?(e.phaseTime<=616?'0':'1'):'');(ph[k]=ph[k]||[0,0]);ph[k][0]+=e.clock-c0;ph[k][1]++;
  if(e.feedback!==f0){f0=e.feedback;if(f0)res.push(f0.text)}
  for(const s of document.querySelectorAll('#sbx-ez-chips span'))if(!seen.has(s)){seen.add(s);lab.push(s.textContent)}}
 window.__t=t;const sp={};for(const k in ph)sp[k]=+(ph[k][0]/ph[k][1]/26.67).toFixed(1);return {sp,lab,res,clk:e.clock,score:e.score.join('-'),over:e.gameOver,inn:e.inning,pc:e.pitchCount,log:e.log.length,on:document.querySelector('#sbx-ez-grp button')?.getAttribute('aria-pressed')};},[frames,seed]);};
const dead=`()=>({game_id:0,live_until:null,finished_at:new Date(Date.now()-9e6).toISOString(),now:new Date().toISOString(),pregame_ms:60000})`;
const P=[];
P.push((async()=>{const {b,p}=await pg('',dead); let r=await run(p,60*60,5146); ok(r.on==='false','starts off'); ok(Object.values(r.sp).every(v=>v<1.2),'off = 1x everywhere',r.sp);
 await p.evaluate(()=>document.querySelector('#sbx-ez-grp button').click()); await p.waitForTimeout(400);
 const t0=Date.now(); r=await run(p,60*60*16,5146); ok(r.over,'whole game plays out',{score:r.score,pc:r.pc,clk:r.clk}); console.log('   speed by phase',JSON.stringify(r.sp)); console.log('   chips',r.lab.length,JSON.stringify(r.lab.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}))); console.log('   results',JSON.stringify(r.res.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{})));
 ok(['windup','flight','play'].every(k=>r.sp[k]<1.6),'pitches and plays at 1x'); ok(r.sp.set>4&&r.sp.change>4,'waiting runs fast');
 const s=await p.evaluate(()=>{const e=smallball;e.seed=5146;e.reset('watch');while(!e.gameOver)e.step(16);return [e.score.join('-'),e.pitchCount,e.clock]}); ok(s[0]===r.score&&s[1]===r.pc,'same score and pitches as without Easy',s);
 await p.evaluate(()=>{smallball.reset('watch');document.querySelector('#sc-speed [data-speed="2"]').click()}); ok(await p.evaluate(()=>document.querySelector('#sbx-ez-grp button').getAttribute('aria-pressed')==='false'&&localStorage.getItem('sbx-easy')==='0'),'2x turns Easy off');
 ok(await p.evaluate(()=>{const h=document.documentElement;document.dispatchEvent(new CustomEvent('sbx-ez-get'));return h.dataset.sbxClk===String(Math.round(smallball.clock))}),'clip clock answers'); await b.close();})());
P.push((async()=>{ // behind live: catches up, never passes
 const {b,p}=await pg('',`()=>{window.__f=window.__f||Date.now()-60000-90000;return {game_id:0,live_until:new Date(Date.now()+6e5).toISOString(),finished_at:new Date(window.__f).toISOString(),now:new Date().toISOString(),pregame_ms:60000}}`,`localStorage.setItem('sbx-easy','1');`); await p.waitForTimeout(1200);
 const r=await run(p,60*28,5146); ok(r.sp.set>7&&r.clk<144000,'behind live: catching up',[r.sp.set,r.clk]);
 let q=r; for(let i=0;i<12&&q.clk<150000;i++) q=await p.evaluate(()=>0).then(()=>run(p,601)); ok((await p.evaluate(()=>document.querySelector('.sbx-ez-say')?.textContent||'')).includes('live moment'),'says so');  const z=await run(p,60*60); ok(Object.values(z.sp).every(v=>v<1.15),'at and past the live point: 1x',z.sp);
await b.close();})());
P.push((async()=>{const {b,p}=await pg('','',`localStorage.setItem('sbx-easy','1');`); const r=await run(p,60*60,5146); ok(Object.values(r.sp).every(v=>v<1.2),'game details not read: skips nothing',r.sp); await b.close();})());
P.push((async()=>{const {b,p}=await pg('',dead,`localStorage.setItem('sbx-easy','1');sessionStorage.setItem('sbx-onair-tab','1');`); const r=await run(p,60*40,5146); ok(r.on===undefined&&Object.values(r.sp).every(v=>v<1.2),'On Air tab: no button, no skipping'); await b.close();})());
P.push((async()=>{const {b,p}=await pg('',dead,`localStorage.setItem('sbx-easy','1');localStorage.setItem('sbx-wspd','0');`); const r=await run(p,60*60,5146); ok(r.sp.set>4,'works with the speed buttons off (Full Spoiler Guard)',r.sp.set); await b.close();})());
P.push((async()=>{const {b,p}=await pg('',dead,`localStorage.setItem('sbx-easy','1');localStorage.setItem('sbx-ezchips','0');`); const r=await run(p,60*60,5146); ok(!r.lab.length,'chips switch off = no chips'); await b.close();})());
await Promise.all(P); console.log(bad?bad+' FAILED':'all ok'); process.exit(bad?1:0);
