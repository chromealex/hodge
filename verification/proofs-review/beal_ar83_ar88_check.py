"""Quick own checks: AR88 h(Q(5^(1/3), sqrt(-3))) = 1 (bnfcertify); AR83 projective orders of Frob_7, Frob_23 on
E*[11] (E*: y^2=x^3-30x+65), and conductor/irreducibility data used for the GL2(F11) claim."""
import cypari2; pari = cypari2.Pari(); pari.allocatemem(10**9)
print('AR88 sextic field:', pari('my(K=bnfinit(polcompositum(x^3-5,x^2+3)[1],1)); [K.no, bnfcertify(K)]'))
print('AR83:', pari('''my(E=ellinit([0,0,0,-30,65]), res=List());
foreach([7,23], l, my(a=ellap(E,l), M=[0,-l;1,a]*Mod(1,11), o=1, P=M); while(!(P==P[1,1]*matid(2) && P[1,2]==0), P=P*M; o++); listput(res,[l,a,o]));
[ellglobalred(E)[1], Vec(res)]'''))
