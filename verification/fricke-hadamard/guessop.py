# Guess the z-operator (z=t^2) of L*X : a_n = L_{2n} X_{2n}; exact via python-flint fmpq_mat nullspace.
import sys, flint
from blocks import BLOCKS, coeffs
from fractions import Fraction as Fr
def seq(X,N):
    uL=coeffs(BLOCKS['L'],2*N); uX=coeffs(BLOCKS[X],2*N)
    return [int(uL[2*n]*uX[2*n]) for n in range(N)]
def guess(a,J,D=4,extra=30):
    nun=(J+1)*(D+1); rows=[]
    for n in range(J, J+nun+extra):
        row=[]
        for j in range(J+1):
            for d in range(D+1): row.append((n-j)**d * a[n-j])
        rows.append(row)
    M=flint.fmpz_mat(rows)
    X,nul=M.nullspace()
    return [[int(X[i,k]) for i in range(nun)] for k in range(nul)]
if __name__=='__main__':
    Xn=sys.argv[1]; a=seq(Xn,140)
    for J in range(1,12):
        ns=guess(a,J)
        if ns:
            print('J=',J,'dim',len(ns)); v=ns[0]
            import sympy as sp
            th,z=sp.symbols('theta z')
            P=[sum(v[j*5+d]*th**d for d in range(5)) for j in range(J+1)]
            g=sp.gcd_list([c for c in v if c]) ; P=[sp.expand(p/g) for p in P]
            # verify on all 140 terms
            ok=all(sum(P[j].subs(th,n-j)*a[n-j] for j in range(J+1) if n-j>=0)==0 for n in range(J,139))
            print('verified',ok)
            for j,p in enumerate(P): print(' z^%d:'%j, sp.factor(p))
            lc=sp.factor(sum(sp.Poly(P[j],th).coeff_monomial(th**4)*z**j for j in range(J+1)))
            print('leading coeff:',lc)
            break
