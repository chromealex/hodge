import sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_fs import covered_FS
from coverage_ft import covered_FT
st = Setting(12, 6); S = [(k, k, k, 4 - k, 4 - k, 4 - k) for k in range(5)]
Pidx, _ = st.P(S)
print('P', len(Pidx), 'FS', int(covered_FS(st, S, Pidx).sum()), 'FT', int(covered_FT(st, S, Pidx).sum()))
