import sys; sys.path.insert(0,'.')
from ab6_012_fermat_decomp import is_hodge, decomps
fams=[(1,1,1,3,4,4,5,5),(1,1,2,2,3,5,5,5),(1,1,2,3,4,4,4,5),(1,1,3,3,3,4,4,5),(1,2,2,2,3,4,5,5),(1,2,2,3,3,3,5,5),(1,2,2,3,4,4,4,4),(1,2,3,3,3,4,4,4),(1,3,3,3,3,3,4,4),(2,2,2,2,3,4,4,5),(2,2,2,3,3,3,4,5),(2,2,3,3,3,3,3,5)]
for a in fams:
    for j in (1,5):
        ch=[(j*x)%6 for x in a]
        d=decomps(ch,6,5)  # pieces of length <=4
        print(a,j,is_hodge(ch,6),d[0] if d else 'NOT decomposable (pieces<=4)')
