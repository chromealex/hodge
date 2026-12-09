import sys, re, numpy as np, random
p=1801
def load(fn):
    L={}
    for line in open(fn):
        m=re.match(r'chk\(matrix\(ideal\(([^)]*)\),4,6\),"(\d+) ',line)
        if m: L[int(m.group(2))]=np.array([int(x) for x in m.group(1).split(',')],dtype=np.int64).reshape(4,6)
    return L
Ls=load(sys.argv[1]); hits=[int(l.split()[1]) for l in open(sys.argv[2])]
random.seed(5)
a=np.arange(p,dtype=np.int64)
def cnt(B,c,plane):
    # points of curve f=0 on plane spanned by 3 vectors in Lambda: affine chart pieces of P^2
    V=(plane@B)%p   # 3x6
    tot=0
    # P^2 points: (1,s,t), (0,1,t), (0,0,1)
    S,T=np.meshgrid(a,a,indexing='ij'); S=S.ravel(); T=T.ravel()
    def ev(X):  # X: N x 6
        s=np.zeros(len(X),dtype=np.int64); pr=np.ones(len(X),dtype=np.int64)
        for i in range(6):
            x=X[:,i]%p; x2=x*x%p; x6=x2*x2%p*x2%p; s=(s+x6)%p; pr=pr*x%p
        return (s-c*pr)%p
    X=(V[0][None,:]+S[:,None]*V[1][None,:]+T[:,None]*V[2][None,:])%p; tot+=np.sum(ev(X)==0)
    X=(V[1][None,:]+a[:,None]*V[2][None,:])%p; tot+=np.sum(ev(X)==0)
    tot+=int(ev(V[2][None,:]%p)[0]==0)
    return tot
for h in hits:
    B=Ls[h]; plane=np.array([[random.randrange(p) for _ in range(4)] for _ in range(3)],dtype=np.int64)
    r=[cnt(B,(6*pn*pow(pd,-1,p))%p,plane) for pn,pd in [(5,3),(4,3),(7,5)]]
    print(h,r, '<<<' if r[0]<600 and min(r[1:])>600 else '')
