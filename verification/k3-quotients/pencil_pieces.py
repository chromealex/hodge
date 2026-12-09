"""Piece structure (dimension, type, sum g_j vs d) of the open classes of the fourfold pencils Fermat + t*x^m."""
import sys, os
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, '..', 'atlas-general'))
from components import Setting
from coverage_j import blocks
from coverage_k3 import piece_info
d = int(sys.argv[1]); st = Setting(d, 6)
for line in sys.stdin:
    m = tuple(int(x) for x in line.split())
    op = [tuple(int(x) for x in l.split()) for l in os.popen(f'python3 {HERE}/dump_open.py {d} {",".join(map(str,m))}')]
    c = Counter()
    for a in op:
        for B in blocks([m], 6):
            ab, ch, dim, p, gs = piece_info(st, [m], B, a)
            c[(dim, p, sum(gs) - d)] += 1
    print(d, m, len(op), 'pieces (dim, p, sum g - d):', dict(c), flush=True)
