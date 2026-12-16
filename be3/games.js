/* Trò chơi Bé 3+ · 3 kiểu mới: bóng bay · xếp câu · hộp quà (dùng chung cho Bài 1-6) */
(function(){
const COLS=['#ff5fa2','#3d8bff','#ff8a1f','#3cc48a','#8a3ffc','#f2a900'];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const keysOf=()=>Object.keys(WORD).slice(0,3);
const css=`
.bf{position:absolute;left:0;right:0;top:13%;bottom:0;overflow:hidden}
.bl{position:absolute;width:25cqw;cursor:pointer;animation:rise 10s linear infinite;-webkit-tap-highlight-color:transparent}
@keyframes rise{from{top:108%}to{top:-62%}}
.bl .bb{position:relative;width:100%;aspect-ratio:.86;border-radius:50% 50% 48% 48%/55% 55% 45% 45%;box-shadow:inset -2.2cqw -2.4cqw 0 rgba(0,0,0,.14),inset 1.6cqw 1.6cqw 0 rgba(255,255,255,.35);display:grid;place-items:center;transition:transform .15s}
.bl .bb img{width:68%;aspect-ratio:1;object-fit:cover;border-radius:50%;border:.7cqw solid #fff;background:#fff}
.bl .bs{width:.5cqw;height:9cqw;background:#9a8ab8;margin:0 auto;border-radius:1cqw}
.bl.no .bb{animation:wob .45s}
@keyframes wob{25%{transform:rotate(-12deg)}75%{transform:rotate(12deg)}}
.bl.pop{animation:none!important;pointer-events:none}
.bl.pop .bb{animation:popb .35s ease-out forwards}.bl.pop .bs{opacity:0}
@keyframes popb{to{transform:scale(1.7);opacity:0}}
.gg{position:absolute;left:6cqw;right:6cqw;top:21cqw;bottom:4cqw;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:3cqw}
.gb{position:relative;cursor:pointer;border-radius:3.4cqw;display:grid;place-items:center;box-shadow:0 1cqw 0 rgba(0,0,0,.18);transition:transform .15s;overflow:hidden}
.gb:active{transform:scale(.96)}
.gb .gf{font-size:10cqw;line-height:1}.gb .gk{position:absolute;inset:0;display:none;background:#fff;border:.8cqw solid #efe4ff;border-radius:3.4cqw}
.gb .gk img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.gb .gk b{position:absolute;left:0;right:0;bottom:0;text-align:center;color:#fff;font-size:4.4cqw;padding:.4cqw 0;text-shadow:0 .25cqw 0 rgba(0,0,0,.3)}
.gb.open .gk{display:block;animation:pk .35s}.gb.open .gf{display:none}
.gb.done{box-shadow:0 0 0 1cqw rgba(60,196,138,.6)}.gb.no{animation:wob .45s}
@keyframes pk{from{transform:scale(.6) rotate(-8deg)}to{transform:none}}
.bw{position:absolute;left:4cqw;right:4cqw;top:14%;bottom:4cqw;display:flex;flex-direction:column;align-items:center;justify-content:space-around;gap:1.6cqw}
.bw .bp{flex:1;min-height:0;aspect-ratio:16/10;max-width:100%;background:#fff;border-radius:3cqw;border:.7cqw solid #efe4ff;overflow:hidden;box-shadow:0 1cqw 0 #e0d0fb}
.bw .bp img{width:100%;height:100%;object-fit:cover;display:block}
.slots,.tiles{display:flex;flex-wrap:wrap;gap:1.8cqw;justify-content:center;min-height:9cqw}
.slot{min-width:11cqw;height:9.5cqw;border-radius:2.4cqw;border:.5cqw dashed #b9a5e6;background:rgba(255,255,255,.7);display:grid;place-items:center;font-weight:800;font-size:5.2cqw;color:var(--ink);padding:0 1.6cqw}
.slot.on{border-style:solid;border-color:#3cc48a;background:#fff;animation:pk .3s}
.tile{height:9.5cqw;border-radius:2.4cqw;padding:0 2.4cqw;display:grid;place-items:center;font-weight:800;font-size:5.2cqw;color:#fff;cursor:pointer;box-shadow:0 .9cqw 0 rgba(0,0,0,.2);-webkit-tap-highlight-color:transparent}
.tile:active{transform:translateY(.4cqw)}.tile.no{animation:wob .45s}.tile.gone{visibility:hidden}
@media(max-width:700px){.gg{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(3,1fr);top:24cqw}.gb .gf{font-size:13cqw}.gb .gk b{font-size:6cqw}.bw{top:22%}.slot,.tile{font-size:6.4cqw;height:12cqw}.slot{min-width:14cqw}.bl{width:30cqw}.bw .bp{aspect-ratio:16/11}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function ping(el,ch){try{burst(el,ch)}catch(e){}}

window.balloonGame=el=>setTimeout(()=>_bal(el),30);
function _bal(el){
 const keys=keysOf(),f=el.querySelector('#bf'),sc=el.querySelector('#bsc'),q=el.querySelector('#bq'),sp=el.querySelector('.spk');
 const rounds=shuf([...keys,...keys]);let r=0,got=0,lock=false;
 const xs=shuf([6,38,70]);
 keys.forEach((k,i)=>{const b=document.createElement('div');b.className='bl';b.dataset.k=k;b.style.left=xs[i]+'%';b.style.animationDuration=(9+i*1.6)+'s';b.style.animationDelay=(-i*3.2)+'s';
  b.innerHTML=`<div class="bb" style="background:radial-gradient(circle at 35% 30%,${COLS[i]}cc,${COLS[i]})"><img src="${PIC[k]}" alt=""></div><div class="bs"></div>`;
  b.onclick=async()=>{if(lock)return;cur=Symbol();
   if(k===rounds[r]){lock=true;b.classList.add('pop');sfx('pop');ping(el);got++;sc.textContent='⭐ '+got+'/'+rounds.length;await wait(250);await play('good');await wait(400);r++;
    if(r<rounds.length){sp.dataset.a=AUD[rounds[r]];lock=false;play(AUD[rounds[r]]);
     f.querySelectorAll('.bl').forEach(x=>x.classList.remove('pop'))}
    else{q.textContent='Giỏi quá! 🎉';sfx('win');ping(el,'🎉');f.innerHTML=''}}
   else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');sfx('no')}};
  f.appendChild(b)});
 sc.textContent='⭐ 0/'+rounds.length;sp.dataset.a=AUD[rounds[0]];setTimeout(()=>{cur=Symbol();play(AUD[rounds[0]])},350)}

window.giftGame=el=>setTimeout(()=>_gift(el),30);
function _gift(el){
 const keys=keysOf(),g=el.querySelector('#gg'),sc=el.querySelector('#gsc'),q=el.querySelector('#gq'),sp=el.querySelector('.spk');
 const order=shuf(keys);let r=0,lock=false,got=0;const deck=shuf([...keys,...keys]);
 deck.forEach((k,i)=>{const c=document.createElement('div');c.className='gb';c.dataset.k=k;c.style.background=`linear-gradient(135deg,${COLS[i%6]},${COLS[(i+2)%6]})`;
  c.innerHTML=`<div class="gf">🎁</div><div class="gk"><img src="${PIC[k]}" alt=""><b style="background:${COLS[keys.indexOf(k)]}">${WORD[k]}</b></div>`;
  c.onclick=async()=>{if(lock||c.classList.contains('open')||c.classList.contains('done'))return;cur=Symbol();c.classList.add('open');sfx('flip');
   if(k===order[r]){lock=true;c.classList.add('done');sfx('match');ping(el);got++;sc.textContent='⭐ '+got+'/3';await wait(300);await play('good');await wait(600);
    g.querySelectorAll('.gb:not(.done)').forEach(x=>x.classList.remove('open'));r++;
    if(r<3){sp.dataset.a=AUD[order[r]];lock=false;play(AUD[order[r]])}else{q.textContent='Giỏi quá! 🎉';sfx('win');ping(el,'🎉')}}
   else{lock=true;c.classList.add('no');sfx('no');await wait(1300);c.classList.remove('open','no');lock=false}};
  g.appendChild(c)});
 sc.textContent='⭐ 0/3';sp.dataset.a=AUD[order[0]];setTimeout(()=>{cur=Symbol();play(AUD[order[0]])},350)}

window.buildGame=function(el,items){
 const slots=el.querySelector('#bslots'),tiles=el.querySelector('#btiles'),pic=el.querySelector('#bpic'),sp=el.querySelector('.spk'),q=el.querySelector('#bq');let i=0,e=0,toks=[],busy=false;
 function round(){const [txt,aud,pk]=items[i];toks=txt.split(' ');e=0;busy=false;pic.src=PIC[pk]||pk;sp.dataset.a=aud;slots.innerHTML='';tiles.innerHTML='';
  toks.forEach(()=>{const s=document.createElement('div');s.className='slot';s.innerHTML='&nbsp;';slots.appendChild(s)});
  let ord=toks.map((t,n)=>n);if(toks.length>1){let tries=0;do{ord=shuf(ord)}while(ord.every((v,n)=>v===n)&&tries++<9)}
  ord.forEach(n=>{const t=document.createElement('div');t.className='tile';t.style.background=COLS[n%6];t.textContent=toks[n];
   t.onclick=async()=>{if(busy||t.classList.contains('gone'))return;
    if(toks[n]===toks[e]&&(n===e||toks[n]===toks[e])){const s=slots.children[e];s.textContent=toks[e];s.classList.add('on');t.classList.add('gone');sfx('tap');e++;
     if(e===toks.length){busy=true;cur=Symbol();sfx('match');ping(el);await wait(300);await play(aud);await wait(500);play('good');await wait(1400);i++;if(i<items.length)round();else{q.textContent='Giỏi quá! 🎉';sfx('win');ping(el,'🎉');slots.innerHTML='';tiles.innerHTML=''}}}
    else{t.classList.remove('no');void t.offsetWidth;t.classList.add('no');sfx('no')}};
   tiles.appendChild(t)});
  cur=Symbol();play(aud)}
 setTimeout(round,350)};
})();
