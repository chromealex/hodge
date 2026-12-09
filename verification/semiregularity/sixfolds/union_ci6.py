"""Union of old sixfold criteria (J3 | QB-V | QS | JF, k3-quotients/union_atlas.py) with persistent CI threefolds
(ci6_cover.py) on the 311 sextic-sixfold components left open by the union.  Chunked: PART/NPART env.
Usage: PART=i NPART=k python3 union_ci6.py"""
import sys, os, re, pickle, time
import numpy as np
H = os.path.dirname(os.path.abspath(__file__))
K3 = os.path.join(H, '..', '..', 'k3-quotients')
for sub in ('atlas-general', 'derived', 'diagonal', 'fano6', 'k3-quotients'):
    sys.path.insert(0, os.path.join(H, '..', '..', sub))
sys.argv = [sys.argv[0], '10009']
import ci6_cover as C
from coverage_j3 import covered_J3
from coverage_k3 import covered_JK
from coverage_qs import covered_QB
from quadric_bundle import qb_mask
st = C.st; D = C.D
open_keys = set()
for l in open(os.path.join(K3, 'union_d6_n8.txt')):
    if '|S|' not in l: continue
    P = int(re.search(r'\|P\|=(\d+)', l).group(1)); A = int(re.search(r'all=(\d+)', l).group(1))
    if P != A: open_keys.add(l.split('  ')[-1].strip())
part, npart = int(os.environ.get('PART', 0)), int(os.environ.get('NPART', 1))
tot = dict(P=0, old=0, ci=0, union=0, full=0, comps=0, residual=0)
t0 = time.time()
items = [(k, v) for k, v in D.items() if ' '.join(''.join(map(str, m)) for m in v[2]) in open_keys]
for k, (s, p, S) in items[part::npart]:
    Pidx, _ = st.P(S)
    old = covered_J3(st, S, Pidx) | np.asarray(qb_mask(st, S, Pidx), bool) | covered_QB(st, S, Pidx)[0] \
        | covered_JK(st, S, Pidx, fano3=True, f4=True)[0]
    P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
    Pset = set(P)
    ci = C.pair_only(Pset) | C.with_quads(Pset) | C.with_hh(Pset)
    cim = np.array([a in ci for a in P])
    un = old | cim
    tot['P'] += len(P); tot['old'] += int(old.sum()); tot['ci'] += int(cim.sum()); tot['union'] += int(un.sum())
    tot['full'] += bool(un.all()); tot['comps'] += 1; tot['residual'] += int((~un).sum())
    if os.environ.get('DUMP'):
        with open(os.environ['DUMP'] + f'_part{part}.txt', 'a') as fh:
            fh.write(' '.join(''.join(map(str, m)) for m in S) + ' : ' + ' '.join(''.join(map(str, a)) for a, u in zip(P, un) if not u) + '\n')
    print('  |P|=%d old=%d ci=%d union=%d  %s' % (len(P), old.sum(), cim.sum(), un.sum(),
          ' '.join(''.join(map(str, m)) for m in S)), flush=True)
print(f'part {part}/{npart}', tot, '%.0fs' % (time.time() - t0), flush=True)
