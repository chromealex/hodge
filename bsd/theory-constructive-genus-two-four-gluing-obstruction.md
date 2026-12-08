# BSD — degree-four gluing obstruction with four rational Weierstrass points

Follow-up to theory-constructive-genus-two-odd-gluing-obstruction.md at 3e0c5f5b. This note excludes optimal degree-four elliptic quotients for smooth genus-two curves with at least four rational Weierstrass points whose Jacobian is Q-isogenous to E_N^2. It also classifies all rational anti-isometries of E_N[4] with itself and identifies their polarized quotients. The other members of the isogeny class are excluded under the Weierstrass hypothesis without classifying all their 4-torsion anti-isometries. These are geometric exclusion results, not a proof of new rank-two infinitude or BSD. No originality claim is made.

## 1. Input and scope

Let E=E_N:y^2=x^3-N^2*x, N nonzero rational, and C a smooth geometrically connected projective genus-two curve over Q. Assume J=Jac(C) is Q-isogenous to E^2. Retain the preceding note's rational isogeny class calculation: the four members up to rational isomorphism consist of E (full rational 2-torsion) and its three degree-two neighbors (each with rational 2-torsion of dimension one). All optimal elliptic quotient degrees are even, by the previous odd-degree obstruction. If C has at least four rational Weierstrass points, the previous note also excludes degree two.

We use the Frey–Kani construction and the degree-two reducibility criterion as in Franciosi–Pardini–Rollenske, (p,d)-elliptic curves of genus two, arXiv:1611.06756, https://arxiv.org/pdf/1611.06756, propositions 2.3–2.4 and lemma 2.5 (PDF indices 2–3 visually checked in this session). An optimal degree-n quotient and its complementary elliptic curve give J as a polarized quotient of A x B by the graph G of a Galois-equivariant Weil anti-isometry alpha:A[n]->B[n]; the pullback of its principal polarization is n times the product principal polarization. As in the preceding note, A and B are Q-isogenous to E. We only need the degree-two converse criterion over the algebraic closure, and the quotient maps over Q. Under our four-rational-Weierstrass-points hypothesis a rational base point exists, so the Abel–Jacobi map can be defined over Q.

## 2. Rational 2-torsion bound for every even gluing degree

For any even n and such graph G, let pi:A x B -> J be the quotient. There is a Galois-equivariant exact sequence
    0 -> B[2] -> J[2] -> G/2G -> 0,
where the left term is naturally identified with (A[2] x B[2])/G[2] using the graph alpha restricted to A[2], and G/2G is isomorphic as a Galois module to A[2] via multiplication by n/2 on A[n].

To verify exactness, lift a geometric point j of J[2] to z in A x B. Then 2z is in G and its class modulo 2G is independent of the lift. The resulting map is surjective because multiplication by 2 is surjective geometrically on the abelian variety. Its kernel is precisely the image of (A x B)[2]: if 2z=2g for g in G, replace z by z-g. The kernel of pi on (A x B)[2] is G[2]. The quotient of the two 2-torsion modules by the graph is B[2], via (s,t)->t-alpha(s). These identifications prove the claim. Taking invariants, which is left exact but not generally right exact, yields only the bound
    dim J[2](Q) <= dim A[2](Q)+dim B[2](Q).
The restriction of alpha gives A[2] isomorphic to B[2], so the two dimensions are equal.

For a genus-two Jacobian the 15 nonzero geometric 2-torsion points correspond to the 15 unordered pairs of distinct geometric Weierstrass points: send {W_i,W_j} to the divisor class W_i-W_j. The class is of order two since 2W_i and 2W_j are hyperelliptic fibers. It is nonzero and the distinct pairs give distinct classes by the uniqueness of effective degree-two divisors outside the hyperelliptic pencil (Riemann–Roch). The correspondence is Galois equivariant. Thus four rational Weierstrass points give at least six nonzero rational 2-torsion points, forcing dimension at least three. In particular A and B must each have full rational 2-torsion. By the isogeny class calculation both are Q-isomorphic to E.

This restriction is uniform in the even degree n, not just n=4. It does NOT imply that all of J[2] is rational or that the extension of modules splits.

## 3. Exact Galois centralizer on E[4]

Write T0=(0,0), T1=(N,0), T2=(-N,0). Choose halves R0,R1 with 2Rj=Tj for j=0,1. They form a basis of E[4] over Z/4 since their doubles form a basis of E[2]. For a Galois element sigma let m,c,t in F_2 describe its signs on sqrt(N), i, sqrt(2), respectively.

For completeness, the signs of the square roots of x(2Z)-e_j determine translation of Z by T in E[2], ignoring zero roots. For any finite half Z with y(Z)!=0 use the identity
    r_j(Z)=((x(Z)-e_j)^2-B_j)/(2y(Z)), B_j=product_(k!=j)(e_j-e_k).
The duplication formula shows r_j(Z)^2=x(2Z)-e_j. Translation by T_j fixes r_j; translation by either other nonzero 2-torsion point negates r_j. This was proved directly in theory-constructive-genus-one-governing-character-descent.md, section 2; it depends only on the split cubic, not on d=187. Here Z is of exact order four, so y(Z) and all relevant denominators are nonzero.

At R0 the two nonzero roots are sqrt(-N) and sqrt(N). Their signs under sigma are c+m and m. For a translation a*T0+b*T1 the signs at e_1 and e_2 are a and a+b. Hence sigma(R0)-R0=(m+c)*T0+c*T1. At R1 the nonzero roots are sqrt(N) and sqrt(2N), with signs m and m+t. At e_0 and e_2 the signs of a*T0+b*T1 are b and a+b. Hence sigma(R1)-R1=t*T0+m*T1. The matrix in the R0,R1 basis is therefore
    rho_4(sigma)=I+2*(m*I+c*C+t*T),
    C=[[1,0],[1,0]], T=[[0,1],[0,0]],
with the parenthesized matrix over F_2. This also applies when N has a special square class, because no independence of m from c,t is needed.

An invertible matrix alpha over Z/4 commutes with rho_4 precisely if its reduction M modulo 2 commutes with every m*I+c*C+t*T. The scalar term is irrelevant. Since Q(i,sqrt(2))/Q is biquadratic, the pairs (c,t)=(1,0),(0,1) both occur, regardless of m. The common centralizer of C and T in GL_2(F_2) is {I}: commuting with T forces M=[[a,b],[0,a]], a=1; commuting with C then forces b=0. Conversely every M=I lifts to matrices commuting with rho_4. Thus all equivariant automorphisms of E[4] are
    alpha=I+2X, X in Mat_2(F_2).
In dimension two the multiplier of the Weil pairing is the determinant; anti-isometry means det(alpha)=-1 mod 4, equivalent to tr(X)=1. Exactly eight X satisfy this condition.

## 4. All eight quotients reduce to a second degree-two gluing

Take the degree-four graph G={(P,alpha(P)):P in E[4]}. It contains the diagonal Delta[2] since alpha is identity on E[2]. The isogeny
    psi:E x E -> E x E, (P,Q)->(P+Q,P-Q)
has kernel Delta[2] and pulls back the product principal polarization to twice itself (psi^dagger psi=[2]). Consequently the degree-four polarized quotient factors as psi followed by a degree-four isogeny from the new E x E, with kernel
    G'=psi(G) subset (E x E)[2].
The second isogeny pulls the descended principal polarization back to twice the product polarization: this follows from equality of pullbacks through psi, using injectivity of pullback on rational polarization homomorphisms.

Identify E[2] with F_2^2 using T0,T1. For P in E[4] put v=2P in E[2]. Since alpha(P)=P+X(v), direct substitution gives
    G'={((I+X)v,Xv):v in E[2]}.
The map in this description is injective, as the sum of its two coordinates is v.

If det(X)=0, its trace one and characteristic polynomial z^2+z imply X has distinct eigenvalues 0,1. Write E[2]=L0 direct sum L1 for the corresponding lines. Then G'=L0 x L1. The quotient is a product of the degree-two quotients E/L0 and E/L1. Its product principal polarization has pullback twice the product principal polarization; by the same uniqueness of descent it is precisely the descended polarization. It is geometrically decomposable and cannot be the canonical polarization of a smooth genus-two Jacobian.

If det(X)=1, its characteristic polynomial z^2+z+1 is irreducible; X^2=I+X and X^3=I. Therefore both factors in the formula for G' are invertible, and G' is the graph of X*(I+X)^(-1)=X^2. This is a degree-two anti-isometry (all automorphisms of E[2] preserve its pairing) of order three. It is not induced by a geometric automorphism of E, since Aut(E,O)={+/-1,+/-i} and its action on E[2] has order at most two. The Frey–Kani degree-two reducibility criterion shows that this principally polarized quotient is geometrically indecomposable. We need not establish descent of a genus-two theta curve for every abstract quotient: when the quotient is the given J(C), it already comes with such a curve.

There are exactly two trace-one invertible matrices over F_2, namely [[0,1],[1,1]] and its square [[1,1],[1,0]]: trace one gives the two choices for diagonal entries and determinant one forces both off-diagonals one. The other six trace-one matrices are singular. Thus the rational self-gluing classification at degree four is exactly six decomposable cases and two cases reducing to the order-three degree-two gluing.

In the latter case the two elliptic factors of the second E x E embed into J because a graph intersects each coordinate axis trivially. Their induced polarization restrictions have degree two, and their dual quotient maps J->E are optimal. If C has a rational point, composing its rational Abel–Jacobi embedding with either quotient yields a rational morphism C->E of degree two (the norm/pullback degree identity). In our application the assumed rational Weierstrass points provide such a point. Hence the degree-two branch obstruction of the preceding note applies, contradicting at least four rational Weierstrass points.

## 5. Conclusion and boundary

Combining sections 2–4 gives the theorem:
    If Jac(C) is Q-isogenous to E_N^2 and C has at least four rational Weierstrass points, no optimal rational elliptic quotient has degree four.
Indeed section 2 forces both elliptic factors to be E, so section 4 either contradicts smoothness or supplies a rational degree-two elliptic morphism, itself excluded under the branch-point hypothesis.

Together with the earlier results, all optimal degrees below six and all odd degrees are excluded under the same hypothesis. We do not exclude degree six, eight, or any larger even degree here. The classification of degree-four self-gluings does NOT classify all genus-two Jacobians isogenous to E^2 without the rational-Weierstrass hypothesis, and does not show that no degree-four elliptic maps exist. The two indecomposable cases explicitly show why that stronger statement would be unjustified.

For the desired rational-parameter double cover with four rational branch points and two independent sections into the congruent-number twist, the preceding note explains why genus two forces the Jacobian to be Q-isogenous to E_N^2. Thus this removes degree four as an escape route from the one-quadratic branch obstruction. No alternate parameter family, specialized exact rank-two certificate, analytic rank, or BSD proof is obtained.

## 6. Handoff and verification

- New symbolic results: even-degree rational 2-torsion bound; explicit full 4-torsion Galois centralizer on E_N; classification of eight equivariant anti-isometries; degree-four exclusion under the four-rational-Weierstrass-points hypothesis.
- Independent finite verification: enumerated all 256 matrices over Z/4, retaining determinant 3 and commutation with I+2C and I+2T. Exactly eight survive. Checked the reduction and trace criterion and the four kernel points of G' for each survivor; six product-line cases, two graphs of order-three automorphisms, all PASS. The Galois formula and degree argument are uniform symbolic proofs, not extrapolated from this finite enumeration.
- Rechecked the Frey–Kani polarized gluing theorem and degree-two reducibility criterion in the paper above. No repository-wide test suite, independent computer-algebra genus-two construction, or proof-assistant verification was run. No priority claim.
- Next: investigate degree six (odd part 3 and even part 2 must be treated together), or higher even powers of two; alternatively switch to a higher-genus construction. This is a negative feasibility result, not a solution to the outstanding arithmetic or analytic rank problem.
