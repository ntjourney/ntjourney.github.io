import bpy,numpy as np,math,struct,bmesh
bpy.ops.wm.read_factory_settings(use_empty=True)
d=np.load('pfad.npz')
T=.15          # halbe Tiefe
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
rahmen=kurve('Rahmen',[d['aussen'],d['innen']],T,.005,2)
from shapely.geometry import Polygon
soll=Polygon(d['innen']).buffer(.0015).buffer(-.004).buffer(.004).buffer(.006).buffer(-.006)
for tol in (.0001,.0002,.0003,.0005,.0008):       # Blender-Fuellung pruefen: Deckflaeche muss vollstaendig sein
    flaeche=np.array(soll.simplify(tol).exterior.coords)[:-1]
    inlay=kurve('Flaeche',[flaeche],T-.016,.013,3)
    ist=sum(p.area for p in inlay.data.polygons if p.normal.z>.999);ziel=soll.buffer(-.013).area
    print('Deckflaeche',tol,round(ist/ziel,4))
    if abs(ist/ziel-1)<.01:break
    bpy.data.objects.remove(inlay)
else:raise SystemExit('Fuellung kaputt')
ist=sum(p.area for p in rahmen.data.polygons if p.normal.z>.999);print('Rahmen',ist/(Polygon(d['aussen']).buffer(-.005).area-Polygon(d['innen']).buffer(.005).area))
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
            if plan[i]:deck[q]=np.sign(pn[i,2])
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
        z=abs(p.normal.z);k=wahl(p,z)
        a=teile.setdefault(k,[])
        for li in p.loop_indices:a.append((*v[m.loops[li].vertex_index],*n[li]))
# Silberrand = Vorder-/Rueckseite samt Fase, dunkle Flanke = Seitenwand
from shapely.geometry import Point
grenze=Polygon(d['innen']).buffer(.012)
# Aussenwand = tuerkises Metall, Innenwand der Vertiefung = schwarz wie die Front
ablage(rahmen,lambda p,z:0 if z>.12 else (2 if grenze.contains(Point(p.center.x,p.center.y)) else 1))
ablage(inlay,lambda p,z:2)
aus=b''
kopf=[]
for k in (0,1,2):
    a=np.array(teile[k]);q=np.c_[np.round(a[:,:3]*30000),np.round(a[:,3:]*127)].astype(np.int32)
    u,inv=np.unique(q,axis=0,return_inverse=True);assert len(u)<65536
    kopf+=[len(u),len(inv)]
    aus+=u[:,:3].astype('<i2').tobytes();aus+=b'\0'*(-len(aus)%4)
    aus+=np.c_[u[:,3:],np.zeros(len(u))].astype('i1').tobytes()
    aus+=inv.astype('<u2').tobytes();aus+=b'\0'*(-len(aus)%4)
    print(k,len(u),len(inv)//3)
open('n.bin','wb').write(struct.pack('<6I',*kopf)+aus)
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/bau/NextRecap_N.blend')
