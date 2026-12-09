"""Equivariant-semiregularity test (criterion SR-K): for an open character a of the pencil Fermat + t*x^m,
K = ker(chi_a) ∩ ker(chi_m) is the largest subgroup of Aut(X_t) fixing the class; its invariant characters are the
valid b in Z a + Z m.  SR-K applies iff all of them are Hodge (2,2) and persistent.  Usage: python3 equivariant_check.py"""
import pickle
d = 10
res = pickle.load(open('/tmp/open10.pkl', 'rb'))
for m, (P, op) in res.items():
    P = set(P); ok = 0; bad31 = 0; bad22 = 0
    for a in op:
        L = {tuple((j * x + k * y) % d for x, y in zip(a, m)) for j in range(d) for k in range(d)}
        L = [b for b in L if all(b)]
        t = [sum(b) // d - 1 for b in L]
        if any(q != 2 for q in t): bad31 += 1
        elif any(b not in P for b in L): bad22 += 1
        else: ok += 1
    print(m, 'SR-K applicable:', ok, '| blocked by a non-(2,2) invariant char:', bad31, '| by a non-persistent (2,2) char:', bad22)
