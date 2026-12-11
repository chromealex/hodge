import sys, re
from verify2 import parity_runs
_P={}
def P(K,M):
    if (K,M) not in _P: _P[(K,M)]=(pow(2,K)*pow(3,-K,1<<M))%(1<<M)
    return _P[(K,M)]
def parse(line):
    m=re.match(r'CAND q=(\d+) sigma=(\d+) L=(\d+),(\d+),(\d+) R=(\d+),(\d+),(\d+)',line)
    q,sig,a,b,c,d,e,f=map(int,m.groups())
    if q==2: Ks=[a,d]; Ss=[sig,e]
    elif q==3: Ks=[a,b,d]; Ss=[c,sig,e]
    else: Ks=[a,b,d,e]; Ss=[c,sig,f>>16,f&0xffff]
    return q,Ks,Ss
def check(B,M,lines):
    sols=set(); n=0
    for ln in lines:
        if not ln.startswith('CAND'): continue
        n+=1
        q,Ks,Ss=parse(ln)
        if any(Ks[i]>=Ks[i+1] for i in range(q-1)) or any(Ss[i]>=Ss[i+1] for i in range(q-1)): continue
        if Ks[0]<1 or Ss[0]<1 or Ks[-1]+Ss[-1]>M: continue
        S=[0]+Ss
        X=sum(((1<<S[j])-(1<<S[j+1]))*P(Ks[j],M) for j in range(q))%(1<<M)
        x=(X-1)%(1<<M)
        if x<(1<<B) and x%2==1:
            r=parity_runs(x,M); assert r<=2*q+1,(ln,x,r)
            sols.add(x)
    return sols,n
if __name__=='__main__':
    B,M=int(sys.argv[1]),int(sys.argv[2])
    s,n=check(B,M,open(sys.argv[3]).read().splitlines())
    print("cands",n,"solutions",len(s),sorted(s)[:10])
