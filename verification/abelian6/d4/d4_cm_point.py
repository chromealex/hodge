# Hodge classes on A_Phi x A_Phi' x S (D4 quartic CM field L, S CM by reflex L^r) via Pohlmann criterion.
# G = D4 = <r,s>, c = r^2 central (complex conjugation). L = fixed field of <s>, Lr = fixed field of <rs>.
import itertools
from fractions import Fraction
def mul(a,b):  # elements (i,j) = r^i s^j
    i1,j1=a; i2,j2=b
    return ((i1+(i2 if j1==0 else -i2))%4,(j1+j2)%2)
G=[(i,j) for i in range(4) for j in range(2)]
def inv(a):
    for b in G:
        if mul(a,b)==(0,0): return b
c=(2,0)
def cosets(H):
    out=[]
    for g in G:
        C=frozenset(mul(g,h) for h in H)
        if C not in out: out.append(C)
    return out
H_L=[(0,0),(0,1)]; H_Lr=[(0,0),(1,1)]
embL=cosets(H_L); embLr=cosets(H_Lr)
def cc(C): return frozenset(mul(c,g) for g in C)
# CM type of L: choose sigma1 = coset of id, sigma2 = coset of r ; Phi = {s1,s2}, Phi' = {s1, conj s2}
s1=[C for C in embL if (0,0) in C][0]; s2=[C for C in embL if (1,0) in C][0]
Phi=[s1,s2]; Phi2=[s1,cc(s2)]
assert len(set(Phi+[cc(x) for x in Phi]))==4 and len(set(Phi2+[cc(x) for x in Phi2]))==4
# reflex type for S: try all CM types of Lr, keep those giving classes
def cmtypes(emb):
    pairs=[]
    for C in emb:
        if cc(C) not in [p[1] for p in pairs] and C not in [p[1] for p in pairs]: pairs.append((C,cc(C)))
    out=[]
    for ch in itertools.product([0,1],repeat=len(pairs)):
        out.append([p[k] for p,k in zip(pairs,ch)])
    return out
def hodge_dims(factors,deg):
    # factors: list of (emb list, Phi). basis of H^1 of product: (factor idx, embedding). classes in H^deg = subsets of size deg
    basis=[(f,C) for f,(emb,ph) in enumerate(factors) for C in emb]
    def is_hodge(sub):
        for t in G:  # Pohlmann: for each t, number of chi with t∘chi in Phi equals deg/2
            n=0
            for f,C in sub:
                emb,ph=factors[f]
                tC=frozenset(mul(t,g) for g in C)
                n+= (tC in ph)
            if 2*n!=deg: return False
        return True
    return [sub for sub in itertools.combinations(basis,deg) if is_hodge(sub)]
for Ps in cmtypes(embLr):
    fac=[(embL,Phi),(embL,Phi2),(embLr,Ps)]
    h2=hodge_dims(fac,2); h4=hodge_dims(fac,4)
    # divisor-generated: products of two disjoint H^2 Hodge monomials (character basis -> monomial basis fine since torus diagonal)
    gen=set()
    for a in h2:
        for b in h2:
            if not set(a)&set(b): gen.add(tuple(sorted(set(a)|set(b),key=str)))
    h4s=set(tuple(sorted(x,key=str)) for x in h4)
    exc=h4s-gen
    # classify exceptional by how many characters in each factor
    prof={}
    for e in exc:
        p=tuple(sum(1 for f,_ in e if f==k) for k in range(3)); prof[p]=prof.get(p,0)+1
    print("S type",[sorted(x) for x in Ps][:0],"h2=",len(h2),"h4=",len(h4),"div-gen=",len(gen&h4s),"exceptional=",len(exc),prof)
print("control: S with CM by L itself")
for Ps in cmtypes(embL):
    fac=[(embL,Phi),(embL,Phi2),(embL,Ps)]
    h2=hodge_dims(fac,2); h4=hodge_dims(fac,4)
    gen=set()
    for a in h2:
        for b in h2:
            if not set(a)&set(b): gen.add(tuple(sorted(set(a)|set(b),key=str)))
    h4s=set(tuple(sorted(x,key=str)) for x in h4)
    print(" h4=",len(h4),"exc=",len(h4s-gen))
print("control: A_Phi x A_Phi x S (same type twice)")
for Ps in cmtypes(embLr):
    fac=[(embL,Phi),(embL,Phi),(embLr,Ps)]
    h2=hodge_dims(fac,2); h4=hodge_dims(fac,4)
    gen=set()
    for a in h2:
        for b in h2:
            if not set(a)&set(b): gen.add(tuple(sorted(set(a)|set(b),key=str)))
    h4s=set(tuple(sorted(x,key=str)) for x in h4)
    print(" h4=",len(h4),"exc=",len(h4s-gen))
