# BSD — exact small-support Selmer criterion and the generic Mordell–Weil group over the genus-one parameter

Follow-up to theory-constructive-genus-one-disjoint-support.md at f5b39a31. We prove two independent statements: an exact obstruction and criterion for one or two new prime factors in the locally prescribed family, and integral generation of the generic Mordell–Weil group over the genus-one parameter curve itself. Neither establishes infinitely many specialized curves of exact rank two, nor an analytic rank statement, nor a proof of BSD. No originality claim is made.

## 1. Setting and sources

Use the preceding construction with D/Q the smooth genus-one curve
    t^2+2=11u^2, t^2+8=17v^2,
with identity O=(3,1,1). Put A=t^2-4, B=t^2+2, C=t^2+8, F=ABC, N=6F, and E:y^2=x^3-N^2*x over Q(t). The sections
    P=(FB,F^2), Q=(-2FC/t^2,8F^2/t^3)
and T0=(0,0), T1=(N,0) were established in theory-constructive-family-cm-quotient-obstruction.md. The local-return construction of the preceding note produces infinitely many distinct positive squarefree n=5610*b, b>1, gcd(b,5610)=1, b=1 mod 24, with b a square in Q_5 and with rank E_n(Q)>=2. Each variable prime also satisfies the two biquadratic splitting conditions there. In this note we use only these properties when discussing specialized Selmer matrices.

Watkins et al., Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), 63-98, https://www.numdam.org/item/10.5802/pmb.9.pdf, section 4.1 printed p.69 (PDF index 7 visually inspected this session), supplies the even Monsky formula. We use the exact reduced form already derived in theory-constructive-companion-monsky-reduction.md and applied to rational parameters in theory-constructive-genus-one-parameter.md. The standard CM integrality theorem, that the j-invariant of a CM elliptic curve is an algebraic integer, is stated as Theorem 3.2 on p.3 of the PAWS notes Modular Curve X(1) and the j-invariant, https://swc-math.github.io/aws/2024/PAWSLi/2023PAWSLiNotes3.pdf (PDF index 2 visually inspected). Isogenies preserve the geometric endomorphism algebra by conjugation with a rational inverse isogeny. We use these facts only for the function-field rank calculation below.

## 2. One new prime cannot give the minimal pure 2-Selmer dimension

For a=5b let q_i run through the prime factors of a, and define u_i=[2/q_i], v_i=[3/q_i], w_i=[-1/q_i], with [ ] the additive Legendre symbol (0 for +1 and 1 for -1). Write J for the matrix of [q_j/q_i] off the diagonal with row sums zero; U,V,W for the corresponding diagonal matrices. All operations in this section and section 3 are over F_2. The previous companion reduction gives
    S=[[D0,K],[K^T,H]],
    D0=U+u*u^T,
    K=J+V+v*v^T+u*w^T,
    H=W+w*u^T+u*w^T+w*w^T.
Here the letter D0 denotes a matrix, not the parameter curve. The all-ones vector in each half is in the radical. Delete the two coordinates corresponding to the prime 5 (one in each half) to obtain the residual matrix S_bar. Then
    s2 := dim Sel_2(E_n/Q)-2 = 2+nullity(S_bar).
By the already constructed rational points, s2=2 iff rank E_n(Q)=2 and Sha(E_n/Q)[2^infinity]=0.

Suppose b=q is prime. Since b=1 mod 24, u_q=v_q=w_q=0. The condition b a square in Q_5 gives (q/5)=1 and hence (5/q)=1 by reciprocity. Therefore J_qq=0 in the matrix on primes {5,q}, and all four entries of the residual 2x2 matrix vanish. Consequently s2=4. This conclusion is unconditional for all admissible q, not a proof that such q are actually realized by D(Q). It also does not determine the rank or imply that Sha is nonzero: the rank lies between two and four and the Kummer formula controls the difference.

More generally if all q|b are 1 mod 24, the residual off-diagonal block K_bar is just the principal minor of the symmetric row-sum-zero Legendre matrix J at the anchor 5, and D0_bar=H_bar=0. Its determinant is the parity of the number of spanning trees in the nonresidue graph on {5} union {q:q|b}. Thus the criterion fails, for example, if every (5/q)=1, because the anchor is then isolated. This is a sufficient obstruction, not a consequence of the existing local-return construction, which controls only the product of those symbols.

## 3. Two new primes: exact criterion independent of their mutual symbol

Suppose b=q*r with distinct primes. The group (Z/24)^* has exponent two. Since b=1 mod 24, q and r have the same residue modulo 24. Hence their Legendre bits for 2,3,-1 agree; denote them by u,v,w respectively. Since b is a square at 5, the two symbols (q/5),(r/5) agree; by reciprocity the common bit for (5/q),(5/r) is l. Denote [r/q] by e, so [q/r]=e+w by reciprocity. We retain all other requirements on n and do not claim these elementary constraints characterize the square classes realized by the parameter curve.

In the coordinate order (q,r) for both halves, the residual matrices after deleting 5 are
    D0_bar = [[0,u],[u,0]],
    H_bar  = [[0,w],[w,0]],
    K_bar  = [[l+e+u*w, e+v+u*w],
              [e+w+v+u*w, l+e+w+u*w]].
Indeed the two diagonal entries of the principal minor of J are l+e and l+e+w; the off-diagonal entries are e,e+w. Substitute the vectors into the preceding formulas. This verifies all entries without assuming the mutual Legendre symbol.

For an alternating 4x4 matrix with blocks D0_bar,K_bar,K_bar^T,H_bar its Pfaffian is
    Pf(S_bar) = u*w+det(K_bar)
              = u*w+(l+v)*(1+w).
The last identity follows by setting alpha=l+e+u*w, beta=e+v+u*w and using z*(z+w)=z*(1+w) in F_2. The determinant is the square of the Pfaffian, hence equals this same bit. In particular:
- if q,r are 3 mod 4 (w=1), the determinant is u, and is one iff q,r are 3 mod 8;
- if q,r are 1 mod 4 (w=0), the determinant is l+v, and is one iff (5/q)*(3/q)=-1, equivalently (15/q)=-1.

This is an exact equivalence with the conjunction rank E_(5610*q*r)(Q)=2 and Sha[2^infinity]=0 for every admissible specialization of the genus-one parameter curve. There is no dependence on (q/r). We have not proved existence of infinitely many parameter points having squarefree b with exactly two prime factors, or existence of a single such specialization satisfying the determinant criterion. A formal bit pattern does not establish a rational point on D. No assertion is made for odd-primary Sha or analytic rank.

## 4. Exact generic group over Q(t) for the companion sextic

Let C_F be the smooth projective genus-two curve s^2=F. It is geometrically integral since F is a squarefree sextic. Over Q(t,s), the isomorphism E->E_6 sends (X,Y) to (X/F,Y/(F*s)). Rational points of E over Q(t) thus correspond to Q-morphisms C_F->E_6 anti-invariant under h:(t,s)->(t,-s). Rational maps extend to morphisms between the smooth projective curves.

The two sections correspond to the degree-two morphisms
    pi_P=(t^2+2,s), pi_Q=(-2-16/t^2,8*s/t^3).
They are the quotients by a:(t,s)->(-t,s) and a*h, respectively (recover t^2 from x in each case and then recover s after adjoining t). Both intertwine h with negation on E_6. Their pullbacks of dx/(2y) are t*dt/s and 2*dt/s, which are independent. If f corresponds to R in E(Q(t)), f+f composed with a factors through pi_P, and f-f composed with a factors through pi_Q. Each factored Q-morphism E_6->E_6 is a translation followed by an endomorphism. End_Q(E_6)=Z (geometric CM ring Z[i], conjugation negates i). Anti-invariance forces the translation to be 2-torsion. Adding gives
    2R=mP+nQ+T, T in E[2].
This also proves that the rational rank is precisely two.

For integral generation use specialization at t=3, where N=5610 is nonzero and the elliptic curve has good specialization in the function-field sense (smooth elliptic scheme at that parameter). Any rational section specializes there by properness. The four images of P,Q,T0,T1 under the full rational 2-descent at t=3 are independent, by the sign and 2-adic valuation proof in theory-constructive-family-cm-quotient-obstruction.md (here A=5,B=11,C=17, AC=85 is nonsquare). Consequently if any integer linear combination of P,Q plus 2-torsion is twice a rational section, its specialization forces both coefficients even and the torsion term zero. Applied to the displayed relation, this proves every R belongs to ZP+ZQ+E[2]. Uniqueness follows from differential independence and the distinct torsion points. Hence E(Q(t)) = ZP direct sum ZQ direct sum (Z/2)^2.

## 5. Passing to the genus-one parameter adds no rational sections

Put k=Q(t), k'=Q(D)=k(sqrt(B/11),sqrt(C/17)). This is a biquadratic extension: the two square classes have disjoint simple zeros. The rationalized Mordell-Weil group over k' decomposes into the four character eigenspaces under Gal(k'/k). For any character with associated square class d in {1,B/11,C/17,BC/187}, its eigenspace identifies with the rationalized points over k of the quadratic twist of E by d. To justify this even before finite generation over k', apply the projectors (1/4) sum_g chi(g)*g to the rationalized point group. The resulting signed sums are actual eigenvectors before division by 4, and descend via the standard quadratic twist isomorphism. Conversely the points from the corresponding twist have that character. These projectors have pairwise orthogonal images and sum to the identity.

As E is the F-twist of E_6, the four twist square classes of E_6 in this decomposition can be written
    F, 11*AC, 17*AB, 187*A.
The last three contribute rank zero. For 187*A the associated quadratic cover of P^1 has genus zero, so any morphism to E_6 is constant by Riemann-Hurwitz. For the other two, over the algebraic closure the quadratic curves have equations
    z^2=(t^2-4)*(t^2-d), d=-8 or -2.
They have genus one and admit a degree-two morphism to the elliptic curve
    Y^2=X*(X-4)*(X-d), X=t^2, Y=t*z.
The induced map of Jacobians is an isogeny: choose origins over the algebraic closure, subtract the image of the origin, and use that a nonconstant pointed morphism of elliptic curves is an isogeny. For either d the j-invariant of the target is
    256*(16-4*d+d^2)^3 / (16*d^2*(4-d)^2) = 21952/9.
This follows directly from the usual invariants of the cubic with roots 0,4,d. It is rational but not integral, so the target cannot have CM. Therefore neither genus-one Jacobian is geometrically isogenous to E_6, which has CM. No nonconstant morphism from either genus-one cover to E_6 can exist. The constants in the anti-invariant description contribute only 2-torsion. This proves zero rank for each nontrivial character and hence rank E(k')=2.

For torsion over k', pass to the quadratic extension adjoining sqrt(F). Over D the square class of F equals 187*A (because B*C=187*(u*v)^2). It is geometrically nonsquare: the map D->P^1_t is unramified above t=2 and t=-2 and A has simple zeros at their preimages, as in the prior genus-five-cover argument. Its smooth projective quadratic cover is geometrically integral over Q. Under the isomorphism with E_6 a torsion point gives a morphism to a finite subgroup of E_6, necessarily constant over Q (geometric connectedness), and the quadratic descent involution requires that constant to be killed by two. Thus E(k')_tors=E[2].

Because the rationalized group has only the trivial character, for any R in E(k') and g in Gal(k'/k), gR-R is torsion and is killed by 2. Hence 2R is fixed by all g and lies in E(k). Section 4 writes 2R=mP+nQ+T with integers m,n and T in E[2]. Now specialize at the rational point O=(3,1,1) of D, where the model is smooth, again using properness to specialize arbitrary sections. Independence of the four full 2-descent images at t=3 forces m,n even and T=0, because 2R specializes to a double. Thus R-(m/2)P-(n/2)Q is 2-torsion, which proves
    E(Q(D)) = ZP direct sum ZQ direct sum (Z/2)^2.
In particular the extra parameter curve does not provide any new independent generic rational section or additional integral saturation of the two known sections. This calculation is over the function field, NOT an upper bound on the rational rank of individual fibers. In particular it cannot be used to infer that all but finitely many rational points of D yield rank two.

## 6. Status and remaining arithmetic gap

The one-prime obstruction and the semiprime criterion identify concrete limits of a possible strategy for obtaining infinitely many specialized rank-two curves with trivial 2-primary Sha. The generic group over D is now determined completely, without assuming Sha finiteness. What remains is an independent arithmetic theorem producing infinitely many fibers meeting the residual matrix criterion (or another independent bound on their rank), followed by an analytic rank result. Neither the compactness argument nor the exact generic rank proves such a theorem. No new specialized rank certificate is claimed. No curve census, numerical experiment, executable tests, or formal machine verification were performed; the formulas are derived symbolically. General BSD and the earlier restricted rank-two converse remain open.
