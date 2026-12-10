"""Residue of the tame derivative D_q of the CM theta element Theta_q (Jaswal 2612.00903 §7) for E34,
computed EXACTLY via Lagrange resolvents:
  R_t = sum_k zeta^{t k} thetahat_{g^k},  c = R_1^p in K(zeta_p),  D^ = R/(zeta-1) mod (zeta-1),
  resid(D^)^p = -delta_1/p  mod frak p,  where c = sum_i delta_i (zeta-1)^i.
Usage: python3 dtheta.py p q   (prints JSON)"""
import sys, json, mpmath as mp
from math import gcd
from fractions import Fraction as Fr
import os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from fact import leg, sqrtm1, setup, cq, sign
import sympy

def primroot(q):
    fs=sympy.factorint(q-1)
    g=2
    while any(pow(g,(q-1)//r,q)==1 for r in fs): g+=1
    return g

def thetas_mp(q,B,D):
    mp.mp.dps=D+15
    M=17*q; M2=M*M
    K=int(M*mp.sqrt((D+12)*mp.log(10)/mp.pi))+3
    x=mp.exp(2j*mp.pi*mp.mpc(B,1)/(2*M2))   # e^{2 pi i tau}
    x2=x*x
    th=[mp.mpc(0)]*q
    t=mp.mpc(1)      # x^{k^2}, k=0
    step=x           # x^{2k+1}
    leg17=[leg(r,17) for r in range(17)]
    for k in range(1,K+1):
        t=t*step; step=step*x2     # t = x^{k^2}
        s=leg17[k%17]
        if s: th[k%q]+=s*t
    # theta_a = sum over k in Z, k = +-a  -> 2*(th[a]+th[q-a])
    return {a:2*(th[a]+th[q-a]) for a in range(1,q)}

def gauss_round(z,tol):
    re=mp.nint(z.real); im=mp.nint(z.imag)
    err=max(abs(z.real-re),abs(z.imag-im))
    return (int(re),int(im)),err

def run(p,q,D=None,flip=False):
    assert q%4==1 and ((q-1)//2)%p==0
    b0=sqrtm1(q); g=primroot(q); n=(q-1)//2
    if flip: b0=q-b0
    B=setup(q,b0)
    if D is None: D=int(p*(mp.log10(34*q)+0.5*mp.log10(40*q))+40)
    th=thetas_mp(q,B,D)
    varpi=mp.gamma(0.25)**2/(2*mp.sqrt(2*mp.pi))
    Pi=mp.sqrt(varpi/mp.pi)
    sq=mp.sqrt(mp.mpc(-1,-4))      # sqrt(-alpha_m), alpha_m=1+4i, principal branch
    reps=[pow(g,k,q) for k in range(n)]
    hat=[th[a]/(Pi*sq) for a in reps]          # thetahat_{g^k}
    aug=abs(mp.fsum(hat))
    zeta=mp.exp(2j*mp.pi/p)
    S=34*q
    cs=[]
    for t in range(1,p):
        R=mp.fsum(hat[k]*zeta**((t*k)%p) for k in range(n))
        cs.append((S*R)**p)
    # solve c_t = sum_e gamma_e zeta^{t e}, e=0..p-2
    A=mp.matrix(p-1,p-1)
    for i in range(p-1):
        for e in range(p-1): A[i,e]=zeta**(((i+1)*e)%p)
    gam=mp.lu_solve(A,mp.matrix(cs))
    G=[];err=0
    for e in range(p-1):
        z,er=gauss_round(gam[e],0); G.append(z); err=max(err,er)
    # G = (34q)^p * gamma, Gaussian integers. Expand in pi=zeta-1: (1+pi)^e
    from math import comb
    delta=[(0,0)]*(p-1)
    for e,(re,im) in enumerate(G):
        for i in range(e+1):
            c=comb(e,i); d=delta[i]; delta[i]=(d[0]+c*re,d[1]+c*im)
    Sp=S**p
    # valuations checks: delta_0 = 0 mod p^2, delta_i = 0 mod p (i>=2), all scaled by Sp (prime to p)
    chk0=(delta[0][0]%(p*p)==0 and delta[0][1]%(p*p)==0)
    chki=all(d[0]%p==0 and d[1]%p==0 for d in delta[1:])
    d1=delta[1]; assert d1[0]%p==0 and d1[1]%p==0, 'delta1'
    # residue of D^ at frak p: x^p = -delta_1/(p*Sp) mod frak p
    num=(-d1[0]//p, -d1[1]//p)   # Gaussian integer
    # alpha_lambda: primary generator of lambda=(q,i-b0): x+b0*y=0 mod q
    al=None
    for xx in range(-int(q**.5)-1,int(q**.5)+2):
        for yy in range(-int(q**.5)-1,int(q**.5)+2):
            if xx*xx+yy*yy==q and (xx+b0*yy)%q==0 and xx%2==1 and yy%2==0 and (xx+yy)%4==1: al=(xx,yy)
    psil=(leg(34,q)*al[0],leg(34,q)*al[1])   # psi_34(lambda) = (34/q) alpha_lambda
    out={'p':p,'q':q,'b':b0,'g':g,'B':B,'D':D,'aug':float(aug),'roundErr':float(err),'val0':chk0,'vali':chki,
         'num':num,'Sp_mod':None,'psil':psil}
    # residues in O_K/p
    res={}
    if p%4==1:
        r=sqrtm1(p)
        for lab,rr in (('P',r),('Pbar',p-r)):
            ev=lambda z: (z[0]+rr*z[1])%p
            x=ev(num)*pow(Sp%p,-1,p)%p           # x^p = x in F_p
            den=(ev(psil)-1)%p
            res[lab]={'r':rr,'Dhat':x,'V':x*pow(den,-1,p)%p if den else None}
    else:
        # F_{p^2}=F_p[i]; residue y with y^p = num/Sp ; y = (num/Sp)^p = conj(num/Sp)
        inv=pow(Sp%p,-1,p)
        y=((num[0]*inv)%p,(-num[1]*inv)%p)
        den=((psil[0]-1)%p,psil[1]%p)
        # V = y/den in F_p[i]
        nd=(den[0]*den[0]+den[1]*den[1])%p
        ndi=pow(nd,-1,p) if nd else None
        V=None
        if ndi is not None:
            V=((y[0]*den[0]+y[1]*den[1])*ndi%p,(y[1]*den[0]-y[0]*den[1])*ndi%p)
        res['P']={'Dhat':y,'V':V}
    out['res']=res
    # quaternion sum S_q mod p (Jaswal 8.1), integer logs
    c=cq(q,b0)
    ind={pow(g,k,q):k for k in range(q-1)}
    Sq=sum(ind[h]**2*c[h] for h in range(1,q))
    out['Sq_modp']=Sq%p
    N=q+1
    for xx in range(q):
        N+=leg(xx**3-1156*xx,q)
    out['N']=N
    return out

if __name__=='__main__':
    p,q=int(sys.argv[1]),int(sys.argv[2])
    print(json.dumps(run(p,q)))
