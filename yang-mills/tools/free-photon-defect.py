import numpy as np
def S(N):
    s=4*np.sin(np.pi*np.arange(N)/N)**2
    tot=0.0
    for a in range(N):
        A=s[a]+s[:,None,None]+s[None,:,None]+s[None,None,:]
        if a==0: A=A.copy(); A[0,0,0]=1.0
        tot+=np.log(A).sum()
    return tot
f=None
res={}
for N in [4,8,16,32,64]:
    res[N]=S(N)
for N in [4,8,16,32]:
    g=16*res[N]-res[2*N]
    print(N, g, g-30*np.log(N))
