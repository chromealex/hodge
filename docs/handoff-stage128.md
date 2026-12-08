# HODGE — stages 127–128: eliminate the Fermat gamma constants by a bounded-degree resultant

Base: bf34ce981e1d2bf9ecdc922ef5d5743546dc4173.

Scope. Derive a necessary special-value polynomial relation of degree at most eight for a nonzero ordinary rational invariant Hodge vector, with algebraic coefficients and without gamma constants. Show that this is genuinely an extra relation, rather than a functional identity forced by the orthogonal differential system. This uses the previously established rational Fermat-cycle normalization and geometric connected SO(5) monodromy. It does not prove that the relation fails at either test parameter.

## 1. Stage 127: separate a single gamma constant from the normalized solutions

Use the t-family F_t=sum_i x_i^6-6t product_i x_i and the rational projected Fermat cycles delta_0,...,delta_4 of docs/invariant-periods.md, transported along one common path from t=0 to the chosen smooth parameter. The prior proof of this rational basis, including the closed rotation-difference simplex cycle and its residue integral, is an explicit dependency. No arbitrary complex solution basis is treated as a rational Betti basis.

Put zeta=exp(2*pi*i/6), theta=t*d/dt, and define the five normalized analytic solutions G_j(t)=t^j A_j(t^6), j=0,...,4, with A_j(0)=1. Their rational coefficients follow directly from the invariant equation

    theta(theta-1)(theta-2)(theta-3)(theta-4) f
      = t^6 (theta+1)^5 f.

Explicitly,

    A_j(s) = _5F_4((j+1)/6 repeated 5 times;
                     (j+6-k)/6 for k=0,...,4 with k!=j; s).

Indeed the coefficient ratio for consecutive powers of s is the quotient of (r+(j+1)/6)^5 by the five factors (r+(j+6-k)/6), one of which is r+1. These are rational-parameter hypergeometric G-series at the origin; they are solutions of the geometric Picard-Fuchs equation and their derivatives are G-functions there. The values used below are analytic continuations of their specified germs along the common path. For both original t>1 the initial power series is not evaluated beyond its disk of convergence without continuation.

For a rational Betti vector written in the transported cycle basis with coefficients c_i in Q, put

    b_j^0 = (1-zeta^(j+1))^6 * 6^j/j!
                * sum_(i=0)^4 c_i zeta^(i(j+1)).

By the Dirichlet integral and rotation computation of stage 36 its holomorphic period, up to a common nonzero scalar, is

    f_c(t)=sum_(j=0)^4 b_j^0 Gamma((j+1)/6)^6 G_j(t).

The common factor does not depend on j or t. The Fourier matrix is invertible, so c!=0 implies some b_j^0!=0. The coefficient field is Q(zeta); the support is symmetric under j -> 4-j because the Fourier sums for these two indices are conjugates and the other factors are nonzero.

Let R=Gamma(1/3)^6/pi^3, a positive nonzero constant. The reflection and duplication identities of the gamma function give exactly

    Gamma(1/6)=2^(-1/3)*sqrt(3)*Gamma(1/3)^2/sqrt(pi),
    Gamma(2/3)=2*pi/(sqrt(3)*Gamma(1/3)),
    Gamma(5/6)=2*pi/Gamma(1/6).

Thus the five sixth powers divided by pi^3 are

| j | Gamma((j+1)/6)^6 / pi^3 |
|---:|---|
| 0 | (27/4) R^2 |
| 1 | R |
| 2 | 1 |
| 3 | (64/27) R^(-1) |
| 4 | (256/27) R^(-2) |

Absorb these five nonzero rational prefactors into b_j^0 to obtain b_j in Q(zeta). This reduces the actual rational-cycle period to a common nonzero factor times sum_j b_j R^(2-j) G_j(t). Neither rationality nor transcendence of R is assumed.

Let S={j:b_j!=0}, j_min=min S, j_max=max S, and d=j_max-j_min. For independent indeterminates x_j,y_j and r define

    P_b(x;r)=sum_(j in S) b_j x_j r^(j_max-j),
    Q_b(y;r)=sum_(j in S) b_j y_j r^(j_max-j).

These have degree at most d in r, with leading and constant coefficients associated to j_min and j_max. If c is a nonzero rational invariant Hodge vector at smooth nonzero t_0, the Hodge condition gives f_c(t_0)=theta f_c(t_0)=0. The same constant R is a common nonzero root of

    P_b(G(t_0);r), Q_b(theta G(t_0);r).

For d>=1 define the fixed-degree Sylvester determinant

    Res_b(x,y)=Res_r(P_b(x;r),Q_b(y;r)),

where the two coefficient lists are padded to degree d. Common-root vanishing implies Res_b(G(t_0),theta G(t_0))=0 even when degrees drop at t_0. This resultant is homogeneous of bidegree (d,d) in the two coefficient lists, so its total degree in the ten variables x_j,y_j is at most 2d<=8. Its coefficients are in Q(zeta), with no gamma constants or unknown comparison multipliers. Since support is symmetric, the nonzero possible d are 2 and 4 (d=0 is the support {2}). In the d=0 case the necessary equation is G_2(t_0)=0, degree one, and G_2 is not identically zero. No claim is made that the resultant condition is sufficient: it can vanish for a common root other than R, or for degree degeneracy.

## 2. Stage 128: nontriviality relative to geometric monodromy

It is essential to prove that the resultant is not already an identity on the solution system. Use the connected geometric monodromy SO(5) of stages 37–40 and its finite audit of stages 100,106. This is a geometric hypothesis, not a comparison with fixed-fiber arithmetic monodromy.

The five functions G_j differ from the actual rational Betti period functions by a constant invertible matrix over C (Fourier matrix and nonzero gamma normalizations). Hence on their value space E=C^5 there is a constant nondegenerate symmetric bilinear form B, obtained from the polarization by that basis change, preserved by connected monodromy. The pair

    x=G(t), y=theta G(t)

is an ordered independent isotropic pair at every smooth nonzero t: the holomorphic residue and its first derivative span F^3 of the invariant weight-four block and this subspace pairs to zero with itself by the bilinear relations. The independence is the invariant Jacobian-ring residue calculation. We work over C here; no assertion that the matrix of B in this basis is algebraic is needed.

Lemma. For every choice of nonzero b with d>=1, Res_b is not identically zero on the variety of ordered independent B-isotropic pairs in E.

Proof. For r!=0 write l_r(x)=P_b(x;r). The two linear forms l_r and its r derivative are independent: the support has at least two distinct exponents, and their coefficients at a nonzero r cannot be proportional for distinct exponents. The nonzero isotropic cone has dimension four. Inside E the joint kernel of these two forms has dimension three, and cannot be totally isotropic for a nondegenerate five-dimensional symmetric form (the maximal isotropic dimension is two). Its intersection with the isotropic cone therefore has dimension at most two. The incidence variety of these intersections with r ranging over C* has dimension at most three. Its projection closure cannot contain the four-dimensional isotropic cone. Consequently a general isotropic x gives a polynomial P_b(x;r) having no repeated nonzero root. Also take x with both extreme support coordinates nonzero; these are nonempty open conditions because the isotropic cone spans E. Thus P_b(x;r) has exact degree d and d distinct nonzero roots.

There is one more exceptional condition to avoid: B(x,-) proportional to l_r for some r!=0. The projective lines of the l_r lie in an algebraic curve in P(E*), and their B-dual lines also lie in a curve. The projective isotropic quadric has dimension three, so a general isotropic x avoids this condition for every r. Choose x satisfying all the preceding open conditions.

For each of the finitely many roots r of P_b(x;r), l_r is therefore nonzero on x^perp. The isotropic cone inside x^perp spans x^perp: its quotient by the radical C x is the nondegenerate three-dimensional quadratic space, whose isotropic cone spans it. That cone in x^perp is irreducible, since its quadratic equation has rank three. Consequently there exists an isotropic y in x^perp, not proportional to x, such that l_r(y)!=0 for every root r of P_b(x;r). This follows by avoiding the finitely many proper linear sections of that irreducible cone and its radical. Then P_b(x;r) and Q_b(y;r) have no common root. Since the first has exact degree d, their degree-d padded Sylvester determinant is nonzero (equivalently use the product of Q_b(y;r) over the roots of P_b, with its leading-coefficient factor). This proves the lemma.

By Witt extension the group SO(B) acts transitively on ordered independent isotropic pairs: an isometry between their two-dimensional totally isotropic spans extends to the full space; if its determinant is -1, a reflection in a nonisotropic vector of the target span's orthogonal complement fixes that span pointwise and corrects the determinant. Thus the connected geometric monodromy orbit of the actual pair at any smooth nonzero basepoint is Zariski dense in that pair variety. If the resultant were identically zero on the analytic germ, continuation along every loop would make it zero on that orbit, contradicting the lemma.

More precisely, at any fixed smooth nonzero t the polynomial is nonzero somewhere on the connected monodromy orbit closure of the pair at t. This rules out the possibility that the resultant is just a polarization or orthogonality identity of the period system at that t. The result also supplies the corresponding nontriviality for the d=0 coordinate relation, since the nonzero isotropic cone spans E. It does not claim that every point of that orbit is the chosen value of the periods at t or that analytic continuation acts as field automorphisms of the chosen numerical values.

## 3. Consequence and scope of a possible specialization theorem

The following pointwise sufficient condition is now rigorous, conditional on the earlier rational basis and geometric period identification: if at a specified algebraic smooth nonzero t_0 no algebraic polynomial relation of total degree at most eight on (G(t_0),theta G(t_0)) occurs other than those identically satisfied on its connected monodromy pair orbit closure, then the invariant rational Hodge rank is zero there. This is stronger as an explicit target than simply asking whether a gamma-normalized period ratio is irrational: the possible obstruction is an algebraic-coefficient polynomial in ten fixed G-function values with uniformly bounded degree. The absence of extra degree-eight relations is a sufficient condition, not a necessary one, and is not proved here.

Literature: André, G-functions, motives, and unlikely intersections — old and new, DOI 10.4171/RLM/1075 (published January 30, 2026; publisher abstract checked), describes global relation and height methods. The updated text of Baldi–Binyamini–Urbanik, Algebraic Hodge generic points are dense, arXiv:2606.08882, dated November 25, 2026, was accessible through the arXiv abstract page with indexed full text. Its introduction, Definition 4.1 and the indexed discussion of Theorem 4.2 and Theorem 6.6 describe the abundance and effective density of points without extra bounded-degree period relations; the introduction explicitly mentions Dwork families. The direct v2 HTML URL was inaccessible. We have not audited the complete proof or derived its constants for our operator. Its density statements do not certify either of the particular rational z values (nor the corresponding algebraic t values). In particular we do not infer a p-adic vanishing of the resultant from a single complex vanishing. Bombieri's global-relations method has additional hypotheses, and the conjugate/specialization control must actually be supplied. The fact that the initial G-series are rational is insufficient for this.

The remaining goal is thus to prove nonvanishing of this family of resultants at each of the two specific parameters for all nonzero rational cycle coefficient vectors, or to obtain a genuine pointwise specialization theorem implying it. We have not obtained that theorem. The new relation eliminates gamma constants without assuming de Rham descent, weak absoluteness, spin comparison, or a complex-to-p-adic compatibility for the particular Hodge vector. No numerical evaluation, finite-height search, historical regression or CI run was performed. The earlier conditional noninvariant rank account and ordinary invariant Hodge rank 0 or 1 remain unchanged. No general Hodge conjecture proof, counterexample, or novelty claim.

References: docs/invariant-periods.md; docs/handoff-stage100.md; docs/handoff-stage106.md; standard gamma reflection and duplication identities and Sylvester resultant; Witt extension and elementary dimension theory; external sources cited in section 3.

Files: this handoff and README summary.
