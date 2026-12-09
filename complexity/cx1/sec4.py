from sympy import *
import itertools
u1,u2,u3,v1,v2,v3=X=symbols('u1 u2 u3 v1 v2 v3')
P=[u2*v3+u3*v2,u1*v3+u3*v1,u1*v2+u2*v1]
def mons(d): return [prod(c) for c in itertools.combinations_with_replacement(X,d)]
for d in (1,2):
    cols=[]
    for i in range(3):
        for nu in mons(d):
            cols.append(Poly(expand(P[i]*nu),*X).as_dict())
    keys=sorted(set(k for c in cols for k in c))
    M=Matrix([[c.get(k,0) for c in cols] for k in keys])
    print("T%d rank"%d, M.rank(), "cols", M.shape[1])
# stabilizer ranks of F_z for z=1 and z=(1,1,1,0)
def per(rows): return sum(prod(rows[i][s[i]] for i in range(len(rows))) for s in itertools.permutations(range(len(rows))))
Y=symbols('y0:12'); rows=[Y[0:4],Y[4:8],Y[8:12]]
for z in [(1,1,1,1),(1,1,1,0)]:
    F=expand(per([z]+[list(r) for r in rows]))
    S=symbols('s0:144'); 
    dF=[diff(F,y) for y in Y]
    expr=expand(sum(dF[i]*sum(S[12*i+j]*Y[j] for j in range(12)) for i in range(12)))
    pd=Poly(expr,*Y).as_dict()
    M=Matrix([[Poly(c,*S).coeff_monomial(s) if True else 0 for s in S] for c in pd.values()])
    print(z,"stabilizer coefficient rank",M.rank())
# 4.8 B rank
a,b,w1,w2,w3,w4=symbols('a b U1 U2 U3 U4')
B=Matrix([[0,0,b*w4,b*w3],[0,0,a*w4,a*w3],[b*w4,a*w4,0,b*w1+a*w2],[b*w3,a*w3,b*w1+a*w2,0]])
print("4.8 B rank",B.rank(), B.nullspace())
