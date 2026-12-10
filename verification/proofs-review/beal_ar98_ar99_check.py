"""Own check of Beal AR98 (unit A/B from two generators of the same prime of norm 89) and AR99-RUN-01
(Cl(F+) trivial, F+ = Q(5^(1/3), zeta11+zeta11^-1), degree 15)."""
import cypari2, sys, time; pari = cypari2.Pari(); pari.allocatemem(10**9, 8*10**9)
pari('f = t^5+t^4-4*t^3-3*t^2+3*t+1')
pari('a=2+10*t-6*t^3-2*t^4; b=-1+2*t^2+2*t^3; c=1-3*t^2+t^4; d=11+25*t-31*t^2-6*t^3+8*t^4; g=-6-13*t+19*t^2+3*t^3-5*t^4')
nA = pari('lift(Mod(a^3+5*b^3+25*c^3-15*a*b*c, f))'); nB = pari('lift(Mod(d^3+5*g^3, f))')
print('N_rel(A) =', nA, ' N_rel(B) =', nB)
print('resultants', pari(f'polresultant({nA}, f)'), pari(f'polresultant({nB}, f)'))
print('residue at X=21,t=55 mod 89:', pari('[subst(f,t,55)%89, (21^3-5)%89, subst(subst(a+b*X+c*X^2,X,21),t,55)%89, subst(subst(d+g*X,X,21),t,55)%89]'))
# global: A/B unit in F+ : build F+ and check norms
P = pari('polcompositum(x^3-5, polsubcyclo(11,5))[1]')
P = pari.polredbest(P)
print('F+ poly', P, 'deg', pari.poldegree(P))
t0 = time.time()
bnf = pari.bnfinit(P, 1)
print('class group (GRH)', bnf[7][0][:2], 'time %.0fs' % (time.time()-t0))
if len(sys.argv) > 1:
    t0 = time.time(); print('bnfcertify', pari.bnfcertify(bnf), 'time %.0fs' % (time.time()-t0))
