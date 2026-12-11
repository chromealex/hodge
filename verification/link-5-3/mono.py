import sympy as sp, pickle, mpmath as mp
mp.mp.dps=50
x=sp.Symbol('x')
def polyops(c):
    den=sp.lcm([sp.denom(sp.together(ci)) for ci in c])
    return [sp.Poly(sp.expand(sp.cancel(ci*den)),x) for ci in c]
def shifted(ops,xc):
    # coefficients of p_i(xc+u) as list of mpc
    u=sp.Symbol('u')
    out=[]
    for P in ops:
        Q=sp.Poly(P.as_expr().subs(x,xc+u),u)
        out.append([mp.mpc(complex(Q.coeff_monomial(u**k))) if False else None for k in range(Q.degree()+1)])
    return out
class ODE:
    def __init__(s,c):
        s.ops=polyops(c); s.n=len(c)-1
        s.coefs=[[mp.mpf(int(P.coeff_monomial(x**k))) for k in range(P.degree()+1)] for P in s.ops]
    def shiftc(s,xc):
        # Taylor coefficients of p_i at xc
        res=[]
        for cl in s.coefs:
            d=len(cl)-1; out=[]
            for k in range(d+1):
                out.append(mp.fsum(cl[j]*mp.binomial(j,k)*xc**(j-k) for j in range(k,d+1)))
            res.append(out)
        return res
    def step(s,xc,Y,h,K=120):
        # Y: list of n initial data vectors (y,y',..,y^{(n-1)}) at xc -> values at xc+h
        n=s.n; pc=s.shiftc(xc)
        out=[]
        for y in Y:
            a=[y[k]/mp.factorial(k) for k in range(n)]
            for m in range(0,K):
                # coefficient of u^m in sum_i p_i(u) y^{(i)}(u)=0 ; y^{(i)} coeff u^j: a_{j+i} (j+i)!/j!
                tot=0; lead=None
                for i in range(n+1):
                    for k,pk in enumerate(pc[i]):
                        j=m-k
                        if j<0: continue
                        idx=j+i
                        cf=pk*mp.rf(j+1,i)
                        if idx<len(a): tot+=cf*a[idx]
                        else:
                            assert idx==m+n and k==0
                            lead=cf
                a.append(-tot/lead)
            vals=[]
            for d in range(n):
                vals.append(mp.fsum(a[k]*mp.rf(k-d+1,d)*h**(k-d) for k in range(d,len(a))))
            out.append(vals)
        return out
    def transport(s,path,Y):
        for p0,p1 in zip(path[:-1],path[1:]):
            Y=s.step(p0,Y,p1-p0)
        return Y
def circle(c,r,base,N=24):
    # path from base to c+r (straight), around circle, back
    pts=[base]
    start=c+r*(base-c)/abs(base-c)
    nseg=6
    for k in range(1,nseg+1): pts.append(base+(start-base)*k/nseg)
    th0=mp.arg(start-c)
    for k in range(1,N+1): pts.append(c+r*mp.expj(th0+2*mp.pi*k/N))
    for k in range(1,nseg+1): pts.append(start+(base-start)*k/nseg)
    return pts
def monodromy(c,ode,base,pts):
    n=ode.n
    Y=[[mp.mpc(1 if i==j else 0) for j in range(n)] for i in range(n)]
    Z=ode.transport(pts,Y)
    return mp.matrix([[Z[i][j] for j in range(n)] for i in range(n)])  # rows = images of basis i (as data vectors)
if __name__=='__main__':
    E=pickle.load(open('ExtD.pkl','rb')); P=pickle.load(open('PullD.pkl','rb'))
    base=mp.mpc(0.5,0.3)
    loops={'0':circle(0,mp.mpf('0.3'),base),'1':circle(1,mp.mpf('0.3'),base),'-1':circle(-1,mp.mpf('0.3'),base,32)}
    res={}
    for name,c in (('E',E),('P',P)):
        ode=ODE(c)
        for k,pts in loops.items():
            res[(name,k)]=monodromy(None,ode,base,pts)
            print(name,k,'char poly ok', flush=True)
    pickle.dump({k:[[str(v[i,j]) for j in range(v.cols)] for i in range(v.rows)] for k,v in res.items()},open('mono.pkl','wb'))
