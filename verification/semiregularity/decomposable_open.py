"""Which open classes of the d=10 pencils are decomposable (in the span of Fermat planes), and their pairings."""
import pickle
res = pickle.load(open('/tmp/open10.pkl', 'rb'))
def pairings(a):
    out = []
    def rec(s, acc):
        if not s: out.append(tuple(acc)); return
        i = s[0]
        for j in s[1:]:
            if (a[i] + a[j]) % 10 == 0: rec([k for k in s if k not in (i, j)], acc + [(i, j)])
    rec(list(range(6)), []); return out
for m, (P, op) in res.items():
    D = [(a, pairings(a)) for a in sorted(op) if pairings(a)]
    print(m, 'open', len(op), 'decomposable', len(D))
    for a, pr in D: print('  ', a, pr)
