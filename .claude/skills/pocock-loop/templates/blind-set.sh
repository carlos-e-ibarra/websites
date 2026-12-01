#!/bin/bash
# usage: [BAR=ref] [REF=top|mid] ./blind-set.sh "<css selector to scroll to>"   (run from the run folder; needs bar-captures/<BAR>-{desktop,mobile}-<REF>.png)
set -e; rm -f blind/* blind/.key.json
SEL="$1" node -e "
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const S=path.resolve(process.env.SITE || '..');const T={'.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.png':'image/png'};
const srv=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';const f=path.join(S,p);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))}).listen(0,async()=>{
const b=await chromium.launch();for(const [n,w,h] of [['desktop',1280,800],['mobile',390,844]]){const pg=await b.newPage({viewport:{width:w,height:h}});await pg.goto('http://localhost:'+srv.address().port+'/',{waitUntil:'networkidle'});await pg.addStyleTag({content:'html{scroll-behavior:auto !important}'});
const H=await pg.evaluate(()=>document.body.scrollHeight);for(let y=0;y<H;y+=400){await pg.evaluate(v=>scrollTo(0,v),y);await pg.waitForTimeout(50)}
await pg.evaluate(s=>{const e=document.querySelector(s);scrollTo(0,e.getBoundingClientRect().top+scrollY-90)},process.env.SEL);await pg.waitForTimeout(500);await pg.screenshot({path:'blind/_ours-'+n+'.png'});}await b.close();srv.close()})"
python3 -c "
import random,shutil,json
it=[('bar-captures/'+'${BAR:-ref}'+'-desktop-'+'${REF:-mid}'+'.png','ref'),('bar-captures/'+'${BAR:-ref}'+'-mobile-'+'${REF:-mid}'+'.png','ref'),('blind/_ours-desktop.png','ours'),('blind/_ours-mobile.png','ours')];random.shuffle(it);k={}
for i,(s,w) in enumerate(it): shutil.copy(s,'blind/%s.png'%'ABCD'[i]);k['ABCD'[i]]=w
json.dump(k,open('blind/.key.json','w'))"
rm blind/_ours-*
