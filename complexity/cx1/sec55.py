import itertools, random
from sympy import *
u=symbols('u1:5'); v=symbols('v1:5'); X=list(u)+list(v)
def B(u,v):
    M=zeros(4)
    for i in range(4):
        for j in range(4):
            if i!=j:
                k,l=[t for t in range(4) if t not in (i,j)]
                M[i,j]=u[k]*v[l]+u[l]*v[k]
    return M
D=expand(B(u,v).det())
rng=random.Random(5)
res={}
for mask in range(1,256):
    supp=[i for i in range(8) if mask>>i&1]
    if len(supp)==1: continue
    coef={i:rng.choice([1,2,3,5,-7,11]) for i in supp}
    piv=supp[-1]
    sol=-sum(coef[i]*X[i] for i in supp if i!=piv)/coef[piv]
    Dr=together(D.subs(X[piv],sol))
    num=numer(Dr)
    fl=factor_list(num)
    key=tuple(sorted((Poly(f,*X).total_degree(),m) for f,m in fl[1]))
    res.setdefault(key,[]).append(supp)
for k,vv in res.items():
    print(k,len(vv),vv[:3])
