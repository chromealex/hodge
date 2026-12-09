"""FT on the 29 open components of the d=12 fourfold atlas (list from atlas-general/coverage_d12_n6_summary.txt).
Usage: python3 open_d12.py PART NPART"""
import sys, os, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_f import covered_F
from coverage_j import covered_J
from coverage_pq import covered_PQ
from coverage_fs import covered_FS
from coverage_ft import covered_FT
d = 12; st = Setting(d, 6)
L = open(os.path.join(HERE, '..', 'atlas-general', 'coverage_d12_n6_summary.txt')).read().split('S\n', 1)[1].split('Open classes')[0]
comps = []
for line in L.strip().splitlines():
    w = line.split(); k = int(w[0]); comps.append([tuple(int(c) for c in m) for m in w[-k:]])
part, npart = int(sys.argv[1]), int(sys.argv[2])
for S in comps[part::npart]:
    t = time.time(); Pidx, _ = st.P(S)
    old = covered_F(st, S, Pidx) | covered_J(st, S, Pidx) | covered_PQ(st, S, Pidx) | covered_FS(st, S, Pidx)
    ft = covered_FT(st, S, Pidx)
    print(len(Pidx), int(old.sum()), int(ft.sum()), int((old | ft).sum()), ' '.join(''.join(map(str, m)) for m in S), '%.0fs' % (time.time() - t), flush=True)
