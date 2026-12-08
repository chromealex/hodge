# BSD — a ramification obstruction to rational reparametrization by one quadratic form

Follow-up to theory-constructive-companion-all-factors.md at bb61910b. The objective was to find an unconditional infinite exact-rank-two subfamily without simultaneous primality of several quadratics. This note proves that no rational reparametrization of either of our two sextic constructions, even with arbitrarily many independent parameters, can reduce its twist square class to linear factors and one quadratic polynomial. It is a negative feasibility result, not a proof of infinitude or BSD. No originality claim is made.

## 1. Sources and scope

N. Achenjang and K. Woo, Prime values of linear forms and a quadratic form: one proof and two arithmetic applications, arXiv:2611.16062v1, https://arxiv.org/abs/2611.16062 (submitted 11 November 2026). The abstract was retrieved directly from arXiv in this session. Its prime-value theorem treats a suitable system of linear polynomials in two variables and ONE imaginary-quadratic norm form. The admissibility conditions in its rank-two application were checked in theory-constructive-family-cm-quotient-obstruction.md. We do not apply the theorem beyond its stated scope or claim peer review.

For comparison, Distribution of the 2-Selmer rank under twisting, Publications mathematiques de Besancon (2022), DOI 10.5802/pmb.46, https://pmb.centre-mersenne.org/articles/10.5802/pmb.46/ . The published abstract was checked. The distribution results discussed there concern twists in the natural ordering of squarefree integers, not the distribution of Selmer ranks along the polynomial values in our construction. No equidistribution along these particular sextics follows from that abstract. No exhaustive literature search or new distribution theorem is claimed.

The argument below is elementary algebraic geometry in characteristic zero, using Riemann–Hurwitz for a rational function on P^1 and the odd-valuation description of the branch locus of a quadratic extension. It does not depend on a conjectural arithmetic distribution.

## 2. General nonrational-branch-count lemma

Let k be a field of characteristic zero, F a nonzero rational function in k(t), and B the finite set of geometric points of P^1_(kbar) where the order of F is odd (zeros or poles). Let b be the number of these geometric points that are not k-rational, counted individually, not the number of Galois orbits.

Let R in k(u) be nonconstant, defining a degree-d map R:P^1 -> P^1, d>=1. At a geometric point x above a point y, write e_x for the ramification index. Then

    ord_x F(R(u)) = e_x * ord_y F.

Consequently an odd-valuation point of F(R(u)) occurs exactly when y is in B and e_x is odd. Multiplying F(R(u)) by a rational-function square or a nonzero constant cannot change this branch locus.

For each y in B, put o_y = number of geometric points x above y with e_x odd, and r_y = sum_(x above y) (e_x-1). The degree formula gives sum_(x above y) e_x=d. If e_x is odd its contribution to d-o_y is e_x-1, and if e_x is even its contribution is e_x. In both cases this is at most 2(e_x-1): the latter case uses e_x>=2. Thus

    o_y >= d-2*r_y.

Riemann–Hurwitz for R, separable because the characteristic is zero, gives sum_x(e_x-1)=2d-2. Every point above a non-k-rational y is itself non-k-rational: a k-rational morphism maps k-rational points to k-rational points, including infinity. Distinct fibers are disjoint. Summing only over the non-k-rational y in B proves the bound

    b_new >= b*d-2*(2d-2) = (b-4)*d+4.               (1)

This bound is useful when b>=4. It does not rely on the ramification indices being simple, or on R being a polynomial. It therefore includes arbitrary cancellations of even powers in the numerator or denominator of F(R).

The same proof, summing over all y in B, bounds the total number of odd-valuation geometric points below by (|B|-4)*d+4. For a sextic with six simple roots and even degree, this gives at least 2d+4 branch points and genus at least d+1 for the smooth quadratic cover. In particular its genus cannot decrease by a rational base change.

## 3. Application to the two CM families

Our first sextic F_+(t)=(t^2+4)(t^2-2)(t^2-8) has six distinct nonrational geometric branch points over Q: the pairs +/-2i, +/-sqrt(2), +/-2sqrt(2). Infinity is not a branch point since the pole has even order six.

The companion sextic F_-(t)=(t^2-4)(t^2+2)(t^2+8) has two rational branch points +/-2 and four nonrational branch points +/-sqrt(-2), +/-2sqrt(-2). Again infinity is not a branch point.

For every nonconstant R in Q(u) of degree d, inequality (1) gives

    b_+(R) >= 2d+4,
    b_-(R) >= 4.

A square class represented by a product of rational linear polynomials, with at most one quadratic polynomial of degree two over Q, has at most two nonrational geometric odd-valuation points (its only possible nonrational roots come from that quadratic; infinity is rational). Allowing the factors in the denominator does not affect this count when the total set contains only one quadratic factor. Allowing square factors and a rational constant also changes nothing. The same applies to a homogeneous binary twist form after dehomogenization in any rational coordinate. Hence neither family admits such a rational reparametrization. The factor 6 in the twist parameter is a nonzero constant and irrelevant to this argument.

For the first family, increasing the degree of the rational substitution actually increases the proved lower bound on the number of nonrational branch points. For the companion, the uniform lower bound of four is enough to rule out the proposed one-quadratic pattern. We make no assertion about the exact irreducible degrees of the new factors: four or more nonrational geometric points may lie in one Galois orbit of degree at least four.

## 4. Arbitrarily many independent rational parameters

Suppose, more generally, a nonconstant rational function R(u_1,...,u_h) over Q satisfied an identity of square classes

    F_+(R) or F_-(R) = c * H(u_1,...,u_h)^2 * product L_j * Q_0

with c nonzero rational, H nonzero rational, L_j rational affine-linear polynomials (allowing integer powers or reciprocals), and Q_0 one polynomial of total degree at most two (or omitted, or taken to an integer power). Choose two rational points in the common open domain of these expressions where all displayed nonzero factors are nonzero and the values of R differ. Such points exist because Q-rational points are Zariski dense in affine space and R is nonconstant: after choosing the first point, also remove the proper level set of its R value for the second.

Restrict to the affine rational line joining those points. All expressions restrict to well-defined nonzero rational functions (the relevant denominators and factors are nonzero at the endpoints), and R restricts to a nonconstant rational function because the endpoint values differ. Each L_j restricts to a nonzero polynomial of degree at most one, and Q_0 restricts to a nonzero polynomial of degree at most two. The square-class identity would now contradict section 3.

Thus passing to two or more independent rational parameters does not remove this obstruction. This concerns identities over a rational function field; it does NOT rule out identities only on a non-rational parameter variety, arithmetic selection of a discrete set of values where extra factors happen to be squares, a genuinely different family of twists, or a stronger prime-value theorem handling several quadratic forms.

## 5. Conclusion

The fixed alternating residual form S of the preceding note remains a valid criterion for rank two together with trivial 2-primary Sha for the companion family. We have not proved det(S)=1 infinitely often. The distribution theorems over all twists do not directly control this polynomial-value family. The new one-quadratic prime-value theorem cannot be made directly applicable by any rational substitution in the present two constructions. This is a proved obstruction to one specific strategy, not an obstruction to every possible arithmetic proof of infinitude.

No curve census, numerical tests, or machine-formalized proof were performed. The two existing families still give unconditional rank-at-least-two results, but this note supplies no new exact-rank specialization, no analytic-rank theorem, and no new exclusion of divisible Sha. The universal BSD problem remains open in this work. Do not treat this negative result as progress toward a complete proof. A genuine next step would require an independent result about the residual Legendre-symbol forms on these specializations or a different constructive family, rather than another rational reparametrization.
