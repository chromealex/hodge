# Reviewer check of D3-2 steps 2-4: bad-place Kummer profiles of rational trace parameters t on T_(3,1)
# versus the image of Sel^(2) (own 2-descent beal_d3_2descent.gp). Local 11th roots computed in own p-adic code.
import cypari2, random, sys
from fractions import Fraction as Fr
pari=cypari2.Pari(); pari.allocatemem(3*10**9)
pari('read("/home/user/hodge/verification/proofs-review/beal_d3_2descent.gp")')
# full bad-place localization rank on the 23 S-units (AR125 completeness, D3-2 step 2)
pari('LOCALL(z) = my(w=[]); for(i=1,#PL, w=concat(w, locvec(z, PL[i]))); w')
Q = pari('matrank(Mod(matconcat(apply(g->LOCALL(g)~, gens)),2))')
print("rank of full bad-place localization on the 23 S-units:", Q)
# Sel image profiles: all F2-combinations of kernel elements (kernel computed in the gp script: K)
pari('mkSel() = {my(n=#K, out=List()); forvec(e=vector(n,i,[0,1]), my(z=prod(i=1,n, prod(j=1,#gens, gens[j]^(lift(K[j,i])*e[i])))); listput(out, Mod(LOCALL(z),2))); Vec(out)}')
pari('SELVECS = mkSel()')
nsel = int(pari('#SELVECS')); print("Sel image elements:", nsel)
# ---- local arithmetic: E = Q(X), X^3=3. Represent local points by polynomials in X with rational coefficients
def r_cuberoot(p, N):
    M=p**N
    # Hensel for r^3 = 3 in Z_p (p=2: cubing bijective; p=11: root 9 mod 121)
    if p==2:
        return pow(3, pow(3,-1,2**(N-1)), M)
    r=9
    for _ in range(60): r=(r-(r**3-3)*pow(3*r*r,-1,M))%M
    return r
class Loc:
    """O_E/(p^N) restricted to one place: p=2 or 11 unramified (lin: X=r; quad: X=r*w, Z_p[w]); p=3: Z_3[X]/(X^3-3)."""
    def __init__(s,p,kind,N):
        s.p,s.kind,s.N=p,kind,N; s.M=p**N
        if p!=3: s.r=r_cuberoot(p,N)
    # elements: tuples
    def mul(s,a,b):
        M=s.M
        if s.kind=='lin': return (a[0]*b[0]%M,)
        if s.kind=='quad': return ((a[0]*b[0]-a[1]*b[1])%M,(a[0]*b[1]+a[1]*b[0]-a[1]*b[1])%M)
        c=[0]*5
        for i in range(3):
            for j in range(3): c[i+j]+=a[i]*b[j]
        return ((c[0]+3*c[3])%M,(c[1]+3*c[4])%M,c[2]%M)
    def one(s): return {'lin':(1,),'quad':(1,0),'ram':(1,0,0)}[s.kind]
    def const(s,c): return tuple([c%s.M]+[0]*(len(s.one())-1))
    def X(s):
        if s.kind=='lin': return (s.r,)
        if s.kind=='quad': return (0,s.r)
        return (0,1,0)
    def add(s,a,b): return tuple((x+y)%s.M for x,y in zip(a,b))
    def pw(s,a,n):
        r=s.one()
        while n:
            if n&1: r=s.mul(r,a)
            a=s.mul(a,a); n>>=1
        return r
    def toE(s,a):   # global polynomial in X (string) approximating the local element at this place
        M=s.M
        if s.kind=='lin': return str(a[0])
        if s.kind=='quad': return f"({a[0]}+({a[1]}*{pow(s.r,-1,M)}%{M})*y)"
        return f"({a[0]}+{a[1]}*y+{a[2]}*y^2)"
def inv_unit(L,a):
    # a^-1 = a^(ord-1); unit group order of O/p^N at the place
    p,N=L.p,L.N
    if L.kind=='lin': return (pow(a[0],-1,L.M),)
    if L.kind=='quad': ordr=(p*p-1)*p**(2*(N-1))
    else: ordr=2*3**(3*N-1)
    return L.pw(a,ordr-1)
def root11(L,a):
    p,N=L.p,L.N
    if p!=11:
        ordr={'lin':(p-1)*p**(N-1),'quad':(p*p-1)*p**(2*(N-1)),'ram':2*3**(3*N-1)}[L.kind]
        return L.pw(a,pow(11,-1,ordr))
    # p=11: unit a must satisfy a^(q-1) = 1 mod 121; root = U0*(a/U0^11)^(1/11), U0 = residue 11th root lift
    q=11 if L.kind=='lin' else 121
    U0=L.pw(a, q//11 if q==11 else 11)  # residue Frobenius inverse: x -> x^(q/11)... for F11 identity, F121: x^11
    if L.kind=='lin': U0=L.pw(a,1)
    w=L.mul(a,inv_unit(L,L.pw(U0,11)))   # = 1 + 121 y
    one=L.one(); y=tuple(((c-o)%L.M) for c,o in zip(w,one))
    assert all(c%121==0 for c in y), "not an 11th power"
    # (1+Y)^(1/11) = sum binom(1/11,k) Y^k, Y divisible by 121
    res=one; term=one; k=0
    from fractions import Fraction
    coef=Fraction(1)
    while True:
        k+=1; coef=coef*(Fraction(1,11)-(k-1))/k
        term=L.mul(term,y)
        if all(c==0 for c in term): break
        num,den=coef.numerator,coef.denominator
        # den = 11^a * d': term divisible by 121^k, so divide exactly
        e=0
        while den%11==0: den//=11; e+=1
        t2=tuple((c//(11**e))*num*pow(den,-1,L.M)%L.M if True else 0 for c in term)
        res=L.add(res,t2)
        if k>3*L.N: break
    return L.mul(U0,res)
def vval(q,p):
    q=Fr(q)
    if q==0: return 10**6
    def f(z):
        k=0
        while z%p==0: z//=p; k+=1
        return k
    return f(abs(q.numerator))-f(q.denominator)
PLACES={}
# map gp place index -> (p, kind): PL order: 2 f=1, 2 f=2, 3, 11 f=1, 11 f=2
kinds=[(2,'lin'),(2,'quad'),(3,'ram'),(11,'lin'),(11,'quad')]
NPREC={2:240,3:40,11:24}
def local_x(t, i):
    """local x = aU at place i for rational t (Fraction); returns global string or None if no local point"""
    p,kind=kinds[i]; L=Loc(p,kind,NPREC[p]); M=L.M
    Xl=L.X()
    def fr(c): # rational -> Z_p (assumes p-integral)
        c=Fr(c); return (c.numerator*pow(c.denominator,-1,M))%M
    eps=L.add(L.mul(Xl,Xl),L.const(-2)); kap=L.pw(eps,3)
    vp=lambda c: vval(Fr(c),p)
    # rho = kappa (t^3+3)/(t+X)^3 ; use s=1/t if t non-integral
    vt = vp(t) if t!=0 else 99
    if vt>=0:
        num=L.const(fr(t**3+3)); den=L.pw(L.add(L.const(fr(t)),Xl),3); shift=0
        if p==3 and vt>=1:
            # (t^3+3)/(t+X)^3 = ((t^3+3)/3) / (1 + t X^2/3)^3
            num=L.const(fr(Fr(t**3+3)/3)); den=L.pw(L.add(L.one(),L.mul(L.const(fr(Fr(t)/3)),L.mul(Xl,Xl))),3)
    else:
        s=1/Fr(t); num=L.const(fr(1+3*s**3)); den=L.pw(L.add(L.one(),L.mul(L.const(fr(s)),Xl)),3)
    # valuations (unramified places): factor out powers of p
    def val_unit(a):
        if L.kind=='ram': 
            assert a[0]%3, "nonunit at 3"; return 0,a
        v=min(min((k for k in range(L.N) if c%(p**(k+1))), default=L.N) for c in a)
        return v, tuple((c//p**v) for c in a)
    vn,un=val_unit(num); vd,ud=val_unit(den)
    v=vn-vd
    if v%11: return None
    u=L.mul(kap,L.mul(un,inv_unit(L,ud)))
    if p==11 and L.pw(u,{'lin':10,'quad':120}[kind])!=L.one() and any((c-o)%121 for c,o in zip(L.pw(u,{'lin':10,'quad':120}[kind]),L.one())):
        return None
    U=root11(L,u)
    # x = a*U*p^(v/11), a = 12/kappa
    aU=L.mul(L.mul(L.const(12),inv_unit(L,kap)),U)
    return f"({L.toE(aU)})*{p}^({v//11})"
def profile(t):
    out=[]
    for i in range(5):
        xs=local_x(t,i)
        if xs is None: return None
        out.append(xs)
    vec=pari('concat(['+','.join(f'locvec(toL(lift(Mod({xs},y^3-3)))-TH, PL[{i+1}])' for i,xs in enumerate(out))+'])')
    return vec
P0=profile(Fr(-3,2)); print("profile of P (t=-3/2):", P0, " in Sel image:", bool(pari('(v)->#select(w->w==Mod(v,2), SELVECS)>0')(P0)))
random.seed(5)
stats={}
for trial in range(int(sys.argv[1]) if len(sys.argv)>1 else 300):
    cls=random.choice([59,86])
    # random rational t = n/d with t = cls mod 121 (d prime to 11), various 2-adic and 3-adic shapes
    d=random.choice([1,1,2,4,8,3,9,6,12,5,7])*random.choice([1,1,1,2,3])
    n0=random.randint(-10**6,10**6)
    n=(cls*d + 121*n0)
    if random.random()<0.3:   # odd t near -r (2-adic), forces 11 | v2(t+r)
        r=r_cuberoot(2,40); k=random.choice([1,2,3]); n=-r+(2**(11*k))*random.randint(1,999); n=n%(2**40)-2**39; d=1
        # adjust class mod 121 by CRT with 2^40 * 121
        n=n+2**40*((cls-n)*pow(2**40,-1,121)%121)
    t=Fr(n,d)
    if t==0: continue
    pr=profile(t)
    if pr is None: stats[(cls,'no local point')]=stats.get((cls,'no local point'),0)+1; continue
    insel=bool(pari('(v)->#select(w->w==Mod(v,2), SELVECS)>0')(pr))
    eqP = (pr==P0)
    v2=vval(t,2); v2c = 'v2=%d'%v2 if v2<=0 else ('v2>=2' if v2>=2 else 'v2=1')
    key=(cls, v2c, 'inSel' if insel else 'notSel', 'eqP' if eqP else '')
    stats[key]=stats.get(key,0)+1
for k in sorted(stats, key=str): print(k, stats[k])
