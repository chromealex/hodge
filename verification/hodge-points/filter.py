# Отбор рациональных t по таблицам: python3 filter.py TABDIR PMAX N_BOX N_POW HS OUT
import sys, os, numpy as np, math, itertools
from sympy import primerange
TD=sys.argv[1]; PMAX=int(sys.argv[2]); NB=int(sys.argv[3]); NP=int(sys.argv[4]); HS=int(sys.argv[5]); OUT=sys.argv[6]
primes=list(primerange(7,PMAX+1))
def ratset():
    S=set()
    for k in [2,3,4,5,6,8,10,12]:
        for a in range(1,NP+1):
            for b in range(1,NP+1):
                if math.gcd(a,b)==1 and a*b>1:
                    n,d=a**k,b**k
                    S.add((n,d)); S.add((-n,d))
    E=[int(x) for x in os.environ.get("SPRIMES","2,3,5,7,11,13").split(",")]
    def rec(i,n,d):
        if i==len(E):
            if (n,d)!=(1,1): S.add((n,d)); S.add((-n,d))
            else: S.add((-1,1))
            return
        q=E[i]; e=0
        while n*q**e<=HS: rec(i+1,n*q**e,d); e+=1
        e=1
        while d*q**e<=HS: rec(i+1,n,d*q**e); e+=1
    rec(0,1,1)
    return S
# коробка
A=[];B=[]
for b in range(1,NB+1):
    a=np.arange(-NB,NB+1); a=a[np.gcd(a,b)==1]; A.append(a); B.append(np.full(len(a),b))
A=np.concatenate(A).astype(np.int64); B=np.concatenate(B).astype(np.int64)
keep=~((A==0)|((A==1)&(B==1))); A=A[keep];B=B[keep]
bx=set(zip(A.tolist(),B.tolist()))
extra=[x for x in sorted(ratset()) if x not in bx and x[0]!=0 and x!=(1,1)]
XA=[x[0] for x in extra]; XB=[x[1] for x in extra]
nbox=len(A); A=list(A.tolist())+XA; B=list(B.tolist())+XB
print('points',len(A),'box',nbox,'extra',len(extra),flush=True)
AB=np.array(A[:nbox],dtype=np.int64); BB=np.array(B[:nbox],dtype=np.int64)
R=[]
for p in primes:
    a=np.concatenate([AB%p, np.array([x%p for x in XA],dtype=np.int64)]); b=np.concatenate([BB%p, np.array([x%p for x in XB],dtype=np.int64)])
    bad=(a==0)|(b==0)|(a==b)
    binv=np.array([pow(int(x),-1,p) if x else 0 for x in range(p)],dtype=np.int64)
    R.append((np.where(bad,0,(a*binv[b])%p),bad))
with open(OUT,'w') as f:
  for k in range(1,29):
    for kind in (['tab'] if k<=14 else ['tab','spl']):
        T=np.load(f'{TD}/{kind}_{k}.npy')
        sc=np.zeros(len(A),dtype=np.int32); ng=np.zeros(len(A),dtype=np.int32)
        for i,(t,bad) in enumerate(R):
            v=T[i][t]; v=np.where(bad,2,v)
            sc+=(v==1); ng+=(v!=2)
        sel=np.where((sc>=9)&(sc>=0.35*ng))[0]
        hist=np.bincount(sc,minlength=28)[:28]
        f.write(f'# fam {k} {kind} hist {list(hist)} cand {len(sel)}\n')
        for j in sel: f.write(f'{k} {kind} {A[j]}/{B[j]} {sc[j]} {ng[j]}\n')
        f.flush(); print(k,kind,len(sel),flush=True)
