# Basic invariants of C_(D,j): 1+3Y^2 = 4 eps^(-3j) N(eps)^j U^11 over E=Q(X), X^3=D  (quotient of T_(D,j), AR85-style)
# usage: basics.py D j u,v,w   (a known rational point z=u+vX+wX^2 of T_(D,j))
import sys, cypari2
pari=cypari2.Pari(); pari.allocatemem(2*10**9)
D,j=int(sys.argv[1]),int(sys.argv[2]); z=[int(c) for c in sys.argv[3].split(',')]
P=pari('x^3-%d'%D)
bnf=pari.bnfinit(P,1); eps=pari.lift(pari('(b)->b.fu')(bnf)[0]); Ne=int(pari.norm(pari.Mod(eps,P)))
print("eps",eps,"N(eps)",Ne)
e=pari.Mod(eps,P); Zz=pari.Mod(pari('%d+%d*x+%d*x^2'%tuple(z)),P)
W=e**j*Zz**11; Wl=pari.Vecrev(pari.lift(W),3); print("W=eps^j z^11 coeffs",Wl)
assert Wl[0]==0
b,c=Wl[1],Wl[2]; X=pari.Mod(pari('x'),P)
Y=(b-c*X)/(b+c*X)
Nz=pari.norm(Zz); U=Nz/(e*Zz**3)   # AR85: U=N(z)/(eps z^3)  (valid for j with t=eps*U convention); verify equation below
for kappa_exp in range(-15,16):
    lhs=1+3*Y**2; rhs=4*e**kappa_exp*U**11
    if lhs==rhs: print("CURVE: 1+3Y^2 = 4*eps^(%d)*U^11 ; point U=%s Y=%s"%(kappa_exp,pari.lift(U),pari.lift(Y)))
for sgn in (1,-1):
  for kappa_exp in range(-15,16):
    if 1+3*Y**2==4*sgn*e**kappa_exp*U**11: print("found",sgn,kappa_exp)
