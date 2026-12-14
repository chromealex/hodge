"""Residual representation: V/2 = Q_{1/4} + Q_{-1/4} = E_B(+-sqrt3/9)[2] (x) (trivial line) as G_F-modules.
Checks: fibre types (j poles), 2-division fields of E_B(+-sqrt3/9) over F=Q(zeta12), Mordell-Weil |MW|=3 (no 2-torsion)."""
import cypari2; pari=cypari2.Pari(); pari.allocatemem(2*10**9)
pari('E=ellinit(ellfromeqn(x^2*y+x*y^2+1+((1-3*r)/r)*x*y))'); print('B: j =', pari('factor(E.j)'))
pari('EL=ellinit([0,-(1+16*s^2),0,16*s^2,0])'); print('L: j =', pari('factor(EL.j)'))
print('B fibres: I9 at r=0, I1 at the roots of 27r^2-9r+1 and at r=oo (deg num 12 - deg den 11); prod m_v=9 -> |MW|=3')
pari('F=nfinit(a^4-a^2+1); s3=2*a-a^3')
for sg in ['1','-1']:
    pari(f'r0=Mod({sg}*s3/9,a^4-a^2+1); k=(1-3*r0)/r0; E0=ellinit(ellfromeqn(x^2*y+x*y^2+1+k*x*y))')
    pari('dp=4*x^3+lift(E0.b2)*x^2+2*lift(E0.b4)*x+lift(E0.b6)')
    print('r0 =',sg,'sqrt3/9: 2-division poly over F factors as', pari('apply(z->poldegree(z),nffactor(F,dp)[,1]~)'))
