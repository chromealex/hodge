# Period ratio tau(s*) at the fixed point s*=1/sqrt(c) of each Zagier block; recognise CM field.
import mpmath as mp
from blocks import BLOCKS
mp.mp.dps=50
def rhs(abc):
    a,b,c=abc
    # theta^2 y - s(a th^2 + a th + b) y + c s^2 (th+1)^2 y = 0, th = s d/ds
    # write in y'' form: th^2 = s^2 D^2 + s D ; (th+1)^2 = th^2+2th+1
    def f(s,Y):
        y,yp=Y
        A2=s*s*(1-a*s+c*s*s); A1=s*(1-a*s+c*s*s)-a*s*s+2*c*s**3  # coefficient of y'' and y'
        # th^2 -> s^2 y''+ s y'; -s a th^2 -> -a s(s^2y''+sy'); -s a th -> -a s^2 y'; +c s^2(th^2+2th+1)
        A2=s*s - a*s**3 + c*s**4
        A1=s - a*s*s - a*s*s + c*s**3 + 2*c*s**3
        A0=-b*s + c*s*s
        return [yp, -(A1*yp+A0*y)/A2]
    return f
def taylor_step(f,s,Y,h,n=30):
    # RK4 with small steps (adequate at 50 digits with many steps)
    k1=f(s,Y); Y2=[Y[i]+h/2*k1[i] for i in range(2)]
    k2=f(s+h/2,Y2); Y3=[Y[i]+h/2*k2[i] for i in range(2)]
    k3=f(s+h/2,Y3); Y4=[Y[i]+h*k3[i] for i in range(2)]
    k4=f(s+h,Y4)
    return [Y[i]+h/6*(k1[i]+2*k2[i]+2*k3[i]+k4[i]) for i in range(2)]
def frob(abc,s0,N=400):
    a,b,c=abc
    # y0 = sum u_n s^n, y1 = y0 log s + sum v_n s^n ; recurrence with eps-derivative
    u=[mp.mpf(1)]; v=[mp.mpf(0)]
    def P0(x): return x*x
    def P1(x): return a*x*x+a*x+b
    def P2(x): return c*(x+1)**2
    for n in range(1,N):
        un=(P1(n-1)*u[n-1]-(P2(n-2)*u[n-2] if n>=2 else 0))/P0(n)
        # derivative wrt eps at eps=0: d/de [P0(n+e) u_n(e)] = ...
        dn=(P1(n-1)*v[n-1]+(2*a*(n-1)+a)*u[n-1] - ((P2(n-2)*v[n-2]+2*c*(n-1)*u[n-2]) if n>=2 else 0) - 2*n*un)/P0(n)
        u.append(un); v.append(dn)
    y0=sum(u[n]*s0**n for n in range(N)); y0p=sum(n*u[n]*s0**(n-1) for n in range(1,N))
    w=sum(v[n]*s0**n for n in range(N)); wp=sum(n*v[n]*s0**(n-1) for n in range(1,N))
    y1=y0*mp.log(s0)+w; y1p=y0p*mp.log(s0)+y0/s0+wp
    return [y0,y0p],[y1,y1p]
for X,abc in BLOCKS.items():
    a,b,c=abc
    roots=[r for r in mp.polyroots([c,-a,1]) ] if c else []
    rad=min(abs(1/r) for r in mp.polyroots([1,-a,c])) if a or c else 0.25
    sstar=1/mp.sqrt(mp.mpc(c))  # swap fixed point
    s0=mp.mpf(rad)/4
    Y0,Y1=frob(abc,s0)
    f=rhs(abc)
    # path: from s0 go along ray to |s*| direction via arc avoiding singular points: straight segment in two pieces through a point off-axis
    sing=[1/r for r in mp.polyroots([1,-a,c])]
    mid=(s0+sstar)/2 + mp.mpc(0,1)*abs(sstar)*0.3*mp.sign(mp.im(sstar)+1e-30)
    path=[s0,mid,sstar]
    for A,B in zip(path,path[1:]):
        M=4000; h=(B-A)/M; s=A
        for k in range(M):
            Y0=taylor_step(f,s,Y0,h); Y1=taylor_step(f,s,Y1,h); s+=h
    tau=Y1[0]/Y0[0]/(2j*mp.pi)
    # find integer quadratic A tau^2 + B tau + C = 0
    re,im=mp.re(tau),mp.im(tau)
    poly=mp.findpoly(tau.real, 1) 
    pr=mp.pslq([tau.real**0, tau.real, tau.real**2 + tau.imag**2], maxcoeff=10**6, maxsteps=10**6)
    disc=None
    if pr: 
        C0,B0,A0=pr  # A|tau|^2 + B Re tau + C =0 ; and quadratic: A tau^2 + B tau + C with disc B^2-4AC
        disc=B0*B0-4*A0*C0
    print(X, 'tau=',mp.nstr(tau,15),' relation',pr,' disc',disc)
