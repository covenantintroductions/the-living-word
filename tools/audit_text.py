#!/usr/bin/env python3
"""Compares data/bible-web.json and bible-kjv.json with independent copies, word by word."""
import json,re,os,sys,collections
S=os.environ.get('SRC','/home/claude/src');D=os.path.join(os.path.dirname(__file__),'../data/')
C="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
def load(n): return {(b,c,i+1):t for b,c,v in json.load(open(D+n)) for i,t in enumerate(v) if t}
W=lambda s:re.findall(r"[a-z0-9]+",re.sub(r"[’'‘]","",re.sub(r'[{}¶]','',s).replace('/',' ').lower()))
x=open(S+'/web.usfx',encoding='utf-8').read();x=re.sub(r'<(f|x|s|d|id|h|toc|cl|cp|rem|table)\b[^>]*?(?<!/)>.*?</\1>',' ',x,flags=re.S)
U={};bk=None;ch=0;v=None
for t in re.finditer(r'<book id="(\w+)"|<c id="(\d+)"\s*/>|<v id="(\d+)[^"]*"\s*/>|(<ve\s*/>)|(<[^>]+>)|([^<]+)',x):
    if t[1]: bk=t[1];v=None
    elif t[2]: ch=int(t[2]);v=None
    elif t[3]: v=int(t[3]);U[(bk,ch,v)]=''
    elif t[4]: v=None
    elif t[6] and v: U[(bk,ch,v)]+=t[6]
    elif t[5] and v: U[(bk,ch,v)]+=' ' if t[5].startswith(('<q','<p','</p','</q')) else ''
U={k:re.sub(r'\s+',' ',t).strip() for k,t in U.items() if k[0] in C}
a=load('bible-web.json');same=0;df=[];miss=[k for k in a if k not in U];extra=[k for k in U if k[0] in C and k not in a]
for k,t in a.items():
    if k in U:
        if ''.join(W(t))==''.join(W(U[k])): same+=1
        else: df.append(k)
print('WEB',len(a),'identical words',same,'different',len(df),'missing from copy',miss[:8],'extra in copy',extra[:8])
import difflib;ty=collections.Counter();big=[]
for k in df:
    p,q=W(a[k]),W(U[k]);r=difflib.SequenceMatcher(None,p,q).ratio()
    if r<.8: big.append((k,r))
    for o in difflib.SequenceMatcher(None,p,q,autojunk=False).get_opcodes():
        if o[0]!='equal': ty[(' '.join(p[o[1]:o[2]])[:30],' '.join(q[o[3]:o[4]])[:30])]+=1
print(ty.most_common(25));print('large differences',len(big),big[:12]);
for k,_ in big[:6]: print(k,'\n  app ',a[k][:200],'\n  copy',U[k][:200])
g=[(k,re.findall(r'\S*[.,;:!?”’][A-Za-z]\w*',t)) for k,t in a.items()];g=[(k,[w for w in v if not re.search(r"’(s|t|ll|ve|d|re|m)\b|\w’\w",w)]) for k,v in g];print('joined words',[z for z in g if z[1]][:20])
short=[(k,a[k][:90],U[k][:140]) for k in df if len(W(a[k]))<.72*len(W(U[k]))];print('much shorter than copy',len(short));[print(' ',z) for z in short[:25]]
