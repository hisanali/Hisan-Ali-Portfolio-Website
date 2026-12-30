"""The courier's other clothes: his own head over three more bodies.   ROCKETBOX=... python3 outfits.py <out dir>   (beside lq.py, cast.py, period.py and the hat and coat files of the README)
jacket: the tweed jacket he wears under the long coat, whole, with wool trousers in place of the jeans.  suit: Business_Male_02 in black.  wool: the body of finn.glb as it stands."""
import sys, json, struct, io; sys.path.insert(0, '.')
from lq import *
from cast import atlas, fix_mats
from tailor import strip, blend_body
from PIL import ImageFilter
OUT = sys.argv[1]; GAME = sys.argv[2]; src = open('period.py').read(); per = {}; av = sys.argv; sys.argv = ['x']; exec(src[:src.index('\nfor name in sys.argv')], per); sys.argv = av; cloth, calm, G = per['cloth'], per['calm'], per['G']
F = np.float32

def palm(b, top=.815): # the corners of a sheet where the hands are laid out
    h, w = b.shape[:2]; y, x = np.mgrid[0:h, 0:w] / h; q = b[..., :3]; return (y > top) & ((x < .262) | (x > .738)) & (q[..., 0] > q[..., 2] * 1.25) & (q[..., 0] > 95)
def paint(d, tris, S, w, h, grow=7):
    im = Image.new('L', (w, h)); dr = ImageDraw.Draw(im)
    for t in tris: dr.polygon([(float(x * w), float(y * h)) for x, y in d['uv'][t]], fill=255, outline=255)
    return np.asarray(im.filter(ImageFilter.MaxFilter(grow)), F) / 255
def weight(d, names, *k): X = blend_body(d, len(names)); return X[:, [i for i, n in enumerate(names) if any(q in n for q in k)]].sum(1)
def save(key, d, names, par, W, col, nor):
    HL = np.load('../hat-m.npz'); DD = dict(np.load('../coat.body.npz')); q = weld(d); keep, hat = strip(q, DD, names, (float(HL['z0']), float(HL['cy'])), vx=.085, split=True)
    A = q['tri'][~keep]; M = q['tri'][keep & ~hat]; Z = q['tri'][keep & hat]; q['tri'] = np.concatenate([A, M, Z]); g = GLB(); g.skeleton(names, par, W)
    g.mesh('lod0', q, g.material(key, g.image(col, 84, key), g.image(nor, 82, key + '-n'), rough=.82, cut=.5)); g.j['nodes'][-1]['extras'] = dict(coat=len(A), hat=len(Z))
    print(key, len(q['P']), len(q['tri']), col.size, g.save(f'{OUT}/{key}.glb')); col.convert('RGB').save(f'../{key}.png')
def get(n): a, m, tex = load(n); names, par, W, mp = rig(a); d = mesh_arrays(m, mp, names); fix_mats(d, [x.name for x in m.data.materials]); return tex, names, par, W, d

tex, names, par, W, d = get('Male_Adult_07'); raw = {k: d[k].copy() for k in d}
col, nor = atlas(tex, d, names, 1024, 1024, 512, 512); c = np.array(col).astype(F); b = c[:1024, :1024]; body = d['tri'][d['mat'] == 0]
leg = weight(d, names, 'Thigh', 'Calf', 'Pelvis'); foot = weight(d, names, 'Foot', 'Toe'); blue = b[..., 2] > b[..., 0] * 1.02
Y, X = np.mgrid[0:1024, 0:1024]; Ft = paint(d, body[foot[body].mean(1) > .5], 1, *col.size, 3)[:1024, :1024] * (Y > 600)
L = ((Y < 452) & ((X < 292) | (X > 742)) & (blue | (Y > 380) | (X < 260) | (X > 764)) & ~((b[..., 0] > b[..., 2] * 1.6) & (Y < 380))).astype(F); cloth(b, G(L, 1.2), (62, 55, 48), low=.35, flat=9, amp=.06)
l = b[..., :3].mean(-1, keepdims=True); b[..., :3] = np.where(Ft[..., None] > .5, l * np.array([.62, .42, .27]), b[..., :3]); c[:1024, :1024] = b
n = np.array(nor).astype(F); m2 = np.asarray(Image.fromarray((L * 255).astype(np.uint8)).resize((512, 512)), F) / 255; calm(n[:512, :512], m2, 5)
save('jacket', d, names, par, W, Image.fromarray(c.clip(0, 255).astype(np.uint8)), Image.fromarray(n.clip(0, 255).astype(np.uint8)))
HEAD = {k: raw[k] for k in raw}; hq = HEAD['mat'] > 0; hands = palm(b); SKIN = c[:1024, :1024, :3][hands].mean(0); NK = W[names.index('Neck')][:3, 3]; HD = W[names.index('Head')][:3, 3]

def graft(d, W2):
    """his head on another body: the joints agree to a millimetre or so, what is left goes into the neck"""
    dn = W2[names.index('Head')][:3, 3] - HD; print('  head joint moved', np.round(dn * 1000, 1), 'mm'); q = d['mat'] == 0; h = {k: HEAD[k].copy() for k in ('P', 'N', 'uv', 'J', 'W')}; h['P'] = h['P'] + dn; o = join([dict(d, tri=d['tri'][q]), dict(h, tri=HEAD['tri'][hq])]); o['mat'] = np.concatenate([d['mat'][q], HEAD['mat'][hq]]); return o
def heads(col, nor, B): # his head's sheets, in the corner where a head's sheets go
    H = B // 2; hc = Image.open(tex['head_color']).convert('RGBA').resize((H, H), Image.LANCZOS); hc.putalpha(200); col.paste(hc, (B, 0)); o = Image.open(tex['opacity_color']).convert('RGBA').resize((H, H), Image.LANCZOS); a = np.array(o); al = a[..., 3]; a[..., 3] = np.where(al > 105, np.clip(al * .5 + 128, 150, 200), al * .9); bl = np.array(o.filter(ImageFilter.GaussianBlur(4))); k = al < 40; a[k, :3] = bl[k, :3]; col.paste(Image.fromarray(a.astype(np.uint8)), (B, H)); s = nor.size[0] / col.size[0]; nor.paste(Image.open(tex['head_normal']).convert('RGB').resize((int(H * s),) * 2, Image.LANCZOS), (int(B * s), 0))
def skin(b, mask): # his hands have his own colour
    k = mask > .5; q = b[..., :3]; m = q[k].mean(0); q[k] = (q[k] * (SKIN / m)).clip(0, 255)

htex = tex; t2, names2, par2, W2, d2 = get('Business_Male_02'); assert names2 == names; tex = htex; B = 1536
d2 = graft(d2, W2); col, nor = atlas({**t2}, d2, names, B, B // 2, B // 2, 768); heads(col, nor, B); c = np.array(col).astype(F); b = c[:B, :B]; body = d2['tri'][d2['mat'] == 0]
Image.fromarray(b.clip(0, 255).astype(np.uint8)).convert('RGB').save('../suit_was.png'); hand = np.asarray(Image.fromarray((palm(b) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)), F) / 255
q = b[..., :3]; sat = (q.max(-1) - q.min(-1)) / (q.max(-1) + 1); navy = ((q[..., 2] > q[..., 0] * 1.12) & (q.max(-1) < 130)).astype(np.uint8) * 255; navy = np.asarray(Image.fromarray(navy).filter(ImageFilter.MedianFilter(5)), F) / 255 * (1 - hand);
y, x = np.mgrid[0:B, 0:B] / B; TIE = ((y > .855) & (x > .35) & (x < .65) & ((q[..., 2] > q[..., 1] * 1.08) | (q[..., 0] > q[..., 1] * 1.15) | (q.mean(-1) > 60))).astype(F); TIE = np.asarray(Image.fromarray((TIE * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)), F) / 255 * (y > .855)
cloth(b, G(navy * (1 - TIE), .8), (30, 30, 34), low=.4, flat=3, amp=.05); cloth(b, TIE, (58, 17, 21), low=.12, flat=13, amp=.03); skin(b, hand); c[:B, :B] = b
save('suit', d2, names, par2, W2, Image.fromarray(c.clip(0, 255).astype(np.uint8)), nor)

# ---- the gansey: finn.glb as it is in the game, its head taken off
raw = open(f'{GAME}/finn.glb', 'rb').read(); k = struct.unpack('<I', raw[12:16])[0]; j = json.loads(raw[20:20 + k]); bin_ = raw[28 + k:]; T = {5126: '<f4', 5123: '<u2', 5125: '<u4', 5121: 'u1', 5120: 'i1'}
def acc(i, n):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(T[a['componentType']]); o = v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride') or t.itemsize * n; r = np.stack([np.frombuffer(bin_, np.uint8)[o + e * st:o + e * st + t.itemsize * n] for e in range(a['count'])]).copy().view(t).astype(float); return r / {'u1': 255, '<u2': 65535, 'i1': 127}.get(T[a['componentType']], 1) if a.get('normalized') else r
nm = [n['name'] for n in j['nodes']]; assert [nm[i] for i in j['skins'][0]['joints']] == names; pr = next(m for m in j['meshes'] if m['name'] == 'lod0')['primitives'][0]; at = pr['attributes']
d3 = dict(P=acc(at['POSITION'], 3), N=acc(at['NORMAL'], 3), uv=acc(at['TEXCOORD_0'], 2), J=acc(at['JOINTS_0'], 4).astype(int), W=acc(at['WEIGHTS_0'], 4), tri=acc(pr['indices'], 1).astype(int).reshape(-1, 3)); d3['mat'] = (d3['uv'][d3['tri']][..., 0].mean(1) > 2 / 3).astype(int)
ims = [Image.open(io.BytesIO(bin_[j['bufferViews'][i['bufferView']].get('byteOffset', 0):][:j['bufferViews'][i['bufferView']]['byteLength']])) for i in j['images']]; col = ims[0].convert('RGBA').resize((2304, 1536), Image.LANCZOS); nor = ims[1].convert('RGB').resize((1152, 768), Image.LANCZOS)
fin = np.linalg.inv(acc(j['skins'][0]['inverseBindMatrices'], 16)[names.index('Head')].reshape(4, 4).T); W3 = [w.copy() for w in W]; W3[names.index('Head')] = fin; h = HEAD['uv'].copy()
vm = np.zeros(len(h), int); vm[HEAD['tri'].ravel()] = np.repeat(HEAD['mat'], 3); HEAD['uv'] = np.stack([(1536 + h[:, 0] * 768) / 2304, ((1 - h[:, 1]) * 768 + 768 * (vm == 2)) / 1536], 1)
d3 = graft(d3, W3); heads(col, nor, 1536); c = np.array(col).astype(F); b = c[:1536, :1536]; skin(b, palm(b, .69)); c[:1536, :1536] = b
save('wool', d3, names, par, W, Image.fromarray(c.clip(0, 255).astype(np.uint8)), nor)
