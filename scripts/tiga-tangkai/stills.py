import sys; sys.argv=['x']+sys.argv[1:]
from render import *
c=sys.argv[1]; O='public/images/tiga-tangkai/'
import os; os.makedirs(O,exist_ok=True)
sv=lambda im,n: im.save(O+n+'.webp',quality=86,method=5,alpha_quality=90)
shift={'padi':(.0,.03),'jagung':(.045,.02),'lada':(.0,.06)}[c]
sv(render(f'{c}-stalk',1400,1000,2,target=(0,1.3,0),zoom=.95,shift=shift),f'stalk-{c}')
for g in range(3): sv(render(f'{c}-pile-{g}',1200,640,2,target=(0,.36,0),zoom=1.34,shift=(0,-.0)),f'pile-{c}-{g}')
sv(render(f'{c}-sack',900,1000,2,target=(0,1.08,0),zoom=1.36,yaw=-.22),f'sack-{c}')
