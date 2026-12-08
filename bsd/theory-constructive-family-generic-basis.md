# BSD — exact integral Mordell–Weil group of the constructive family over Q(t)

Follow-up to theory-constructive-rank-two-family.md at defd2263. The subject is the generic elliptic curve over the rational function field, NOT the upper bound for every number-field specialization. We prove that the two previously constructed points generate the entire free part, with no saturation index, and identify all torsion. We also correct the literature attribution: this parametrization is precisely a specialization of the Rubin–Silverberg 2001 construction. No mathematical priority is asserted. The proof uses symbolic identities, quotient morphisms and square classes, not point enumeration; no executable tests or independent formal proof-assistant verification were performed.

## 1. Known construction and attribution

K. Rubin and A. Silverberg, Rank frequencies for quadratic twists of elliptic curves, Experimental Mathematics 10 (2001), 559–569, DOI 10.1080/10586458.2001.10504676, https://www.math.uci.edu/~asilverb/bibliography/ranksQt.pdf . Corollary 3.3 on author-version page 5 (PDF index 4) was visually inspected; Remark 2.12 and Lemma 2.5 were read in the extracted text. The authors give rank exactly two over Q(u) for a sextic twist of a cubic x^3+a*x^2+b*x.

In our constant curve E_6:y^2=x^3-36*x, translate x to x'=x+6, so a=-18, b=72. Substitute u=36*t into the polynomial of Corollary 3.3:
    -a*b*(u^2+b^2)*(u^4+2*b^2*u^2-a^2*b*u^2+b^4)
      = 1296^4*(t^2+4)*(t^2-2)*(t^2-8).
The square factor is 1296^4, and the change of twist coordinate rescales y by 1296^2. The two displayed points become (in coordinates F(t)*y^2=x^3-36*x)
    (t^2-2,1), (16/t^2-2,8/t^3).
These are the two points in the preceding note after its Weierstrass change of variables. Thus even the explicit family, not only the existence of rank-two families, occurs in the literature. Its generic rank is already known. The integral basis proof below is supplied separately and does not rely on a claim that the published paper proved saturation for this example.

## 2. The curve and its two degree-two quotient morphisms

Put A=t^2+4, B=t^2-2, C=t^2-8, F=ABC, N=6F, and k=Q(t). Let E_t/k have equation
    Y^2=X^3-N^2*X.
The two sections are
    P=(F*B,F^2),
    Q=(-2*F*C/t^2,8*F^2/t^3).
The polynomial F has six distinct roots over Qbar. Let D be the smooth projective curve with affine equation s^2=F(t). It has genus two by the degree-two map to the t-line with six simple branch points. Define commuting involutions
    h:(t,s)->(t,-s),
    a:(t,s)->(-t,s),
    b=a*h:(t,s)->(-t,-s).
Over k(s), the map (X,Y)->(X/F,Y/(F*s)) identifies E_t with E_6. Descent identifies E_t(k), as an abelian group, with the Q-morphisms f:D->E_6 satisfying f composed with h = -f. Indeed such an equality on generic coordinates is exactly the quadratic descent condition, and a rational map from a smooth projective curve to a projective elliptic curve extends to a morphism everywhere.

The points P,Q correspond respectively to
    pi_P(t,s)=(t^2-2,s),
    pi_Q(t,s)=(16/t^2-2,8*s/t^3).
They satisfy the E_6 equation identically. Both are degree-two morphisms: for pi_P, t^2=x+2 and s=y; for pi_Q, t^2=16/(x+2) and s=y*t^3/8. Thus each function field extension has degree at most two, and is exactly two because the corresponding nontrivial involution fixes the two coordinates. In particular pi_P is the quotient by a and pi_Q the quotient by b. Both maps intertwine h with negation on E_6. The pullbacks of the invariant differential dx/(2y) are
    pi_P^* omega = t*dt/s,
    pi_Q^* omega = -2*dt/s.
These span the two-dimensional space of holomorphic differentials over Q. Pullback of omega is additive under pointwise addition of maps, and a nonconstant morphism in characteristic zero has nonzero differential. This also proves independence modulo torsion of P and Q directly.

## 3. Every point is in the half-saturation of the displayed subgroup

For any anti-invariant morphism f corresponding to R in E_t(k), define
    f_plus=f+f composed with a,
    f_minus=f-f composed with a.
The first is invariant under a, the second is invariant under b, since f composed with h=-f and the involutions commute. Both are anti-invariant under h. Therefore the first factors through pi_P, the second through pi_Q, as morphisms E_6->E_6 over Q (descent through the quotient, or the equality of invariant function fields followed by extension of rational maps). This also holds if a factored map is constant.

Every Q-morphism E_6->E_6 is a translation followed by an endomorphism, by subtracting its value at the origin and using the pointed-morphism property of elliptic curves. The geometric endomorphism ring is Z[i], with complex conjugation acting by i->-i, so the Q-endomorphism ring is Z. Since h descends to negation on each target, the factored maps obey u(-z)=-u(z), and their translation constants have order dividing two. We obtain integers n,m and T_+,T_- in E_6(Q)[2] such that
    f_plus=[n] pi_P+T_+,
    f_minus=[m] pi_Q+T_-.
Adding and descending proves the relation
    2R=nP+mQ+T,
where T belongs to the rational 2-torsion of E_t. Thus any saturation index of the known subgroup is a power of two, and its quotient is killed by two. This avoids inferring integral generation from rank equality alone.

## 4. Square-class proof of full saturation over Q(t)

Use the full rational 2-descent homomorphism
    delta:E_t(k)->(k*/k*^2)^3,
    delta(X,Y)=(X,X-N,X+N)
with the standard root-value replacement at vanishing factors and the trivial class at infinity. It is the same map used in the preceding note; its homomorphism property follows from the chord-and-tangent divisor relation (and the root-value formula). We only use that it is a homomorphism and kills doubles.

For T0=(0,0) and T1=(N,0), substitution gives the square classes
    P:  (AC,AB,BC)
    Q:  (-2AB,-2AC,BC)
    T0: (-1,-N,N)
    T1: (N,2,2N).
Use the ordering of Q(t) determined by the sign for sufficiently large positive real t, and the Gauss valuation extending v_2 from Q to Q(t). On polynomials this valuation is the minimum 2-adic valuation of the coefficients; on quotients it is the difference of these minima. Multiplicativity follows by reducing normalized polynomials modulo 2 in the integral domain F_2[t]. All A,B,C have valuation zero and N has valuation one.

The sign triples for P,Q,T0,T1 respectively are
    (+,+,+), (-,-,+), (-,-,+), (+,+,+).
Their valuation-parity triples respectively are
    (0,0,0), (1,1,0), (0,1,1), (1,1,0).
In a linear relation over F_2 among the four images, the signs give equality of the Q and T0 coefficients. Third-coordinate valuation then forces both to vanish, and first-coordinate valuation forces the T1 coefficient to vanish. Finally AC is not a square in Q(t): the irreducible polynomial t^2+4 has valuation one in AC, since it is coprime to t^2-8. Thus the P coefficient also vanishes. The four images are independent.

Return to 2R=nP+mQ+T from section 3. Applying delta, independence forces n,m even and T=O (write T in the T0,T1 basis of E_t[2]). It follows that
    R-(n/2)P-(m/2)Q belongs to E_t(k)[2].
This proves generation with no residual saturation index. For uniqueness, the independent differential pullbacks in section 2 show that a relation rP+sQ+T=O forces r=s=0, then T=O. Consequently the entire group is
    E_t(Q(t)) = Z*P direct sum Z*Q direct sum (Z/2)^2.
In particular its exact rank is two and its torsion consists precisely of the four 2-torsion points.

## 5. What can and cannot be deduced for rational specializations

For every odd integer t0>=5, F(t0) is nonzero and the elliptic family has good specialization at t0. The specialized sections P(t0), Q(t0) remain independent modulo torsion by the uniform numerical-parameter square-class proof of the preceding note. Specialization therefore injects the generic group into E_{6F(t0)}(Q), with image exactly the subgroup generated by these two points and the four 2-torsion points. Every rational-function section is accounted for by the two generators and 2-torsion. In particular, if some specialization has rank greater than two, any rational point independent of the two specialized generators cannot be a specialization of a rational-function section.

However specialization can add rational points. Generic rank two is not an upper bound on the Mordell–Weil rank of every fiber, and generic saturation need not imply saturation of the specialized subgroup at odd primes. The mod-2 independence only controls 2-saturation relative to the torsion-free part (if no additional generators are considered, it does not assert that the entire fiber group is generated).

No analytic rank, uniform upper bound for the specialized rank, or finiteness of Sha for these fibers follows. The intended universal rank-two BSD converse is still blocked. The exact generic group is a useful constructive classification for one specific family, not a proof of BSD. Any next step toward a number-field rank upper bound must supply an independent specialization arithmetic input rather than treating generic rank as a fiberwise upper bound.
