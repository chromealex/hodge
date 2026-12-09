"""Long run (Mac): formal curves along a generic direction of T1 for every catalog family with T1 > S.
Usage: python3 atlas/run_formal.py [N]  (default N=4). Writes atlas/FORMAL.md. Recomputes saturation (about 15 min)."""
import os, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import numpy as np
import symmetric_families as sf, saturate as st, formal_curve as fc
from persistence import persistent_characters
N = int(sys.argv[1]) if len(sys.argv) > 1 else 4
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'FORMAL.md')
rng = np.random.default_rng(1)
with open(out, 'w') as fh:
    fh.write(f'# Formal curves in the Hodge locus along a generic T1 direction, orders 2..{N}\n\n| family | P | S | T1 | max |R_n| per order | max residual per order |\n|---|---|---|---|---|---|\n')
    for M, _ in sf.monomial_families(2).items():
        P, S, P2 = st.saturate(M)
        if not P or P2 != P:
            continue
        T1 = st.first_order(P)
        if len(T1) == len(S):
            continue
        v = {m: float(rng.normal()) * 0.3 for m in T1}
        t = time.time(); res, _ = fc.solve(P, T1, v, N=N)
        line = f'| {M} | {len(P)} | {len(S)} | {len(T1)} | ' + ', '.join('%.1e' % a for _, a, _ in res) + ' | ' + ', '.join('%.1e' % b for _, _, b in res) + ' |\n'
        fh.write(line); fh.flush(); print(line.strip(), '%.0fs' % (time.time() - t), flush=True)
