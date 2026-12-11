import pickle, sympy as sp
x=sp.Symbol('x')
E=pickle.load(open('ExtD.pkl','rb')); P=pickle.load(open('PullD.pkl','rb')); R=pickle.load(open('Rexact.pkl','rb'))
def compose(A,B):
    out=[sp.Integer(0)]*(len(A)+len(B)-1)
    for i,a in enumerate(A):
        if a==0: continue
        for j,b in enumerate(B):
            for k in range(i+1):
                out[i-k+j]+=a*sp.binomial(i,k)*sp.diff(b,x,k)
    return [sp.cancel(o) for o in out]
def rrem(A,B):
    A=A[:]; m=len(B)-1; lb=B[-1]
    while len(A)-1>=m:
        top=A[-1]
        if top!=0:
            q=[sp.Integer(0)]*(len(A)-1-m)+[sp.cancel(top/lb)]
            QB=compose(q,B)
            A=[sp.cancel(a-(QB[i] if i<len(QB) else 0)) for i,a in enumerate(A)]
        A=A[:-1]
    return A
C=compose(E,R)
rem=rrem(C,P)
print('order of E∘R:',len(C)-1)
print('remainder:',[sp.simplify(r) for r in rem])
