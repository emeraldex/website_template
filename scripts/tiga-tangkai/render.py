import numpy as np, sys
from PIL import Image
def load(n):
    P=np.fromfile(f'/tmp/tiga-tangkai/{n}.place','<f4').reshape(-1,4); F=np.fromfile(f'/tmp/tiga-tangkai/{n}.facing','<f4').reshape(-1,4); C=np.fromfile(f'/tmp/tiga-tangkai/{n}.colour','u1').reshape(-1,4)/255.
    return P,F,C
L=np.array([-.55,.95,.62]);L/=np.linalg.norm(L)
def cam(W,H,fov=30,dist=6.9,pitch=20,target=(0,1.0,0)):
    a=np.radians(pitch); fwd=np.array([0,-np.sin(a),-np.cos(a)]); up=np.array([0,np.cos(a),-np.sin(a)]); right=np.array([1,0,0.])
    eye=np.array(target)-fwd*dist; f=1/np.tan(np.radians(fov)/2)
    def proj(p):
        d=p-eye; x=d@right;y=d@up;z=d@fwd
        s=f*H/2/z
        return W/2+x*s, H/2-y*s, z, s
    return proj,right,up,fwd
def render(n,W=1600,H=1000,ss=2,zoom=1.0,shift=(0,0),target=(0,1.0,0),dist=6.9,pitch=20,ground=None,shadow=.36,yaw=0,data=None):
    P,F,C=data or load(n); w,h=W*ss,H*ss
    p=P[:,:3].astype(float); N=F[:,:3].astype(float)
    if yaw:
        c,s=np.cos(yaw),np.sin(yaw);R=np.array([[c,0,s],[0,1,0],[-s,0,c]]);p=p@R.T;N=N@R.T
    proj,right,up,fwd=cam(w,h,dist=dist/zoom,pitch=pitch,target=target)
    x,y,z,s=proj(p); x+=shift[0]*w; y+=shift[1]*h
    r=P[:,3]*s*.5*1.0
    rnd=np.random.default_rng(3); ang=rnd.random(len(p))*np.pi
    asp=np.clip(F[:,3],.2,1)
    col=np.zeros((h*w,3),np.float32); Z=np.full(h*w,1e9,np.float32)
    ca,sa=np.cos(ang),np.sin(ang); R=int(np.ceil(r.max()))
    ix=np.floor(x).astype(int);iy=np.floor(y).astype(int);fx=x-ix;fy=y-iy
    ids=[];sh=[]
    order=[]
    for dy in range(-R,R+1):
        for dx in range(-R,R+1):
            if dx*dx+dy*dy>(R+1)**2: continue
            u=(dx+.5-fx)/r; v=-(dy+.5-fy)/r
            a=ca*u+sa*v; b=(-sa*u+ca*v)/asp
            q=a*a+b*b; m=(q<1)&(ix+dx>=0)&(ix+dx<w)&(iy+dy>=0)&(iy+dy<h)
            if not m.any(): continue
            k=np.nonzero(m)[0]; nz=np.sqrt(1-q[k])
            idx=(iy[k]+dy)*w+ix[k]+dx
            zz=(z[k]-nz*P[k,3]*.5).astype(np.float32)
            closer=zz<Z[idx]; k=k[closer]; idx=idx[closer]; zz=zz[closer]; nz=nz[closer]
            # sort far->near so nearest is written last
            o=np.argsort(-zz); k=k[o];idx=idx[o];zz=zz[o];nz=nz[o]
            uu=(ca[k]*(dx+.5-fx[k])+0)/r[k]; 
            sx=u[k];sy=v[k]
            n3=N[k]*1.0+(sx[:,None]*right+sy[:,None]*up-nz[:,None]*fwd)*.75
            n3/=np.linalg.norm(n3,axis=1,keepdims=True)
            d=n3@L; dif=.40+.68*np.clip(d*.75+.25,0,1)
            hv=L-fwd;hv/=np.linalg.norm(hv); sp=np.clip(n3@hv,0,1)**26*C[k,3]*.55
            c=C[k,:3]*dif[:,None]*(.86+.14*nz[:,None])+sp[:,None]
            Z[idx]=zz; col[idx]=c
    a=(Z<1e8).astype(np.float32).reshape(h,w); col=col.reshape(h,w,3)
    # shadow
    g=p-L*(p[:,1:2]/L[1]); X,Y,_,s2=proj(g); X+=shift[0]*w; Y+=shift[1]*h
    q=8; sw,shh=w//q,h//q; M=np.zeros((shh,sw),np.float32)
    rr=max(1,int(np.median(P[:,3]*s2)/q))
    xi=(X/q).astype(int);yi=(Y/q).astype(int)
    for dy in range(-rr,rr+1):
        for dx in range(-rr,rr+1):
            m=(xi+dx>=0)&(xi+dx<sw)&(yi+dy>=0)&(yi+dy<shh); M[yi[m]+dy,xi[m]+dx]=1
    from PIL import ImageFilter
    im=Image.fromarray((M*255).astype('u1')).filter(ImageFilter.GaussianBlur(h/q*.016)); im=im.resize((W,H),Image.BICUBIC)
    S=np.asarray(im)/255.*shadow
    if ground is None:
        ex=np.clip(np.minimum(np.arange(W),W-1-np.arange(W))/(W*.10),0,1); ey=np.clip(np.minimum(np.arange(H),H-1-np.arange(H))/(H*.08),0,1)
        S=S*(ex*ex*(3-2*ex))[None,:]*(ey*ey*(3-2*ey))[:,None]
    rgb=np.asarray(Image.fromarray((np.clip(col,0,1)*a[...,None]*255).astype('u1')).resize((W,H),Image.BOX))/255.
    A=np.asarray(Image.fromarray((a*255).astype('u1')).resize((W,H),Image.BOX))/255.
    # premult over shadow (ink colour)
    dark=np.array([8,16,20])/255.
    oa=A+S*(1-A); prem=rgb+dark*(S*(1-A))[...,None]
    if ground is None:
        out=np.dstack([np.where(oa[...,None]>0,prem/np.maximum(oa,1e-4)[...,None],0),oa]); return Image.fromarray((np.clip(out,0,1)*255).round().astype('u1'),'RGBA')
    t=np.linspace(0,1,H)[:,None,None]; g0,g1=[np.array(c)/255. for c in ground]; bg=g0*(1-t)+g1*t
    return Image.fromarray((np.clip(prem+bg*(1-oa)[...,None],0,1)*255).round().astype('u1'))
G={'padi':((10,82,60),(24,122,86)),'jagung':((36,66,170),(58,100,226)),'lada':((150,48,30),(196,78,48))}
