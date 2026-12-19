import json,re,collections,difflib,html
N=[b['name'] for b in json.load(open('dl_KJV.json'))['books']]
def sm(t): return {(bi,c['chapter'],v['verse']):v['text'].strip() for bi,b in enumerate(json.load(open(f't_{t}.json'))['books']) for c in b['chapters'] for v in c['verses']}
def zef(f):
    import xml.etree.ElementTree as E;o={}
    r=E.parse(f).getroot()
    for bi,b in enumerate(x for x in r.iter() if x.tag.upper()=='BIBLEBOOK'):
        for c in b:
            if c.tag.upper()!='CHAPTER':continue
            for v in c:
                if v.tag.upper()=='VERS': o[(bi,int(c.get('cnumber')),int(v.get('vnumber')))]=''.join(v.itertext()).strip()
    return o
def gb(f):
    import xml.etree.ElementTree as E;o={};r=E.parse(f).getroot();b=-1
    def lo(t): return t.tag.split('}')[-1]
    for e in r.iter():
        if lo(e)=='verse' and e.get('osisID') and (e.text or '').strip()!='' :
            k=e.get('osisID').split('.');o.setdefault('order',[]) if False else None
            if k[0] not in gb.B: gb.B.append(k[0])
            o[(gb.B.index(k[0]),int(k[1]),int(k[2]))]=''.join(e.itertext()).strip()
    return o
gb.B=[]
W=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
def rep(n,a,b):
    d=[k for k in a if W(a[k])!=W(b.get(k,''))];print('==',n,len(a),len(b),'differ',len(d),'blank a',sum(not v for v in a.values()),'blank b',sum(not v for v in b.values()))
    for k in d[:6]+d[len(d)//2:len(d)//2+8]+d[-4:]: print(' ',N[k[0]],k[1],k[2],'\n     A',a[k][:150],'\n     B',b.get(k,'')[:150])
    return d
if __name__=='__main__':
    rep('YLT',sm('YLT'),gb('g_ylt.xml'))
    x=open('o_eng-bsb.usfx.xml',encoding='utf-8').read();x=re.sub(r'<(f|x|s|d|id|h|toc)\b[^>]*?(?<!/)>.*?</\1>','',x,flags=re.S);x=re.sub(r'<p sfm="(r|mr|ms|sr|qa|mt)"[^>]*>.*?</p>','',x,flags=re.S)
    C="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split();o={}
    for m in re.finditer(r'bcv="(\w+)\.(\d+)\.(\d+)"[^>]*>(.*?)<ve\s*/>',x,flags=re.S):
        if m[1] in C:o[(C.index(m[1]),int(m[2]),int(m[3]))]=re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',m[4]))).strip()
    rep('BSB',sm('BSB'),o)
