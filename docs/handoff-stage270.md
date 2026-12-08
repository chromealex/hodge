# HODGE — stages 269–270: infinite-pole obstruction to finite depth recurrences

Base: fade7f063cd853af4cf4aadb4b444e050cb682e1. Scope: test whether the stage-268 auxiliary integration tower can be closed by a finite recurrence, and perform the same test for the actual logarithmic moments in the Hodge condition. This is a rigorous obstruction to one proposed proof mechanism, not a proof of either marked rank.

## 269. Auxiliary tower: meromorphic generating function, no P-recursion

Reverified the statement of Fischler–Rivoal, JEMS 22 (2020), 1531–1576, DOI 10.4171/JEMS/950, publisher abstract and arXiv:1701.09051 abstract (https://arxiv.org/abs/1701.09051). The latter uses the normalization z^k rather than z^(k+n) in its abstract; at a fixed nonzero algebraic x in the coefficient field the two conventions have exactly the same spans. Thus the stage-268 use of the theorem is unchanged. The full proof was not independently audited. The lower bound is for a growing span; it is not an independence statement for a prescribed finite subset.

For either marked reciprocal x (indeed every real 0<x<1), use f and its coefficients a_k>0 from stage 268. Put I_s(x)=sum_(k>=0) a_k x^(k+1)/(k+1)^s, including s=0. For a new complex depth variable y,
    G_x(y)=sum_(s>=0) I_s(x) y^s
          =sum_(k>=0) a_k x^(k+1) (k+1)/(k+1-y).
The exchange is absolute for |y|<1. The right side converges locally uniformly away from the positive integers: on a compact set the quotient is bounded for all sufficiently large k and sum a_k x^(k+1) converges. It is meromorphic on C with a genuine simple pole at every positive integer n, residue -n a_(n-1) x^n, nonzero. No cancellation is possible since the other terms are holomorphic locally there.

A sequence is P-recursive if it satisfies an eventual finite-order homogeneous linear recurrence with polynomial coefficients in its integer index, not all zero. Such a sequence has a D-finite formal ordinary generating series: multiply the recurrence by powers of y and sum, converting multiplication by the index into y d/dy; the finite initial correction is a polynomial and can be annihilated by further differentiation. A nonzero D-finite analytic germ admits continuation along paths outside the finite set of zeros of the leading polynomial of its differential equation. In particular its meromorphic continuation cannot have poles at infinitely many finite points. Hence the specialized sequence (I_s(x)) is NOT P-recursive, even allowing arbitrary complex constants in the recurrence coefficients. This holds at both marked x independent of the rational Hodge-line question. Deleting any finite prefix cannot change this conclusion.

There is also an elementary nondegeneracy check for constant recurrences. The numbers I_s are moments of a positive discrete measure of infinite support, with weights a_k x^(k+1) at nodes 1/(k+1). Every Hankel matrix (I_(r+i+j))_(0<=i,j<m) for integer r>=0 is positive definite: its quadratic form integrates u^r times the square of a real polynomial of degree <m, which cannot vanish at all nodes unless zero. In fact its determinant is at least the strictly positive contribution of the first m nodes in the Cauchy–Binet expansion, by applying the formula to finite truncations and taking the entrywise limit. Thus a constant finite linear recurrence cannot hold even on a tail. This analytic moment argument is separate from the Fischler–Rivoal arithmetic theorem. Non-P-recursiveness by itself does not imply infinite dimension over Q; these are different properties.

## 270. Actual Hodge moments also have an infinite-pole obstruction

Use the beta-product distribution of stage 158 with a_l=l/6, l=1..5, U the product of the five beta variables. Let
    B(q)=E[U^q]=prod_l Gamma(a_l+q)/(Gamma(a_l) Gamma(1+q)),
defined first for Re(q)>-1/6 and continued meromorphically by this formula. It satisfies
    B(q+1)=P(q)/(q+1)^5 B(q),
    P(q)=prod_l(q+a_l).
The nonzero Mellin residues of B(-e) occur exactly at e=a_l+n, n>=0. They are simple because the a_l are distinct modulo integers and no denominator pole occurs at these nonintegral e. The normalized B is holomorphic away from these possible poles (reciprocal gamma is entire).

The actual Hodge moments M_j(x) of stage 158 have exponential generating function
    M(e,x)=sum_(j>=0) M_j(x) e^j/j!
          =x^(-e) sum_(k>=0) x^k B(k-e).
This follows by expanding the beta kernel for e near zero, with dominated convergence as in stage 158. For each fixed x in (0,1), the series on the right is normally convergent on compact subsets of the e-plane excluding the pole set: for k large, the gamma-ratio estimate is O(k^(-5/2)) uniformly for e in the compact set (the exponents sum to -5/2). Hence it gives a meromorphic continuation with possible poles at all e=a_l+n.

Let r_(l,n)=Res_(e=a_l+n) B(-e). From the recurrence of B,
    r_(l,n)/r_(l,n-1)
       =(1-a_l-n)^5 / P(-a_l-n), n>=1.
The initial residue r_(l,0) is nonzero, and the displayed ratio is strictly positive: numerator and all five factors in the denominator are negative before taking their products. Thus for each l all residues have the same sign. At e0=a_l+n the residue of M(e,x) is
    x^(-e0) sum_(k=0)^n x^k r_(l,n-k),
which cannot vanish, since x>0. Consequently every possible pole is actual. The infinite families are on the positive real axis, with no negative real poles.

It follows that the even generating function
    M_even(e,x)=(M(e,x)+M(-e,x))/2
also has infinitely many genuine poles, at both signs of these positive nonintegers. In particular the sequence of normalized coefficients M_(2j)(x)/(2j)! is not P-recursive in j: a polynomial recurrence would give a D-finite generating series in y, whose substitution y=e^2 gives a D-finite even series. Equivalently this uses the elementary closure of D-finite functions under polynomial substitution (or separates derivatives into even and odd orders). The same statement holds after dividing each coefficient by pi^(2j), by a nonzero linear rescaling in e.

Consider any nonzero polynomial P_H(L), with arbitrary fixed complex coefficients. The weighted moments
    N_j(x)=E[L^j P_H(L)/(1-x U)], L=-log(xU),
are generated by P_H(d/de) M(e,x). This is initially justified by dominated differentiation near zero. If P_H has degree d, the highest derivative has a pole of order d+1 at every simple pole of M, with nonzero leading Laurent coefficient; lower derivatives cannot cancel it. Thus the weighted generating series has infinitely many poles as well. If P_H is even, the same even-projection argument applies to the even weighted moments. In particular this covers the quartic P_H(L)=c4 L^4/24+c2 pi^2 L^2/2+c0 pi^4 of stage 158, for every nonzero candidate with c4!=0, whether rational or not.

The exact difference identity
    M(e+1,x)-M(e,x)=x^(-e-1) B(-e-1)
follows directly by subtracting the first term of the shifted series, or the geometric kernel. It illustrates the difference between a shift recurrence in the Mellin variable and a finite polynomial recurrence in the Taylor depth. It does NOT give such a recurrence in depth; the infinite poles prohibit it.

### Implications and limitations

A Hodge vector would force the specific weighted moment N_0 and its x derivative to vanish at the parameter, not a functional identity on an interval and not the vanishing of all N_j. The infinite-pole theorem rules out a finite homogeneous linear recurrence in integration depth with polynomial (or rational, after clearing denominators) coefficients as a way to propagate those fixed conditions through the entire auxiliary or even weighted tower. This includes recurrences with arbitrary complex coefficients chosen separately at each marked x. It does not exclude nonlinear recurrences, an unrelated finite-dimensional Q-linear closure without P-recursive coefficients, a different arithmetic construction, or a particular low-depth relation. Even in the auxiliary case the known infinite-dimensional Q-span and the new non-P-recursiveness are logically distinct. No implication from rational Hodge descent to such a linear closure has been found.

This ends the proposed finite-depth recurrence route in its ordinary linear form. The original issue remains a pointwise arithmetic exclusion for the two specified coefficients or a geometric/arithmetic comparison. Neither rank is changed.

## Verification

Exact rational audit: 762 counted checks at the two rational parameters, including positive Mellin residue ratios (normalized by the unknown nonzero initial residue), the residue convolution recurrence, and positive truncated Hankel two-by-two minors via the exact two-node expansion. The finite fixtures do not establish non-P-recursiveness by interpolation; the analytic meromorphic continuation and nonzero pole proofs establish it at all depths. JS runtime execution PASS. No full regression, CI, independent external review, or new special-value irrationality theorem for an actual Hodge coefficient. Earlier period/Hodge comparisons remain dependencies. No general Hodge proof or counterexample.
