from PIL import Image, ImageDraw, ImageFont
import math
W,H=380,520;S=3
inks={'padi':(11,90,64),'jagung':(36,67,180),'lada':(163,54,31)}
def f(n,s,w):
    return ImageFont.truetype(f'/tmp/tiga-tangkai/fonts/{n}-{w}.ttf',int(s*S))
grains=[(24,6,0),(20,12,-28),(28,12,28),(20,19,-28),(28,19,28),(6,20,-48),(5,27,-76),(12,21,-18),(42,20,48),(43,27,76),(36,21,18)]
def q(a,b,c,n=20):
    pass
def bez(p0,p1,p2,p3): return [tuple((1-t)**3*p0[i]+3*(1-t)**2*t*p1[i]+3*(1-t)*t*t*p2[i]+t**3*p3[i] for i in(0,1)) for t in [k/24 for k in range(25)]]
def make(crop,product,grade,weight='25 KG',lot='LOT TT-0000'):
    im=Image.new('RGBA',(W*S,H*S),(0,0,0,0)); d=ImageDraw.Draw(im); ink=inks[crop]+(255,)
    T=lambda x,y:((W/2-41+x*1.7)*S,(74+y*1.7)*S)
    for line in ([(24,46),(24,20)],bez((24,46),(24,36),(18,32),(11,28)),bez((24,46),(24,36),(30,32),(37,28))): d.line([T(*p) for p in line],fill=ink,width=int(2.6*1.7*S),joint='curve')
    for x,y,t in grains:
        a=math.radians(t); pts=[]
        for k in range(30):
            th=k/30*math.tau; ex,ey=2.7*math.cos(th),4.6*math.sin(th); pts.append(T(x+ex*math.cos(a)-ey*math.sin(a),y+ex*math.sin(a)+ey*math.cos(a)))
        d.polygon(pts,fill=ink)
    def fit(t,w,s,n,room):
        while True:
            x=f(n,s,w)
            if d.textlength(t,font=x)<=room*S or s<14: return x
            s-=2
    def put(t,y,x,c): d.text((W/2*S,y*S),t,font=x,fill=c,anchor='ms')
    put('TIGA TANGKAI',192,fit('TIGA TANGKAI',700,34,'Vollkorn',W-90),ink)
    d.rectangle([34*S,212*S,(W-34)*S,346*S],fill=ink); cr=(255,247,227,255)
    put(product,288,fit(product,800,84,'Vollkorn',W-104),cr); put(grade,328,fit(grade,600,29,'Asap',W-104),cr)
    put(weight,402,fit(weight,800,52,'Vollkorn',W-120),ink); put(lot,446,fit(lot,700,33,'Asap',W-80),ink)
    return im.resize((W,H),Image.LANCZOS)
if __name__=='__main__':
    for c,p,g,l in(('padi','BERAS','Putih','LOT TT-P-0142'),('jagung','JAGUNG','Kasar','LOT TT-J-0088'),('lada','LADA','Pecah','LOT TT-L-0041')):
        im=make(c,p,g,lot=l); open(f'/tmp/tiga-tangkai/label-{c}.raw','wb').write(im.tobytes())
