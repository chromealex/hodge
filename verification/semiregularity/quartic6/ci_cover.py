"""Cover open classes of the 5 residual quartic-sixfold components by persistent Fermat-adapted CI threefolds.
Supports for one representative per block pattern (ci_supports.py), then all relabelings by S_8.
A CI Z covers its support if supp[Z] is contained in the persistent set P of the component (then [Z] stays Hodge
along the component, and by Kloosterman Thm 4.14, HL([Z]) = locus containing a deformation of Z near Fermat).
Usage: python3 ci_cover.py p   (needs /tmp/res4.pkl from dump_res4.py)"""
import sys, itertools, subprocess, re, pickle, json
sys.argv = [sys.argv[0], sys.argv[1] if len(sys.argv) > 1 else '1009']
src = open('ci_supports.py').read().split("if __name__")[0]
exec(src)
reps = {
 'LLLL': [('L',(0,1)),('L',(2,3)),('L',(4,5)),('L',(6,7))],
 'LLLQ': [('L',(0,1)),('L',(2,3)),('L',(4,5)),('Q',(6,7))],
 'LLQQ': [('L',(0,1)),('L',(2,3)),('Q',(4,5)),('Q',(6,7))],
 'LQQQ': [('L',(0,1)),('Q',(2,3)),('Q',(4,5)),('Q',(6,7))],
 'QQQQ': [('Q',(0,1)),('Q',(2,3)),('Q',(4,5)),('Q',(6,7))],
 'AS1+LL': [('AS1',(0,1,2,3)),('L',(4,5)),('L',(6,7))],
 'AS1+LQ': [('AS1',(0,1,2,3)),('L',(4,5)),('Q',(6,7))],
 'AS1+QQ': [('AS1',(0,1,2,3)),('Q',(4,5)),('Q',(6,7))],
 'AS2+LL': [('AS2',(0,3,1,2)),('L',(4,5)),('L',(6,7))],
 'AS2+LQ': [('AS2',(0,3,1,2)),('L',(4,5)),('Q',(6,7))],
 'AS2+QQ': [('AS2',(0,3,1,2)),('Q',(4,5)),('Q',(6,7))],
 'AS1+AS1': [('AS1',(0,1,2,3)),('AS1',(4,5,6,7))],
 'AS1+AS2': [('AS1',(0,1,2,3)),('AS2',(4,7,5,6))],
 'AS2+AS2': [('AS2',(0,3,1,2)),('AS2',(4,7,5,6))],
}
sup = {}
for name, des in reps.items():
    s = subprocess.run(["Singular", "-q"], input=script(des), capture_output=True, text=True).stdout
    assert "BAD" not in s, (name, s)
    exps = [tuple(int(t) for t in re.findall(r"-?\d+", l)) for l in s.strip().splitlines() if l.strip()]
    sup[name] = sorted({tuple(3 - e for e in ex) for ex in exps if all(e <= 2 for e in ex)})
    print(name, 'support', len(sup[name]), flush=True)
json.dump(sup, open(f'ci_rep_supports_{p}.json', 'w'))
res = pickle.load(open('/tmp/res4.pkl', 'rb'))
perms = list(itertools.permutations(range(8)))
total_open = total_cov = 0
for S, (op, P) in res.items():
    P = set(P); op = set(op); cov = set(); used = {}
    for name, su in sup.items():
        seen = set()
        for pi in perms:
            img = frozenset(tuple(a[pi[k]] for k in range(8)) for a in su)
            if img in seen: continue
            seen.add(img)
            if img <= P:
                new = img & op
                if new - cov: used[name] = used.get(name, 0) + 1
                cov |= new
    total_open += len(op); total_cov += len(cov)
    print(S, 'open', len(op), 'covered by persistent CI', len(cov), used, flush=True)
print('TOTAL', total_cov, '/', total_open)
