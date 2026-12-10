# Symmetric unit-identity search on complements of symmetric line arrangements in P^2 (B3, Ceva(3)+coords, H3 ...),
# generalising S1 (an S_4-orbit of 6 units on M_{0,5} = complement of the A3 arrangement).
# Sextic torus: 6 units {m_i} forming one orbit of a subgroup H of the arrangement's symmetry group,
# sum exps = 0, sum a_i m_i = 1 (1-dim kernel, all a_i != 0) -> c = prod a_i (mod P); compare with targets.
import itertools, random, sys
P=1000000000000002041  # check prime below
from sympy import isprime, nthroot_mod, sqrt_mod
P=next(q for q in range(10**15-(10**15)%60+1,10**15+10**7,60) if isprime(q))
assert P%60==1
def root(a,n): return nthroot_mod(a%P,n,P)
I=sqrt_mod(-1,P); W=None
for g in range(2,1000):
    w=pow(g,(P-1)//3,P)
    if w!=1: W=w;break
S5=sqrt_mod(5,P)
def arrangement(name):
    if name=='B3':
        L=[(1,0,0),(0,1,0),(0,0,1),(1,1,0),(1,-1,0),(1,0,1),(1,0,-1),(0,1,1),(0,1,-1)]
        G=[]
        for p in itertools.permutations(range(3)):
            for s in itertools.product([1,-1],repeat=3):
                M=[[0]*3 for _ in range(3)]
                for i in range(3): M[i][p[i]]=s[i]
                G.append(M)
        return L,G
    if name=='Ceva3':  # x^3-y^3, y^3-z^3, z^3-x^3 lines + coordinate lines (12 lines)
        L=[(1,0,0),(0,1,0),(0,0,1)]
        for k in range(3):
            w=pow(W,k,P); L+= [(1,(-w)%P,0),(0,1,(-w)%P),((-w)%P,0,1)]
        G=[]
        for p in itertools.permutations(range(3)):
            for s in itertools.product(range(3),repeat=3):
                M=[[0]*3 for _ in range(3)]
                for i in range(3): M[i][p[i]]=pow(W,s[i],P)
                G.append(M)
        return L,G
    if name in ('Ceva4','Ceva5','Ceva6'):
        n=int(name[-1]); g0=next(g for g in range(2,10**4) if all(pow(g,(P-1)//q,P)!=1 for q in [2,3,5]))
        zeta=pow(g0,(P-1)//n,P)
        L=[(1,0,0),(0,1,0),(0,0,1)]
        for k in range(n):
            w=pow(zeta,k,P); L+= [(1,(-w)%P,0),(0,1,(-w)%P),((-w)%P,0,1)]
        G=[]
        for p_ in itertools.permutations(range(3)):
            for s_ in itertools.product(range(n),repeat=3):
                M=[[0]*3 for _ in range(3)]
                for i in range(3): M[i][p_[i]]=pow(zeta,s_[i],P)
                G.append(M)
        return L,G
    if name=='Ceva3only':
        L,G=arrangement('Ceva3'); return L[3:],G
    if name=='H3':  # 15 mirror planes of the icosahedral group
        phi=(1+S5)*pow(2,P-2,P)%P; ip=pow(phi,P-2,P)
        L=[(1,0,0),(0,1,0),(0,0,1)]
        half=pow(2,P-2,P)
        for s1 in (1,-1):
            for s2 in (1,-1):
                for cyc in [(0,1,2),(1,2,0),(2,0,1)]:
                    v=[0,0,0]; v[cyc[0]]=1; v[cyc[1]]=s1*phi%P; v[cyc[2]]=s2*ip%P
                    L.append(tuple(x%P for x in v))
        # generators: cyclic perm, sign changes, and reflection in (1,phi,1/phi)
        def refl(n):
            nn=sum(x*x for x in n)%P; inn=pow(nn,P-2,P)
            return [[((1 if i==j else 0)-2*n[i]*n[j]*inn)%P for j in range(3)] for i in range(3)]
        gens=[[[0,1,0],[0,0,1],[1,0,0]],[[P-1,0,0],[0,1,0],[0,0,1]],refl(L[3])]
        G=closure(gens); return L,G
def mul(A,B): return [[sum(A[i][k]*B[k][j] for k in range(3))%P for j in range(3)] for i in range(3)]
def key(M):
    # projective normalisation
    f=next(x for row in M for x in row if x%P); iv=pow(f,P-2,P); return tuple(x*iv%P for row in M for x in row)
def closure(gens):
    S={key(g):g for g in gens}
    frontier=list(S.values())
    while frontier:
        new=[]
        for A in frontier:
            for B in gens:
                C=mul(A,B); k=key(C)
                if k not in S: S[k]=C; new.append(C)
        frontier=new
    return list(S.values())
def normline(v):
    v=[x%P for x in v]; f=next(x for x in v if x); iv=pow(f,P-2,P); return tuple(x*iv%P for x in v)
name=sys.argv[1]; R=int(sys.argv[2]); sizes=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else [6]
L,Gm=arrangement(name); L=[normline(l) for l in L]; N=len(L); LI={l:i for i,l in enumerate(L)}
# permutation action of group on lines: line l (form) -> l o g  (row vector times matrix)
Gp=set()
for M in Gm:
    perm=[]
    for l in L:
        img=normline([sum(l[k]*M[k][j] for k in range(3)) for j in range(3)])
        perm.append(LI[img])
    Gp.add(tuple(perm))
Gp=list(Gp); print(name,'lines',N,'group (perm image) order',len(Gp),file=sys.stderr)
def comp(a,b): return tuple(a[b[i]] for i in range(N))
def inv(a): r=[0]*N; [r.__setitem__(a[i],i) for i in range(N)]; return tuple(r)
subs=set()
for g in Gp:
    for h in Gp:
        S={tuple(range(N)),g,h}
        while True:
            new={comp(a,b) for a in S for b in S}-S
            if not new: break
            S|=new
        subs.add(frozenset(S))
reps=[];seen=set()
for S in sorted(subs,key=len):
    if S in seen: continue
    reps.append(S)
    for g in Gp:
        gi=inv(g); seen.add(frozenset(comp(comp(g,s),gi) for s in S))
reps=[S for S in reps if any(len(S)%n==0 for n in sizes)]
print('subgroup classes used',len(reps),file=sys.stderr)
random.seed(3)
pts=[[random.randrange(1,P) for _ in range(3)] for _ in range(12)]
lv=[[sum(a*b for a,b in zip(l,p))%P for l in L] for p in pts]
def evalm(e,i):
    r=1
    for j,v in enumerate(e):
        if v: r=r*pow(lv[i][j],v%(P-1),P)%P
    return r
def kernel(cols):
    n=len(cols); m=len(pts); M=[[cols[j][i] for j in range(n)] for i in range(m)]; piv=[]; r=0
    for c in range(n):
        pr=next((i for i in range(r,m) if M[i][c]),None)
        if pr is None: continue
        M[r],M[pr]=M[pr],M[r]; iv=pow(M[r][c],P-2,P); M[r]=[x*iv%P for x in M[r]]
        for i in range(m):
            if i!=r and M[i][c]: f=M[i][c]; M[i]=[(x-f*y)%P for x,y in zip(M[i],M[r])]
        piv.append(c); r+=1
    free=[c for c in range(n) if c not in piv]; ker=[]
    for f in free:
        v=[0]*n; v[f]=1
        for i,c in enumerate(piv): v[c]=(-M[i][f])%P
        ker.append(v)
    return ker
ones=[1]*len(pts)
targets={'729/15625':(729,15625),'-729/4096':(-729,4096),'-1/512000':(-1,512000),'64':(64,1)}
C=46656
tmod={k:(a*pow(b*C,P-2,P))%P for k,(a,b) in targets.items()}
from fractions import Fraction
def ratrec(a):
    r0,r1=P,a%P; s0,s1=0,1
    while r1*r1*2>P: q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0: return None
    f=Fraction(r1,s1); return f if (f.numerator*pow(f.denominator,-1,P)-a)%P==0 else None
cache=set(); found={}
MAXS=int(sys.argv[4]) if len(sys.argv)>4 else N
def seeds():
    for supp in range(2,MAXS+1):
        for pos in itertools.combinations(range(N),supp):
            for vals in itertools.product([v for v in range(-R,R+1) if v],repeat=supp):
                if sum(vals): continue
                e=[0]*N
                for p_,v in zip(pos,vals): e[p_]=v
                yield tuple(e)
for e in seeds():
    for S in reps:
        if len(S)%6: continue
        O=frozenset(tuple(e[g.index(j)] if False else e[inv(g)[j]] for j in range(N)) for g in S)
        if len(O)!=6 or O in cache: continue
        cache.add(O)
        if any(sum(v[j] for v in O) for j in range(N)): continue
        ol=sorted(O); ker=kernel([[evalm(v,i) for i in range(len(pts))] for v in ol]+[ones])
        if len(ker)!=1 or not all(ker[0]): continue
        k=ker[0]; iv=pow(k[-1],P-2,P); c=1
        for x in k[:-1]: c=c*(-x*iv)%P
        z=ratrec(c); zz=z*C if z is not None else ('alg',c)
        hit=[t for t,v in tmod.items() if v==c]
        found.setdefault(str(zz),[]).append(ol)
        if hit: print('TARGET',hit,ol,flush=True)
print(name,'R',R,'orbits',len(cache),'identities: z-values',{k:len(v) for k,v in found.items()},flush=True)
