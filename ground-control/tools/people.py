# Brings the ramp crew over from Lantern Quarter's adapted Microsoft Rocketbox people (MIT, see assets/ASSETS.md).
#   python3 ground-control/tools/people.py
# Bodies are copied as they are. The motion files are cut down to the clips the ramp uses.
import json, struct, os, shutil
here = os.path.dirname(os.path.abspath(__file__)); src = os.path.join(here, '..', '..', 'lantern-quarter', 'assets'); out = os.path.join(here, '..', 'assets', 'people')
BODIES = ['emil', 'finn', 'bram', 'otto']
KEEP = {'m': ['walk', 'run', 'idle', 'lookabout', 'sit']}

def trim(path, dest, keep):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); data = b[20 + n + 8:]
    j['animations'] = [a for a in j['animations'] if a['name'] in keep]
    used = set()
    for a in j['animations']:
        for s in a['samplers']: used.update((s['input'], s['output']))
    for s in j.get('skins', []):
        if 'inverseBindMatrices' in s: used.add(s['inverseBindMatrices'])
    for m in j.get('meshes', []):
        for p in m['primitives']: used.update(p['attributes'].values()); used.add(p['indices'])
    order = sorted(used); amap = {o: i for i, o in enumerate(order)}; views = sorted({j['accessors'][o]['bufferView'] for o in order}); vmap = {}; blob = bytearray()
    for v in views:
        bv = j['bufferViews'][v]; start = bv.get('byteOffset', 0)
        while len(blob) % 4: blob.append(0)
        vmap[v] = len(blob); blob += data[start:start + bv['byteLength']]
    j['bufferViews'] = [dict(j['bufferViews'][v], byteOffset=vmap[v]) for v in views]; vi = {v: i for i, v in enumerate(views)}
    j['accessors'] = [dict(j['accessors'][o], bufferView=vi[j['accessors'][o]['bufferView']]) for o in order]
    for a in j['animations']:
        for s in a['samplers']: s['input'] = amap[s['input']]; s['output'] = amap[s['output']]
    for s in j.get('skins', []):
        if 'inverseBindMatrices' in s: s['inverseBindMatrices'] = amap[s['inverseBindMatrices']]
    while len(blob) % 4: blob.append(0)
    j['buffers'] = [{'byteLength': len(blob)}]; js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
    open(dest, 'wb').write(b'glTF' + struct.pack('<II', 2, 28 + len(js) + len(blob)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(blob)) + b'BIN\0' + bytes(blob))

for k in BODIES: shutil.copyfile(os.path.join(src, k + '.glb'), os.path.join(out, k + '.glb'))
for s in 'm': trim(os.path.join(src, f'clips-{s}.glb'), os.path.join(out, f'clips-{s}.glb'), KEEP[s])
shutil.copyfile(os.path.join(src, 'LICENSE-rocketbox.txt'), os.path.join(out, 'LICENSE-rocketbox.txt'))
for f in sorted(os.listdir(out)): print(f, os.path.getsize(os.path.join(out, f)))
