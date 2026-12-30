import struct, sys, importlib.util
spec = importlib.util.spec_from_file_location('axml',__import__('os').path.join(__import__('os').path.dirname(__file__),'axml.py'))
axml = importlib.util.module_from_spec(spec); spec.loader.exec_module(axml)

def decode_strings(d, off, hs, sz):
    cnt, stycnt, flags, strStart, styStart = struct.unpack_from('<IIIII', d, off+8)
    utf8 = bool(flags & 0x100)
    base = off + strStart
    offs = struct.unpack_from('<%dI' % cnt, d, off+hs)
    strs=[]
    for i in range(cnt):
        p = base + offs[i]
        if utf8:
            l = d[p]; p+=1
            if l & 0x80: l = ((l & 0x7f)<<8) | d[p]; p+=1
            l2 = d[p]; p+=1
            if l2 & 0x80: l2 = ((l2 & 0x7f)<<8) | d[p]; p+=1
            strs.append(d[p:p+l2].decode('utf-8'))
        else:
            l = struct.unpack_from('<H', d, p)[0]; p+=2
            strs.append(d[p:p+2*l].decode('utf-16-le'))
    return strs, utf8, cnt, stycnt, hs, flags

def build_pool(strs, utf8, hs, flags):
    n=len(strs)
    strStart = hs + 4*n
    data=bytearray(); offs=[]
    for s in strs:
        offs.append(len(data))
        if utf8:
            b=s.encode('utf-8'); u=len(s.encode('utf-16-le'))//2
            for L in (u,len(b)):
                if L>0x7f: data += bytes([0x80|(L>>8), L&0xff])
                else: data += bytes([L])
            data += b + b'\x00'
        else:
            u=s.encode('utf-16-le')
            data += struct.pack('<H', len(u)//2) + u + b'\x00\x00'
    while len(data)%4: data += b'\x00'
    sz = strStart + len(data)
    out = bytearray()
    out += struct.pack('<HHI', 0x0001, hs, sz)
    out += struct.pack('<IIIII', n, 0, flags, strStart, strStart)
    for o in offs: out += struct.pack('<I', o)
    out += data
    return bytes(out)

def patch(path, new_strings):
    d=bytearray(open(path,'rb').read())
    typ, hs, total = struct.unpack_from('<HHI', d, 0)
    assert typ==0x0003
    off=hs; pool_off=None
    while off < total:
        t, chs, csz = struct.unpack_from('<HHI', d, off)
        if csz==0: break
        if t==0x0001:
            pool_off=off; pool_sz=csz; break
        off+=csz
    assert pool_off is not None
    strs, utf8, cnt, stycnt, phs, flags = decode_strings(d, pool_off, chs, pool_sz)
    assert stycnt==0, stycnt
    for idx,val in new_strings.items():
        assert 0<=idx<cnt
        strs[idx]=val
    newpool = build_pool(strs, utf8, phs, flags)
    out = bytearray(bytes(d[:pool_off]) + newpool + bytes(d[pool_off+pool_sz:]))
    struct.pack_into('<I', out, 4, len(out))
    open(path,'wb').write(out)
    return cnt, utf8, len(out)

if __name__=='__main__':
    import json
    path=sys.argv[1]; pairs=json.loads(sys.argv[2])
    print(patch(path, {int(k):v for k,v in pairs.items()}))
