# BSD — conductor gaps, complex twisted derivatives and the analytic rank offset

Continuation of theory-rank-two-heegner-conductor-gaps.md at 8f868fe4. We combine the preceding integral conductor-gap theorem with the classical twisted Gross-Zagier theorem, carefully distinguishing ordinary regularized p-adic points from rational Heegner points. We obtain a complex analytic order formula with a nonnegative finite exceptional contribution, not a proof of the base rank-two converse.

## 1. Hypotheses and sources

Let E/Q be modular of conductor N, F imaginary quadratic satisfying the classical Heegner hypothesis (every prime dividing N splits), p an odd good ordinary prime splitting in F, and F_infty/F the anticyclotomic Z_p-extension with layers F_n of degree p^n. Let H_m be the ring class field of conductor p^m, H_0 the Hilbert class field. Assume F_infty is contained in the union of H_m, as in the usual anticyclotomic construction. Assume E(F)[p]=0. Use the actual compatible regularized Heegner system z_n obtained by tracing to F_n the ordinary points in E(H_m) tensor Z_p. Suppose the integral derived class D and its lift satisfy the hypotheses of 8f868fe4 with D nonzero; put s=v_p(D).

For the rank-two CM application these are conditional on the relevant hypotheses of Calonge Fabregat, arXiv:2611.09192v1 (6 Nov 2026), section 5.6 and Theorem 5.9, https://arxiv.org/html/2611.09192v1 . The actual text was checked this session: it states the regularization, traces, divisibility and nonzero derived coefficient under its Hypotheses 5.1. We do not verify all those hypotheses for E_34 or E_210. Do not equate this anticyclotomic tower with the earlier ordinary cyclotomic towers.

For complex input use Gross-Zagier and Zhang's ring class character formula, as stated in Henri Darmon, Rational points on modular elliptic curves, Theorem 3.20, printed p.40, and the functional equation Theorem 3.15, printed pp.37-38, https://www.math.mcgill.ca/darmon/pub/Articles/Research/36.NSF-CBMS/chapter.pdf (PDF indices 47-49 visually inspected). With conductor prime to N and the Heegner hypothesis, the sign is -1 for the ring class twists; the first derivative is nonzero exactly when the corresponding primitive Heegner projection is nonzero. We use this equivalence only, not a uniform formula for the normalization constants.

## 2. Compare regularized classes to actual rational Heegner projections

At layer n=k>=1 let chi be a character of exact order p^k of Gal(F_k/F). Regard chi as a character of Gal(H_m/F) for the least m>=0 such that F_k is contained in H_m. This is the primitive conductor of chi, since any character of exact order p^k is faithful on Gal(F_k/F). It is possible that m=0 for early layers; do not identify the layer index k with the ring class conductor exponent m.

Let P_m be the unregularized modular Heegner point in E(H_m). For m>0 the regularization is alpha^(-m)P_m-alpha^(-m-1)P_(m-1) with the lower-level point restricted to H_m, where alpha is the ordinary unit root. The lower term has zero chi-projection, because chi does not factor through H_(m-1). The upper term is a nonzero scalar times the projection of P_m. Restriction after the trace to F_k acts as the norm of Gal(H_m/F_k); on this chi-component the norm acts by the nonzero integer [H_m:F_k]. Norm compatibility permits computing the traced class at this minimal m instead of a larger ring class level. Hence the chi-projection of z_k is nonzero over Qbar_p exactly when the chi-projection of P_m is nonzero over Qbar_p.

If m=0, the ordinary bottom regularization has factors (1-sigma_p/alpha)(1-sigma_pbar/alpha) and a nonzero rational unit-count factor. On any chi-projection these factors are nonzero: alpha is a root of X^2-a_p X+p with complex absolute value sqrt(p) and so cannot equal a root of unity (use the algebraic embedding into C). The same equivalence holds. This argument requires the usual regularized Heegner system, not an arbitrary sequence of p-adic Mordell-Weil vectors.

The raw P_m is an actual point defined over a number field, hence belongs to a rational finite-dimensional representation E(H_m) tensor Q. Its character projections over the number field of the character values commute with extension to both C and Qbar_p. Thus vanishing is independent of the embedding used for those algebraic coefficients. This avoids assigning a complex meaning to general Q_p scalars in the regularization. Moreover, the rationalized p-adic group algebra of Gal(F_k/F) has one field factor for all primitive characters of order p^k, since Phi_(p^k) is irreducible over Q_p. A nonzero vector in that component is nonzero in EVERY embedding of the factor into Qbar_p (scalar extension of a nonzero vector over a field). If the component vanishes, all such projections vanish. This remains true for the traced regularized vector even though it has p-adic coefficients.

By Gross-Zagier-Zhang, the following equivalence is therefore exact:
    primitive p^k component of z_k is nonzero
      iff L'(E/F,chi,1) != 0 for every chi of order p^k.
If the component vanishes, all those first derivatives vanish. With sign -1, a nonzero derivative gives analytic order exactly one; a zero derivative gives odd order at least three. No assertion that the higher orders on a missing layer are all equal is needed.

## 3. Quantitative complex consequences

By 8f868fe4 the missing set J has at most s elements, stable across the tower. Among the p^n-1 nontrivial characters of Gal(F_n/F), the number having nonzero first derivative is exactly
    p^n-1 - sum_(k in J,k<=n) phi(p^k).
For n>=s this is at least p^(n-s)-1. For fixed J, the exceptional number is eventually constant, though it is not bounded by a function of s alone independently of the location of the missing levels. If s=0, all nontrivial characters in the entire tower have analytic order exactly one.

Let A_n=ord_(u=1)L(E/F_n,u) and A_0=ord_(u=1)L(E/F,u). Artin factorization over the finite abelian extension gives
    A_n = A_0 + p^n-1 + B_n,
    B_n = sum_(k in J,k<=n) sum_(ord chi=p^k) (ord_(u=1)L(E/F,chi,u)-1).
Here B_n is a nonnegative even integer, nondecreasing and eventually constant, and
    B_n >= 2*sum_(k in J,k<=n) phi(p^k).
In particular A_n-p^n stabilizes and is bounded below by A_0-1. The count of missing levels supplies no upper bound for the sizes of their higher analytic orders. If n is not missing, A_n-A_(n-1)=phi(p^n) exactly. If it is missing, the increment is at least 3*phi(p^n).

For the intended auxiliary-field setup, E/Q has algebraic rank two, positive root number, and the quadratic twist E^eta for F/Q has analytic rank one. Known rank-zero theory gives central vanishing of E and sign +1 makes its analytic rank a positive even integer a>=2. Factorization at the base gives A_0=a+1. Consequently
    A_n - p^n = a+B_n >= a >= 2.
This gives a sufficient complex criterion independent of the p-adic-to-real quotient conjecture:
    If A_n <= p^n+3 for ANY n, then a=2 and B_n=0.
Indeed a+B_n is even. For n>=0, equality A_n=p^n+2 is equivalent to a=2 and no missing level up to n. If the integral derived class is primitive (s=0), A_n=p^n+a at EVERY level, so the base defect a-2 is exactly the excess over p^n+2 throughout the tower. Even if a hypothetical discrepancy a>=4 existed, the same derived-class and twisted-nonvanishing statements could hold; it would simply persist in this offset. The upper bound on A_n has NOT been proved. A lower bound on Mordell-Weil rank does not supply an upper bound on analytic rank.

For any good increment n, the quotient L(E/F_n,u)/L(E/F_(n-1),u) has order phi(p^n) and its normalized leading coefficient is the product of the first derivatives of all characters of order p^n, by the exact Artin product. This quotient cancels the base L-function. Knowing every such quotient, even exactly, does not by itself determine the base order: at the level of formal analytic products one may multiply every layer by the same nonzero analytic factor vanishing at u=1, leaving all quotients unchanged. This is an information-loss statement about this method, not a construction of different elliptic curves with the same twists. Thus neither eventual nonvanishing nor the exact leading increments give the required archimedean formula.

## 4. Important restriction on rank equality

The preceding note gives an algebraic lower bound for each nonzero primitive Heegner component. It does NOT give an algebraic upper bound or equality of the increments. In particular the original Bertolini-Darmon paper, Kolyvagin's descent and Mordell-Weil groups over ring class fields, J. reine angew. Math. 412 (1990), 63-74, explicitly assumes no complex multiplication and uses a GL2(F_l) residual image in Sections 1-2 (author text retrieved at https://www.academia.edu/18583492/Kolyvagins_descent_and_Mordell_Weil_groups_over_ring_class_fields ). This cannot simply be applied to our j=1728 CM curves. A CM-compatible rank upper bound for these character spaces needs a separate theorem with verified hypotheses. We make no assertion of that upper bound, finite full Sha at higher layers, or rank equality for the anticyclotomic tower in this note.

## 5. Handoff

- Proved compatibility of primitive regularized Heegner nonvanishing with complex raw Heegner projections, including the possible conductor-zero initial layers and the absence of a common real interpretation of arbitrary p-adic scalars.
- Derived exact finite exceptional-character count, analytic rank offset and its stabilization, and a sufficient global analytic upper-bound criterion for the base rank-two converse.
- Checked source statements for twisted Gross-Zagier, functional equation and the 2026 preprint's regularization; identified the non-CM restriction of original Bertolini-Darmon descent. No independent proof audit of these external theorems.
- JS regression tests exact counts and formal order arithmetic, not L-values, actual derived Heegner classes or rank growth on particular curves. No full repository suite or formal proof checker was run.
- Next: if continuing the analytic route, seek a genuinely independent bound on the stabilized offset or an archimedean formula for the derived class. Merely adding more layers and proving nontrivial character nonvanishing cannot establish it. No proof of the needed upper bound, q_p=q_infty, general rank-two converse, BSD, or priority claim.
