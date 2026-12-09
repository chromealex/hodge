"""Enumerate combinatorial types of rational curves in Z° (unit-equation form): support k points, P_6 multiplicities m
(sum D, all >=1), six vectors b_i >= 0 (sum D each) with sum_i b_i = 6 m, up to S_6 on i and S_k on points.
Curve must be nonconstant (some b_i != m). Output one type per line: k m | b_0 ; ... ; b_5"""
import sys, itertools
D = int(sys.argv[1])
def comps(n, k, minv):
    if k == 1:
        if n >= minv: yield (n,)
        return
    for a in range(minv, n - minv*(k-1) + 1):
        for r in comps(n-a, k-1, minv): yield (a,)+r
types = set()
for k in range(1, D+1):
    vecs = list(comps(D, k, 0))
    for m in comps(D, k, 1):
        if list(m) != sorted(m): continue          # S_k: m sorted (residual symmetry ignored)
        target = tuple(6*x for x in m)
        # multisets of 6 vectors summing to target: recursive with nondecreasing index
        def rec(start, left, rem, acc):
            if left == 0:
                if all(r == 0 for r in rem): yield tuple(acc)
                return
            for idx in range(start, len(vecs)):
                v = vecs[idx]
                if all(v[j] <= rem[j] for j in range(k)):
                    yield from rec(idx, left-1, tuple(rem[j]-v[j] for j in range(k)), acc+[v])
        for bs in rec(0, 6, target, []):
            if all(b == m for b in bs): continue
            # canonical form under S_k permutations preserving m
            best = None
            for perm in itertools.permutations(range(k)):
                if tuple(m[q] for q in perm) != m: continue
                key = tuple(sorted(tuple(b[q] for q in perm) for b in bs))
                best = key if best is None or key < best else best
            types.add((k, m, best))
for k, m, bs in sorted(types):
    print(k, ' '.join(map(str, m)), '|', ' ; '.join(' '.join(map(str, b)) for b in bs))
print(len(types), file=sys.stderr)
