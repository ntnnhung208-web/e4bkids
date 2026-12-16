import re
for n in range(1,7):
    s=open(f'be3/bai-0{n}/index.html',encoding='utf8').read()
    sent=re.findall(r'data-a="(\w+)"><img src="(?:\$\{PIC\.(\w+)\}|([^"]+))" alt=""><span class="ql"[^>]*>(.*?)</span>',s)
    items=[[t,a,p or q] for a,p,q,t in sent]
    assert len(items)==3,(n,sent)
    i=s.find('const S=[');j=s.find('\n];',i)+3
    import json
    it=json.dumps(items,ensure_ascii=False)
    new=f'''
(function(){{const flip=S.find(x=>x.flip),cover=S[0];
const mk=(cls,inner)=>`<div class="sc bgsky">${{inner}}</div>${{spk('x')}}`;
const sc=[cover,
 {{tip:'Nghe từ, rồi chạm đúng quả bóng bay có hình đó. Bé chạm nhầm cũng không sao – bóng sẽ lắc và thử lại.',
  html:mk('',`<div class="ttl" id="bq">Chọc bóng bay! 🎈</div><div class="score" id="bsc">⭐ 0/6</div><div class="bf" id="bf"></div>`),balloon:1}},
 {{tip:'Xếp từng từ vào đúng chỗ để thành câu. Bé xếp xong sẽ nghe cả câu. Ba mẹ đọc cùng con nhé.',
  html:mk('',`<div class="ttl" id="bq">Xếp thành câu nhé! 🧩</div><div class="bw"><div class="bp"><img id="bpic" src="" alt=""></div><div class="slots" id="bslots"></div><div class="tiles" id="btiles"></div></div>`),build:1}},
 {{tip:'Nghe từ rồi mở hộp quà tìm đúng hình. Hộp mở nhầm sẽ đóng lại – bé nhớ vị trí để lần sau tìm nhanh hơn.',
  html:mk('',`<div class="ttl" id="gq">Tìm hộp quà! 🎁</div><div class="score" id="gsc">⭐ 0/3</div><div class="gg" id="gg"></div>`),gift:1}},
 flip];
S.splice(0,S.length,...sc)}})();
const BUILD_ITEMS={it};
'''
    s=s[:j]+new+s[j:]
    s=s.replace("if(S_.flip)flipGame(el);","if(S_.flip)flipGame(el);if(S_.balloon)balloonGame(el);if(S_.gift)giftGame(el);if(S_.build)buildGame(el,BUILD_ITEMS);")
    s=s.replace('</head>','<script src="../games.js?v=1"></script></head>',1)
    s=re.sub(r'<title>Bé 3\+ · Bài (\d+): (.*?) · E4B Kids</title>',r'<title>Trò chơi · Bài \1: \2 · E4B Kids</title>',s)
    s=s.replace('Bé 3+ · Bài %d: <b>'%n,'🎮 Trò chơi · Bài %d: <b>'%n)
    open(f'be3/bai-0{n}/game.html','w',encoding='utf8').write(s)
    print(n,items)
