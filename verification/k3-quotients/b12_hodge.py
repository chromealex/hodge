"""Hodge numbers of the H_a-invariant part of H^4 for the classes a of the d=12 component sum x^12 + B(x0x1x2,x3x4x5).
H_a = stabiliser of a in the diagonal group of the family; invariant characters = Fermat characters in <S, a> (mod 12).
(1,...,1) in the span  <=>  the quotient has h^{4,0} != 0."""
import pickle, itertools
from collections import Counter, defaultdict
d = 12
S = [(k, k, k, 4 - k, 4 - k, 4 - k) for k in range(5)]
P = pickle.load(open('/tmp/b12.pkl', 'rb'))
def span(gens):
    sp = {(0,) * 6}; fr = [(0,) * 6]
    while fr:
        s = fr.pop()
        for g in gens:
            t = tuple((x + y) % d for x, y in zip(s, g))
            if t not in sp: sp.add(t); fr.append(t)
    return sp
res = Counter(); ex = {}
for a in P:
    sp = span(S + [a])
    hv = [0] * 5
    for b in sp:
        if 0 in b: continue
        s = sum(b)
        if s % d == 0: hv[s // d - 1] += 1
    key = tuple(hv)
    res[key] += 1; ex.setdefault(key, a)
for k, v in sorted(res.items()): print('h^{4,0..0,4} of invariant part', k, 'classes', v, 'e.g.', ex[k])

# with S3 x S3 (permutations inside the triples preserve every member of the family): stabiliser of the sign-twisted
# orbit sum v_a = sum sgn(s) e_{s a};  invariant part = sign-twisted invariants of S3xS3 on characters in <S, s a : s>.
perms3 = list(itertools.permutations(range(3)))
def sgn(p): return 1 if sum(1 for i in range(3) for j in range(i+1, 3) if p[i] > p[j]) % 2 == 0 else -1
G = [(p, q) for p in perms3 for q in perms3]
def act(g, b): p, q = g; return tuple(b[p[i]] for i in range(3)) + tuple(b[3 + q[i]] for i in range(3))
res2 = Counter(); ex2 = {}
seen = set()
for a in P:
    orb = frozenset(act(g, a) for g in G)
    if orb in seen: continue
    seen.add(orb)
    sp = span(S + list(orb))
    hv = [0] * 5; done = set()
    for b in sp:
        if 0 in b or sum(b) % d or b in done: continue
        ob = {act(g, b) for g in G}; done |= ob
        if len(set(b[:3])) == 3 and len(set(b[3:])) == 3:
            hv[sum(b) // d - 1] += 1
    res2[tuple(hv)] += len(orb); ex2.setdefault(tuple(hv), a)
for k, v in sorted(res2.items()): print('S3xS3: h^{p,q} of invariant part', k, 'classes', v, 'e.g.', ex2[k])
