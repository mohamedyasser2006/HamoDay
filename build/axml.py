import struct, sys

def parse(d):
    assert struct.unpack_from('<H', d, 0)[0] == 0x0003
    off = struct.unpack_from('<H', d, 2)[0]
    pool = None
    elements = []
    while off < len(d):
        t, hs, sz = struct.unpack_from('<HHI', d, off)
        if sz == 0: break
        if t == 0x0001:  # string pool
            cnt, stycnt, flags, strStart, styStart = struct.unpack_from('<IIIII', d, off + 8)
            utf8 = bool(flags & 0x100)
            strs = []
            base = off + strStart
            offs = struct.unpack_from('<%dI' % cnt, d, off + hs)
            for i in range(cnt):
                p = base + offs[i]
                if utf8:
                    l = d[p]; p += 1
                    if l & 0x80: l = ((l & 0x7f) << 8) | d[p]; p += 1
                    l2 = d[p]; p += 1
                    if l2 & 0x80: l2 = ((l2 & 0x7f) << 8) | d[p]; p += 1
                    strs.append({'data_off': p, 'len': l2, 'utf8': True, 's': d[p:p + l2].decode('utf-8')})
                else:
                    l = struct.unpack_from('<H', d, p)[0]; p += 2
                    strs.append({'data_off': p, 'len': l, 'utf8': False, 's': d[p:p + 2 * l].decode('utf-16-le')})
            pool = {'off': off, 'hs': hs, 'size': sz, 'strs': strs, 'flags': flags}
        elif t == 0x0102:  # start element
            ns, name, astart, asize, acount = struct.unpack_from('<IIHHH', d, off + 16)
            attrs = []
            abase = off + 16 + astart
            for i in range(acount):
                a = abase + i * asize
                ans, aname, raw = struct.unpack_from('<III', d, a)
                vsize, res0, dtype, data = struct.unpack_from('<HBBI', d, a + 12)
                attrs.append({'off': a, 'ns': ans, 'name': aname, 'raw': raw,
                              'dtype': dtype, 'data': data, 'data_off': a + 16})
            elements.append({'off': off, 'name': name, 'attrs': attrs})
        off += sz
    return pool, elements

if __name__ == '__main__':
    d = open(sys.argv[1], 'rb').read()
    pool, els = parse(d)
    S = [x['s'] for x in pool['strs']]
    for e in els:
        print('ELEMENT', S[e['name']])
        for a in e['attrs']:
            print('   ', S[a['name']], 'dtype', hex(a['dtype']), 'raw', a['raw'], repr(S[a['raw']]) if a['raw'] != 0xFFFFFFFF else '', 'data', a['data'], repr(S[a['data']]) if a['dtype'] == 3 and a['data'] < len(S) else '')
