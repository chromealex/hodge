# AR142 — Bad-prime logarithmic flags and a rank-sensitive saturation criterion

## Scope and corrected status

Retain AR85, AR86, AR93, AR99-RUN-01, AR127, AR135–136 and completed AR140, with their earlier dependencies. Let E=Q(X), X^3=5, e=1-4X+2X^2, C: 1+3Y^2=4U^11/e, J=Jac(C), Gamma=J(E) (torsion-free by AR86), and P the known trace point t=-2, U=1. The target here is the retained first coefficient chart and its associated rational trace points satisfying t=-2 mod121 by AR127, plus P. We do NOT assert that every rational point of the unrestricted trace curve satisfies this 11-adic congruence: AR127 uses the first-chart arithmetic hypotheses. Earlier Beal reductions remain dependencies.

AR141 workflow 48605710069, finite job 149363923597, failed at compilation because boost/multiprecision/cpp_int.hpp was missing; its audit was skipped. No fifth-layer global certificate. Recompiled the AR141 verifier source in the local container, where the Boost header is available, and actually replayed all three candidates. The rejected prime emitted H6_ZERO; both accepted primes emitted their recorded unique MATCH and AR141_FINITE_COMPLETE, with the exact orders and H6 vectors as in AR141. Selected actual output is archived in ar142-ar141-replay.log. The workflow is amended to install libboost-dev and the push will trigger a new run. Neither new ideal audit has been observed. Completed AR140 gives B subset M4 and one occupied disk at 980893, and the known caps remain seven trace points/six additional primitive reduced quadruples. The unconditional class-group jobs timed out. Parallel work on the separate D=2 line and HANDOFF.md is preserved.

## 1. Prior art and a necessary distinction

Stoll, *Chabauty without the Mordell-Weil group*, arXiv:1506.04286, Theorem 2.1, Remark 2.2, and Section 3 (https://www.mathe2.uni-bayreuth.de/stoll/papers/ratpts-selmer-2016-12-07.pdf, printed pp.4–5 visually checked) already uses reductions of all p-division points and covers number fields and isogenies. Thus the general idea of recursively dividing classes to prove membership in a saturated subgroup is NOT new. Its kernel condition is crucial. AR141's potential inclusion B subset 11 Gamma is insufficient: nonzero subgroups can be arbitrarily deep in 11 Gamma.

A purely group-theoretic combination of mod-2 and mod-11 restrictions on arbitrary divided classes cannot fix this. If H is the kernel of any homomorphism of Gamma into an exponent-two group, it contains 2 Gamma, whose image in Gamma/11 Gamma is all of that quotient. So an arbitrary mod-11 class can be represented by an element passing such a 2-descent restriction. The geometric condition on the original point and its local division tower must be used. This observation is elementary CRT, not a new general descent theorem.

## 2. Local coordinate lattice and a good-reduction model at 11

The completions E over 11 are the unramified linear and quadratic fields, identified via X reducing to 3 and 3 omega respectively, with omega^2+omega+1=0. Use the five invariant differentials U^j dU/Y for j=0..4, and the abelian log in their dual coordinates at the two completions. Write Lambda for the simultaneous raw log in V0=Q_11^5 direct sum Q_11(omega)^5. The coordinate lattice L0 is Z_11^5 direct sum Z_11[omega]^5; the quadratic coordinates are ordered in pairs (1,omega).

In either completion put alpha^11=e/4, lambda=zeta11-1 and gamma^2=lambda^11/3. Over the finite extension adjoining these elements transform U=alpha(1+lambda Z), Y=gamma W. The equation becomes
    W^2=((1+lambda Z)^11-1)/lambda^11.
It is monic of degree 11 and integral: v_11(lambda)=1/10, the coefficient of Z is 11/lambda^10, and the other intermediate coefficients have positive valuation. The special fiber is W^2=Z^11-Z by the cyclotomic identity, separable since its derivative is -1. Hence the smooth odd hyperelliptic model has good reduction, as does its Jacobian. At the linear completion AR91 gives alpha in Q_11, because e/4=-1 mod121, and the extension has absolute ramification index at most 20. At the quadratic completion its ramification index is at most 220 (10 times 11 times 2).

The finite verifier counts 232 points of W^2=Z^11-Z over F121, equal to 121+1+10*11. Thus its Frobenius eigenvalues over F121 are all -11 by equality in the Weil bound, and for every finite extension of F121 the Jacobian order is (1-(-11)^n)^10, prime to 11. For a finite residue field over F11 embed it in an even-degree extension; its Jacobian group also has order prime to 11. No rational 11-torsion of the good special fiber occurs. This suffices without computing any Neron component group over E.

We obtain a certified ambient lattice bound for ALL local Jacobian logarithms. For a smooth abelian scheme over a local field of absolute ramification index at most r, a point in its formal kernel has formal parameters of valuation >=1/r. An integral invariant differential integrated in the formal coordinates gives homogeneous coefficients of degree n of valuation >=-v_11(n): use the Euler identity on the closed homogeneous differential of degree n-1, dividing by n. The logarithm thus has every integral-good-model coordinate of valuation at least min_(n>=1)(n/r-v_11(n)), with convergence since n/r grows faster than log n. For an arbitrary local point first multiply by the good special-fiber group order, a unit at 11, and divide its log by that integer. The same bound holds. Since n>=11^v_11(n), the minimum is bounded below by the minimum of 11^k/r-k. For r=20 this is -9/20 at k=1; for r=220 it is -29/20 at k=2, with later successive differences positive and increasing.

The raw differential U^j dU/Y equals alpha^(j+1)*lambda/gamma * (1+lambda Z)^j dZ/W. Here alpha is a unit, v_11(lambda/gamma)=-9/20 and the remaining coefficients in the integral good-model basis Z^i dZ/W are integral. Hence the raw log bounds are -9/10 at the linear completion and -19/10 at the quadratic one. The raw coordinates belong to unramified fields, with integral valuations, so the resulting bounds are respectively 0 and -1. In particular
    Lambda(J(E tensor Q_11)) subset Lstar
    Lstar = Z_11^5 direct sum 11^(-1) Z_11[omega]^5.
This is a containing lattice, not asserted to equal the actual local log image lattice. Define
    sigma_star: Gamma/11 Gamma -> Lstar/11 Lstar
by logarithm and reduction, identified with F11^15 by keeping the first five coordinates and multiplying the quadratic coordinates by 11 before reduction. It is a well-defined homomorphism. Its actual global image and kernel have NOT been computed. Local torsion is killed by the logarithm; no injectivity modulo 11 is presumed.

## 3. Uniform analytic expansion of the constrained arc

Set h=t+2 in 121 Z_11, w=h/11 in 11 Z_11. Write Q(w) for the local branch with U(0)=1 and Y=(t-X)/(t+X) in each completion. At all three residue roots of X^3=5, X+2 and X-2 are units and e/4 is not 1. The formula U^11=e(t^3+5)/(t+X)^3 gives a unique eleventh root near 1: the radicand is 1 mod121 and the unramified local field contains no nontrivial eleventh roots of unity. It is the analytic root given by the logarithm/exponential, or the binomial series about h=0, convergent uniformly on h in 121 Z_11. Thus any rational point in the retained chart takes this branch.

This expansion of the abelian log is valid on the whole indicated disk even at the bad original reduction prime. Over the good-reduction extension of section 2, U/alpha-1 is a unit and Y is a unit throughout the disk. In the good model the points therefore all lie in the infinity residue disk: the parameter Z^5/W equals lambda^(-5)*gamma*(U/alpha-1)^5/Y and has valuation 1/20. It is analytic in the disk variable with uniform norm <1. The Abel-Jacobi map from the infinity formal disk lands in the formal Jacobian at the identity, and its formal log converges there by the integral-form estimates of section 2. Consequently the log difference relative to P is an analytic primitive of the pulled-back invariant differential, with constant term zero. This avoids inferring global analytic equality merely from local equality of derivatives.

Put H(h)=-3+12h-6h^2+h^3, V(h)=X-2+h. By AR93, in each completion the derivative in w of F(w)=Lambda([Q(w)-P]) has j-th coordinate
    c_X (H(11w)/H(0))^A (V(11w)/V(0))^B,
    c_X=3eX/(X-2)^2, A=(j-10)/11, B=-2-3A.
Write F(w)=sum_(k>=1) a_k w^k. For either binomial exponent with denominator 11, the r-th binomial coefficient has valuation >=-r-v_11(r!). Each argument minus one has coefficients divisible by 11 and zero constant term. In a product contributing to degree n the two binomial indices sum to <=n, so after cancellation of the powers of 11 the remaining valuation is >=-v_11(n!). Integration divides the degree-n coefficient by n+1. Hence
    a_k in 11^(-v_11(k!)) L0, all k>=1.
For k>=2 and m=v_11(w)>=1, (k-2)m>=v_11(k!) by Legendre's bound v_11(k!)<=(k-1)/10. Therefore
    F(w)/w = c + 11^m L0,
where c is the simultaneous vector with each five-coordinate block equal to c_X. In particular this exact error bound holds at arbitrarily deep w, not just for a finite set of residue representatives.

For n<9 the coefficient of the scaled derivative at degree n reduces to c_X r_Xj^n/n!, where
    r_Xj=(j+1)*(-4-3/(X-2)) mod11.
Indeed the binomial expansion modulo 11 after scaling h=11w retains only the linear terms (higher terms introduce an additional factor of 11); for n<11 the factorial denominators are units. Equivalently reduce the differential equation for the scaled derivative and use its recurrence. Thus a_(n+1) reduces to c_X r_Xj^n/(n+1)! for n=0..8. Exact finite field arithmetic in F11[omega]/(omega^2+omega+1) gives c_X=8, 9+4 omega, and 5+7 omega for the three conjugate roots. The fifteen r_Xj in the split basis over F121 are all distinct. In the 15 rational-coordinate basis of L0, the first row is
    8, 8, 8, 8, 8, 9, 4, 9, 4, 9, 4, 9, 4, 9, 4.
The complete nine integrated jet rows are archived. Exact elimination gives unit determinants for the first k rows and first k coordinate columns, k=1..9, namely 8,7,9,8,1,3,7,8,3.

## 4. Uniform bad-prime divided differences and saturated flags

Take k<=9 distinct nonzero w_i in 11 Z_11. Subtract the known basepoint by using F, divide the row F(w_i) by w_i, and form Newton divided differences of G(w)=F(w)/w at successive nodes w_1,...,w_j. The divided difference of a monomial of degree n at j nodes is zero for n<j-1 and otherwise the complete homogeneous symmetric polynomial of degree n-j+1. The tail n>j-1 has valuation >=n-j+1-v_11((n+1)!)>=1 for j<=9: for n<10 this is immediate; for n>=10 use v_11((n+1)!)<=n/10 and n-j+1>=n-8. These valuations tend to infinity, so the infinite divided differences are legitimate even for arbitrarily close nodes. Their reductions are exactly a_1,...,a_k mod11, without assuming distinct reductions of the nodes divided by 11.

Thus the first k coordinate minor of the actual log rows has exact valuation
    v_11 det(F(w_i)_j, i,j=1..k)
      = sum_i v_11(w_i) + sum_(i<j) v_11(w_j-w_i).
The normalized leading unit is the corresponding certified minor above. The normalized divided difference rows form a basis of the saturated intersection of their Q_11 span with L0, by the unit minor. For k<=5 the minor uses only the linear completion, which remains integral in Lstar. Thus any vector in that span intersect Lstar already has integral coefficients in the divided difference basis, as is seen by its first k coordinates. It follows that its Lstar intersection equals its L0 intersection. Reduction in Lstar/11 Lstar consequently gives exactly the k-dimensional space F_k^star spanned by the first k rows of the following matrix (with quadratic coordinates scaled by 11):
    8, 8, 8, 8, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0
    5, 10, 4, 9, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0
    3, 1, 5, 4, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0
    3, 2, 4, 5, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0
    9, 1, 3, 5, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0
These spaces are completely explicit, nested, and independent of all chosen node positions. This is a geometric statement for the constrained local curve, not a certificate for any new global divisor.

## 5. Rank-sensitive saturation criterion

Here is a general finite linear-algebra implication that allows a nonzero kernel of the log-mod-p map. Let Gamma be a finitely generated free group, let Lambda be an additive logarithm into a finite-dimensional Q_p-vector space, and let L be a full Z_p lattice containing Lambda(Gamma). Write sigma:Gamma/p Gamma -> L/p L for its reduction. Suppose a family of candidate differences has the property that for any k distinct nonzero candidates their logarithms are independent and the saturated local span reduces in L/p L to a known k-space F_k. Let V contain im sigma and let kappa be any certified upper bound on dim ker sigma.

If k such distinct global differences D_1,...,D_k exist, their p-saturation B^(p)={R in Gamma: p^n R in sum_i Z D_i for some n>=0} has rank k and injects modulo p into Gamma/p Gamma: if R in B^(p) is p times R' in Gamma, then R' belongs to B^(p). Its log lies in the same local Q_p span; its reduction therefore belongs to V intersect F_k. Rank-nullity gives the necessary inequality
    k <= kappa + dim_Fp(V intersect F_k).
This proof does not assume the original point subgroup saturated. It also does not require the global log map itself to be injective. For our curve use L=Lstar, p=11, and the explicit F_k^star of section 4 for k=1..5. If the inequality fails for some k in this range, fewer than k additional eligible points can exist, since one can choose any subset of k points. If kappa=0 and F_1^star is not contained in V, there are no additional eligible points. The rank-seven and seven-point caps are NOT improved by this lemma without actual certified V and kappa.

For clarity, the one-point stopping criterion is especially explicit. If D=[Q-P] is nonzero and D=11^s R with R not in 11 Gamma, let m=v_11(w). Section 3 gives v_11 of the first raw coordinate of Lambda(D) equal to m. Section 2 gives integrality of the first raw coordinate of Lambda(R), so s<=m. If s<m, sigma_star(R)=0. If s=m, its image is nonzero on the fixed line spanned by (1,1,1,1,1,0,...,0). Thus a future certificate of injectivity and exclusion of that line will decide the entire division tower on the indicated disk, with no bound on s or v_11(h). The condition concerns sigma_star, which kills local torsion and may have a larger kernel than the usual local Kummer map; it is stronger than merely verifying some local Kummer constraints. Stoll's theorem is the prior general stopping mechanism. Our formulation is a rank-sensitive log-space specialization with an explicit bad-reduction lattice and flag for this curve, not a claim of a new general breakthrough.

## 6. Reproduction and limitations

Run python3 beal-search/verifyAR142.py. The exact finite arithmetic was actually executed in the local Python container: root values, 135 integrated jet coefficients by recurrence and power formulas, nine unit minors, special-curve count 232, rational denominator minima, and elementary tail fixtures through degree 1000, PASS. The generic valuation bounds and saturation statements are proved analytically above, not inferred from fixtures. Synthetic subspace intersection checks are not a computation of the true global V or kernel. A standalone CI replay is prepared. AR141's finite C++ rerun passed, but its principal-power audits remain pending after the workflow fix. No new class parity, no global mod-11 vanishing beyond completed AR140, no actual new point, no numerical point-cap improvement, and no Beal family closure. The novelty of the explicit lattice/flag or rank-sensitive specialization has not been established by an exhaustive literature audit or external review.

Next priority: compute an actual upper space V and a certified kernel bound for sigma_star, or work with the exact local log image lattice and Stoll q-set if the containing-lattice map is too degenerate. The AR99 cyclic-isogeny ambient spaces and the local models above are possible inputs, but they are not yet a full mod-11 localization certificate. Do not iterate divisibility of B as if its quotients were trace differences. Do not repeat an expensive unconditional class certificate without a better bound.
