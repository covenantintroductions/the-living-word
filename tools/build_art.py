# Draws the engraved tree of life (art/tree.svg). Deterministic.
import math,random,os
random.seed(22);W,H=900,1000;paths={};leaves=[];tips=[]
def add(w,d): paths.setdefault(w,[]).append(d)
def br(x,y,a,l,d):
    if d==0: tips.append((x,y,a)); return
    b=random.uniform(-.22,.22);x2=x+math.cos(a)*l;y2=y-math.sin(a)*l;cx=x+math.cos(a+b)*l*.55;cy=y-math.sin(a+b)*l*.55
    w=[0,.7,.9,1.1,1.5,2,2.6,3.2][min(d,7)]
    n={7:6,6:4,5:3,4:2}.get(d,1);nx,ny=math.sin(a),math.cos(a);s={7:4.6,6:3.6,5:2.6,4:1.8}.get(d,0)
    for i in range(n):
        o=(i-(n-1)/2)*s;k=.72
        add(.9 if n>1 else w,f'M{x+nx*o:.1f} {y+ny*o:.1f}Q{cx+nx*o*.9:.1f} {cy+ny*o*.9:.1f} {x2+nx*o*k:.1f} {y2+ny*o*k:.1f}')
    if d<=3:
        for t in (.35,.7): leaves.append((x+(x2-x)*t,y+(y2-y)*t,a+random.choice([-1,1])*random.uniform(.5,1.1)))
    k=3 if d in(6,4) else 2
    sp=.50 if d>5 else .42
    for i in range(k):
        o=(i-(k-1)/2)*sp*(1.35 if k==2 else 1.1)+random.uniform(-.1,.1)
        na=a+o; na+= (math.pi/2-na)*.04
        br(x2,y2,na,l*random.uniform(.74,.84),d-1)
br(450,720,math.pi/2,165,7)
for x,y,a in tips:
    for o in(-.6,0,.6): leaves.append((x,y,a+o))
L=[]
for x,y,a in leaves:
    l=random.uniform(9,14);x2=x+math.cos(a)*l;y2=y-math.sin(a)*l;nx,ny=math.sin(a)*l*.28,math.cos(a)*l*.28;mx,my=(x+x2)/2,(y+y2)/2
    L.append(f'M{x:.0f} {y:.0f}Q{mx+nx:.0f} {my+ny:.0f} {x2:.0f} {y2:.0f}Q{mx-nx:.0f} {my-ny:.0f} {x:.0f} {y:.0f}')
R=[]
for s in(-1,1):
    for i in range(7):
        e=70+i*38;R.append(f'M{450+s*(2+i*1.9):.0f} {716-i*2}C{450+s*(10+i*8):.0f} {758} {450+s*e*.6:.0f} {748+i*3} {450+s*e:.0f} {778+i*2}')
river=[]
for i in range(15):
    y=800+i*11+i*i*.35;w=250+i*13;p=f'M{450-w:.0f} {y:.0f}'
    x=450-w
    while x<450+w: p+=f'q{11+i} {-3-i*.15:.1f} {22+2*i} 0t{22+2*i} 0';x+=44+4*i
    river.append((p,1-i*.055))
fr=sorted([t for t in tips if 150<t[1]<560],key=lambda t:(t[0]));fr=[fr[int((i+.5)*len(fr)/12)] for i in range(12)]
F=''.join(f'<circle cx="{x:.0f}" cy="{y+7:.0f}" r="7.5" fill="#c9b27a"/><path d="M{x-3:.0f} {y+5:.0f}q3 -4 6 0" stroke="#273B32" fill="none"/>' for x,y,a in fr)
rays=''.join(f'<path d="M{450+math.cos(t)*430:.0f} {420-math.sin(t)*400:.0f}L{450+math.cos(t)*(452+(i%3==0)*22):.0f} {420-math.sin(t)*(420+(i%3==0)*22):.0f}"/>' for i in range(61) for t in[math.pi*i/60])
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -40 900 1060"><g fill="none" stroke="#c9b27a" stroke-linecap="round"><g opacity=".4" stroke-width=".8">{rays}</g>'
for w,d in paths.items(): s+=f'<path stroke-width="{w}" d="{"".join(d)}"/>'
s+=f'<path stroke-width="1" d="{"".join(R)}"/><path stroke-width=".7" fill="#c9b27a" fill-opacity=".16" d="{"".join(L)}"/>'
s+=''.join(f'<path stroke-width=".9" opacity="{o:.2f}" d="{p}"/>' for p,o in river)+'</g>'+F+'</svg>'
p=os.path.join(os.path.dirname(__file__),'../art/tree.svg');open(p,'w').write(s);print(len(s)//1024,'KB',len(leaves))
