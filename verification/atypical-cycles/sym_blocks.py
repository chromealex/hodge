# Symmetric unit-identity search on M_{0,5} for all block-torus families (generalises the S1 structure:
# S1 = one orbit of a 24-element subgroup of S_5 acting on the 5 marked points).
# Per block B of size n: a G-orbit {m_i} (|orbit| = n) of units with sum a_i m_i = 1 (1-dim kernel, all a_i != 0).
# Families need prod y^m constant: sum of all exponent vectors (weights 1) = 0.  c = prod a_i ; z = C c.
import itertools, random, sys, pickle
from fractions import Fraction
R=int(sys.argv[1]); 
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
# conjugacy class representatives
reps=[]; seenc=set()
for S in sorted(subs,key=len):
    if S in seenc: continue
    reps.append(S)
    for g in perms:
        gi=inv(g); seenc.add(frozenset(compose(compose(g,s),gi) for s in S))
print('subgroup classes',len(reps),[len(s) for s in reps],file=sys.stderr)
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
ones=[1]*len(confs)
cache={}
res={}  # (Gindex, n) -> list of (orbit tuple, coeffs mod P)
for aff in itertools.product(range(-R,R+1),repeat=5):
    h=homog(aff)
    if h is None or not any(h): continue
    for gi,G in enumerate(reps):
        O=frozenset(act(g,h) for g in G); n=len(O)
        if n<2 or n>6: continue
        key=(gi,O)
        if key in cache: continue
        if O in cache: ok=cache[O]
        else:
            ol=sorted(O); ker=kernel([[evalm(v,z) for z in confs] for v in ol]+[ones])
            ok=None
            if len(ker)==1 and all(ker[0]):
                k=ker[0]; iv=pow(k[-1],P-2,P); ok=(tuple(ol),tuple((-x*iv)%P for x in k[:-1]))
            cache[O]=ok
        cache[key]=1
        if ok: res.setdefault((gi,n),[]).append(ok)
print({k:len(v) for k,v in res.items()},file=sys.stderr)
pickle.dump((reps,res),open('symblocks_R%d.pkl'%R,'wb'))
