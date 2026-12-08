"""F55 exact certificate. Run with Python 3, SymPy and NumPy (not -O)."""
from pathlib import Path
import math
import json
import sympy as s
import numpy as np

def verify():
    x=s.Symbol('x')
    f=x**7-7
    B=3940
    assert 200**6*math.factorial(7)**2 < B**2*157**6*7
    # Minkowski generators: all prime ideals of norm <= B.
    ps=list(s.primerange(2,B+1))
    cols=[]
    lookup={}
    def coeff(poly,p):
        return tuple(int(c)%p for c in reversed(s.Poly(poly,x).all_coeffs()))
    for p0 in ps:
        p=int(p0)
        if p==7:
            fs=[(x,7)]
        elif (p-1)%7 and p>62:
            root=pow(7,pow(7,-1,p-1),p)
            fs=[(x-root,1)]
        elif (p-1)%7==0:
            fs=[(x-r,1) for r in range(p) if pow(r,7,p)==7%p]
        else:
            fs=s.factor_list(f,modulus=p)[1]
        for fac,mult in fs:
            c=coeff(fac,p)
            d=len(c)-1
            if p**d>B:
                continue
            assert (p,c) not in lookup
            lookup[p,c]=len(cols)
            cols.append((p,c,mult))
    assert len(cols)==545
    raw=(Path(__file__).parent/'results'/'fermatF55-relations.txt').read_text().split()
    assert len(raw)==548 and all(len(v)==7 and all(ch in '012345678' for ch in v) for v in raw)
    V=np.array([[int(ch)-4 for ch in v] for v in raw],dtype=np.int64)
    R=np.zeros((len(V),len(cols)),dtype=np.int64)
    normChecks=0
    for i,v in enumerate(V):
        g=sum(int(c)*x**j for j,c in enumerate(v))
        N=abs(int(s.resultant(f,g,x)))
        assert N>0
        for p0 in ps:
            if N==1: break
            p=int(p0)
            if N%p: continue
            e=0
            while N%p==0:
                N//=p
                e+=1
            if p==7:
                c=(0,1)
                assert int(v[0])%7==0
            else:
                h=s.gcd(s.Poly(f,x,modulus=p),s.Poly(g,x,modulus=p))
                c=coeff(h.as_expr(),p)
            assert (p,c) in lookup,(i,p,c)
            d=len(c)-1
            assert e%d==0
            R[i,lookup[p,c]]=e//d%31
            normChecks+=1
        assert N==1,('not smooth',i,N)
    # Exact F31 elimination tracks row operations; the last 3 rows
    # furnish products whose ideal valuations are multiples of 31.
    N=len(cols)
    A=np.column_stack([R,np.eye(len(V),dtype=np.int64)])
    for k in range(N):
        ids=np.flatnonzero(A[k:,k])
        assert len(ids),('rank deficiency',k)
        i=k+int(ids[0])
        A[[k,i]]=A[[i,k]]
        A[k]=A[k]*pow(int(A[k,k]),-1,31)%31
        for i in np.flatnonzero(A[:,k]):
            if i!=k:
                A[i]=(A[i]-A[i,k]*A[k])%31
    assert np.array_equal(A[:N,:N],np.eye(N,dtype=np.int64))
    D=A[N:,N:]
    assert D.shape==(3,548) and not (D@R%31).any()
    # All selected relation norms have prime factors <= B; evaluation
    # at primes > B is nonzero even for the three product elements.
    def logs(p):
        assert s.isprime(p) and p>B and (p-1)%31==0
        g=int(s.primitive_root(p))
        L=np.full(p,-1,dtype=np.int64)
        a=1
        for i in range(p-1):
            assert L[a]==-1
            L[a]=i
            a=a*g%p
        assert a==1 and all(L[1:]>=0)
        return g,L
    def ev(p,root,L):
        assert pow(root,7,p)==7%p
        y=np.zeros(len(V),dtype=np.int64)
        for i in range(6,-1,-1):
            y=(y*root+V[:,i])%p
        assert (y!=0).all()
        return D@L[y]%31
    M=np.array([ev(p,r,logs(p)[1]) for p,r in [(4093,873),(4217,3753),(4651,1053)]])
    det=int(s.Matrix(M.tolist()).det())%31
    assert det
    unit_vectors=np.array([[a,b,c] for a in range(31) for b in range(31) for c in range(31)],dtype=np.int64)
    # (t,k,n) where d=7*n_actual, n=n_actual mod31, k=v7(C) mod7.
    profiles=[(t,k,n) for t in range(1,7) for k in range(1,7) for n in range(31)]
    steps=[]
    for p in (21701,29947):
        assert (p-1)%217==0
        g,L=logs(p)
        roots=[r for r in range(p) if pow(r,7,p)==7]
        assert len(roots)==7
        Mlocal=np.array([ev(p,r,L) for r in roots])
        S=unit_vectors@Mlocal.T%31
        sets=[]
        for omit in range(8):
            idx=[i for i in range(7) if i!=omit]
            ss=S[:,idx]
            keys=(ss[:,1:]-ss[:,[0]])%31
            dic={tuple(key):(int(z),i) for i,(key,z) in enumerate(zip(keys,ss[:,0]))}
            assert len(dic)==31**3
            sets.append((idx,dic))
        acc=set()
        counts=[]
        witnesses=[]
        for k in range(1,7):
            cnt=0
            T=np.array([pow(r,k,p) for r in roots])
            assert len(set(T))==7
            m=(-k*pow(7,-1,31))%31
            for t in range(p):
                vals=L[(t+T)%p]
                zz=np.flatnonzero(vals==-1)
                assert len(zz)<=1
                omit=int(zz[0]) if len(zz) else 7
                idx,dic=sets[omit]
                v=vals[idx]
                hit=dic.get(tuple((v[1:]-v[0])%31))
                if hit is None: continue
                z,i=hit
                shift=(z-int(v[0]))%31
                assert np.array_equal((v+shift)%31,S[i,idx])
                Nn=(-pow(t,7,p)-pow(7,k,p))%p
                assert (Nn==0)==(omit!=7)
                ch=int(L[Nn]%7) if Nn else -1
                for n in range(31):
                    if (n*int(L[2])+m*int(L[7]))%31==shift:
                        acc.add((k,n,ch))
                witnesses.append([k,t,omit,shift,ch,unit_vectors[i].tolist()])
                cnt+=1
            counts.append(cnt)
        before=len(profiles)
        # Preserve divisible-z placements without imposing any log equation.
        profiles=[(t,k,n) for t,k,n in profiles if t*int(L[31])%7==0 or (k,n,t*int(L[31])%7) in acc or (k,n,-1) in acc]
        steps.append(dict(prime=p,primitiveRoot=g,roots=roots,matrix=Mlocal.tolist(),before=before,after=len(profiles),counts=counts,survivors=profiles,witnesses=witnesses))
    assert steps[0]['survivors']==[(6,2,18),(6,5,29)] and not profiles
    return dict(status='PASS',primeIdeals=N,relations=len(V),idealValuationChecks=normChecks,rankMod31=N,virtualUnitBasisMatrix=M.tolist(),detMod31=det,initial=1116,steps=steps,remaining=0)

if __name__=='__main__':
    print(json.dumps(verify(),indent=2))
