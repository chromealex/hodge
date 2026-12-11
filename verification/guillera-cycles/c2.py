import sys; sys.path.insert(0,'/home/user/work'); from eta import *
from fractions import Fraction as Fr
mp.mp.dps=40
def report(name,t,r,mu=1):
    e=[t[j]*mu**(2-j)/t[2] for j in range(5)]
    print(name,'eta3/eta2=',mp.nstr(e[3],25),' eta4/eta2=',mp.nstr(e[4],25))
    for j in (3,4):
        print('   pslq', j, mp.identify(mp.re(e[j])) , mp.nstr(mp.im(e[j]),5))
    c=r[2]+r[3]*e[3]+r[4]*e[4]
    print('   c2/eta2 =',mp.nstr(c,25), ' relative to r2:', mp.nstr(c/r[2],10))
which=sys.argv[1]
if which=='53':
    r=[mp.mpf(Fr(*x).numerator)/Fr(*x).denominator for x in [(2154998459,118314718986240),(6712989239,3943823966208),(62240218115,1478933987328),(194471215475,492977995776),(75592860625,61622249472)]]
    w0=(mp.mpf(3)/5)**6; l=kernel(w0,1); t=eta(mp.mpf(10),1,l); report('5/3',t,r)
if which=='g1':
    r=[mp.mpf(a)/b for a,b in [(1585885829,86894467200000),(4968629033,3620602800000),(3735979237,135772605000),(1213439302,5657191875),(3561699584,5657191875)]]
    w0=-(mp.mpf(3)/4)**6; l=kernel(w0,-1); print('kernel',l)
    lam0=8*mp.exp(1j*mp.pi/6); t=eta(lam0,-1,l); report('G1',t,r,mu=8/lam0)
if which=='g2':
    s5=mp.sqrt(5)
    r=[mp.mpf(7639655082697)/419336168221393920, mp.mpf(71453247488311)/17472340342558080*s5, mp.mpf(9836681495077)/8089046454888, mp.mpf(27862284410102)/1011130806861*s5, mp.mpf(119837965817600)/112347867429]
    w0=-mp.mpf(1)/80**3; l=kernel(w0,-1); print('kernel',l)
    lam0=24*s5*mp.exp(1j*mp.pi/6); t=eta(lam0,-1,l); report('G2',t,r,mu=24*s5/lam0)
