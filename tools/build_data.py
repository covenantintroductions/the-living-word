#!/usr/bin/env python3
"""Builds data/*.json from the raw source datasets in ../src. See README.md for sources and licences."""
import re,json,html,sys,collections,os
SRC=os.environ.get('SRC','/home/claude/src'); OUT=os.path.join(os.path.dirname(__file__),'../data')
CODES="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
JS="genesis exodus leviticus numbers deuteronomy joshua judges ruth 1samuel 2samuel 1kings 2kings 1chronicles 2chronicles ezra nehemiah esther job psalms proverbs ecclesiastes songofsolomon isaiah jeremiah lamentations ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi matthew mark luke john acts romans 1corinthians 2corinthians galatians ephesians philippians colossians 1thessalonians 2thessalonians 1timothy 2timothy titus philemon hebrews james 1peter 2peter 1john 2john 3john jude revelation".split()
def norm(s): return re.sub(r'\s+','',re.sub(r'[\[\]{}/¶]','',s))
# --- WEB: text from the HTML edition (keeps words-of-Jesus markup), checked against the JSON edition
web={}; bad=[]
for bi,code in enumerate(CODES):
    js=collections.defaultdict(str)
    for o in json.load(open(f'{SRC}/web/json/{JS[bi]}.json')):
        if 'verseNumber' in o: js[(o['chapterNumber'],o['verseNumber'])]+=o['value']
    n=3 if code=='PSA' else 2; c=1
    while True:
        p=f'{SRC}/web/html/{code}{c:0{n}d}.htm'
        if not os.path.exists(p): break
        h=open(p,encoding='utf-8-sig').read()
        h=h[h.index('<div class="main">'):]
        h=re.split(r'<ul class=.tnav.>|<div class="footnote">|<hr',h)[0]
        h=re.sub(r'<a href="#FN\d+" class="notemark">.*?</span></a>','',h,flags=re.S)
        h=re.sub(r"<div class='chapterlabel'.*?</div>",'',h,flags=re.S)
        h=re.sub(r"<div class='(d|ms|mr|s|s1|s2|r|sp|qa|mt\d?|b)'>.*?</div>",'\x05',h,flags=re.S)
        v=None; buf=collections.OrderedDict(); wj=False; stack=[]; para=set()
        pend=''
        for m in re.finditer(r'<span class="verse" id="V(\d+)">.*?</span>|<(/?)(\w+)([^>]*)>|([^<]+)',h,flags=re.S):
            if m.group(1): 
                v=int(m.group(1)); buf.setdefault(v,''); 
                if 'P' in pend: para.add(v)
                if wj: buf[v]+='{'
                pend=''
            elif m.group(5) is not None:
                if v is None: continue
                t=html.unescape(m.group(5)).replace('\n',' ')
                if t.strip() and 'L' in pend and buf[v].strip(): buf[v]+='/'
                if t.strip(): pend=''
                buf[v]+=t
            elif m.group(2) is not None:
                tag=m.group(3)
                if tag=='span':
                    if m.group(2): 
                        k=stack.pop() if stack else ''
                        if k=='wj': 
                            wj=False
                            if v: buf[v]+='}'
                    else:
                        k='wj' if "'wj'" in m.group(4) else 'x'
                        stack.append(k)
                        if k=='wj':
                            wj=True
                            if v: buf[v]+='{'
                elif tag=='div' and not m.group(2):
                    if "class='q" in m.group(4): pend+='L'
                    else: pend+='P'
        for k,t in buf.items():
            t=re.sub(r'\s+',' ',t.replace('\xa0',' ').replace('\x05','')); t=re.sub(r'\{\s*\}','',t); t=re.sub(r'\}(\s*)\{',r'\1',t)
            t=re.sub(r'\{\s+','{',t); t=re.sub(r'\s+\}','} ',t); t=re.sub(r'\s*/\s*','/',t); t=re.sub(r'\s+',' ',t).strip(); t=re.sub(r'([a-z]\.)([A-Z])',r'\1 \2',t)
            if not t: continue
            a,b=norm(t),norm(js.get((c,k),''))
            if a!=b: bad.append((code,c,k,t[:90],js.get((c,k),'')[:90]))
            web[(bi,c,k)]=('¶' if k in para else '')+t
        c+=1
print('WEB verses',len(web),'differences vs second edition',len(bad)); [print(' ',x) for x in bad[:12]]
kjv={}
# aruljohn/Bible-kjv, joined as [book, chapter, verse, text]. Chosen because it keeps LORD distinct from Lord.
for b,c,v,t in json.load(open(f'{SRC}/kjv_aj.json')): kjv[(b,c,v)]=re.sub(r'\s+',' ',t).strip()
print('KJV',len(kjv)); ks,ws=set(kjv),set(web)
print('only KJV',sorted((CODES[a],b,c) for a,b,c in ks-ws)); print('only WEB',sorted((CODES[a],b,c) for a,b,c in ws-ks))
ids=sorted(ks|ws); IX={k:i for i,k in enumerate(ids)}
def w(name,rows):
    p=f'{OUT}/{name}.json'; open(p,'w',encoding='utf-8').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows)+'\n]'); print(name,len(rows),os.path.getsize(p)//1024,'KB')
for nm,d in (('web',web),('kjv',kjv)):
    ch=collections.OrderedDict()
    for k in ids: 
        L=ch.setdefault(k[:2],[]); assert k[2]==len(L)+1,k; L.append(d.get(k,''))
    w('bible-'+nm,[[CODES[a],c,L] for (a,c),L in ch.items()])
# --- cross references
OS=dict(zip("Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split(),range(66)))
def pr(s):
    b,c,v=s.split('.'); return IX.get((OS[b],int(c),int(v)))
X=collections.defaultdict(dict); skipped=0
for ln in open(f'{SRC}/dl_cross_references.txt',encoding='utf-8'):
    p=ln.rstrip('\n').split('\t')
    if p[0]=='From Verse': continue
    a=pr(p[0]); t=p[1].split('-'); b=pr(t[0]); e=pr(t[-1]); n=int(p[2])
    if a is None or b is None or e is None: skipped+=1; continue
    if n<1: continue
    X[a][b]=max(X[a].get(b,(0,0)),(n,min(max(e-b,0),30)))
    X[b].setdefault(a,(n*.6,0))
def b36(n):
    s=''
    while True:
        n,r=divmod(n,36); s='0123456789abcdefghijklmnopqrstuvwxyz'[r]+s
        if not n: return s
rows=[];tot=0
for i in range(len(ids)):
    top=sorted(X[i].items(),key=lambda z:-z[1][0])[:16]; tot+=len(top)
    rows.append(' '.join(b36(b)+('-'+b36(e) if e else '') for b,(n,e) in top))
print('crossrefs kept',tot,'skipped',skipped); w('crossrefs',rows)
# --- original languages
SC=dict(zip("Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev".split(),range(66)))
V=collections.defaultdict(list); occ=collections.defaultdict(list); miss=collections.Counter()
for f in ['TAHOT_Gen-Deu','TAHOT_Jos-Est','TAHOT_Job-Sng','TAHOT_Isa-Mal','TAGNT_Mat-Jhn','TAGNT_Act-Rev']:
    for ln in open(f'{SRC}/{f}.txt',encoding='utf-8-sig'):
        m=re.match(r'(\w{3})\.(\d+)\.(\d+)(?:[\(\[\{][^#]*)?#(\d+)=?(\S*)\t',ln)
        if not m or m.group(1) not in SC: continue
        p=ln.split('\t'); g=f.startswith('TAG'); k=(SC[m.group(1)],int(m.group(2)),int(m.group(3)))
        if k[2]==0: k=(k[0],k[1],1)
        if k not in IX: miss[m.group(1)+m.group(2)+':'+m.group(3)]+=1; continue
        if g:
            if 'Byz' not in p[5] : continue
            word=re.sub(r'\s*\(.*?\)','',p[1]).strip(); gl=p[2]; st=re.findall(r'G(\d{4,5})',p[3])
            st=['G'+str(int(x)) for x in st[:1]]
        else:
            word=re.sub(r'[/\\]','',p[1]); word=re.sub('[\u0591-\u05AF\u05BD\u05C0\u05C3\u05C6פס]$|[\u0591-\u05AF\u05BD\u05C3]','',word) if False else re.sub('[\u0591-\u05AF\u05BD\u05C0\u05C3]','',word)
            gl=re.sub(r'\s*/\s*',' ',p[3]); r=re.findall(r'\{H(\d{4})',p[4]); st=['H'+str(int(x)) for x in r[:1]]
        s=st[0] if st else ''
        V[k].append(word+'|'+s+'|'+gl.strip().replace('|',' '))
        if s: occ[s].append(IX[k])
print('orig verses',len(V),'unmapped',dict(list(miss.items())[:10]),'verses without',[ (CODES[a],b,c) for a,b,c in ids if (a,b,c) not in V][:40])
for bi,c in enumerate(CODES):
    w('orig/'+c,[[k[1],k[2],V[k]] for k in ids if k[0]==bi and k in V])
# --- Strong's dictionary + occurrences
D={}
for f in ('hebrew','greek'):
    t=open(f'{SRC}/strongs/{f}/strongs-{f}-dictionary.js',encoding='utf-8').read(); t=t[t.index('= {')+2:t.rindex('}')+1]; D.update(json.loads(t))
rows=[]
for s in sorted(set(D)|set(occ),key=lambda s:(s[0],int(s[1:]))):
    d=D.get(s,{}); o=occ.get(s,[]); prev=0; e=[]
    for i,n in sorted(collections.Counter(o).items()): e.append(b36(i-prev)+('*'+str(n) if n>1 else '')); prev=i
    rows.append([s,d.get('lemma',''),d.get('xlit') or d.get('translit',''),d.get('strongs_def','').strip(),d.get('kjv_def','').strip(),len(o),' '.join(e)])
w('lexicon',rows)
# --- Psalm titles, which belong to the Hebrew text
KF=[b for b in json.load(open(f'{SRC}/dl_KJV.json'))['books'] if b['name']=='Psalms'][0]
nl=lambda s:re.sub(r'[^a-z]','',s.lower()); T=[]
for n in range(1,151):
    h=open(f'{SRC}/web/html/PSA{n:03d}.htm',encoding='utf-8-sig').read()
    h=re.sub(r'<a href="#FN\d+" class="notemark">.*?</span></a>','',h,flags=re.S)
    m=re.search(r"<div class='d'>(.*?)</div>",h,flags=re.S); we=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',m[1]))).strip() if m else ''
    full=KF['chapters'][n-1]['verses'][0]['text']; body=nl(kjv[(18,n,1)]); t=full
    while t and nl(t)!=body: t=t[1:]
    ke=full[:len(full)-len(t)].strip() if t else '?'
    if n==119: we=ke=''
    ke=ke.replace('Lord','LORD')
    if we or ke: T.append([n,we,ke.replace('–','-')])
w('psalm-titles',T); print([x for x in T if x[2]=='?' or bool(x[1])!=bool(x[2])])
# --- BSB, ASV, YLT: scrollmapper copies, each compared with a second copy by tools/compare_translations.py
for t in ('BSB','ASV','YLT'):
    d={}
    for bi,b in enumerate(json.load(open(f'{SRC}/t_{t}.json'))['books']):
        for c in b['chapters']:
            for v in c['verses']:
                x=re.sub(r'\s+',' ',v['text']).strip()
                if t=='ASV': x=x.replace('[','').replace(']','').strip()
                if t=='YLT': x=x.replace('--','—').replace('`','‘').replace("'",'’')
                x=re.sub(r'[{}¶/]','',x)
                if x: d[(bi,c['chapter'],v['verse'])]=x
    assert not [k for k in d if k not in IX],t
    ch=collections.OrderedDict()
    for k in ids: ch.setdefault(k[:2],[]).append(d.get(k,''))
    w('bible-'+t.lower(),[[CODES[a],c,L] for (a,c),L in ch.items()])
