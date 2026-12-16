# Independent check of AB6-017 (own code).  L = Q(alpha), alpha^4+6alpha^2+7=0, Galois closure N, Gal = D4.
# Roots: 0:alpha, 1:-alpha, 2:beta, 3:-beta  (alpha^2=-3+sqrt2, beta^2=-3-sqrt2, both negative -> complex conj = (01)(23)).
# Embeddings of L <-> roots; Galois acts by permuting roots.  Pohlmann criterion: a monomial in H^* (choice of
# eigen-basis vectors e_phi of H^1) is a Hodge class iff for EVERY g in Gal it has exactly half of its factors in g(Phi).
import itertools, cypari2
pari=cypari2.Pari()
# 1) Galois group: build all permutations of the 4 roots induced by Gal(N/Q), using PARI on the splitting field
pari('f=x^4+6*x^2+7; N=subst(nfsplitting(f),x,y); K=nfinit(N); G=nfgaloisconj(K); r=nfroots(K,f)')
roots=[pari(f'r[{i}]') for i in range(1,5)]
# identify alpha, -alpha, beta, -beta
a=roots[0]; idx={}
order=[a, pari(f'-({a})')]
others=[x for x in roots if pari(f'({x})-({a})')!=0 and pari(f'({x})+({a})')!=0]
order+= [others[0], pari(f'-({others[0]})')]
def pos(x):
    for i,y in enumerate(order):
        if pari(f'({x})-({y})')==0: return i
perms=[]
for j in range(1,int(pari('#G'))+1):
    perms.append(tuple(pos(pari(f'nfgaloisapply(K,G[{j}],{yy})')) for yy in order))
print('|Gal| =',len(perms),' polgalois:',pari('polgalois(f)'))
# complex conjugation: alpha, beta purely imaginary -> c=(0 1)(2 3)
c=(1,0,3,2); assert c in perms
G=perms
def comp(g,h): return tuple(g[h[i]] for i in range(4))
# 2) reflex field: embeddings of L^r = left cosets G/H, H=Stab(Phi_A)
PhiA={0,2}; PhiA2={0,3}
H=[g for g in G if {g[i] for i in PhiA}==PhiA]
print('|Stab(Phi_A)| =',len(H),' -> [L^r:Q] =',len(G)//len(H))
cos=[]
for g in G:
    cs=frozenset(comp(g,h) for h in H)
    if cs not in cos: cos.append(cs)
def act_coset(g,C): return frozenset(comp(g,x) for x in C)
cosidx=lambda C: cos.index(C)
# reflex type: {sigma^{-1} H : sigma in G, sigma(alpha) in Phi_A}
inv=lambda g: tuple(sorted(range(4),key=lambda i:g[i]))
Phir={cosidx(frozenset(comp(inv(s),h) for h in H)) for s in G if s[0] in PhiA}
ccos=[cosidx(act_coset(c,C)) for C in cos]
print('reflex type of Phi_A:',sorted(Phir),' complex conj on cosets:',ccos)
# all CM types of L^r
pairs=sorted({tuple(sorted((i,ccos[i]))) for i in range(4)})
types_r=[set(t) for t in itertools.product(*pairs)]
# 3) basis of H^1(A x A' x S): 12 vectors (factor, embedding index)
def gPhi(g,Phi,factor):
    if factor in ('A','A2'): return {g[i] for i in Phi}
    return {cosidx(act_coset(g,cos[i])) for i in Phi}
def analyse(PS,label,factors=('A','A2','S'),Phis=None):
    Phis=Phis or {'A':PhiA,'A2':PhiA2,'S':PS}
    basis=[(f,i) for f in factors for i in range(4)]
    def hodge(mon):
        k=len(mon)//2
        return all(sum(1 for (f,i) in mon if i in gPhi(g,Phis[f],f))==k for g in G)
    # Hodge group rank = rank of span{1_{g Phi}} - 1
    from sympy import Matrix
    rows=[[1 if i in gPhi(g,Phis[f],f) else 0 for (f,i) in basis] for g in G]
    rk=Matrix(rows).rank()-1
    H4=[m for m in itertools.combinations(basis,4) if hodge(m)]
    H2=set(m for m in itertools.combinations(basis,2) if hodge(m))
    exc=[m for m in H4 if not any(tuple(sorted(p)) in H2 and tuple(sorted(set(m)-set(p))) in H2 for p in itertools.combinations(m,2))]
    shape=lambda m: tuple(sum(1 for (f,i) in m if f==F) for F in factors)
    return rk,len(H4),len(exc),sorted({shape(m) for m in exc})
for PS in types_r:
    tag='reflex type' if PS==Phir else 'other type'
    print('S type',sorted(PS),tag)
    for fs in (('A',),('A2',),('S',),('A','A2'),('A','S'),('A2','S'),('A','A2','S')):
        rk,h4,ne,sh=analyse(PS,tag,fs)
        print('   ',fs,'Hg rank',rk,' H^4 Hodge monomials',h4,' exceptional',ne,sh)
# controls: A x A x S, and S with CM by L (type Phi_A)
rk,h4,ne,sh=analyse(None,'',('A','A2','S'),{'A':PhiA,'A2':PhiA,'S':Phir}); print('control A x A x S:',rk,h4,ne)
# Hom(A,A')=0: Phi_A' not in Aut(L)-orbit of Phi_A (Aut(L)={1, c} for non-Galois L)
print('Phi_A2 equivalent to Phi_A under Aut(L)?', PhiA2 in ({0,2},{1,3}))
