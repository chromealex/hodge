# BSD — an odd-degree gluing obstruction in the congruent-number isogeny class

Follow-up to the governing-character descent at e304e3fa and the earlier CM quotient and rational reparametrization obstructions. We change the construction rather than repeat Selmer matrix transformations. We prove that a smooth genus-two curve whose Jacobian is Q-isogenous to E_N^2 cannot have an optimal rational elliptic quotient of odd degree. We also extend the previous degree-two branch-point obstruction beyond the assumed even-sextic model. These are geometric exclusion results, not a proof of rank-two infinitude or BSD. No originality claim is made.

## 1. Scope and input

Write E_N:y^2=x^3-N^2*x for N a nonzero rational, and J=Jac(C) for a smooth geometrically connected projective genus-two curve over Q. Assume J is Q-isogenous to E_N x E_N.

An optimal elliptic quotient here means an elliptic quotient homomorphism of J with connected kernel, or the corresponding elliptic subcover when a rational morphism of curves is specified. The degree n is the restriction degree of the canonical principal polarization on the dual embedded elliptic curve, equivalently the degree of the optimal subcover. We use Frey–Kani: for such a quotient there is a complementary elliptic curve B, and an isogeny
    pi:A x B -> J
with kernel the graph of a Galois-equivariant anti-isometry alpha:A[n]->B[n] for the Weil pairings. Its pullback of the canonical principal polarization is n times the product principal polarization. See Franciosi–Pardini–Rollenske, (p,d)-elliptic curves of genus two, arXiv:1611.06756, Definition 2.1, section 2.B, Proposition 2.3, https://arxiv.org/pdf/1611.06756 (PDF index 2 visually inspected). Although the presentation there works geometrically, the complementary elliptic subvariety is the connected kernel of the quotient and the graph is Galois-equivariant since all the homomorphisms are rational. This is the standard polarized gluing theorem, not an asserted new theorem.

Both A and B are Q-isogenous to E_N: a nonzero map from either elliptic subvariety to at least one E_N factor of a rational isogeny from J is an isogeny. We first determine the needed isogenies and Galois centralizers without relying on a finite curve census.

## 2. The odd torsion centralizer

For every odd integer n>1,
    End_GQ(E_N[n]) = Z/n
acting by scalars, and there is no Galois-stable line in E_N[p] for any odd prime p.

It suffices to prove the assertions for E_1 since a quadratic twist multiplies the Galois matrices by scalar signs. Work first modulo p^e, p odd. The automorphism I=[i] on E_1 is defined over Q(i), satisfies I^2=-1, and has characteristic polynomial X^2+1 on the Tate module. Its reduction mod p is not scalar (trace zero and determinant one, with 2 invertible). It has a cyclic vector mod p, and lifting the vector gives a basis (v,Iv) over Z/p^e. Its matrix centralizer is therefore the two-dimensional algebra of polynomials a+bI.

Use Frobenius at 5 if p!=5, and at 13 if p=5. E_1 has good reduction at both, and both rational primes split in Q(i), so the Frobenius commutes with I. Direct finite-field point counts give
    #E_1(F_5)=8, a_5=-2,
    #E_1(F_13)=8, a_13=6.
Both Frobenius characteristic-polynomial discriminants are -16. Thus the Frobenius is nonscalar mod p and when written a+bI its coefficient b is a unit. Commuting with it is equivalent to commuting with I. Every G_Q-equivariant endomorphism is consequently a+bI; commuting also with complex conjugation, which sends I to -I, forces b=0. CRT proves the centralizer formula for n.

If a line in E_1[p] is Galois-stable, it is Frobenius-stable, hence I-stable. For p=3 mod 4, I has irreducible polynomial and no such line. For p=1 mod 4 its two eigenspaces are exchanged by complex conjugation and neither is Galois-stable. This proves absence of rational odd-prime cyclic isogenies. The scalar-twist argument gives the same conclusion for E_N.

## 3. Rational isogeny class and small isogenies between all members

The three rational degree-two quotients of E_N, using its three nonzero rational 2-torsion points, are
    B0:y^2=x^3+4N^2*x,
    B+:y^2=x^3-6N*x^2+N^2*x,
    B-:y^2=x^3+6N*x^2+N^2*x.
These follow from the standard quotient formula for y^2=x^3+a*x^2+b*x with kernel (0,0): a'=-2a, b'=a^2-4b, translating the selected root to zero first. Each displayed quotient has exactly one nonzero rational 2-torsion point: the residual quadratic has negative discriminant for B0 and nonsquare discriminant 32N^2 for B+ and B-. Its unique rational degree-two quotient is therefore the dual edge returning to E_N.

On odd torsion a degree-two isogeny induces a Galois-module isomorphism, so the no-odd-prime-isogeny and scalar-centralizer results extend to all three neighbors. Any rational isogeny can be factored into rational prime-degree cyclic isogenies and multiplication maps: if the kernel has order divisible by p, its intersection with E[p] is a nonzero Galois-stable subspace, either a line giving a rational degree-p quotient or all of E[p] giving a factorization through [p]. Iterate on the remaining kernel. Hence no new Q-isomorphism class is reachable from E_N except the displayed neighbors. The curves in the isogeny class of E_1 can also be cross-checked against the complete LMFDB class 32a, https://www.lmfdb.org/EllipticCurve/Q/32a/ (HTML checked), but the preceding argument does not depend on database completeness.

For any ordered pair A,B in this isogeny class, choose a rational isogeny phi:A->B of degree D in {1,2,4}: identity/isomorphism when the members coincide, the edge or its dual between center and neighbor, or a composition of two edges through the center. For odd n the map phi[n] is invertible. Every Galois-equivariant isomorphism alpha:A[n]->B[n] is therefore a scalar c times phi[n], c a unit mod n. It is an anti-isometry precisely when
    D*c^2 = -1 mod n,
by compatibility of the Weil pairing with the dual isogeny (the multiplier of phi is its degree).

## 4. Every odd gluing is decomposable

We prove a norm lemma: for D in {1,2,4}, n odd, and c mod n with D*c^2=-1 mod n, there are integers x,y such that
    x^2+D*y^2=n, y=-c*x mod n, gcd(x,n)=1.

For D=1,2 use the Euclidean quadratic integer ring Z[sqrt(-D)]. Euclideanity for the absolute norm follows by rounding both rational coefficients of a quotient: the squared norm of the remainder relative to the divisor is at most (1+D)/4<1. The homomorphism to Z/n sending sqrt(-D) to c^(-1) is well-defined and surjective. Its kernel is a principal ideal of index n, so its generator x+y*sqrt(-D) has norm n and satisfies x+y*c^(-1)=0 mod n. If a prime p|n divided x, it would also divide y, forcing the entire principal ideal to lie in p times the ring. This is impossible because the ideal contains sqrt(-D)-c^(-1), whose sqrt(-D) coefficient is 1 (use any integer representative). Thus x is a unit mod n.

For D=4 use Z[i], sending i to (2c)^(-1) mod n, which squares to -1. A generator x+z*i has norm n. Since n is odd, one of x,z is odd and the other even; multiplication by a unit i if necessary makes z even. Set z=2y. The same congruence and unit argument gives the lemma. This also handles composite odd n with independently prescribed square roots at its prime powers.

Let phi^vee be the dual of phi and use the product principal polarization on A x B to define the adjoint. Construct the rational endomorphism
    Psi(P,Q)=(x*P-y*phi^vee(Q), y*phi(P)+x*Q).
Since phi^vee phi=[D] and phi phi^vee=[D], direct multiplication gives
    Psi^dagger Psi = [x^2+D*y^2]=[n].
Thus Psi is an isogeny of degree n^2 and its pullback of the product polarization is n times that polarization. For every P in A[n],
    Psi(P,c*phi(P))=((x-y*c*D)*P, (y+x*c)*phi(P))=0,
using y=-c*x and D*c^2=-1 mod n. The graph of alpha has order n^2, so equals the full kernel of Psi. (Characteristic is zero.) It follows that the quotient by this graph is isomorphic as a principally polarized abelian variety to the original product A x B: both descended polarizations have the same pullback, and pullback by an isogeny is injective on polarization homomorphisms, as it is invertible after tensoring Hom with Q.

The product principal polarization is geometrically decomposable and has a reducible theta divisor. The canonical principal polarization of a smooth genus-two Jacobian has an irreducible theta divisor, the Abel–Jacobi image of the curve over an algebraic closure. They cannot be isomorphic. Combining with Frey–Kani gives the theorem:
    If Jac(C) is Q-isogenous to E_N^2, every optimal rational elliptic quotient has even degree.
Degree one is likewise impossible by the product-polarization argument. The proof covers all odd n, not only primes, and all members of the rational isogeny class, not only the congruent-number model itself. It does not exclude degrees divisible by both 2 and odd primes.

## 5. Degree-two obstruction without assuming the even-sextic model

Suppose now that C has a rational degree-two morphism to an elliptic curve, still with J Q-isogenous to E_N^2. Let sigma be its deck involution and h the hyperelliptic involution. They commute, and sigma is neither h nor the identity. Both sigma and h*sigma have genus-one quotients: neither is the unique hyperelliptic involution, and Riemann–Hurwitz for a nontrivial genus-two involution leaves only quotient genus zero or one. Each has exactly two geometric fixed points.

The induced nontrivial involution on the genus-zero hyperelliptic quotient has two geometric fixed points. Neither is a branch point: otherwise sigma and h would fix the same point on C, each acting by -1 on its tangent line (a nontrivial finite-order automorphism fixing a point cannot act trivially on the tangent in characteristic zero). Their nontrivial product would then have derivative +1, impossible. Over each of the two fixed base points sigma either fixes both lifts or exchanges both; exactly one fixed base point is of the first type, because sigma has precisely two fixed points. The other is of the first type for h*sigma. Each is consequently Galois-fixed separately. In particular the genus-zero quotient has rational points and is P^1, and a rational coordinate t sends the two fixed points to 0,infinity. The base involution becomes t->-t. All six branch points are finite, nonzero, paired by sign, and the curve has the form
    s^2=d*(t^2-a)*(t^2-b)*(t^2-c)
over Q, where d is rational and the unordered set {a,b,c} is Galois-stable.

If at least four of the six geometric branch points are rational, at least two of a,b,c are rational, hence all three are rational. Both degree-two elliptic quotients then have full rational 2-torsion, by the explicit equations with cubic roots a,b,c and reciprocals 1/a,1/b,1/c respectively. Both belong to the isogeny class of E_N and section 3 shows that only E_N has full rational 2-torsion. They therefore have j=1728 and are Q-isomorphic to each other. The classification in theory-constructive-family-cm-quotient-obstruction.md, section 2, applies now without any initial assumption on the rationality of the involution's fixed points or on the squared roots. Up to relabeling the squared roots must be {-2b,b,4b}, and equality of the quotient twists requires b=+/-2*w^2 with w nonzero rational. For the positive sign none of the six branch points is rational, and for the negative sign exactly two are rational. This contradicts the assumption of at least four.

Thus any such genus-two curve with at least four rational Weierstrass points has no rational degree-two elliptic morphism. Combined with section 4, if one seeks a genus-two rational-parameter twist construction with four rational branch points and two independent rational sections, the only remaining optimal quotient degrees are even and at least four. In this application the independent sections give independent morphisms from the double cover to E_N by quadratic descent; their induced Jacobian homomorphisms are independent over Q, since End_Q(E_N)=Z, and in dimension two they imply J is Q-isogenous to E_N^2. The exclusion of degree two also applies directly to the desired one-quadratic branch pattern, which would have at least four rational branch points. We have not proved that such a genus-two construction with degree 4 or higher exists or is impossible.

## 6. Literature audit and handoff

The November 11, 2026 Achenjang–Woo preprint arXiv:2611.16062 was already audited in the earlier reparametrization and CM-quotient notes; rechecked its actual HTML, Definition 10.4 and Theorem 10.1. Its rank-two application requires a square ratio of two translated nonzero roots, so cannot be invoked for the congruent-number j=1728 class (ratios -1,2,1/2). Its prime-value theorem treats a single positive-definite quadratic norm form. The present obstruction identifies what would have to change geometrically before that theorem could be applied to a different genus-two family. It does not address the unresolved mutual Legendre symbols of the existing prime-index sequence.

Verification: counted E_1 over F_5 and F_13 exactly; exhaustively verified the norm lemma for all odd n=3..501 and every c satisfying D*c^2=-1 mod n, for D=1,2,4. All 544 cases PASS (160,224,160 respectively). These finite checks are not the proof; the norm argument is uniform and uses Euclideanity. No repository-wide test suite, computer algebra isogeny classification, formal proof checker, or independent analytic-rank computation was run.

New result: odd optimal degree exclusion for the entire rational congruent-number isogeny class; coordinate-free degree-two branch obstruction. Remaining possibilities: degree 4 and higher even-degree gluing, higher-genus constructions, or an arithmetic approach to actual shared-index prime factors / higher descent. No new exact-rank specialization, no proof of infinitely many exact-rank-two twists for j=1728, no analytic-rank comparison, no full BSD proof. No priority claim.
