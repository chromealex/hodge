# Hadamard-product period of U_x and guessing its Picard-Fuchs operator
from fractions import Fraction as Fr
from math import comb
import sympy as sp
N=160
def hyp(a,b,N):
    c=[Fr(1)]
    for n in range(N): c.append(c[-1]*(a+n)*(b+n)/((n+1)**2))
    return c
def comp(c,N):
    # coefficients in t of sum c_k (t/(t-1))^k = sum c_k (-1)^k t^k (1-t)^{-k}
    a=[Fr(0)]*(N+1)
    for k in range(N+1):
        for n in range(k,N+1):
            # [t^n] t^k (1-t)^{-k} = C(n-1,k-1) (k>=1), k=0 ->delta
            co = (1 if n==0 else 0) if k==0 else comb(n-1,k-1)
            a[n]+=c[k]*(-1)**k*co
    return a
a=comp(hyp(Fr(1,6),Fr(5,6),N),N); b=comp(hyp(Fr(1,3),Fr(2,3),N),N)
c=[a[n]*b[n] for n in range(N+1)]
import pickle; pickle.dump(c,open('c.pkl','wb'))
print([str(x) for x in c[:8]])
