# Tạo tro-choi/data.json từ các bài be3/bai-NN. Có bài mới: chạy lại script này rồi push.
import re,json,glob,os
NUM={'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10}
def pairs(s): return dict(re.findall(r'["\']?(\w+)["\']?\s*:\s*["\']([^"\']+)["\']',s))
out=[]
for d in sorted(glob.glob('be3/bai-*/index.html')):
    n=int(re.search(r'bai-(\d+)',d).group(1)); base=f'/be3/bai-{n:02d}/'
    s=open(d,encoding='utf8').read()
    title=re.search(r'<title>Bé 3\+ · Bài \d+: (.*?) · E4B Kids</title>',s).group(1)
    W=pairs(re.search(r'const WORD=(\{.*?\})',s).group(1));A=pairs(re.search(r'const AUD=(\{.*?\});',s).group(1))
    P=pairs(re.search(r'const PIC=(\{.*?\})',s).group(1))
    words=[{'k':k,'w':W[k],'pic':base+P[k],'au':base+'a/'+A[k]+'.mp3', **({'num':NUM[W[k]]} if W[k] in NUM else {})} for k in W]
    sent=re.findall(r'data-a="(\w+)"><img src="(?:\$\{PIC\.(\w+)\}|([^"]+))" alt=""><span class="ql"[^>]*>(.*?)</span>',s)
    sents=[{'t':t,'au':base+'a/'+a+'.mp3','pic':base+(P[p] if p else q)} for a,p,q,t in sent]
    out.append({'n':n,'title':title,'cover':base+'img/cover.jpg','words':words,'sents':sents})
json.dump({'good':'/be3/bai-02/a/good.mp3','lessons':out},open('tro-choi/data.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
print([(l['n'],l['title'],len(l['words']),len(l['sents'])) for l in out])
