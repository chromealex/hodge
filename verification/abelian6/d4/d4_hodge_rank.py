# rank of Hodge group (= rank of span of {t.mu - weight}: Mumford-Tate torus cocharacters) for sub-products
exec(open('d4_cm_point.py').read().split("for Ps in cmtypes(embLr):")[0])
from sympy import Matrix
def hg_rank(factors):
    basis=[(f,C) for f,(emb,ph) in enumerate(factors) for C in emb]
    rows=[]
    for t in G:
        row=[]
        for f,C in basis:
            emb,ph=factors[f]; tC=frozenset(mul(t,g) for g in C)
            row.append(Fraction(1 if tC in ph else 0)-Fraction(1,2))
        rows.append(row)
    return Matrix(rows).rank()
Ps=cmtypes(embLr)[0]
A=(embL,Phi); A2=(embL,Phi2); S=(embLr,Ps)
for name,fac in [("A",[A]),("A'",[A2]),("S",[S]),("AxA'",[A,A2]),("AxS",[A,S]),("A'xS",[A2,S]),("AxA'xS",[A,A2,S])]:
    print(name,"rank Hg =",hg_rank(fac))
