# Independent reviewer check of AR88 (h_K=1), AR96/99 (Cl(F+)=0 for degree-15 F+),
# AR98 (unit A/B, norms -89), AR97/AR91 local unit coefficients, epsilon not 11th power at 11.
import cypari2, time
pari = cypari2.Pari(); pari.allocatemem(2*10**9)
P = lambda s: pari(s)
t0=time.time()
# AR88: K = Q(5^(1/3), zeta3)
K = P('bnfinit(polredbest(polcompositum(x^3-5, x^2+x+1)[1]),1)')
print('h_K', K.bnf_get_no(), 'certify', P('bnfcertify')(K) if False else pari('bnfcertify')(K))
E = P('bnfinit(x^3-5,1)'); print('h_E', E.bnf_get_no(), pari('bnfcertify')(E))
# F+ degree 15
f15 = P('polcompositum(x^3-5, x^5+x^4-4*x^3-3*x^2+3*x+1)[1]')
f15r = pari('polredbest')(f15)
nf15 = pari('nfinit')(f15r)
print('deg', pari('poldegree')(f15r), 'disc', nf15.nf_get_disc() if hasattr(nf15,'nf_get_disc') else pari('nfinit')(f15r)[2], 'expected', -675**5*11**12)
B15 = pari('bnfinit')(f15r,1)
print('Cl(F+) cyc', pari('(b)->b.cyc')(B15), 'sign', pari('(b)->b.sign')(B15))
t1=time.time(); print('certify15', pari('bnfcertify')(B15), round(time.time()-t1,1),'s')
# (degree-30 F0 class group not computed: >50 min in cloud; AR97/98 + Cl(F+)=0 suffice)
# AR98 unit A/B
pari('f5=t^5+t^4-4*t^3-3*t^2+3*t+1')
pari('a=2+10*t-6*t^3-2*t^4; b=-1+2*t^2+2*t^3; c=1-3*t^2+t^4; d=11+25*t-31*t^2-6*t^3+8*t^4; g=-6-13*t+19*t^2+3*t^3-5*t^4')
nA = pari('lift(Mod(a^3+5*b^3+25*c^3-15*a*b*c, f5))'); nB = pari('lift(Mod(d^3+5*g^3, f5))')
print('NA', nA, 'res', pari('polresultant')(nA, pari('f5')))
print('NB', nB, 'res', pari('polresultant')(nB, pari('f5')))
print('mod89', pari('[subst(f5,t,55)%89, (21^3-5)%89, subst(subst(a+b*x+c*x^2,x,21),t,55)%89, subst(subst(d+g*x,x,21),t,55)%89]'))
# check A/B unit in F+ directly: build nf for F+ via rnf
pari('L=nfinit(polcompositum(x^3-5, f5)[1])')
print('time', round(time.time()-t0,1))
# epsilon at 11-adic degree-one root
r = 47; eps = (1-4*r+2*r*r)%121; print('eps mod121', eps, 'eps^10', pow(eps,10,121), 'r^3-5 mod121', (r**3-5)%121)
