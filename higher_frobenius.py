"""Twisted models over F_p and F_(p^2), exact higher-rank Tate-root bounds."""
from collections import Counter
from functools import lru_cache
from fractions import Fraction
import json
import numpy as np
import sympy as sp
from frobenius import ROOTS, group, canon, census, mul, conj, norm, determinants

CENSUS=census()
FIBERS=(Fraction(1331,8),Fraction(125,27))
WITNESS_PRIMES=(13,31,37)

class Field:
    def __init__(self,p,degree=1,root=None):
        if p<7 or p%6!=1 or not sp.isprime(p) or degree not in (1,2):
            raise ValueError('require split prime and degree 1 or 2')
        self.p=p;self.q=p**degree; self.degree=degree
        q=self.q
        if q>2401:raise ValueError('field size exceeds exact int64/memory budget')
        a=np.arange(q,dtype=np.int64); x=a%p;y=a//p
        d=next(i for i in range(2,p) if pow(i,(p-1)//2,p)==p-1)
        self.nonsquare=d
        self.add=((x[:,None]+x)%p+p*((y[:,None]+y)%p)).astype(np.int32)
        self.mul=((x[:,None]*x+d*y[:,None]*y)%p+p*((x[:,None]*y+y[:,None]*x)%p)).astype(np.int32)
        self.neg=((-x)%p+p*((-y)%p)).astype(np.int32)
        factors=list(sp.factorint(q-1))
        for g in range(2,q):
            if all(self.power(g,(q-1)//f)!=1 for f in factors) and (root is None or self.power(g,(q-1)//6)==root):
                self.g=g; break
        else: raise ValueError('primitive element not found')
        self.pows=[1]
        for i in range(q-2): self.pows.append(int(self.mul[self.pows[-1],self.g]))
        self.logs={v:i for i,v in enumerate(self.pows)}
        self.sixth=np.array([0]+[self.pows[(6*self.logs[v])%(q-1)] for v in range(1,q)],dtype=np.int32)
        self.root=self.power(self.g,(q-1)//6)
        if len(self.logs)!=q-1:raise ArithmeticError('generator order')
        if self.root>=p:raise ArithmeticError('sixth root not in prime field')

    def power(self,a,n):
        if n<0 or not 0<=a<self.q:raise ValueError('invalid field power')
        v=1
        while n:
            if n&1:v=int(self.mul[v,a])
            a=int(self.mul[a,a]);n//=2
        return v

class TwistedCounter:
    def __init__(self,F,z,base=None):
        self.F=F;self.z=z%F.p
        if self.z in (0,1):raise ValueError('singular or zero fiber')
        # Base model sum a_i*x_i^6=6*b*product x_i, with b=1.
        self.base=tuple(base) if base is not None else (pow(self.z,-1,F.p),1,1,1,1,1)
        if len(self.base)!=6 or any(not 0<a<F.p for a in self.base):raise ValueError('invalid base coefficients')
        v=1
        for a in self.base:v=v*a%F.p
        if v*self.z%F.p!=1:raise ValueError('wrong base model')
        self.base_logs=tuple(F.logs[a] for a in self.base)
        self._triples={};self._counts={}
        # Scaling all three variables by c maps (u,s) to (c^3*u,c^6*s).
        # Only three nonzero product representatives need direct enumeration.
        self._reps=np.array([F.pows[r] for r in range(3)],dtype=np.int32)
        self._r=np.array([F.logs[u]%3 for u in range(1,F.q)],dtype=np.int32)
        self._invscale=np.array([F.pows[(-2*(F.logs[u]-F.logs[u]%3))%(F.q-1)] for u in range(1,F.q)],dtype=np.int32)
        inv=np.array([0]+[F.pows[-F.logs[u]%(F.q-1)] for u in range(1,F.q)],dtype=np.int32)
        self._invprod=inv[F.mul[1:,1:]]

    def canonical(self,e):
        if len(e)!=6 or sum(e)%6:raise ValueError('invalid diagonal element')
        return canon(tuple((a+b)%6 for a,b in zip(self.base_logs,e)))

    def triple(self,es):
        if es in self._triples:return self._triples[es]
        F=self.F;q=F.q
        a,b,c=(F.pows[e] for e in es)
        ax,bx,cx=(F.mul[u,F.sixth] for u in (a,b,c))
        # Product-zero count by inclusion-exclusion of the three coordinate planes.
        def pair(u,v):return np.bincount(F.add[u[:,None],v[None,:]].ravel(),minlength=q)
        zero=pair(ax,bx)+pair(ax,cx)+pair(bx,cx)-sum(np.bincount(u,minlength=q) for u in (ax,bx,cx))
        zero[0]+=1
        sums=F.add[ax[1:,None],bx[None,1:]]
        rows=[]
        for u in self._reps:
            zs=F.mul[u,self._invprod]
            s=F.add[sums,cx[zs]]
            rows.append(np.bincount(s.ravel(),minlength=q))
        rows=np.array(rows,dtype=np.int64)
        if int(zero.sum())!=q**3-(q-1)**3 or any(int(r.sum())!=(q-1)**2 for r in rows):
            raise ArithmeticError('triple count')
        total=zero.copy()
        for j in range(0,q-1,64):
            sl=slice(j,j+64)
            s=F.mul[self._invscale[sl,None],np.arange(q)[None,:]]
            total+=rows[self._r[sl,None],s].sum(axis=0,dtype=np.int64)
        if int(total.sum())!=q**3:raise ArithmeticError('triple total')
        ans=zero,rows,total
        self._triples[es]=ans
        return ans

    def count_canonical(self,es):
        if es in self._counts:return self._counts[es]
        F=self.F;q=F.q
        # The normalized coefficients have fixed product; solve b^6=z*product.
        # Any of the six roots gives the same count by coordinate scaling.
        l=(F.logs[self.z]+sum(es))%(q-1)
        if l%6:raise ArithmeticError('not a sixth power')
        k=int(F.mul[6%F.p,F.pows[l//6]])
        za,A,ta=self.triple(es[:3]);zb,B,tb=self.triple(es[3:])
        total=int(za@tb[F.neg]+(ta-za)@zb[F.neg])
        # Simultaneous scaling of all six variables preserves the equation.
        # Reduce the first triple's nonzero product to its three cube cosets;
        # each representative accounts for (q-1)/3 possible products.
        subtotal=0
        for i,u in enumerate(self._reps):
            targets=F.mul[F.mul[k,u],1:]
            for j in range(0,q-1,64):
                sl=slice(j,j+64)
                s=F.add[targets[sl,None],F.neg[None,:]]
                s=F.mul[self._invscale[sl,None],s]
                subtotal+=int((B[self._r[sl,None],s]*A[i,None,:]).sum(dtype=np.int64))
        total+=subtotal*((q-1)//3)
        if (total-1)%(q-1):raise ArithmeticError('projective divisibility')
        n=(total-1)//(q-1);self._counts[es]=n
        return n

    def count(self,e):return self.count_canonical(self.canonical(e))

    def trace(self,a):
        q=self.F.q;ambient=sum(q**i for i in range(5));x=y=0
        for e in group():
            n=self.count(e)-ambient
            u,v=ROOTS[-sum(i*j for i,j in zip(a,e))%6]
            x+=n*u;y+=n*v
        if x%1296 or y%1296:raise ArithmeticError('nonintegral trace')
        ans=x//1296,y//1296
        d=CENSUS[a][1] if a in CENSUS else 5
        if norm(ans)>(d*q*q)**2:raise ArithmeticError('Weil bound')
        return ans


def neg(a):return (-a[0],-a[1])
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def exact_div(a,n):
    if any(v%n for v in a):return None
    return tuple(v//n for v in a)


def candidate_polynomials(p,d,t1,t2):
    """Necessary conditions only; do not assume a determinant or real coefficients."""
    if d not in (2,3,4,5):raise ValueError('unsupported dimension')
    e2=exact_div(sub(mul(t1,t1),t2),2)
    if e2 is None:raise ValueError('nonintegral Newton coefficient')
    for det in determinants(p,d):
        e=[None]*(d+1);e[0]=(1,0);e[1]=t1;e[2]=e2
        if e[d] is not None and e[d]!=det:continue
        e[d]=det
        ok=True
        for i in range(1,d):
            if e[i] is None:continue
            v=exact_div(mul(det,conj(e[i])),p**(4*i))
            if v is None or (e[d-i] is not None and e[d-i]!=v):ok=False;break
            e[d-i]=v
        if not ok:continue
        if any(v is None for v in e):raise ArithmeticError('underdetermined polynomial')
        if any(norm(v)>(int(sp.binomial(d,i))*p**(2*i))**2 for i,v in enumerate(e)):continue
        yield tuple(v if i%2==0 else neg(v) for i,v in enumerate(e))

@lru_cache(None)
def cyclotomic_list(max_degree):
    # phi(n)>=sqrt(n/2), so n<=2*max_degree^2 suffices.
    X=sp.Symbol('x')
    return tuple(sp.Poly(sp.cyclotomic_poly(n,X),X,domain=sp.QQ) for n in range(1,2*max_degree**2+1) if sp.totient(n)<=max_degree)


def tate_root_count(p,coeff):
    X=sp.Symbol('x');d=len(coeff)-1
    A=sum(a*(p*p*X)**(d-i) for i,(a,b) in enumerate(coeff));B=sum(b*(p*p*X)**(d-i) for i,(a,b) in enumerate(coeff))
    f=sp.Poly(A*A+A*B+B*B,X,domain=sp.QQ);count=0
    for cyc in cyclotomic_list(2*d):
        while f.rem(cyc).is_zero:f=f.exquo(cyc);count+=cyc.degree()
    if count%2:raise ArithmeticError('conjugate root counts differ')
    return count//2


def witness(z,p):
    if z.denominator%p==0:raise ValueError('bad denominator')
    zz=z.numerator*pow(z.denominator,-1,p)%p
    F=Field(p);E=Field(p,2,root=F.root)
    base=TwistedCounter(F,zz);ext=TwistedCounter(E,zz,base.base)
    rows=[]
    for a,(n,d,cap) in sorted(CENSUS.items()):
        if d<2 or cap==d:continue
        t1=base.trace(a);t2=ext.trace(a)
        candidates=list(candidate_polynomials(p,d,t1,t2))
        if not candidates:raise ArithmeticError(f'no candidates: {a}, {t1}, {t2}')
        hist=Counter(tate_root_count(p,c) for c in candidates)
        rows.append(dict(representative=a,blocks=n,dimension=d,h22=cap,trace=t1,trace2=t2,
                         candidates=len(candidates),histogram=dict(sorted(hist.items())),
                         algebraic_capacity=n*min(cap,max(hist)),
                         unique_polynomial=candidates[0] if len(candidates)==1 else None))
    return dict(z=str(z),p=p,base=base.base,root=F.root,twists=[len(base._counts),len(ext._counts)],orbits=rows)


def combine(z,reductions):
    if not reductions or any(r['z']!=str(z) for r in reductions):raise ValueError('mismatched reductions')
    mixed=[]
    for a,(n,d,cap) in sorted(CENSUS.items()):
        if cap==d:continue
        rows=[(r['p'],v) for r in reductions for v in r['orbits'] if v['representative']==a]
        if len(rows)!=len(reductions):raise ValueError('incomplete orbit data')
        bound=min(v['algebraic_capacity'] for p,v in rows)
        mixed.append(dict(representative=a,blocks=n,capacity=n*cap,algebraic_capacity=bound,
                          witness_primes=[p for p,v in rows if v['algebraic_capacity']==bound]))
    pure=sum(n*cap for n,d,cap in CENSUS.values() if d==cap)
    total=pure+sum(r['algebraic_capacity'] for r in mixed)
    # Earlier period/CM exclusions remain conditional, not arithmetic conclusions.
    conditional_exclusions={(1,2,2,2,2,3)}
    if z==FIBERS[0]:conditional_exclusions.add((1,1,2,2,3,3))
    conditional=total-sum(r['algebraic_capacity'] for r in mixed if r['representative'] in conditional_exclusions)
    hodge_bounds=(1200,1391) if z==FIBERS[0] else (1290,1481)
    return dict(z=str(z),persistent_capacity=pure,mixed=mixed,
                excluded_arithmetic_capacity=1751-total,
                arithmetic_algebraic_upper_bound=total,
                constructed_algebraic_lower_bound=1200,
                conditional_combined_algebraic_upper_bound=conditional,
                prior_conditional_hodge_bounds=hodge_bounds,
                if_hodge_conjecture_and_prior_arguments_hold_rank_bounds=(hodge_bounds[0],conditional))


def certificate():
    rows=[]
    for z in FIBERS:
        reductions=[witness(z,p) for p in WITNESS_PRIMES]
        rows.append(dict(summary=combine(z,reductions),reductions=reductions))
    return rows

if __name__=='__main__':print(json.dumps(certificate(),indent=2))
