# Fetches one box of the real map (Overture, open data). Run: python fetch.py <theme> <type> <out.pkl>. Needs pyarrow, requests.
import io,re,json,sys,requests,pyarrow.parquet as pq,shapely,pickle
from concurrent.futures import ThreadPoolExecutor
B='https://overturemaps-us-west-2.s3.amazonaws.com/';R='release/2026-12-16.0/';BB=(58.043,23.604,58.144,23.696) if '--radius' in sys.argv else (58.085,23.635,58.150,23.690)
def ls(p):
    o=[];t=None
    while True:
        x=requests.get(B,params={'list-type':'2','prefix':p,**({'continuation-token':t} if t else {})},timeout=60).text
        o+=[(k,int(s)) for k,s in re.findall(r'<Key>([^<]+)</Key>.*?<Size>(\d+)</Size>',x)]
        m=re.search(r'<NextContinuationToken>([^<]+)<',x)
        if not m:return o
        t=m.group(1)
class F(io.RawIOBase):
    def __init__(s,k,n):s.u=B+k;s.n=n;s.p=0;s.S=requests.Session()
    def seekable(s):return True
    def readable(s):return True
    def tell(s):return s.p
    def seek(s,o,w=0):s.p=o if w==0 else s.p+o if w==1 else s.n+o;return s.p
    def read(s,n=-1):
        if n<0:n=s.n-s.p
        if n==0 or s.p>=s.n:return b''
        e=min(s.n,s.p+n)-1
        for i in range(5):
            try:
                r=s.S.get(s.u,headers={'Range':f'bytes={s.p}-{e}'},timeout=90);r.raise_for_status();s.p=e+1;return r.content
            except Exception:
                if i==4:raise
def one(a):
    k,n=a;f=pq.ParquetFile(F(k,n));md=f.metadata;ix={md.schema.column(i).path:i for i in range(md.num_columns)};g=[]
    for i in range(md.num_row_groups):
        r=md.row_group(i);s={c:r.column(ix['bbox.'+c]).statistics for c in('xmin','xmax','ymin','ymax')}
        if s['xmin'].min<=BB[2] and s['xmax'].max>=BB[0] and s['ymin'].min<=BB[3] and s['ymax'].max>=BB[1]:g.append(i)
    o=[]
    for i in g:
        for d in f.read_row_group(i,columns=[c for c in COLS if c in f.schema_arrow.names]).to_pylist():
            b=d['bbox']
            if b['xmin']<=BB[2] and b['xmax']>=BB[0] and b['ymin']<=BB[3] and b['ymax']>=BB[1]:o.append(d)
    return o
th,ty=sys.argv[1:3];COLS=['id','bbox','geometry','names','categories','brand','confidence','class','subtype','subclass','height','num_floors','sources','addresses','operating_status']
with ThreadPoolExecutor(12) as ex:out=[d for l in ex.map(one,ls(f'{R}theme={th}/type={ty}/')) for d in l]
pickle.dump(out,open(sys.argv[3],'wb'));print(th,ty,len(out))
