const {chromium}=require('playwright');const fs=require('fs');
const pages=process.argv.slice(2);
const vps={ipadL:[1180,820],ipadP:[820,1180],mini:[1024,768],b1080:[1920,1080],b1366:[1366,768],z150:[960,540],z200:[640,360],phone:[390,780]};
(async()=>{const b=await chromium.launch();let bad=0;
for(const pg of pages){for(const [vn,[w,h]] of Object.entries(vps)){
 const c=await b.newContext({viewport:{width:w,height:h}});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https?:/,r=>r.abort());
 await p.goto('file://'+pg);await p.waitForTimeout(400);
 const n=await p.evaluate(()=>{document.querySelector('.start')?.remove();document.getElementById('e4bg')?.remove();return document.querySelectorAll('#dots .dot, #dots button').length});
 for(let k=0;k<n;k++){
  const r=await p.evaluate(k=>{try{if(typeof render==='function')render(k);else document.querySelectorAll('#dots i')[k].click()}catch(e){}
   const root=document.querySelector('.stage')||document.querySelector('#stage,main,.sc')||document.body;
   const els=[...root.querySelectorAll('*')].filter(e=>{const t=[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim());if(!t)return false;const s=getComputedStyle(e);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.5)return false;const r=e.getBoundingClientRect();return r.width>2&&r.height>2});
   const out=[];const bx=els.map(e=>({e,r:e.getBoundingClientRect()}));
   for(let i=0;i<bx.length;i++)for(let j=i+1;j<bx.length;j++){const a=bx[i],c=bx[j];if(a.e.contains(c.e)||c.e.contains(a.e))continue;
    const ix=Math.min(a.r.right,c.r.right)-Math.max(a.r.left,c.r.left),iy=Math.min(a.r.bottom,c.r.bottom)-Math.max(a.r.top,c.r.top);
    if(ix>3&&iy>3&&ix*iy>0.15*Math.min(a.r.width*a.r.height,c.r.width*c.r.height))out.push((a.e.className||a.e.tagName)+'|'+a.e.textContent.trim().slice(0,15)+' x '+(c.e.className||c.e.tagName)+'|'+c.e.textContent.trim().slice(0,15));}
   return out},k);
  if(r.length){bad+=r.length;console.log(pg.split('/').slice(-3,-1).join('/'),vn,'slide',k+1,r.slice(0,3))}
 }
 if(errs.length)console.log('ERR',pg,errs[0]);
 await c.close()}}
console.log('total overlaps',bad,'pages',pages.length);await b.close()})();
