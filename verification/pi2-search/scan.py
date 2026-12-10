"""Mass scan: b_n = C(2n,n) * a_n (a_n = CY3 holomorphic period coefficients, CYDB),
z0 in an S-unit candidate set inside the disc of convergence; supercongruence lattice test."""
import sys, json, time, os
import numpy as np
from fractions import Fraction
from math import comb, gcd, log10, isqrt
from seqs import series, load_ops
from fpylll import IntegerMatrix, LLL

PR = [29,31,37,41,43,47,53,59,61,67]
NUMP=list(range(1))
def smooth(B, P):
    s=[1]
    for p in P:
        t=[]
        for x in s:
            while x<=B: t.append(x); x*=p
        s=t
    return sorted(s)
NUMS = smooth(10**4, [2,3,5,7,11,13])
DENS = smooth(10**13, [2,3,5,7,11,13,17,19,23])

def normalize(a):
    """find c with a_n c^n integral (n<len(a)); return c, list"""
    from sympy import factorint
    c=1
    dens={}
    for n,x in enumerate(a):
        if n==0: continue
        for p,e in factorint(x.denominator).items():
            dens[p]=max(dens.get(p,0), -(-e//n))
    for p,e in dens.items(): c*=p**e
    b=[x*c**n for n,x in enumerate(a)]
    if any(x.denominator!=1 for x in b): return None,None
    return c,[int(x) for x in b]

def cands(r):
    out=[]
    lo=r*1e-7
    import bisect
    for n in NUMS:
        i0=bisect.bisect_left(DENS, n/(r*1.0001)); i1=bisect.bisect_right(DENS, n/lo)
        for d in DENS[i0:i1]:
            if gcd(n,d)!=1: continue
            out.append((n,d)); out.append((-n,d))
    return out
DENS_sorted_desc=None

def run_op(o, NMAX=70):
    a=series(o['operator'],max(PR)+2)
    c,a=normalize(a)
    if a is None: return {'id':o['new_number'],'err':'nonint'}
    b=[comb(2*n,n)*a[n] for n in range(len(a))]
    # radius of b
    aa=series(o['operator'],400)
    rr=[abs(aa[n]/aa[n+1]) for n in range(380,399) if aa[n+1]!=0]
    r=float(min(rr))/c/4 if rr else 1e-3
    global DENS
    C=cands(r)
    if not C: return {'id':o['new_number'],'r':r,'n':0,'hits':[]}
    num=np.array([x[0] for x in C],dtype=object); den=np.array([x[1] for x in C],dtype=object)
    k=len(C)
    U={}; W={}; valid=np.ones(k,bool)
    mods=[]
    rows={}
    for p in PR:
        M=p*p
        nm=np.array([int(x)%M for x in num],dtype=np.int64); dm=np.array([int(x)%M for x in den],dtype=np.int64)
        ok=(nm%p!=0)&(dm%p!=0)
        dinv=np.array([pow(int(x),-1,M) if x%p else 0 for x in dm],dtype=np.int64)
        z=nm*dinv%M
        S=[]
        for kk in range(3):
            coef=[ (n**kk*b[n])%M for n in range(p)]
            acc=np.zeros(k,dtype=np.int64)
            for n in range(p-1,-1,-1):
                acc=(acc*z+coef[n])%M
            S.append(acc)
        rows[p]=(S,ok)
    hits=[]
    Ns=[]
    for i in range(k):
        ps=[p for p in PR if rows[p][1][i] and rows[p][0][0][i]%p!=0]
        if len(ps)<7: continue
        # CRT: a = U b + W c mod N
        N=1;Uc=0;Wc=0
        for p in ps:
            M=p*p; S0,S1,S2=(int(rows[p][0][t][i]) for t in range(3))
            inv=pow(S0,-1,M); u=(-S1*inv)%M; w=(-S2*inv)%M
            # combine
            t=((u-Uc)*pow(N,-1,M))%M; Uc=Uc+N*t
            t=((w-Wc)*pow(N,-1,M))%M; Wc=Wc+N*t
            N*=M
        A=IntegerMatrix.from_matrix([[N,0,0],[Uc,1,0],[Wc,0,1]])
        LLL.reduction(A)
        v=[A[0,j] for j in range(3)]
        nv=max(abs(x) for x in v)
        sc=log10(max(nv,1))/(log10(N)/3)
        if sc<0.55:
            hits.append((int(num[i]),int(den[i]),v,round(sc,3)))
    return {'id':o['new_number'],'aesz':o['aesz'],'c':c,'r':r,'n':k,'hits':hits}

if __name__=='__main__':
    ops=load_ops()
    sel=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else None
    out=sys.argv[2] if len(sys.argv)>2 else 'scan_out.jsonl'
    done=set()
    if os.path.exists(out):
        for l in open(out): done.add(json.loads(l)['id'])
    for o in ops:
        if sel and o['new_number'] not in sel and str(o['aesz']) not in sel: continue
        if o['new_number'] in done: continue
        t=time.time()
        try: res=run_op(o)
        except Exception as e: res={'id':o['new_number'],'err':repr(e)[:200]}
        res['t']=round(time.time()-t,1)
        print(json.dumps(res),flush=True)
        with open(out,'a') as f: f.write(json.dumps(res)+'\n')
