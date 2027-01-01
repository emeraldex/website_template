/** The scene's shaders. Plain WebGL 2, so the page carries no 3D library. */

/** Moves each part from where it starts to where it belongs. Shared by every pass. */
const arrive = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec3 aPlace;
layout(location=1) in vec4 aFacing;
layout(location=2) in vec4 aColour;
layout(location=3) in vec4 aFace;
layout(location=4) in vec4 aLight;
layout(location=5) in vec4 aPivot;
layout(location=6) in vec4 aMove;
layout(location=7) in vec4 aHow;
uniform mat4 uView;
uniform float uBuild, uTime;
vec2 turn(vec2 v,float a){ float s=sin(a),c=cos(a); return vec2(c*v.x+s*v.y,-s*v.x+c*v.y); }
bool arrive(out vec3 p,out vec3 n){
  p=aPlace; n=aFacing.xyz/127.;
  float at=aPivot.w*1e-4, takes=aHow.x*1e-3;
  int kind=int(aHow.y+.5);
  if(at<0.) return true;
  vec3 c=aPivot.xyz*.01;
  float since=uBuild-at;
  float t=clamp(since/takes,0.,1.);
  float out3=1.-pow(1.-t,3.);
  if(kind==1){
    float shown=clamp((since+.15)/.05,0.,1.);
    if(shown<=0.) return false;
    float a=-aMove.w*2.*(1.-t*t*(3.-2.*t))*.0174533;
    p.xz=c.xz+turn(p.xz-c.xz,a); n.xz=turn(n.xz,a);
    p=c+(p-c)*vec3(1.,smoothstep(0.,1.,shown),1.);
    return true;
  }
  if(t<=0.) return false;
  if(kind==2){
    float u=t-1., back=1.+2.2*u*u*u+1.2*u*u;
    p=c+(p-c)*max(back,.001);
  } else if(t<1.){
    float a=aMove.w*2.*.0174533*(1.-out3);
    vec3 q=p-c; q.xy=turn(q.xy,a); q.yz=turn(q.yz,a*.6); n.xy=turn(n.xy,a); n.yz=turn(n.yz,a*.6);
    p=c+q*smoothstep(0.,.35,t)+aMove.xyz*.1*(1.-out3);
  }
  return true;
}
void sway(inout vec3 p){
  if(aFacing.w>5.5&&aFacing.w<6.5){
    float h=clamp((p.y-.15)*.35,0.,1.);
    float w=sin(uTime*1.1+p.x*.7+p.z*.5)+.5*sin(uTime*2.3+p.x*1.9);
    p.x+=w*.022*h*h; p.y+=sin(uTime*1.7+p.z*1.3+p.x)*.012*h;
  }
}`;

/** The eight-petalled flower that runs through the brand, as a distance-like mask. */
const petals = `
float petals(vec2 p,float inner,float outer,float wide){
  float a=atan(p.x,p.y), k=.785398;
  float i=floor(a/k+.5); a-=i*k;
  float r=length(p);
  vec2 q=vec2(sin(a),cos(a))*r;
  float lim=mod(i,2.)<.5?outer:outer*.8;
  float t=clamp((q.y-inner)/(lim-inner),0.,1.);
  float w=wide*sin(3.14159*pow(t,.85));
  float d=w-abs(q.x);
  return (q.y<inner||q.y>lim)?-abs(w-abs(q.x))-.002:d;
}`;

const cutouts = `${petals}
/* How much of a carved or fringed panel is there at this spot. */
float present(int m,vec2 uv,vec2 half_){
  if(m==9){
    vec2 cell=vec2(half_.y*2.); float n=max(1.,floor(half_.x*2./cell.x+.5)); cell.x=half_.x*2./n;
    vec2 q=(fract((uv+half_)/cell)-.5)*cell;
    float r=half_.y;
    float d=petals(q,r*.14,r*.94,r*.17);
    vec2 corner=cell*.5-abs(q);
    float dia=r*.34-(corner.x+corner.y);
    return -max(d,dia);
  }
  if(m==10){
    float w=.125; float x=abs(fract((uv.x+half_.x)/(w*2.))-.5)*2.;
    float edge=half_.y-uv.y;
    float d=(1.-x)*half_.y*1.5+.02-edge;
    vec2 hole=vec2((fract((uv.x+half_.x)/(w*2.))-.5)*w*2.,half_.y-.07-uv.y);
    return min(d,length(hole)-.016);
  }
  if(m==15){
    float r=half_.x;
    float a=petals(uv,r*.13,r*.93,r*.15);
    float b=.085*r-length(uv);
    float c=.03*r-abs(length(uv)-r*.97);
    return max(max(a,b),c);
  }
  return 1.;
}`;

export const depthVertex = `${arrive}
out vec2 vUv; flat out vec2 vHalf; flat out int vMat;
void main(){
  vec3 p,n;
  if(!arrive(p,n)){ gl_Position=vec4(2.,2.,2.,1.); return; }
  vUv=aFace.xy*.001; vHalf=aFace.zw*.001; vMat=int(aFacing.w+.5);
  gl_Position=uView*vec4(p,1.);
}`;
export const depthFragment = `#version 300 es
precision highp float; precision highp int;
in vec2 vUv; flat in vec2 vHalf; flat in int vMat;
${cutouts}
void main(){ if(vMat==9||vMat==10||vMat==15){ if(present(vMat,vUv,vHalf)<0.) discard; } }`;

export const meshVertex = `${arrive}
out vec3 vPlace; out vec3 vFacing; out vec3 vColour; out vec2 vUv; out vec3 vLit; out vec3 vPivot; out float vAway;
flat out vec2 vHalf; flat out int vMat; flat out int vKind; flat out float vSeed;
uniform highp sampler2D uCorners;
uniform vec3 uEye;
uniform int uCornerRows;
float corner(int id,int layer){ float v=texelFetch(uCorners,ivec2(id&255,(id>>8)+layer*uCornerRows),0).r; return v*v; }
void main(){
  vec3 p,n;
  if(!arrive(p,n)){ gl_Position=vec4(2.,2.,2.,1.); return; }
  sway(p);
  vPlace=p; vFacing=n; vColour=aColour.rgb; vSeed=aColour.a; vMat=int(aFacing.w+.5); vPivot=aPivot.xyz*.01;
  vUv=aFace.xy*.001; vHalf=aFace.zw*.001; vKind=int(aLight.z+.5);
  if(vKind==1) vLit=vec3(aLight.xy/32.,0.);
  else if(vKind==0){ int id=int(aLight.x+.5)+int(aLight.y+.5)*65536; vLit=vec3(corner(id,0)*1.1,corner(id,1),corner(id,2)); }
  else vLit=vec3(aLight.x*.001,aLight.y*.001,aLight.x*.0001);
  gl_Position=uView*vec4(p,1.);
  vAway=length(p-uEye);
}`;

export const meshFragment = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow;
in vec3 vPlace; in vec3 vFacing; in vec3 vColour; in vec2 vUv; in vec3 vLit; in vec3 vPivot; in float vAway;
flat in vec2 vHalf; flat in int vMat; flat in int vKind; flat in float vSeed;
uniform sampler2D uPatches;
uniform sampler2DShadow uShade;
uniform mat4 uSunView;
uniform vec3 uEye,uSunWay,uSun,uSky,uSkyLow,uFar,uHaze,uLamp,uPaper,uBounce;
uniform float uBaked,uWash,uExpose,uTexel,uSoft,uGrain;
out vec4 colour;
${cutouts}
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y); }
float fbm(vec2 p){ return noise(p)*.55+noise(p*2.13+7.)*.3+noise(p*4.41+3.)*.15; }
vec3 lin(vec3 c){ return c*c*(c*.305306+.682171)+c*.012523; }
float patch_(vec2 px,float layer){ vec2 size=vec2(1024.,3072.); float v=texture(uPatches,(px+vec2(0.,layer*1024.))/size).r; return v*v; }
float shade(vec3 p,vec3 n,float facing){
  vec4 q=uSunView*vec4(p+n*(.018+.03*(1.-facing)),1.);
  vec3 s=q.xyz*.5+.5;
  if(s.x<.0||s.x>1.||s.y<0.||s.y>1.||s.z>1.) return 1.;
  s.z-=.0006;
  float a=hash(gl_FragCoord.xy)*6.2831, v=0.;
  mat2 r=mat2(cos(a),sin(a),-sin(a),cos(a))*uTexel*uSoft;
  v+=texture(uShade,vec3(s.xy+r*vec2(-.33,.94),s.z))+texture(uShade,vec3(s.xy+r*vec2(.94,.33),s.z))+texture(uShade,vec3(s.xy+r*vec2(.33,-.94),s.z))+texture(uShade,vec3(s.xy+r*vec2(-.94,-.33),s.z));
#ifdef FINE
  r*=.5;
  v+=texture(uShade,vec3(s.xy+r*vec2(.7,.7),s.z))+texture(uShade,vec3(s.xy+r*vec2(-.7,.7),s.z))+texture(uShade,vec3(s.xy+r*vec2(-.7,-.7),s.z))+texture(uShade,vec3(s.xy+r*vec2(.7,-.7),s.z));
  v*=.5;
#endif
  vec2 b=abs(s.xy-.5)*2.; float fade=smoothstep(.9,1.,max(b.x,b.y));
  return mix(v*.25,1.,fade);
}
vec3 film(vec3 x){ x*=uExpose*.82; float l=dot(x,vec3(.25,.6,.15)); x=mix(vec3(l),x,.9); x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14); return clamp(x,0.,1.); }
void main(){
  float there=1.;
  if(vMat==9||vMat==10||vMat==15){ float d=present(vMat,vUv,vHalf); there=clamp(d/max(fwidth(d),1e-5)+.5,0.,1.); if(there<.02) discard; }
  vec3 n=normalize(vFacing), look=normalize(uEye-vPlace);
  if(vMat==6&&dot(n,look)<0.) n=-n;
  vec3 base=lin(vColour); float shine=0.,gloss=20.,through=0.;
  float near=1.-smoothstep(4.,16.,vAway);

  /* Real edges are never razor sharp: bend the light a little where a face ends. */
  vec2 inEdge=vHalf-abs(vUv);
  float bev=vHalf.x<8.?1.-smoothstep(0.,min(.014,vHalf.y*.5),min(inEdge.x,inEdge.y)):0.;
  if(vMat==0||vMat==1||vMat==2||vMat==4){
    vec3 dx=dFdx(vPlace),dy=dFdy(vPlace); vec2 ux=dFdx(vUv),uy=dFdy(vUv); float det=ux.x*uy.y-ux.y*uy.x;
    if(abs(det)>1e-12){
      vec3 T=normalize((dx*uy.y-dy*ux.y)/det), B=normalize((dy*ux.x-dx*uy.x)/det);
      vec3 e=inEdge.x<inEdge.y?T*sign(vUv.x):B*sign(vUv.y);
      n=normalize(n+e*bev*.7*near);
      if(vMat==1||vMat==0){ float g=noise(vec2(vUv.x*3.+vSeed*40.,vUv.y*130.+vSeed*17.))-.5; n=normalize(n+B*g*(vMat==1?.16:.05)*near); }
    }
  }
  if(vMat==1){
    vec2 q=vec2(vUv.x*1.6+vSeed*31.,vUv.y*22.+vSeed*57.);
    float rings=fbm(vec2(q.x,q.y+1.6*noise(q*vec2(.9,.12))));
    float line=noise(vec2(vUv.x*5.+vSeed*9.,vUv.y*240.));
    base*=mix(.62,1.25,rings)*mix(1.,.82+.3*line,near); shine=.10; gloss=24.;
  } else if(vMat==0){
    float worn=fbm(vec2(vUv.x*2.2+vSeed*19.,vUv.y*26.+vSeed*7.));
    base*=.9+.2*worn; base=mix(base,base*.72,bev*.6*near); shine=.07; gloss=18.;
  } else if(vMat==2){
    float moss=fbm(vPlace.xz*1.7+vPlace.y);
    base*=.72+.5*fbm(vUv*14.+vSeed*33.); base=mix(base,base*vec3(.62,.72,.52),smoothstep(.55,.8,moss)*.55); base*=1.-bev*.25; shine=.04;
  } else if(vMat==3){
    /* Painted tiles: petals on the risers, plain treads. */
    if(abs(vFacing.z)>.5){ vec2 cell=vec2(.2); vec2 q=(fract((vUv)/cell+vec2(.5,.0))-.5)*cell; q.y=vUv.y; float d=petals(q,.012,.088,.017); float ring=.004-abs(max(abs(q.x),abs(q.y))-.093); float k=clamp(max(d,ring)/fwidth(d)+.5,0.,1.); base=mix(base,lin(mod(floor(vUv.x/.2+.5),2.)<.5?vec3(.2,.25,.62):vec3(.45,.2,.5)),k*.95); }
    else { float g=step(.97,1.-min(abs(fract(vUv.x/.3)-.5),.5)*2.); base*=1.-g*.12; base*=.94+.1*noise(vUv*30.); }
    shine=.3; gloss=70.;
  } else if(vMat==4){ base*=.78+.4*fbm(vPlace.xz*6.+vPlace.y*5.); base*=mix(1.,.86+.25*noise(vPlace.xz*60.+vPlace.y*60.),near); }
  else if(vMat==5){ shine=.55; gloss=110.; base*=.96+.06*noise(vUv*40.); }
  else if(vMat==6){ through=.55; if(vHalf.x>8.){ vec3 w=vPlace*1.6; float a=fbm(w.xy+w.z*.7),b=fbm(w.zy*1.3+w.x*.6+5.); n=normalize(n+(vec3(a,b,noise(w.xz*2.))-.5)*1.5); base*=.5+1.05*a*b*1.7; through=.1; } shine=.1; gloss=22.; float rib=abs(vUv.y)/max(vHalf.y,.001); base*=.84+.26*rib; if(vHalf.x<8.) base=mix(base,base*1.35,smoothstep(.06,.0,rib)*.7); if(vSeed>.97) { through=.3; base=mix(base,vec3(.9,.88,.6),smoothstep(.25,.0,rib)*step(vUv.x,vHalf.x*.3)*.8); } }
  else if(vMat==8){
    vec2 q=vPlace.xz; float big=fbm(q*.16), mid=fbm(q*1.3), fine=noise(q*19.);
    base*=mix(.72,1.18,big)*mix(.84,1.14,mid)*mix(1.,.8+.4*fine,near);
    base=mix(base,base*vec3(1.16,1.05,.7),smoothstep(.45,.75,fbm(q*.35+9.))*.5);
    float under=smoothstep(.55,.12,vKind==1?patch_(vLit.xy,0.):1.); base=mix(base,vec3(.19,.145,.1)*(.7+.5*mid),under*.9);
  } else if(vMat==9||vMat==15) { shine=.06; }
  else if(vMat==10){ shine=.06; }
  else if(vMat==11){
    vec2 q=vUv/(vHalf.x>8.?.016:.03); vec2 id=floor(q),f=fract(q)-.5; float over=mod(id.x+id.y,2.);
    float h=over<.5?1.-pow(abs(f.y)*1.9,2.):1.-pow(abs(f.x)*1.9,2.);
    float band=vSeed>.4&&vSeed<.6?step(.5,fract(max(abs(vUv.x)-vHalf.x,abs(vUv.y)-vHalf.y)*4.5+.3)):0.;
    base=mix(base,lin(vec3(.2,.24,.58)),band*.85*(over<.5?1.:.55)); base*=mix(1.,.55+.6*h,near); shine=.05;
  } else if(vMat==12){ shine=.7; gloss=160.; through=.5; if(vSeed<.1){ float rim=pow(1.-abs(dot(n,look)),2.2); there=.12+.6*rim; base=vec3(.9); } }
  else if(vMat==16){ base*=.84+.3*noise(vPlace.xz*220.+vPlace.y*190.); shine=.16; gloss=30.; through=.15; if(vSeed>.6){ float s=step(.72,noise(vPlace.xz*260.+vPlace.y*300.)); base=mix(base,vec3(.9),s*.8); } }

  /* Soft light that was worked out beforehand: open sky, lamps, and sun bounced off other surfaces. */
  vec3 lit=vKind==1?vec3(patch_(vLit.xy,0.)*1.1,patch_(vLit.xy,1.),patch_(vLit.xy,2.)):vLit;
  float open=.62+.38*n.y;
  float sky=mix(open,lit.x,uBaked);
  float facing=max(dot(n,uSunWay),0.);
  float sunny=uSun.r+uSun.g>.002?shade(vPlace,normalize(vFacing),facing):0.;
  vec3 skyTone=mix(uSkyLow,uSky,clamp(n.y*.5+.5,0.,1.));
  vec3 light=skyTone*sky+uBounce*lit.z*uBaked+uLamp*lit.y*uBaked+uSun*facing*sunny;
  if(through>0.) light+=uSun*max(-dot(n,uSunWay),0.)*sunny*through+uSun*sunny*through*.12;
  vec3 col=base*light;
  if(shine>0.){
    vec3 h=normalize(uSunWay+look); float fres=.04+.96*pow(1.-max(dot(n,look),0.),5.);
    col+=uSun*sunny*pow(max(dot(n,h),0.),gloss)*shine*(.4+gloss*.02)*step(0.,dot(n,uSunWay));
    col+=(skyTone*sky*.8+uLamp*lit.y*.5*uBaked)*fres*shine*1.2;
    if(vMat==5||vMat==12){ vec3 lampWay=normalize(vec3(.1,3.4,3.03)-vPlace+vec3(0.,0.,0.)); vec3 hl=normalize(lampWay+look); col+=uLamp*lit.y*uBaked*pow(max(dot(n,hl),0.),gloss)*shine*3.; }
  }
  if(vMat==7) col=vec3(1.,.78,.45)*(.35+uLamp.r*2.6);
  if(vMat==11&&vSeed>.92) col+=vec3(1.,.55,.22)*uLamp.r*.5;
  if(vMat==11&&vSeed>.85&&vSeed<.92) col+=vec3(1.,.5,.2)*uLamp.r*.18;
  if(vMat==13) col=uFar*(.92+.16*vSeed);
  float haze=1.-exp(-max(vAway-22.,0.)*(vMat==13?.0075:.0125));
  col=mix(vMat==13?col:sqrt(film(col)),uHaze,haze);
  /* The colour spreads over the paper like a wash, a little darker at its edge. */
  if(vMat==8&&uWash<1.){
    float r=length((vPlace.xz-vec2(0.,1.))*vec2(.8,1.))*.032+fbm(vPlace.xz*.3)*.3+fbm(vPlace.xz*2.2)*.05;
    float w=uWash*3.6; float k=smoothstep(w-.05,w-.09,r); float rim=smoothstep(w-.2,w-.06,r)*k;
    col=mix(uPaper,mix(col,col*.84,rim*.7),k);
  }
  col+=(hash(gl_FragCoord.xy+.5)-.5)*uGrain;
  colour=vec4(col,there);
}`;

const screen = `#version 300 es
precision highp float; out vec2 vUv;
void main(){ vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2)); vUv=p; gl_Position=vec4(p*2.-1.,1.,1.); }`;
export const skyVertex = screen;
export const skyFragment = `#version 300 es
precision highp float; in vec2 vUv; out vec4 colour;
uniform vec3 uRight,uUp,uAhead,uSunWay,uTop,uLow,uPaper,uGlow; uniform vec2 uTan,uShift; uniform float uWash,uNight,uGrain,uTime;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+11.; a*=.5; } return s; }
void main(){
  vec2 q=(vUv*2.-1.-uShift)*uTan; vec3 d=normalize(uAhead+uRight*q.x+uUp*q.y);
  float h=clamp(d.y*1.9+.02,0.,1.);
  vec3 c=mix(uLow,uTop,pow(h,.62));
  float s=max(dot(d,uSunWay),0.); c+=uGlow*(pow(s,7.)*.22+pow(s,90.)*.3);
  if(d.y>0.){ vec2 k=d.xz/(d.y+.16); float w=smoothstep(.5,.86,fbm(k*.85+vec2(uTime*.004,3.)))*smoothstep(.015,.2,d.y); c=mix(c,mix(vec3(1.),uLow,.25)*mix(1.,.5,uNight),w*.62*(1.-.55*uNight));
    vec2 g=floor(d.xz/(d.y+.3)*90.); float st=step(.9965,hash(g)); c+=st*uNight*.8; }
  if(uWash<1.){ float r=1.-vUv.y*.0+fbm(vUv*vec2(3.,2.4)+2.)*.42+fbm(vUv*14.)*.05; float w=uWash*2.3+.0; r=(1.-abs(vUv.y-.38)*-1.15)*.62+r*.45-.35; float k=smoothstep(w-.02,w-.08,r); float rim=smoothstep(w-.22,w-.06,r)*k; c=mix(uPaper,mix(c,c*.9,rim*.7),k); }
  c+=(hash(gl_FragCoord.xy+.5)-.5)*uGrain;
  colour=vec4(c,1.);
}`;

/** Ink lines: thin ribbons that always face the viewer, with a hand's small wobble. */
export const inkVertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 aFrom; layout(location=1) in vec3 aTo; layout(location=2) in vec2 aPen;
uniform mat4 uView; uniform vec2 uPixels; uniform float uWide;
out float vSide; out float vAlong; out float vSeed; out float vHalf;
void main(){
  float t=float(gl_VertexID/2)/5., side=float(gl_VertexID%2)*2.-1.;
  vec4 a=uView*vec4(aFrom,1.), b=uView*vec4(aTo,1.);
  if(a.w<.1||b.w<.1){ gl_Position=vec4(2.,2.,2.,1.); return; }
  vec2 pa=a.xy/a.w*uPixels, pb=b.xy/b.w*uPixels, d=pb-pa; float len=max(length(d),.001); d/=len;
  vec2 n=vec2(-d.y,d.x);
  float bow=sin(t*3.14159)*(aPen.y-.5)*min(len*.006,2.2)*uWide+sin(t*9.+aPen.y*40.)*min(len*.0016,.5)*uWide;
  float half_=max(.5,.5*aPen.x*uWide*(.8+.4*fract(aPen.y*7.)));
  vec4 p=mix(a,b,t); vec2 px=p.xy/p.w*uPixels+n*(bow+side*(half_+1.));
  vSide=side*(half_+1.); vHalf=half_; vAlong=t*len; vSeed=aPen.y;
  gl_Position=vec4(px/uPixels*p.w,p.z-.0009*p.w*1.,p.w);
}`;
export const inkFragment = `#version 300 es
precision highp float; in float vSide; in float vAlong; in float vSeed; in float vHalf; uniform vec3 uInk; uniform float uAlpha; out vec4 colour;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y); }
void main(){
  float k=clamp(vHalf+.5-abs(vSide),0.,1.);
  float press=.62+.38*noise(vec2(vAlong*.045,vSeed*91.)); float tooth=.78+.22*hash(floor(gl_FragCoord.xy*.7));
  colour=vec4(uInk,k*press*tooth*uAlpha*min(1.,.55+vHalf*.5));
}`;

/** The soft bloom round a lit lamp. */
export const glowVertex = `#version 300 es
precision highp float; layout(location=0) in vec3 aLamp; uniform mat4 uView; uniform vec2 uSize; out vec2 vUv;
void main(){ vec2 q=vec2(float(gl_VertexID%2),float(gl_VertexID/2))*2.-1.; vUv=q; vec4 p=uView*vec4(aLamp+vec3(0.,.02,0.),1.); p.xy+=q*uSize; p.z-=.25*p.w*.01; gl_Position=p; }`;
export const glowFragment = `#version 300 es
precision highp float; in vec2 vUv; uniform float uLit; out vec4 colour;
void main(){ float r=length(vUv); float k=pow(max(0.,1.-r),2.6); colour=vec4(vec3(1.,.62,.28)*k*uLit,0.); }`;
