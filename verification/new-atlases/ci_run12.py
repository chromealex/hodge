"""CI criterion (NA-2) + tangent check (NA-3) over a quartic atlas with the target-driven search
(ci_cover_n.cover_targeted), parallel over components.  Usage: python3 ci_run12.py n procs"""
import sys, os, pickle
from multiprocessing import get_context
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
import atlas_run, ci_cover_n, ci_tangent_n
from components import Setting
n = int(sys.argv[1]); procs = int(sys.argv[2])
st = Setting(4, n)
D = pickle.load(open(os.path.join(HERE, '..', 'atlas-general', f'components_d4_n{n}.pkl'), 'rb'))
def work(item):
    s, p, S = item
    Pidx, _ = st.P(S); P = [tuple(int(x) for x in st.C[i]) for i in Pidx]
    c, used, des, unc = ci_cover_n.cover_targeted(P, n)
    tbad = sum(not all(ci_tangent_n.mono_in_I(tuple(m), dd) for m in S) for dd in des)
    return ' '.join(''.join(map(str, m)) for m in S), len(P), len(c), used, len(des), tbad
if __name__ == '__main__':
    out = open(os.path.join(HERE, f'ci_cover_d4_n{n}.txt'), 'w')
    tot = cov = full = nd = tb = 0
    with get_context('fork').Pool(procs) as pool:
        for name, lp, lc, used, ndes, tbad in pool.imap_unordered(work, list(D.values()), chunksize=4):
            tot += lp; cov += lc; full += lp == lc; nd += ndes; tb += tbad
            out.write(f'{name} | P={lp} CI={lc} designs={ndes} tangent_fail={tbad} {used}\n'); out.flush()
    msg = f'quartic n={n}: components {len(D)}, classes {tot}, covered by persistent CI {cov}, full components {full}; designs {nd}, tangent failures {tb}'
    print(msg); out.write(msg + '\n')
