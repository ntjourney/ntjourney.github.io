import bpy,numpy as np,math,struct,bmesh
bpy.ops.wm.read_factory_settings(use_empty=True)
d=np.load('pfad.npz')
T=.185          # halbe Tiefe
def kurve(name,ringe,halb,fase,stufen):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='2D';c.fill_mode='BOTH'
    c.extrude=halb-fase;c.bevel_depth=fase;c.bevel_resolution=stufen;c.offset=-fase
    for r in ringe:
        s=c.splines.new('POLY');s.points.add(len(r)-1)
        for p,q in zip(s.points,r):p.co=(q[0],q[1],0,1)
        s.use_cyclic_u=True
    o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active=o;o.select_set(True)
    bpy.ops.object.convert(target='MESH');o=bpy.context.object
    b=bmesh.new();b.from_mesh(o.data);bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5)
    bmesh.ops.triangulate(b,faces=b.faces);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(o.data);b.free()
    o.select_set(False);return o
from shapely.geometry import Polygon,Point
AUS,INN=Polygon(d['aussen']),Polygon(d['innen'])
def ring(p,tol=.00012):return np.array(p.simplify(tol).exterior.coords)[:-1]
def deckel(o):return sum(p.area for p in o.data.polygons if p.normal.z>.999)
def pruefe(name,o,soll):
    q=deckel(o)/soll;print('Deckflaeche',name,round(q,4))
    if abs(q-1)>.01:raise SystemExit('Fuellung kaputt: '+name)
FA,FI=.009,.004                # Fase aussen (dunkle Lippe wie im Logo) / innen
FUGE=.022                      # gleichmaessige schwarze Fuge rund um die Platte
# 1 Koerper: weisser Rand vorne, aussen Metall
rahmen=kurve('Rahmen',[ring(AUS),ring(INN)],T,FI,2)
pruefe('Rahmen',rahmen,AUS.buffer(-FI).area-INN.buffer(FI).area)
# 2 Boden der Fuge, tief und schwarz
boden=kurve('Boden',[ring(INN.buffer(.003))],T-.04,.001,0)
pruefe('Boden',boden,INN.buffer(.002).area)
# 3 Platte: buendig mit dem Rand, scharfe kleine Fase
# Gehrung statt Rundung: Kerben bleiben spitz wie im Logo
ROH=Polygon(d['roh']).buffer(0)
pl=ROH.buffer(-FUGE,join_style='mitre',mitre_limit=3.2).buffer(-.006,quad_segs=12).buffer(.006,quad_segs=12).buffer(.0125,quad_segs=8).buffer(-.0125,quad_segs=8).buffer(0)
if pl.geom_type!='Polygon':pl=max(pl.geoms,key=lambda g:g.area)
platte=kurve('Platte',[ring(pl)],T-.001,.0065,2)
pruefe('Platte',platte,pl.buffer(-.0065).area)
teile={}
def ablage(o,wahl):
    m=o.data
    for p in m.polygons:p.use_smooth=True
    # Saubere Normalen: Deckflaechen exakt plan, Seitenwaende exakt waagerecht, nur die Fase rund
    v=np.array([x.co[:] for x in m.vertices]);pn=np.array([p.normal[:] for p in m.polygons]);ar=np.array([p.area for p in m.polygons])
    plan=np.abs(pn[:,2])>.999;wand=np.abs(pn[:,2])<.02
    summe=np.zeros((len(v),3));wsum=np.zeros((len(v),3));deck=np.zeros(len(v))
    nach=[[] for _ in v]
    for i,p in enumerate(m.polygons):
        for q in p.vertices:
            nach[q].append(i)
            if plan[i] and p.area>1e-9:deck[q]=np.sign(v[q,2])   # Seite ueber die Hoehe, nie ueber entartete Dreiecke
    n=np.zeros((len(m.loops),3))
    for i,p in enumerate(m.polygons):
        for li in p.loop_indices:
            q=m.loops[li].vertex_index
            if deck[q]:n[li]=(0,0,deck[q]);continue
            nb=[j for j in nach[q] if pn[j]@pn[i]>.55]          # scharfe Ecken in der Kontur bleiben scharf
            wa=[j for j in nb if wand[j]]
            x=(pn[wa or nb]*ar[wa or nb][:,None]).sum(0)
            if wa:x[2]=0
            n[li]=x/np.linalg.norm(x)
    for p in m.polygons:
        if p.area<1e-10:continue
        z=abs(p.normal.z);k=wahl(p,z)
        a=teile.setdefault(k,[])
        for li in p.loop_indices:a.append((*v[m.loops[li].vertex_index],*n[li]))
# Silberrand = Vorder-/Rueckseite samt Fase, dunkle Flanke = Seitenwand
grenze=INN.buffer(.012)
innenwand=lambda p:grenze.contains(Point(p.center.x,p.center.y))
# 0 Weiss, 1 Metall aussen, 2 Schwarz matt, 3 Platte, 4 Fase der Platte
ablage(rahmen,lambda p,z:0 if z>.12 else (2 if innenwand(p) else 1))
ablage(boden,lambda p,z:2)
# Deckflaeche an der Hoehe erkennen, nicht an der Normalen
pv=platte.data.vertices;hoch=max(v.co.z for v in pv)
oben=lambda p:all(abs(abs(pv[q].co.z)-hoch)<2e-5 for q in p.vertices)
fl=[p for p in platte.data.polygons if oben(p)]
print('Platte: Flaechen',len(fl),'schief',sum(abs(p.normal.z)<.999 for p in fl),'entartet',sum(p.area<1e-9 for p in fl))
ablage(platte,lambda p,z:3 if oben(p) else (4 if z>.05 else 2))
aus=b''
kopf=[]
for k in range(5):
    a=np.array(teile[k]);q=np.c_[np.round(a[:,:3]*30000),np.round(a[:,3:]*127)].astype(np.int32)
    u,inv=np.unique(q,axis=0,return_inverse=True);assert len(u)<65536
    kopf+=[len(u),len(inv)]
    aus+=u[:,:3].astype('<i2').tobytes();aus+=b'\0'*(-len(aus)%4)
    aus+=np.c_[u[:,3:],np.zeros(len(u))].astype('i1').tobytes()
    aus+=inv.astype('<u2').tobytes();aus+=b'\0'*(-len(aus)%4)
    print(k,len(u),len(inv)//3)
open('n.bin','wb').write(struct.pack('<%dI'%(len(kopf)+1),5,*kopf)+aus)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/bau/NextRecap_N.blend')
