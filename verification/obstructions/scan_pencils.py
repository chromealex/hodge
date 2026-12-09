"""Pencils X_t = Fermat + t*m (one monomial m of degree d), fourfolds (n = 6).
For every m: persistent classes |P|, coverage by F, PQ, FS, J (atlas-general), open classes and their
ramification deficit d - n - R(a) (R = best ramification weight of an admissible symmetry group, as in coverage_fs.py).
Usage: python3 scan_pencils.py d [timeout_s]
"""
import sys, os, itertools, time, signal
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "atlas-general"))
from components import Setting
from coverage_f import covered_F
from coverage_j import covered_J
from coverage_pq import covered_PQ
from coverage_fs import covered_FS
from math import gcd, comb
from functools import reduce
d=int(sys.argv[1]); n=6
st=Setting(d,n)
def parts(t,k,mx):
    if k==0:
        if t==0: yield ()
        return
    for x in range(min(t,mx),-1,-1):
        for r in parts(t-x,k-1,x): yield (x,)+r
def maxscore(S,a):
    cols={}
    for i in range(n): cols.setdefault(tuple(m[i] for m in S),[]).append(i)
    classes=[T for T in cols.values() if len(T)>=2]
    base_r=[reduce(gcd,[d]+[m[j] for m in S]) for j in range(n)]
    best=sum(gcd(base_r[j],a[j])-1 for j in range(n))
    opts=[]
    for T in classes:
        subs=[()]
        for r in range(2,len(T)+1):
            for U in itertools.combinations(T,r):
                if len({a[i] for i in U})==r: subs.append(U)
        opts.append(subs)
    for ch in itertools.product(*opts):
        used=set(i for U in ch for i in U)
        sc=sum(gcd(base_r[j],a[j])-1 for j in range(n) if j not in used)
        for U in ch:
            if U:
                r=reduce(gcd,[base_r[i] for i in U]+[a[i] for i in U]); sc+=(r-1)*len(U)+r*comb(len(U),2)
        best=max(best,sc)
    return best
class TO(Exception): pass
def h(*a): raise TO()
signal.signal(signal.SIGALRM,h)
for m in parts(d,6,d-2):
    if sum(1 for x in m if x>0)<2: continue
    S=[m]; t=time.time()
    try:
        signal.alarm(int(sys.argv[2]) if len(sys.argv)>2 else 300)
        Pidx,_=st.P(S)
        if len(Pidx)==0: signal.alarm(0); continue
        cs={'F':covered_F(st,S,Pidx),'PQ':covered_PQ(st,S,Pidx),'FS':covered_FS(st,S,Pidx)}
        u=cs['F']|cs['PQ']|cs['FS']
        J=covered_J(st,S,Pidx); u2=u|J
        signal.alarm(0)
    except TO:
        print(d,''.join(map(str,m)) if d<10 else m,'TIMEOUT',flush=True); continue
    P=[tuple(int(x) for x in st.C[i]) for i in Pidx]
    op=[a for a,c in zip(P,u2) if not c]
    from collections import Counter
    defs=Counter(d-n-maxscore(S,a) for a in op)
    print(d,m,'|P|',len(Pidx),'F',int(cs['F'].sum()),'PQ',int(cs['PQ'].sum()),'FS',int(cs['FS'].sum()),'J',int(J.sum()),'covered',int(u2.sum()),'open',len(op),'deficit(d-n-R) of open:',dict(defs),'%.0fs'%(time.time()-t),flush=True)
