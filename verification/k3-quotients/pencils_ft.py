"""FT on the open classes of the fourfold pencils Fermat + t*x^m (obstructions/scan_pencils.py). Usage: d m1,..,m6 ..."""
import sys, os, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_f import covered_F
from coverage_j import covered_J
from coverage_pq import covered_PQ
from coverage_fs import covered_FS
from coverage_ft import covered_FT
d = int(sys.argv[1]); st = Setting(d, 6)
for ms in sys.argv[2:]:
    S = [tuple(int(x) for x in ms.split(','))]; t = time.time()
    Pidx, _ = st.P(S)
    old = covered_F(st, S, Pidx) | covered_J(st, S, Pidx) | covered_PQ(st, S, Pidx) | covered_FS(st, S, Pidx)
    ft = covered_FT(st, S, Pidx)
    print(d, S[0], 'P', len(Pidx), 'old', int(old.sum()), 'FT', int(ft.sum()), 'old|FT', int((old | ft).sum()), 'open', int((~(old | ft)).sum()), '%.0fs' % (time.time() - t), flush=True)
