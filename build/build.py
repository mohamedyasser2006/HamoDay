#!/usr/bin/env python3
"""بناء APK غير موقّع:  python3 build/build.py 4.45 70"""
import os, sys, struct, zipfile, tempfile, importlib.util
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, 'build', name + '.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

def main(version, code):
    axml, ap = load('axml'), load('axml_patch')
    src = os.path.join(ROOT, 'src')
    html = '\n'.join(open(os.path.join(src, f), encoding='utf-8', newline='').read()
                     for f in sorted(os.listdir(src))).encode('utf-8')
    adir = os.path.join(ROOT, 'android')
    manifest = open(os.path.join(adir, 'AndroidManifest.xml'), 'rb').read()
    pool, els = axml.parse(manifest); S = [x['s'] for x in pool['strs']]
    attr = {S[a['name']]: a for e in els for a in e['attrs']}
    with tempfile.TemporaryDirectory() as t:
        p = os.path.join(t, 'm.xml'); open(p, 'wb').write(manifest)
        if S[attr['versionName']['raw']] != version:
            ap.patch(p, {attr['versionName']['raw']: version})
        d = bytearray(open(p, 'rb').read())
    pool, els = axml.parse(bytes(d)); S = [x['s'] for x in pool['strs']]
    for e in els:
        for a in e['attrs']:
            if S[a['name']] == 'versionCode': struct.pack_into('<I', d, a['data_off'], code)
    files = {'AndroidManifest.xml': bytes(d), 'assets/index.html': html}
    for base, _, names in os.walk(adir):
        for n in names:
            path = os.path.join(base, n); arc = os.path.relpath(path, adir).replace(os.sep, '/')
            files.setdefault(arc, open(path, 'rb').read())
    out = os.path.join(ROOT, 'HamoDay-%s-unsigned.apk' % version)
    with zipfile.ZipFile(out, 'w') as z:
        for arc in sorted(files):
            info = zipfile.ZipInfo(arc, (2026, 1, 1, 0, 0, 0))
            stored = arc == 'resources.arsc' or arc.endswith(('.png', '.webp'))
            info.compress_type = zipfile.ZIP_STORED if stored else zipfile.ZIP_DEFLATED
            z.writestr(info, files[arc])
    raw = out + '.tmp'; os.replace(out, raw)
    import subprocess
    subprocess.check_call(['zipalign', '-f', '-p', '4', raw, out]); os.remove(raw)
    print(out, os.path.getsize(out))

if __name__ == '__main__':
    main(sys.argv[1], int(sys.argv[2]))
