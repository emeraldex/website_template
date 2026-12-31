import numpy as np, sys
from PIL import Image, ImageFilter
W,H=2400,1500
rng=np.random.default_rng(5)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); X=xx/H; Y=yy/H   # 1.6 x 1
def noise(x,y,f,seed):
    r=np.random.default_rng(seed); G=r.random((256,256)).astype(np.float32)
    u=x*f+seed*1.7;v=y*f+seed*.9; i=np.floor(u).astype(int);j=np.floor(v).astype(int);a=u-i;b=v-j
    a=a*a*(3-2*a);b=b*b*(3-2*b); g=lambda p,q:G[q&255,p&255]
    return (g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b
def fbm(x,y,f,seed,o=5,g=.5):
    s=0;a=1;t=0
    for k in range(o): s=s+a*noise(x,y,f*2**k,seed+k);t+=a;a*=g
    return s/t
def sm(a,b,v): t=np.clip((v-a)/(b-a),0,1); return t*t*(3-2*t)
C=lambda *c: np.array(c,np.float32)/255
def mix(a,b,t):
    t=np.asarray(t)[...,None]; return a*(1-t)+b*t
def light(h,k=1.0):
    gy,gx=np.gradient(h); n=1/np.sqrt((gx*k)**2+(gy*k)**2+1); return np.clip((gx*k*.62+gy*k*.5+.62)*n/.62,.25,1.7)
def trees(img,pts,rad,seed,tone=(C(38,74,34),C(84,122,50))):
    """crowns as lumpy domes with a cast shadow; img is HxWx3"""
    hgt=np.zeros((H,W),np.float32); tint=np.zeros((H,W),np.float32); r=np.random.default_rng(seed)
    for (px,py),R in zip(pts,rad):
        Rp=int(R*H*1.35); cx,cy=int(px*H),int(py*H)
        x0,x1,y0,y1=max(0,cx-Rp),min(W,cx+Rp),max(0,cy-Rp),min(H,cy+Rp)
        if x0>=x1 or y0>=y1: continue
        dx=(xx[y0:y1,x0:x1]-px*H)/(R*H);dy=(yy[y0:y1,x0:x1]-py*H)/(R*H); th=np.arctan2(dy,dx); ph=r.random()*6
        d=np.hypot(dx,dy)/(1+.05*np.sin(th*3+ph)+.045*np.sin(th*7+ph*2)+.04*np.sin(th*13+ph)+.03*np.sin(th*19+ph*3))
        h=np.sqrt(np.clip(1-d*d,0,1))*R*H*.85; sub=hgt[y0:y1,x0:x1]; m=h>sub; sub[m]=h[m]; tint[y0:y1,x0:x1][m]=r.random()
    rough=(fbm(X,Y,70,seed,3)-.5)*H*.012
    hh=np.where(hgt>0,hgt+rough*sm(0,H*.004,hgt),0)
    sh=np.zeros_like(hgt)
    for k in range(1,16):
        s=k*H*.0016; sh=np.maximum(sh,np.roll(np.roll(hgt,int(s*.78),1),int(s*.62),0)-s*.95)
    s=sm(0,H*.004,sh-hgt)
    img=img*(1-.58*np.asarray(Image.fromarray((s*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.6)))[...,None]/255.)
    c=mix(tone[0],tone[1],np.clip(tint*.6+fbm(X,Y,40,seed+9,3)*.5,0,1))*light(hh,.55)[...,None]
    a=sm(0,H*.0022,hgt); return mix(img,c,a)
def finish(img,name):
    img=img*(.97+.06*fbm(X,Y,3,77,3)[...,None])*(.965+.07*np.random.default_rng(1).random((H,W,1)))
    v=1-.16*(((X-.8)/.8)**2*.5+((Y-.5)/.5)**2*.5); img=img*v[...,None]
    im=Image.fromarray((np.clip(img,0,1)**(1/1.04)*255).astype('u1')).resize((1600,1000),Image.LANCZOS)
    im.save(f'/tmp/tiga-tangkai/{name}.png')
def rot(a,x=X,y=Y): return x*np.cos(a)+y*np.sin(a), -x*np.sin(a)+y*np.cos(a)
def line(d,w): return 1-sm(w*.7,w*1.3,np.abs(d))
def soil(seed,a=C(150,104,66),b=C(186,140,94)): return mix(a,b,fbm(X,Y,9,seed,6))*(.86+.28*fbm(X,Y,120,seed+3,2))[...,None]

def paddy():
    wob=(fbm(X,Y,1.6,3,3)-.5)*.05; u,v=rot(-.24); u=u+wob; v=v+wob*.6
    bandh=.205; k=np.floor(v/bandh); fv=v-k*bandh
    wid=.072; off=((k*37)%11)/11*wid; j=np.floor((u+off)/wid); fu=(u+off)-j*wid
    key=((k*131+j*17)%97)/97.; key2=((k*53+j*29)%89)/89.
    # neighbours are planted together, so ripeness drifts across the scheme
    ripe=np.clip(fbm((j*wid),(k*bandh),1.5,31,2)*1.5-.28+ (key-.5)*.3,0,1)
    g1,g2,g3=C(74,128,46),C(140,166,60),C(214,176,76)
    c=mix(mix(g1,g2,sm(0,.5,ripe)),g3,sm(.45,.85,ripe))
    rows=.5+.5*np.sin(fu/wid*2*np.pi*15); patch=fbm(X,Y,22,41,4)
    c=c*(.80+.20*rows*sm(.0,.5,1-ripe*.4)+.26*(patch-.4))[...,None]
    water=(key2>.80)&(ripe<.62); sky=mix(C(112,146,150),C(196,214,206),fbm(X,Y,2.2,8,3)+.18*np.sin(v*9))
    young=(.5+.5*np.sin(fu/wid*2*np.pi*13))*(.5+.5*np.sin(fv*2*np.pi*95)); wc=mix(sky,C(108,142,58),sm(.55,.95,young)*.8)
    c=np.where(water[...,None],wc,c)
    cut=(key>.88)&(ripe>.55); c=np.where(cut[...,None],mix(C(188,160,102),C(150,122,74),.5+.5*np.sin(fu/wid*2*np.pi*7))*(.85+.3*patch[...,None]),c)
    e=np.minimum(fu,wid-fu); bund=1-sm(.0016,.0036,e+.0012*(patch-.5)); c=mix(c,mix(C(96,112,48),C(158,132,84),fbm(X,Y,40,6,3)),bund)
    c=c*(1-.35*(sm(.0030,.0040,fu)*(1-sm(.004,.0075,fu))))[...,None]
    # track and canal between the bands
    c=mix(c,soil(12,C(176,146,104),C(212,186,142)),1-sm(.0085,.0115,np.abs(fv-.012)))
    can=(k%2==0); c=np.where(can[...,None],mix(c,mix(C(70,104,96),C(132,160,146),fbm(u,v,14,18,3)),1-sm(.0065,.0085,np.abs(fv-.0315))),c)
    c=np.where(can[...,None],mix(c,C(92,120,52)*np.float32(1.),line(np.abs(fv-.0315)-.0105,.003)),c)
    r=np.random.default_rng(9); pts=[];rad=[]
    for t in np.arange(-.3,2.1,.011):
        if r.random()<.62:
            for kk in (1,3):
                uu=t; vv=kk*bandh+.0335+r.normal(0,.0035)
                if (kk==1 and .35<t<1.0) or (kk==3 and (t<.55 or t>1.35)):
                    a=-.24; x=uu*np.cos(a)-vv*np.sin(a); y=uu*np.sin(a)+vv*np.cos(a); pts.append((x,y));rad.append(r.uniform(.007,.0155))
    for _ in range(150):
        x,y=r.normal(1.42,.10),r.normal(.13,.055); pts.append((x,y));rad.append(r.uniform(.010,.022))
    finish(trees(c,pts,rad,3),'padi')

def corn():
    # strips that follow the lie of the land
    h=fbm(X,Y,.9,60,3); bend=(h-.5)*.5; u,v=rot(.42); v=v+bend; 
    sw=.118; k=np.floor(v/sw); fv=v-k*sw; key=((k*41)%13)/13.
    row=.5+.5*np.sin(fv/sw*2*np.pi*17); lump=noise(u,v,330,4)
    g=mix(C(38,84,34),C(104,150,52),row*.72+lump*.34)*(.82+.36*fbm(X,Y,8,22,4))[...,None]
    ripe=mix(C(120,96,48),C(214,180,104),row*.6+lump*.45)*(.85+.3*fbm(X,Y,9,25,4))[...,None]
    stub=mix(C(150,112,72),C(204,170,116),sm(.35,.8,.5+.5*np.sin(fv/sw*2*np.pi*9))*.7+.4*lump)
    kind=(k%4); c=np.where((kind==1)[...,None],ripe,g); c=np.where((kind==3)[...,None],mix(g,C(150,184,72),.42),c)
    front=1.02+.05*np.sin(v*40); cutz=(kind==1)&(u>front); c=np.where(cutz[...,None],stub,c)
    c=c*(1-.40*((kind==1)&(u>front)&(u<front+.006)))[...,None]
    track=1-sm(.0042,.0060,np.minimum(fv,sw-fv)); c=mix(c,soil(31),track)
    c=c*(1-.42*sm(.0045,.0060,fv)*(1-sm(.006,.0105,fv)))[...,None]
    cross=line(u-.36-.02*np.sin(v*5),.0065); c=mix(c,soil(32),cross)
    # the yard: three silos, a dryer shed and its apron
    cx,cy=1.27,.30; ap=(np.abs(X-cx)<.150)&(np.abs(Y-cy)<.110); edge=np.maximum(np.abs(X-cx)/.150,np.abs(Y-cy)/.110)
    c=mix(c,soil(33,C(178,160,134),C(208,194,168)),1-sm(.97,1.02,edge+.03*(fbm(X,Y,30,3,3)-.5)))
    road=line((Y-cy)-(X-cx)*.0-.02*np.sin(X*7),.011)*(X>cx); c=mix(c,soil(34,C(178,160,134),C(208,194,168)),road)
    def shade(img,mask,dx,dy,n,a=.5):
        s=np.zeros((H,W),bool)
        for q in range(n): s|=np.roll(np.roll(mask,int(dx*q),1),int(dy*q),0)
        s&=~mask; sh=np.asarray(Image.fromarray((s*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.2)))/255.; return img*(1-a*sh)[...,None]
    shed=(np.abs(X-cx+.055)<.062)&(np.abs(Y-cy+.018)<.066); c=shade(c,shed,1.5,1.2,26)
    ribs=.94+.06*np.sign(np.sin(Y*1500)); roof=np.where((X<cx-.055)[...,None],C(196,206,204),C(150,162,164))*ribs[...,None]; c=np.where(shed[...,None],roof,c)
    ridge=shed&(np.abs(X-cx+.055)<.0018); c=np.where(ridge[...,None],C(228,232,228),c)
    for i in range(3):
        sx,sy,R=cx+.062,cy-.062+i*.060,.026; d=np.hypot(X-sx,Y-sy)/R; m=d<1; c=shade(c,m,1.7,1.36,38)
        a=np.arctan2(Y-sy,X-sx); lit=.74+.30*np.cos(a+2.45)*np.clip(d*1.2,0,1); seg=1-.10*(np.abs(np.sin(a*9))<.09); cc=C(214,220,218)*(lit*seg)[...,None]; cc=np.where((d<.16)[...,None],C(120,132,136),cc); c=np.where(m[...,None],cc,c)
    r=np.random.default_rng(4); pts=[];rad=[]
    for _ in range(300):
        t=r.uniform(-.05,.62); w=r.normal(0,.035); x=t; y=.965-.30*abs(t)**1.6+w*.9+.04; pts.append((x,y));rad.append(r.uniform(.010,.024))
    for _ in range(46): pts.append((cx+.152+r.normal(0,.006),r.uniform(cy-.12,cy-.02)));rad.append(r.uniform(.007,.012))
    finish(trees(c,pts,rad,6),'jagung')

def pepper():
    h=fbm(X+.2,Y,1.05,90,4)*1.0+.22*Y; step=.030; q=h/step
    gy,gx=np.gradient(h); slope=np.hypot(gx,gy)*H
    earth=soil(50,C(150,84,52),C(198,126,82)); c=earth*(.62+.38*light(h*H*.42,1.))[...,None]
    f=q-np.floor(q); c=c*(1-.34*sm(.80,.98,f)+.10*(1-sm(0,.2,f)))[...,None]
    grass=sm(.50,.62,fbm(X,Y,7,54,5)); c=mix(c,mix(C(92,118,52),C(142,156,72),fbm(X,Y,60,57,3)),grass*.62)
    # one path winding up the slope
    px=.60+.20*np.sin(Y*5.2+.6)+.05*np.sin(Y*13); path=line(X-px,.0085); c=mix(c,soil(58,C(196,150,108),C(224,186,142)),path)
    # vines on posts, planted along the terraces
    r=np.random.default_rng(12); pts=[];rad=[]; 
    hs=h[::3,::3]; 
    for lev in np.arange(np.floor(h.min()/step),np.ceil(h.max()/step)):
        t=(lev+.45)*step; m=np.abs(hs-t)<np.maximum(slope[::3,::3]/H*2.2,1e-5); ys,xs=np.nonzero(m)
        if len(ys)==0: continue
        o=r.permutation(len(ys)); taken={}
        for i in o:
            x,y=xs[i]*3/H,ys[i]*3/H; g=.0215; cell=(int(x/g),int(y/g)); ok=True
            for a in(-1,0,1):
                for b in(-1,0,1):
                    p=taken.get((cell[0]+a,cell[1]+b))
                    if p and (p[0]-x)**2+(p[1]-y)**2<g*g: ok=False
            if ok: taken[cell]=(x,y)
        for x,y in taken.values():
            pth=.60+.20*np.sin(y*5.2+.6)+.05*np.sin(y*13)
            if abs(x-pth)<.020: continue
            if y<.17+.10*np.sin(x*4+1)+.03*np.sin(x*17): continue
            if r.random()<.03: continue
            pts.append((x,y)); rad.append(r.uniform(.0072,.0092))
    # keep terraces apart
    P=np.array(pts); keep=[];cells={}
    for i,(x,y) in enumerate(P):
        cell=(int(x/.017),int(y/.017)); ok=all((p:=cells.get((cell[0]+a,cell[1]+b))) is None or (p[0]-x)**2+(p[1]-y)**2>.0165**2 for a in(-1,0,1) for b in(-1,0,1))
        if ok: cells[cell]=(x,y); keep.append(i)
    pts=[pts[i] for i in keep];rad=[rad[i] for i in keep]
    c=trees(c,pts,rad,14,(C(46,96,42),C(112,156,62)))
    pts=[];rad=[]
    for _ in range(1500):
        x=r.uniform(-.03,1.63); top=.15+.10*np.sin(x*4+1)+.03*np.sin(x*17); y=top-abs(r.normal(0,1))*.0-r.uniform(0,top+.03); pts.append((x,y));rad.append(r.uniform(.016,.034))
    finish(trees(c,pts,rad,15,(C(26,62,32),C(70,112,48))),'lada')
{'padi':paddy,'jagung':corn,'lada':pepper}[sys.argv[1]]()
