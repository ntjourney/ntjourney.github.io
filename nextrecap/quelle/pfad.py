# Saubere Kurven aus der Logo-Kontur: Ecken von Hand, Schwuenge als Bezier gefittet
import numpy as np
from shapely.geometry import Polygon
W=np.load('warp.npy')
idx=lambda p:int(np.argmin(((W-np.array(p))**2).sum(1)))
def bez(a,b,p0=None,p1=None,n=70):
    i,j=idx(a),idx(b);N=len(W)
    f=[(i+k)%N for k in range((j-i)%N+1)];r=[(i-k)%N for k in range((i-j)%N+1)]
    S=W[f if len(f)<len(r) else r]
    P0=np.array(p0 or a,float);P1=np.array(p1 or b,float)
    t=np.r_[0,np.cumsum(np.hypot(*np.diff(S,axis=0).T))];t/=t[-1]
    for _ in range(12):
        B=np.c_[(1-t)**3,3*t*(1-t)**2,3*t*t*(1-t),t**3]
        C=np.linalg.lstsq(B[:,1:3],S-B[:,:1]*P0-B[:,3:]*P1,rcond=None)[0]
        u=np.linspace(0,1,400);Q=np.c_[(1-u)**3,3*u*(1-u)**2,3*u*u*(1-u),u**3]@np.vstack([P0,C,P1])
        t=u[np.argmin(((S[:,None]-Q[None])**2).sum(2),1)]
    u=np.linspace(0,1,n);return (np.c_[(1-u)**3,3*u*(1-u)**2,3*u*u*(1-u),u**3]@np.vstack([P0,C,P1]))
O,U=294,862
pts=[(594,O),(744,O),(866,536),(985,O),(1152,O),(898,U),(778,U),(668,622),(536,U),(343,U),(470,579)]
segs=[bez((470,579),(306,556)),bez((306,540),(365,527)),bez((365,527),(243,466)),bez((243,449),(338,447)),
      bez((338,447),(178,349)),bez((172,329),(272,340)),bez((272,340),(68,152)),bez((72,123),(594,300),None,(594,O))]
P=np.vstack([np.array(pts,float)]+[s for s in segs])
innen=Polygon(P).buffer(0)
def rund(p,konvex,konkav):
    p=p.buffer(-konvex,quad_segs=10).buffer(konvex,quad_segs=10)
    return p.buffer(konkav,quad_segs=10).buffer(-konkav,quad_segs=10) if konkav else p
from shapely.geometry import box
spitze=box(0,0,170,230)                      # Fluegelspitze weicher runden als den Rest
roh=rund(innen,9,0).difference(spitze).union(rund(innen,17,0).intersection(spitze)).buffer(.01).buffer(-.01)
innen=rund(roh,1,2.8)
aussen=rund(innen.buffer(40,quad_segs=16),10,7)
print(innen.geom_type,aussen.geom_type,innen.bounds,aussen.bounds)
x0,y0,x1,y1=aussen.bounds;m=np.array([(x0+x1)/2,(y0+y1)/2]);s=2/(x1-x0)
def out(p):
    p=p.simplify(.07);a=np.array(p.exterior.coords)[:-1];a=(a-m)*s;a[:,1]*=-1;return a
np.savez('pfad.npz',roh=out(roh),innen=out(innen),aussen=out(aussen),s=s);print(len(out(innen)),len(out(aussen)),s)
import cv2
v=np.full((960,1260,3),255,np.uint8)
cv2.fillPoly(v,[np.array(aussen.exterior.coords).round().astype(np.int32)],(190,190,190),cv2.LINE_AA)
cv2.fillPoly(v,[np.array(innen.exterior.coords).round().astype(np.int32)],(0,0,0),cv2.LINE_AA)
cv2.imwrite('k4.png',v)
