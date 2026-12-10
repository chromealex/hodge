# PROOF-AR98 — Explicit mixed unit and full even local rank

## Scope and theorem
Continue AR89–97, retaining their hypotheses and notation. Put E=Q(X), X^3=5, F0=E(mu11), F+=E(t), t=zeta11+zeta11^(-1), and c(j)=dim Cl(F0)[11]_(chi^j), e=c(2)+c(4)+c(6)+c(8). We prove c(1-j)<=c(j) for j=2,4,6,8. In particular H=c(6)+c(7)+c(8)+c(9)<=e, n=sum c(j)<=2e, and the AR92 Jacobian rank bound becomes r<=7+2e. A certified upper bound e<=3 now suffices for AR95. If e=0 then all 11-class components of F0 vanish. No value of e or actual Jacobian rank is computed here.

## 1. An exact unit from a collision of principal ideals
Let f=t^5+t^4-4t^3-3t^2+3t+1. Define A=a+bX+cX^2 and B=d+gX with
 a=2+10t-6t^3-2t^4,
 b=-1+2t^2+2t^3,
 c=1-3t^2+t^4,
 d=11+25t-31t^2-6t^3+8t^4,
 g=-6-13t+19t^2+3t^3-5t^4.
The relative norm polynomial is a^3+5b^3+25c^3-15abc, reduced modulo f. For A it equals -261t^4+94t^3+598t^2+2t-44; for B it equals -152t^4-270t^3+381t^2+743t+176. Taking the two exact resultants with f gives -89 in each case.

The residue assignment X=21,t=55 modulo 89 satisfies both minimal polynomials. Since the constituent integral bases have coprime discriminants (AR96), their tensor basis is integral, and this assignment defines a prime ideal of norm 89 in O_F+. Both A and B vanish under the assignment. Their principal ideals have absolute norm 89, so both equal this prime ideal. Hence v=A/B is a global unit in F+ and F0. No assertion concerning the generation of the full unit group is needed. The pair was discovered by weighted embedding LLL and a search for same-ideal norm collisions; the proof uses only the exact displayed data, not numerical LLL.

## 2. Independent local directions
Use the degree-two prime of E over 11, whose completion is the unramified quadratic extension of Q11. The completion of F0 is obtained by adjoining zeta11 and has residue F121=F11[omega]/(omega^2+omega+1); choose X mod 11 =3omega (indeed (3omega)^3=5). Write lambda=zeta11-1. Modulo lambda^9 the ring has characteristic 11, and is F121[lambda]/lambda^9. The unramified constants reduce as indicated, since their ambiguity is divisible by 11, of depth 10. Let w=log(1+lambda) be the *formal truncated polynomial* through degree 8; it is NOT the actual 11-adic logarithm of zeta11. Its linear coefficient is 1, and its inverse substitution is lambda=exp(w)-1 modulo w^9. Since all denominators through degree 8 are invertible, g_a(w)=a w and t=exp(w)+exp(-w) in this truncated ring.

For a local unit u define L(u)=log(u/u(0)) by formal truncated series. This is additive under multiplication and kills local eleventh powers: a unit to the eleventh power is constant modulo w^9. Coefficients in degree j of L(g_a u) are a^j times those of L(u), since g_a fixes the residue field and scales w. For j even in {2,4,6,8}, define the projected global unit v_j=product_(a=1..10) g_a(v)^{m(a,j)}, where m(a,j) is the positive residue of a^(-j) mod 11. Reindexing shows its class lies in chi^j. The degree-j coefficient is multiplied by 10=-1 modulo 11. The verifier calculates the omega-coordinate of the degree-j coefficient of L(A/B) as respectively 9,2,8,10. Thus for v_j these coordinates are 2,9,3,1.

The AR97 cyclotomic unit u_j=product_(a=1..10)(1+zeta11^a)^{m(a,j)} has a purely rational degree-j coefficient, respectively 4,9,6,2. These coefficients also follow directly by expanding log((1+exp(aw))/2). The determinant of the two coefficient vectors over F11 (rational and omega coordinates) is therefore respectively 8,4,7,2, all nonzero. This gives two independent local classes in each even weight, rather than one. The local coefficient calculation applies to these units; to conclude independence in the full Kummer quotient note that a product of local units that is an eleventh power has a unit eleventh root and hence zero nonconstant truncated log. No full local or global unit-basis assertion is necessary.

## 3. Reflection without additive defects
Recall AR97's exact sequence and dimension dim V_(chi^j)=2+c(j) for these even j. Let R be the everywhere-unramified Kummer radical. Equivariant class field theory identifies dim R_(chi^j)=c(1-j). At the degree-two completion the unramified Kummer line has character chi, because the local unramified Galois quotient is procyclic and the cyclotomic action on its Kummer dual is chi. Thus R_(chi^j) localizes to zero for the even weights. The two independent localized global units prove that this localization kernel has dimension at most c(j). Hence c(1-j)<=c(j) for j=2,4,6,8, with c(0)=c(1)=0 already established. Summing yields n<=2e; taking only c(7),c(9) together with c(6),c(8) yields H<=e. AR92 now gives r<=7+2H<=7+2e.

If a certified upper bound e<=3 is obtained using AR96's degree-15 quotient certification, AR95 gives #T(Q)<=242(8+2e), namely 1936,2420,2904,3388 for e=0,1,2,3 respectively. These are bounds, not actual point counts. No full Beal family exclusion is obtained. Nonrational modular forms and point classification remain open.

## 4. Replay and priority
verifyAR98.py was run with Python and SymPy: PASS, exact resultants -89,-89, common prime residue, four nonzero determinants 8,4,7,2. Classical Kummer reflection and unit localization are not novel (see AR97 and Gras, arXiv:1808.03443, reflection argument). The specific mixed-unit certificate and removal of the additive defects for this field are PRIORITY UNRESOLVED; no exhaustive novelty audit or independent review. PARI/GP not installed in the current runtime; no class certificate or numerical rank yet. Next priority is actual degree-15 class certification and then explicit annihilators or a Mordell-Weil sieve, not more coarse rank inequalities.
