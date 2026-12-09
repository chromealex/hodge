"""Union of all sixfold criteria: J3 | QB-V (fano6) | QS (diagonal) | JF (this folder). Chunked: PART/NPART env."""
import sys, os, pickle, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
for sub in ('atlas-general', 'derived', 'diagonal', 'fano6'):
    sys.path.insert(0, os.path.join(HERE, '..', sub))
from components import Setting
from coverage_j3 import covered_J3
from coverage_k3 import covered_JK
from coverage_qs import covered_QB
from quadric_bundle import qb_mask
d, n = int(sys.argv[1]), int(sys.argv[2])
st = Setting(d, n)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
part, npart = int(os.environ.get('PART', 0)), int(os.environ.get('NPART', 1))
T = dict(P=0, old=0, JF=0, all=0, full_old=0, full_all=0, newJF=0)
t0 = time.time()
for k, (s, p, S) in list(D.items())[part::npart]:
    Pidx, _ = st.P(S)
    old = covered_J3(st, S, Pidx) | np.asarray(qb_mask(st, S, Pidx), bool) | covered_QB(st, S, Pidx)[0]
    jf = covered_JK(st, S, Pidx, fano3=True, f4=True)[0]
    al = old | jf
    T['P'] += len(Pidx); T['old'] += int(old.sum()); T['JF'] += int(jf.sum()); T['all'] += int(al.sum())
    T['newJF'] += int((jf & ~old).sum()); T['full_old'] += bool(old.all()); T['full_all'] += bool(al.all())
    print('  |S|=%d |P|=%d old=%d JF=%d all=%d  %s' % (len(S), len(Pidx), old.sum(), jf.sum(), al.sum(),
          ' '.join(''.join(map(str, m)) for m in S)), flush=True)
print(f'd={d} n={n} part {part}/{npart}', T, '%.0fs' % (time.time() - t0), flush=True)
