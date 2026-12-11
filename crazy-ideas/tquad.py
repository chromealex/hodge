# Crazy idea 1: at Hodge points the mirror coordinate tau = t(z0) is a quadratic irrationality (CY analogue of CM tau)
import mpmath as mp
mp.mp.dps=80
from fractions import Fraction as F
def series(spec,z,N):
    # spec: list of (c,s): a(n)=prod Gamma(c n+1)^s
    w0=mp.mpf(0); w1=mp.mpf(0); a=mp.mpf(1); zn=mp.mpf(1)
    H={}  # harmonic numbers cache
    def Hm(m):
        return mp.harmonic(m)
    for n in range(N):
        if n>0:
            a=mp.mpf(1)
            for c,s in spec: a*=mp.factorial(c*n)**s
        d=sum(s*c*Hm(c*n) for c,s in spec)
        w0+=a*zn; w1+=a*d*zn; zn*=z
    return w0,w1
def test(name,spec,z,N):
    z=mp.mpf(z.numerator)/z.denominator
    w0,w1=series(spec,z,N)
    L=mp.log(abs(z))+w1/w0           # log|q|
    imt=-L/(2*mp.pi)                  # Im tau with no rational rescaling
    print(name, 'Im t =',mp.nstr(imt,25))
    found=False
    for d in [1,2,3,5,6,7,10,11,13,14,15,19,21,22,30,33,35,37,43,51,58,67,163,193]:
        vec=[imt, mp.sqrt(d), mp.log(2)/(2*mp.pi), mp.log(3)/(2*mp.pi), mp.log(5)/(2*mp.pi)]
        r=mp.pslq(vec,maxcoeff=10**6,maxsteps=10**6)
        if r and r[0]!=0 and r[1]!=0:
            print('   d=%d relation'%d, r); found=True
    if not found: print('   no quadratic relation (coeffs<=1e6, 80 digits)')
# control: K3 Clausen family sum C(2n,n)^3 z^n, Ramanujan 42n+5 point z=1/4096 (CM tau)
test('K3 control C(2n,n)^3 z=1/4096',[(2,3),(1,-6)],F(1,4096),700)
test('K3 control C(2n,n)^3 z=1/64? (outside?)',[(2,3),(1,-6)],F(-1,512),900)
# Dwork sextic invariant block V, psi=5/3: z=(6psi)^-6 = 1e-6
test('Dwork V psi=5/3',[(6,1),(1,-6)],F(1,10**6),200)
test('Dwork V psi=2 (control)',[(6,1),(1,-6)],F(1,12**6),200)
# Guillera 1/pi^2: sum (-1)^n C(2n,n)^5 (20n^2+8n+1)/2^(12n)=8/pi^2 -> z=-1/4096
test('Guillera C(2n,n)^5 z=-1/4096',[(2,5),(1,-10)],F(-1,4096),800)
test('C(2n,n)^5 z=-1/3000 (control)',[(2,5),(1,-10)],F(-1,3000),1200)
