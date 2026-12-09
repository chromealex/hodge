"""Newton continuation of candidate roles over the catalog (catalog_census.py must run first).

For a family with monomials M, the target is Fermat + t * sum c_m m with random complex c (a generic
line through the Fermat point). Each candidate role (all Fermat characters persistent) of each surface
type is continued with all six polynomials fully general (newton_ci.run), for every branch of the
algebraic constants. A role counts only if all branches stay at residual < 1e-10 for t = 0.02, 0.04, 0.06.
Numerical evidence, not proof. Usage: python3 newton_catalog.py [all]  (default: families whose
candidates cover everything).
"""
import sys, os, pickle, itertools, io, contextlib, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import newton_ci as nc, cycle_span as cs, cycle_engine as ce, pts_roles as pr, cubic_lines as cl, isplit_family as isf
import symmetric_families as sf, pair_quotient as pq
from sympy import Poly, Integer, N
X=nc.X
def branches(G,rels):
    vs=list(rels); roots=[[complex(z) for z in Poly(rels[v].subs({u:0 for u in vs if u!=v}) if False else rels[v],v).nroots(n=30)] if len(rels[v].free_symbols)==1 else None for v in vs]
    out=[]
    for combo in itertools.product(*roots):
        sub=dict(zip(vs,combo)); out.append([g.subs(sub) for g in G])
    return out
SRC={}
for nm in ('I','II','C'):
    G,rels=cs.families(Integer(0))[nm]; SRC[nm]=(G,rels)
SRC['PTS']=isf.fermat_limit()
for nm in cl.LINES: SRC['L'+nm]=(cl.fermat_family(nm),cl.RELS)
import block_types as bt
for k,f in bt.TYPES.items(): SRC[k]=f()
TYPES={k:branches(*v) for k,v in SRC.items()}
DEGS={k:[max(sum(e) for e in Poly(g,*X).monoms()) for g in TYPES[k][0]] for k in TYPES}
CH={}
for k,(G,rels) in SRC.items(): CH[k]=ce.fermat_characters(6,lambda tt,G=G,rels=rels:(G,rels))[0]
ROLE={}
for k,ch in CH.items():
    d={}
    for q in itertools.permutations(range(6)):
        S=frozenset(tuple(a[q.index(i)] for i in range(6)) for a in ch)
        d.setdefault(S,q)
    ROLE[k]=d
print({k:(len(TYPES[k]),DEGS[k],len(ROLE[k])) for k in TYPES},flush=True)
rows=pickle.load(open('/tmp/catalog_rows.pkl','rb'))
M_of={S:M for M,(n,L,U,h,S) in sf.monomial_families(2).items()}
path=[0.02,0.04,0.06]
def run_fam(S,seed=0):
    rng=np.random.default_rng(seed)
    M=list(M_of[S]); P,cov=pq.covered(M); P=set(P); cov&=P
    coef=rng.normal(size=len(M))+1j*rng.normal(size=len(M)); coef/=np.abs(coef).max()
    def target(s0,s1,monos=None):
        v=np.zeros(len(nc.M[6]),complex)
        for i in range(6): v[nc.idx6[tuple(6 if j==i else 0 for j in range(6))]]+=1
        for c,m in zip(coef,M): v[nc.idx6[m]]+=s0*c
        return v
    nc.target=target
    proved=set(cov); ok_roles=bad_roles=0
    for k,d in ROLE.items():
        for R,q in d.items():
            if not R<=P or R<=proved: continue
            sub={X[i]:X[q[i]] for i in range(6)}
            allok=True
            for G in TYPES[k]:
                Gs=[g.xreplace(sub) for g in G]
                buf=io.StringIO()
                with contextlib.redirect_stdout(buf): nc.run(Gs,DEGS[k],[(t,0) for t in path],label='')
                res=max(float(l.split('resid')[1]) for l in buf.getvalue().splitlines() if 'resid' in l)
                if res>1e-10: allok=False; break
            if allok: proved|=R; ok_roles+=1
            else: bad_roles+=1
    return len(P),len(cov),len(proved),ok_roles,bad_roles
todo=[r for r in rows if r[3]<r[2] and (r[2]==r[5] or 'all' in sys.argv[1:])]
print('families',len(todo),flush=True)
for r in todo:
    t0=time.time(); out=run_fam(r[0])
    print(r[0],'persistent %d criterion %d numerically covered %d roles ok %d bad %d (%.0fs)'%(out+(time.time()-t0,)),flush=True)
