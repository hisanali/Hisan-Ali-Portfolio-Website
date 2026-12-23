import sys; sys.path.insert(0,'.'); from lq import *
from PIL import ImageFilter
def atlas(tex,d,names,B,H,O,Bn,extra_skin=(),grade=None):
    """body | head over opacity in one sheet; alpha: 255 cloth, 200 skin or boots, <128 cut hair"""
    W=B+max(H,O); HT=max(B,H+O if 'opacity_color' in tex else H)
    op=lambda k,s:Image.open(tex[k]).convert('RGBA').resize((s,s),Image.LANCZOS)
    col=Image.new('RGBA',(W,HT),(60,50,45,255)); b=op('body_color',B); b.putalpha(255)
    skin=('Hand','Finger','Neck','Head')+tuple(extra_skin); isk=np.array([n.replace('L','',1).replace('R','',1).startswith(skin) or n.startswith(skin) for n in names])
    m=Image.new('L',(B,B),255); dr=ImageDraw.Draw(m); body=d['tri'][d['mat']==0]
    sk=(d['W']*isk[d['J']]).sum(1); 
    for t in body:
        if sk[t].mean()>.55: dr.polygon([(float(u*B),float((1-v)*B)) for u,v in d['uv'][t]],fill=200,outline=200)
    b.putalpha(m); col.paste(b,(0,0)); h=op('head_color',H); h.putalpha(200); col.paste(h,(B,0))
    if 'opacity_color' in tex:
        o=op('opacity_color',O); a=np.array(o); al=a[...,3]; a[...,3]=np.where(al>105,np.clip(al*.5+128,150,200),al*.9)
        bl=np.array(o.filter(ImageFilter.GaussianBlur(4))); k=al<40; a[k,:3]=bl[k,:3]; col.paste(Image.fromarray(a.astype(np.uint8)),(B,H))
    if grade: col=grade(col)
    s=Bn/B; nor=Image.new('RGB',(int(W*s),int(HT*s)),(128,128,255)); nor.paste(op('body_normal',Bn).convert('RGB'),(0,0)); nor.paste(op('head_normal',int(H*s)).convert('RGB'),(Bn,0))
    uv=np.clip(d['uv'],0,1); vm=np.zeros(len(uv),int); vm[d['tri'].ravel()]=np.repeat(d['mat'],3)
    x=np.where(vm==0,uv[:,0]*B,B+uv[:,0]*np.where(vm==1,H,O)); y=np.where(vm==0,(1-uv[:,1])*B,np.where(vm==1,(1-uv[:,1])*H,H+(1-uv[:,1])*O))
    d['uv']=np.stack([x/W,y/HT],1); return col,nor
CAST={'vera':'Business_Female_02','bram':'Business_Male_04','nadia':'Female_Adult_06','tess':'Female_Adult_07','iris':'Female_Adult_09','june':'Female_Adult_11','lena':'Female_Adult_15','otto':'Gardener_Male_01','milo':'Male_Adult_02','hugo':'Male_Adult_03','karl':'Male_Adult_05','emil':'Male_Adult_14','finn':'Male_Adult_20'}
def fix_mats(d,mats):
    k={}; 
    for i,m in enumerate(mats): k[i]=3 if 'glasses' in m else 2 if 'opacity' in m else 1 if 'head' in m else 0
    d['mat']=np.array([k[i] for i in d['mat']]); q=d['mat']!=3; d['tri']=d['tri'][q]; d['mat']=d['mat'][q]
def lod(m,ratio):
    x=m.modifiers.new('d','DECIMATE'); x.ratio=ratio; dg=bpy.context.evaluated_depsgraph_get(); a=[z for z in m.modifiers if z.type=='ARMATURE']
    for z in a: z.show_viewport=False
    dg.update(); e=m.evaluated_get(dg); me=bpy.data.meshes.new_from_object(e,preserve_all_data_layers=True,depsgraph=dg); m.modifiers.remove(x); o=bpy.data.objects.new('lod',me); o.matrix_world=m.matrix_world
    for g in m.vertex_groups: o.vertex_groups.new(name=g.name) if g.name not in o.vertex_groups else None
    bpy.context.scene.collection.objects.link(o); return o
if __name__=='__main__':
    OUT=sys.argv[1]
    for key in sys.argv[2:] or CAST:
        n=CAST[key]; a,m,tex=load(n); names,par,W,mp=rig(a); mats=[x.name for x in m.data.materials]
        d=mesh_arrays(m,mp,names); fix_mats(d,mats)
        def grade(im):
            if key=='otto': # rubber boots from yellow to dark leather
                a=np.array(im).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]; y=(r>1.6*b)&(g>1.25*b)&(r>95)&(np.arange(a.shape[1])[None]<1024); l=(r+g)[...,None]*.5; a[...,:3]=np.where(y[...,None],l*np.array([.34,.25,.18]),a[...,:3]); im=Image.fromarray(a.clip(0,255).astype(np.uint8))
            return im
        col,nor=atlas(tex,d,names,1024,512,512,512,('Forearm',) if key=='finn' else ('Calf','Foot','Toe') if key in('june','lena') else (),grade)
        o2=lod(m,.27); e=mesh_arrays(o2,mp,names); fix_mats(e,mats); u=np.clip(e['uv'],0,1); vm=np.zeros(len(u),int); vm[e['tri'].ravel()]=np.repeat(e['mat'],3); WW,HH=col.size
        x=np.where(vm==0,u[:,0]*1024,1024+u[:,0]*512); y=np.where(vm==0,(1-u[:,1])*1024,np.where(vm==1,(1-u[:,1])*512,512+(1-u[:,1])*512)); e['uv']=np.stack([x/WW,y/HH],1)
        g=GLB(); g.skeleton(names,par,W); mt=g.material(key,g.image(col,80,key),g.image(nor,78,key+'-n'),rough=.82,cut=.5)
        from tailor import strip; sx='f' if 'Fe' in n else 'm'; HL=np.load(f'../hat-{sx}.npz'); DD=dict(np.load(('../coat' if sx=='m' else '../coatf')+'.body.npz'))
        for nm,q in(('lod0',weld(d)),('lod1',weld(e))): # triangle order: under a coat | always | under a hat
            keep,hat=strip(q,DD,names,(float(HL['z0']),float(HL['cy'])),vx=.085,split=True); A=q['tri'][~keep]; Z=q['tri'][keep&hat]; M=q['tri'][keep&~hat]; q['tri']=np.concatenate([A,M,Z]); g.mesh(nm,q,mt); g.j['nodes'][-1]['extras']=dict(coat=len(A),hat=len(Z)); (d if nm=='lod0' else e).update(q)
        print(key,n,len(d['P']),len(d['tri']),len(e['tri']),col.size,g.save(f'{OUT}/{key}.glb'))
