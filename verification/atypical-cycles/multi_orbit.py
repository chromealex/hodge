# Sextic torus Z_c: 6 units forming a UNION of orbits (sizes summing to 6, <=3 orbits) of a subgroup G of S_5 on M_{0,5}.
# Generalises S1 (single S4-orbit). Identity sum a_i m_i = 1 (1-dim kernel, all a_i != 0), sum of exponents = 0.
import itertools, random, sys
from fractions import Fraction
R=int(sys.argv[1])
pairs=[(a,b) for a in range(5) for b in range(a+1,5)]; PI={p:i for i,p in enumerate(pairs)}
perms=list(itertools.permutations(range(5)))
def act(g,h):
    out=[0]*10
    for (a,b),v in zip(pairs,h):
        A,B=(g[a],g[b]) if g[a]<g[b] else (g[b],g[a]); out[PI[(A,B)]]=v
    return tuple(out)
def compose(g,h): return tuple(g[h[i]] for i in range(5))
def inv(g): r=[0]*5; [r.__setitem__(g[i],i) for i in range(5)]; return tuple(r)
subs=set()
for g in perms:
    for h in perms:
        S={tuple(range(5)),g,h}
        while True:
            new={compose(a,b) for a in S for b in S}-S
            if not new: break
            S|=new
        subs.add(frozenset(S))
reps=[]; seenc=set()
for S in sorted(subs,key=len):
    if S in seenc: continue
    reps.append(S)
    for g in perms:
        gi=inv(g); seenc.add(frozenset(compose(compose(g,s),gi) for s in S))
reps=[S for S in reps if len(S)>1]
def homog(aff):
    e={(0,4):aff[0],(1,4):aff[1],(0,3):aff[2],(1,3):aff[3],(3,4):aff[4]}
    d3=e[(0,3)]+e[(1,3)]+e[(3,4)]; d4=e[(0,4)]+e[(1,4)]+e[(3,4)]
    e[(2,3)]=-d3; e[(2,4)]=-d4
    A=-(e[(0,3)]+e[(0,4)]); B=-(e[(1,3)]+e[(1,4)]); C=-(e[(2,3)]+e[(2,4)])
    if (A+B+C)%2: return None
    S=(A+B+C)//2; e[(0,1)]=S-C; e[(0,2)]=S-B; e[(1,2)]=S-A
    return tuple(e[p] for p in pairs)
P=2**61-1; random.seed(1)
confs=[[random.randrange(1,P) for _ in range(5)] for _ in range(10)]
def evalm(h,z):
    r=1
    for (a,b),v in zip(pairs,h): r=r*pow((z[a]-z[b])%P,v%(P-1),P)%P
    return r
def kernel(cols):
    n=len(cols); m=len(confs); M=[[cols[j][i] for j in range(n)] for i in range(m)]; piv=[]; r=0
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
def ratrec(a):
    r0,r1=P,a%P; s0,s1=0,1
    while r1*r1*2>P: q=r0//r1; r0,r1=r1,r0-q*r1; s0,s1=s1,s0-q*s1
    if s1==0: return None
    f=Fraction(r1,s1); return f if (f.numerator*pow(f.denominator,-1,P)-a)%P==0 else None
C=46656; targets={'729/15625':Fraction(729,15625),'-729/4096':Fraction(-729,4096),'-1/512000':Fraction(-1,512000)}
tmod={k:(v.numerator*pow(v.denominator*C,P-2,P))%P for k,v in targets.items()}
ones=[1]*len(confs)
seeds=[h for aff in itertools.product(range(-R,R+1),repeat=5) for h in [homog(aff)] if h is not None and any(h)]
vals={}; ntest=0
for G in reps:
    orbs={}
    for h in seeds:
        O=frozenset(act(g,h) for g in G)
        if len(O)<=5: orbs[O]=None
    orbs=list(orbs)
    sums={}
    for O in orbs:
        s=tuple(sum(v[i] for v in O) for i in range(10)); sums.setdefault(len(O),[]).append((O,s))
    # combos of 2 or 3 orbits with sizes summing to 6 and exponent sum 0 (disjoint orbits)
    from collections import defaultdict
    idx=defaultdict(list)
    for O in orbs:
        s=tuple(sum(v[i] for v in O) for i in range(10)); idx[(len(O),s)].append(O)
    combos=[]
    for O1 in orbs:
        s1=tuple(sum(v[i] for v in O1) for i in range(10)); n1=len(O1)
        need=tuple(-x for x in s1)
        for O2 in idx.get((6-n1,need),[]):
            if id(O2)>=id(O1) and not (O1&O2): combos.append((O1,O2))
    # 3-orbit combos: sizes a<=b<=c, a+b+c=6
    for O1 in orbs:
        n1=len(O1); s1=[sum(v[i] for v in O1) for i in range(10)]
        for O2 in orbs:
            n2=len(O2)
            if n1+n2>=6 or (n2,id(O2))<(n1,id(O1)) or (O1&O2): continue
            s2=[sum(v[i] for v in O2) for i in range(10)]
            need=tuple(-(a+b) for a,b in zip(s1,s2)); n3=6-n1-n2
            if n3<n2: continue
            for O3 in idx.get((n3,need),[]):
                if (n3,id(O3))<(n2,id(O2)) or (O3&O1) or (O3&O2): continue
                combos.append((O1,O2,O3))
    for cb in combos:
        ol=sorted(set().union(*cb))
        if len(ol)!=6: continue
        ntest+=1
        ker=kernel([[evalm(v,z) for z in confs] for v in ol]+[ones])
        if len(ker)!=1 or not all(ker[0]): continue
        k=ker[0]; iv=pow(k[-1],P-2,P); c=1
        for x in k[:-1]: c=c*(-x*iv)%P
        f=ratrec(c); z=str(f*C) if f is not None else 'alg'
        hit=[t for t,v in tmod.items() if v==c]
        vals.setdefault(z,[]).append(([len(o) for o in cb],ol))
        if hit: print('TARGET',hit,[len(o) for o in cb],ol,flush=True)
print('R',R,'combos tested',ntest,'z-values:',{k:len(v) for k,v in vals.items()},flush=True)
import pickle; pickle.dump(vals,open('multi_orbit_R%d.pkl'%R,'wb'))
