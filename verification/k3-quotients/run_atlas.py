"""JK coverage over a sixfold/fourfold atlas, together with the previous criteria (J3 and QB/diagonal where available)."""
import sys, os, pickle, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
for sub in ('atlas-general', 'derived', 'diagonal', 'fano6'):
    sys.path.insert(0, os.path.join(HERE, '..', sub))
from components import Setting
from coverage_j3 import covered_J3
from coverage_k3 import covered_JK
d, n = int(sys.argv[1]), int(sys.argv[2])
use_qb = len(sys.argv) > 3 and sys.argv[3] == 'qb'
st = Setting(d, n)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d{d}_n{n}.pkl'), 'rb'))
if use_qb:
    from coverage_qs import covered_QB
T = dict(K0_unc=0, F4used=0, P=0, J3=0, JK=0, JKF=0, old=0, new=0, newF=0, full_old=0, full_new=0, full_newF=0, K3used=0)
t0 = time.time()
for k, (s, p, S) in D.items():
    Pidx, _ = st.P(S)
    c3 = covered_J3(st, S, Pidx)
    ck, kinds = covered_JK(st, S, Pidx)
    cf, kf = covered_JK(st, S, Pidx, fano3=True, f4=True)
    assert not (c3 & ~ck).any()
    old = c3.copy()
    if use_qb:
        old |= covered_QB(st, S, Pidx)[0]
    new = old | ck; newF = new | cf
    T['P'] += len(Pidx); T['J3'] += int(c3.sum()); T['JK'] += int(ck.sum()); T['JKF'] += int(cf.sum())
    T['old'] += int(old.sum()); T['new'] += int(new.sum()); T['newF'] += int(newF.sum())
    T['full_old'] += bool(old.all()); T['full_new'] += bool(new.all()); T['full_newF'] += bool(newF.all())
    T['K0_unc'] += sum(1 for t in range(len(Pidx)) if not newF[t] and 'K0' in kf[t])
    T['F4used'] += sum(1 for t in range(len(Pidx)) if cf[t] and not new[t] and 'F4' in kf[t])
    T['K3used'] += sum(1 for t in range(len(Pidx)) if ck[t] and 'K3' in kinds[t])
    print('  |S|=%d |P|=%d old=%d new=%d newF=%d  %s' % (len(S), len(Pidx), old.sum(), new.sum(), newF.sum(),
          ' '.join(''.join(map(str, m)) for m in S)), flush=True)
print(f'd={d} n={n} components={len(D)}', T, '%.0fs' % (time.time() - t0))
