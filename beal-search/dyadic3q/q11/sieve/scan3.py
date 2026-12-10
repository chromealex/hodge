import sys
sys.argv=['x']
exec(open('jorder2.py').read().split("if __name__")[0])
from sympy import primerange, factor_list, Poly, GF
import sympy
res=[]
for l in primerange(5,4000):
    if l%3!=1 or l in (11,): continue
    f=1
    while pow(l,f,33)!=1: f+=1
    if l**f>2e5: continue
    nf=int(g('#factormod(x^11-2,%d)[,1]'%l))
    f_,a,N=order(l)
    v3=0; M=N
    while M%3==0: M//=3; v3+=1
    flag = '  <-- extra 3-power' if v3>nf-1 else ''
    print(l,'f',f,'factors',nf,'dim J[phi]',nf-1,'v3(#J)',v3,flag,flush=True)
