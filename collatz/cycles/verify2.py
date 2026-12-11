import sys
def parity_runs(x, M):
    runs=0; prev=None
    for _ in range(M):
        b=x&1
        if b!=prev: runs+=1; prev=b
        x = (3*x+1)//2 if b else x//2
    return runs
def residue(k,s,M):
    P = (pow(2,k)*pow(3,-k,1<<M)) % (1<<M)
    return ((1 - (1<<s))*P - 1) % (1<<M)
def check(B,M,lines):
    sols=set()
    for ln in lines:
        if ln.startswith('CAND'):
            _,k,s=ln.split(); k=int(k); s=int(s)
            x=residue(k,s,M)
            if x < (1<<B) and x%2==1:
                r=parity_runs(x,M); assert r<=3,(k,s,x,r)
                sols.add(x)
    return sols
if __name__=='__main__':
    B,M=int(sys.argv[1]),int(sys.argv[2])
    print(sorted(check(B,M,open(sys.argv[3]).read().splitlines())))
