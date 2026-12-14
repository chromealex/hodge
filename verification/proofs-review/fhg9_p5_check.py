# b at p=5 (and p=7,11 for good measure) from chi with eps=(3,2,0) found independently (fhg9_lb_hecke_own_check.py)
# p inert-type: primes P of degree f; Ind char poly = prod over P (x^f - chi(P)).
import cypari2; pari=cypari2.Pari(); pari.allocatemem(10**9)
pari('K=bnfinit(y^4-y^2+1,1); B=idealstar(K,6,2)')
pari('sg(a,k)=Mod(subst(lift(nfbasistoalg(K,a)),y,y^k),K.pol)')
pari('phi(a)=sg(a,1)^3*sg(a,7)^2*sg(a,5)')
pari('chiv(a,m)=my(L=ideallog(K,a,B)); Mod(y,K.pol)^(sum(j=1,#m,m[j]*L[j]))*phi(a)')
for p in (5,7,11,17,19,23,29,31):
    pari(f'D=idealprimedec(K,{p}); Q=1; for(j=1,#D, Q*=(x^(D[j].f)-chiv(bnfisprincipal(K,D[j])[2],[3,2,0])))')
    print(p, p%12, pari('lift(Q)'))
# tensor-product alternative at p=5: E CM by Z[i] (a in {+-2,+-4}), M=Ind psi'^2 roots +-5
for a in (2,4):
    print('H1(E)xM, a=',a,' middle coeff', 250-25*a*a)
