import sympy as sp, pickle, sys
x=sp.Symbol('x')
p=(1<<61)-1
inv=lambda a: pow(a%p,p-2,p)
def polyop(c):
    den=sp.lcm([sp.denom(sp.together(ci)) for ci in c])
    return [[(m[0],int(cf)%p) for m,cf in sp.Poly(sp.expand(sp.cancel(ci*den)),x).terms()] for ci in c]
def ff(m,i):
    f=1
    for t in range(i): f*=(m-t)
    return f
def nullspace_mod(rows,ncols):
    rows=[r[:] for r in rows]; piv=[]; r=0
    for c in range(ncols):
        pr=None
        for i in range(r,len(rows)):
            if rows[i][c]%p: pr=i;break
        if pr is None: continue
        rows[r],rows[pr]=rows[pr],rows[r]
        iv=inv(rows[r][c]); rows[r]=[v*iv%p for v in rows[r]]
        for i in range(len(rows)):
            if i!=r and rows[i][c]:
                f=rows[i][c]; rows[i]=[(a-f*b)%p for a,b in zip(rows[i],rows[r])]
        piv.append(c); r+=1
        if r==len(rows): break
    free=[c for c in range(ncols) if c not in piv]
    basis=[]
    for fc in free:
        v=[0]*ncols; v[fc]=1
        for i,pc in enumerate(piv): v[pc]=(-rows[i][fc])%p
        basis.append(v)
    return basis
E=pickle.load(open('ExtD.pkl','rb'))
NT=int(sys.argv[1]) if len(sys.argv)>1 else 320
# w0 series mod p: solve recursively via nullspace on truncated system
ops=polyop(E); lo=-1; n=NT+12
s=max(i-min(d for d,_ in pol) for i,pol in enumerate(ops))
cols=[]
for k in range(n):
    m=lo+k; out={}
    for i,pol in enumerate(ops):
        f=ff(m,i)%p
        if f==0: continue
        for d,cf in pol: out[m-i+d]=(out.get(m-i+d,0)+cf*f)%p
    cols.append(out)
emin=min(min(c) for c in cols if c); emax=lo+n-1-s
rows=[[cols[k].get(e,0) for k in range(n)] for e in range(emin,emax+1)]
ns=nullspace_mod(rows,n); assert len(ns)==1, len(ns)
w=ns[0]; c2=inv(w[2]); w=[a*c2%p for a in w]   # w[k] coeff x^{k-1}
# g0
A=[1]
for m in range(NT+5):
    num=1
    for j in range(1,6): num=num*(j+6*m)%p
    A.append(A[-1]*num%p*inv(pow(6*(m+1),5,p))%p)
from math import comb
g=[0]*(NT+5)
for m in range(NT+5):
    for k in range(m,NT+5):
        cb = comb(2*m+(k-m)-1,k-m) if m>0 else (1 if k==0 else 0)
        g[k]=(g[k]+A[m]*pow(-4,m,p)*cb)%p
gd=[g]
for i in range(4): gd.append([gd[-1][k+1]*(k+1)%p for k in range(len(gd[-1])-1)])
pickle.dump((w,gd),open('series_p.pkl','wb'))
def tryit(a_,b_,c_,deg):
    den=sp.Poly(sp.expand(x**a_*(1-x)**b_*(1+x)**c_),x)
    dc=[int(den.coeff_monomial(x**k))%p for k in range(den.degree()+1)]
    dw=[0]*(len(w)+len(dc))
    for i,cc in enumerate(dc):
        for k,wk in enumerate(w): dw[k+i]=(dw[k+i]+cc*wk)%p
    nun=5*(deg+1)+1
    neq=nun+30
    if neq>NT-5: return None
    rows=[]
    for e in range(-1,neq-1):
        row=[]
        for i in range(5):
            for d in range(deg+1):
                k=e-d
                row.append(gd[i][k] if 0<=k<len(gd[i]) else 0)
        row.append((-dw[e+1])%p)
        rows.append(row)
    return nullspace_mod(rows,nun)
for (a_,b_,c_) in [(6,6,6),(8,8,8),(10,10,10)]:
    for deg in (20,30,40,50):
        r=tryit(a_,b_,c_,deg)
        if r is None: continue
        print(a_,b_,c_,deg,len(r),flush=True)
        if r:
            pickle.dump((a_,b_,c_,deg,r),open('Rp.pkl','wb')); sys.exit()
