# BSD — descended quadratic governing character and the limit of fixed division fields

Follow-up to theory-constructive-genus-one-complementary-form.md at 698a938a and the governing-field note at 7fb98888. We extend the actual denominator character formula to nonsplit primes q=1 mod 8, construct smaller governing fields by descent, and prove a precise independence limitation for fixed finite-field Frobenius data versus individual mutual Legendre symbols. These results do NOT settle the within-factor symbols on the actual prime-index denominator sequence, prove new rank-two specializations, analytic rank, or BSD.

## 1. Setting and fixed fields

Use H: Y^2=X(X+2d)(X+8d), d=187, P=(9d,3d^2), Q4=(4d,12d*sqrt(2d)), so 2Q4=(0,0). The preceding construction supplies selected prime indices l=61 mod 578880 and actual coprime factors A,B of the signed normalized denominator. For every variable prime q dividing their squarefree product we know
    q not in {2,3,5,11,17}, ord(P mod q)=4l,
    X(lP)=4d mod q, (66/q)=(51/q)=1.
Write W=psi_l(P), n0=W/g with g=d^((l^2-1)/2) a square. Thus h_q=[n0/q]=[W/q] is the bit controlling cross-factor row parities. The previous note governed this bit only when q splits completely in F.

Fix K=Q(sqrt(66),sqrt(51)), K0=K(i,sqrt(2)),
    F=Q(i,sqrt(2),sqrt(3),sqrt(11),sqrt(17)).
Their degrees over Q are 4,16,32 by independence of the rational square classes. In particular sqrt(2d)=sqrt(66)*sqrt(51)/3 belongs to K, and F=K0(sqrt(3)). Choose R,S in H(F) with 2R=P, 2S=Q4. All halves exist in F by the explicit halving formula of the governing-field note. Set eta=y(S)/y(R), choose z=sqrt(eta) and retain L=F(z), the Galois field of degree 64 proved there. The square class eta in F does not depend on these choices.

All these fields are unramified outside {2,3,11,17}. For F this follows from its multiquadratic generators. At every odd good prime outside that set the reductions of P and Q4 are affine and have nonzero y; any half reducing to infinity or to a 2-torsion point would have double reducing to infinity, a contradiction. Thus y(R),y(S) are units at all primes of F over such a prime. Adjoining the square root of the unit eta at odd residue characteristic is unramified (the polynomial has unit discriminant). In particular all variable primes in the construction are unramified in L.

## 2. A descended character on Gal(L/K)

Write e_0=0,e_1=-2d,e_2=-8d, T_j=(e_j,0), B_j=product_(k!=j)(e_j-e_k). For a half Z of a finite point with nonzero y, the quantity
    r_j(Z)=((x(Z)-e_j)^2-B_j)/(2y(Z))
is a square root of x(2Z)-e_j by the duplication formula. Translation by rational 2-torsion T acts on r_j by the sign chi_j(T), equal to +1 for T=O or T_j, and -1 for the other two nonzero points. Indeed translation by T_j has x'-e_j=B_j/(x-e_j), y'=-B_j*y/(x-e_j)^2, giving the same ratio. For translation by a different point with root b, set D=b-e_j,E=b-e_k where e_k is the remaining root, t=x-b. The original numerator is t^2+2Dt+DE, the translated numerator is DE/t^2 times it, and y'=-DE*y/t^2, so the ratio changes sign. These three signs distinguish all four 2-torsion points.

For every sigma in G=Gal(L/K) there is a common T_sigma in H[2] such that
    sigma(R)=R+T_sigma, sigma(S)=S+T_sigma.
Indeed sigma fixes P and Q4. The square roots of x(P)-e_j and x(Q4)-e_j differ, up to sign, by the factors 3/2, sqrt(66)/6, sqrt(51)/6 respectively, all in K. Their three signs under sigma therefore agree. The translation sign rule just proved implies that the two translation points coincide. The map sigma->T_sigma is a homomorphism because the 2-torsion is rational.

For any T define
    f_O=1, f_T=(x(S)-e_T)/(x(R)-e_T) for T != O.
All denominators are nonzero. Translation gives sigma(eta)/eta=f_(T_sigma)^(-2). Consequently
    c(sigma)=(sigma(z)/z)*f_(T_sigma)
belongs to {+1,-1}. It is a character of G, not just an assignment to finite-field examples. To see the homomorphism law, verify
    f_T * sigma(f_U)=f_(T+U) if T=T_sigma.
For U=O or T=O this is immediate; for T=U nonzero the translation formula gives sigma(f_U)=1/f_U. For distinct nonzero T,U with V=T+U the formula
    x(Z+T)-e_U=(e_T-e_U)*(x(Z)-e_V)/(x(Z)-e_T)
gives sigma(f_U)=f_V/f_T. Multiplying c(sigma) and c(tau), using the fact that c(tau)=+/-1 is fixed by sigma, now gives c(sigma*tau).

The central involution of L/F fixes R,S and negates z, so c is nontrivial on it. The fixed field M=L^ker(c) is quadratic over K, and L=F*M (their intersection is K). In particular G is a direct product of Gal(F/K) and the central order-two group: the restriction map to Gal(F/K) x {+/-1} is injective and has matching order 16. Thus L/K is elementary abelian. M depends on the chosen halves in general; this is NOT yet a single governing quadratic character for all rational primes splitting in K.

## 3. Exact choice-change law

Changing S to S+U for a nonzero 2-torsion point U changes z, up to sign, to z*sqrt(-B_U)/(x(S)-e_U). In the formula for c, the extra factors from f_T and the denominator cancel when T=O or T=U and give -1 when T,U are distinct nonzero points. This follows by the same translation formula above: for distinct T,U the two factors multiply to (e_U-e_T)/(e_T-e_U)=-1. Hence the character is multiplied by
    (sigma(sqrt(-B_U))/sqrt(-B_U))*chi_U(T_sigma).
Changing R to R+U yields the inverse of the same expression (therefore the same sign). As chi_U(T_sigma) is the action on the square root of x(Q4)-e_U, the multiplier is the action on a square root of (-B_U)*(x(Q4)-e_U).
In K the three latter square classes are respectively -2,1,-2: the classes of -B_j are -1,3,-3 and those of x(Q4)-e_j are d,6d,3d, while d has class 2 in K. Thus either half translation at T_0 or T_2 multiplies c by the character of sqrt(-2), and translation at T_1 leaves c unchanged. Replacing S by -S multiplies z by i and leaves f_T unchanged, so multiplies c by the character of i.

In particular on G0=Gal(L/K0) every such choice change is trivial. The restriction c0=c|G0 is independent of every choice of R and S, even the sign of Q4. Because any Q-automorphism of L permutes these choices, the character c0 is invariant under conjugation by Gal(L/Q). (K0 is multiquadratic, hence G0 is normal; all +/-1 values are rational.) The field
    M0=L^ker(c0)
is therefore Galois over Q, quadratic over K0, of degree 32 over Q, and L=F*M0. Moreover Gal(L/K0) is a Klein four group, since it is an order-four subgroup of the elementary abelian group over K. The nontriviality of c0 on the central involution follows as before.

## 4. Actual denominator formula at every q=1 mod 8

For any variable prime q, let sigma be a Frobenius at a prime of L over q. It belongs to G because the two splitting symbols are +1. Reduce R modulo that prime and select the half S* of either sign of Q4 whose reduction equals lR. Such a choice exists: 2(lR)=lP reduces to Q4 or -Q4, the four halves reduce bijectively at odd good characteristic, and the order of lR is eight. Reduction of all y values is nonzero. Use the character c_* defined with R,S*. Then the exact identity is
    (W/q)=c_*(sigma).
Here is a direct verification, also valid when R does not reduce to a rational F_q point. The division-polynomial chain rule yields
    W=eta_* * psi_l(R)^4 / psi_2(R)^(l^2-1)
in the residue field, where eta_*=y(S*)/y(R), psi_2=2y. Thus the reduction of
    z_* * psi_l(R)^2 / psi_2(R)^((l^2-1)/2)
is a square root of W. No factor is zero, since R doubles to order 4l and lR has order eight. For a nonzero T of order two and odd l the rational-function identity
    psi_l(Z+T)^2 / psi_l(Z)^2
      = B_T^((l^2-1)/2) * (x(lZ)-e_T)/(x(Z)-e_T)^(l^2)
follows by comparing divisors and leading terms at infinity. In detail the ratio has divisor 2[l]^*(T)-2[l]^*(O)-2l^2(T)+2l^2(O), as does the x-coordinate expression; near O, psi_l(Z) has leading coefficient l and psi_l(T)^2=B_T^((l^2-1)/2) by the odd division-polynomial recurrence after translation of the root to zero. This fixes the constant. Since (l^2-1)/2 is even, combining it with the translation formula for psi_2 cancels the powers of B_T and yields precisely
    sigma(psi_l(R)^2/psi_2(R)^((l^2-1)/2)) /
        (psi_l(R)^2/psi_2(R)^((l^2-1)/2))
      = (x(S*)-e_T)/(x(R)-e_T)
in the residue field. For T=O the ratio is one. Applying Frobenius to the square root of W now gives c_*(sigma); over F_q the ratio of Frobenius of a square root to itself is the quadratic character. All the divisor arguments can be made in characteristic zero and reduced at the good primes in question; in particular l!=q for the selected indices by the prior Hasse bound q>=(sqrt(8l)-1)^2>l.

If q=1 mod 8, sigma fixes i and sqrt(2), so belongs to G0. By section 3 the sign is independent of the actual choice S*. We conclude
    (-1)^h_q=(W/q)=c0(sigma)
for EVERY variable prime q=1 mod 8, including those with (3/q)=-1 (which need not split in F). Equivalently h_q is the central Frobenius bit of the quadratic extension M0/K0. This is stronger than the previous restriction q=1 mod 24. If q is not 1 mod 8, at least one of the symbols (-1/q),(-2/q) is -1. The choice-change law then shows that the candidate signs from the halves of +/-Q4 include both signs. The formula with the actual half remains valid, but this choice-independent descent no longer determines h_q. This is a limit of the present argument, not a proof that no other governing field can do so.

## 5. Why fixed division fields cannot by themselves determine mutual Legendre symbols

Let D/Q be any finite Galois extension unramified at a fixed odd prime p. The quadratic field Q(sqrt(p*)) with p*=(-1)^((p-1)/2)*p is ramified at p, hence not contained in D and has trivial intersection with D. The Galois group of the compositum is the direct product. For any conjugacy class in Gal(D/Q), Chebotarev applied to the two conjugacy classes with second component +/-1 supplies infinitely many primes q with the same prescribed Frobenius class in D and with either value of (p*/q)=(q/p) by reciprocity. Standard reference for Chebotarev: Encyclopedia of Mathematics, https://encyclopediaofmath.org/wiki/Chebotarev_density_theorem ; statement also in https://cbirkbeck.github.io/chebotarev-density/Chebotarev-density-theorem/ . This applies in particular to D=L or M0 at all variable p. It remains true after adjoining any finite collection of fields unramified at p.

For a fixed selected prime index l, the field obtained by adjoining the coordinates of H[l] and all l-division points of P is finite Galois, unramified outside {2,3,11,17,l}. Indeed over a good prime not dividing l the smooth proper elliptic scheme has finite etale multiplication-by-l and the inverse image of the section P is finite etale, so inertia acts trivially on these finite sets. The prior Hasse bound gives p>l. Therefore even adding this field to L leaves the two possible mutual Legendre signs among primes satisfying a prescribed Frobenius class. This statement concerns primes with fixed Frobenius data ONLY. It does NOT prescribe ord(P mod q)=4l, which for a fixed l implies q divides the denominator of the x-coordinate of a fixed rational multiple of P (4lP), and permits only finitely many q. In particular the argument does not show both signs occur inside an actual denominator or that the exact-order condition is insufficient. It proves that a Chebotarev argument using only those Frobenius classes cannot supply the needed within-factor symbol. One needs joint arithmetic of the prime divisors of the same elliptic division value.

## 6. Handoff and verification

- Symbolic results: character descent to K, exact choice-change law, a degree-32 Galois field M0 governing h_q for all variable q=1 mod 8, and a fixed-field independence limitation for individual mutual Legendre symbols.
- Exact finite-field checks: primes q<20000 outside the excluded set with both splitting symbols +1, ord(P)=4l for prime l!=5, and X(lP)=4d. Found 107 modular witnesses, 3 old split-prime cases, 4 new q=1 mod 8 but (3/q)=-1 cases, and 100 other cases. Verified 428 choices of R with the actual half lR against psi_l(P); checked 3424 half-pair candidate signs against the choice-change formula. All PASS. For all 100 primes outside 1 mod 8 both signs occurred among choices, as proved. New nonsplit witnesses (q,l,character)=(233,7,+1),(2417,149,+1),(6113,383,-1),(12161,379,-1). These are modular witnesses, not actual selected prime-index specializations.
- No repository-wide test suite or formal proof checker was run. No new exact rank or analytic rank result. No proof of infinitude of minimal residual Selmer dimension. The fixed-field approach alone does not control within-factor symbols; the exact shared-index arithmetic remains a separate unresolved problem. No mathematical priority is asserted.
