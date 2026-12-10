import sympy as sp, sys
from math import comb
from seqs import load_ops, series
O={o['new_number']:o for o in load_ops()}
def guess(b, J, Dg):
    n=sp.symbols('n')
    rows=[]
    for m in range(J, J+ (J+1)*(Dg+1)+12):
        row=[]
        for j in range(J+1):
            for d in range(Dg+1):
                row.append(sp.Integer(m)**d*b[m-j])
        rows.append(row)
    M=sp.Matrix(rows)
    ns=M.nullspace()
    return ns, n
opid=sys.argv[1]
a=series(O[opid]['operator'],60)
b=[comb(2*k,k)*int(a[k]) for k in range(60)]
for J in [2,3]:
    for Dg in [4,5,6]:
        ns,n=guess(b,J,Dg)
        if ns:
            v=ns[0]; v=v/ v[-1] if v[-1]!=0 else v
            polys=[sp.factor(sum(v[j*(Dg+1)+d]*n**d for d in range(Dg+1))) for j in range(J+1)]
            print('J',J,'deg',Dg,'dim',len(ns)); 
            for j,p in enumerate(polys): print('  b_{n-%d}:'%j, p)
            sys.exit()
