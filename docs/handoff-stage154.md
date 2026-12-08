# HODGE — stages 153–154: direct pole-shift reduction of the Rodrigues form

Base: 3a0dc70a520643ddb9fbab08740c8daa031db010 (stage 152).

Scope. Replace the high-order Bezout differential reduction of stages 148–152 by a direct rational telescoping identity. Obtain a substantially smaller all-order sufficient integer clearing factor for the same signed Rodrigues remainders and their first derivatives. This is not a minimal denominator theorem, a small-integer-form estimate, or a proof of independence of their values. Neither invariant Hodge rank is determined.

## 1. Stage 153: direct rational telescoping

Let theta=x d/dx, v=k-e, A(v)=prod_(l=1)^5(v+l/6), X=1/x, and c_n=(6n)!/(6^(6n)(n!)^6). Use the moments m_k(e) of stage 148, so

    m_(k+1)(e) (k+1-e)^5 = m_k(e) A(k-e).

Put r(v,e)=c_n N_n(v,e)/D_n(v), with N_n and D_n as in stage 150. It has poles of order at most five at -1,...,-n and constant polynomial part c_n. The signed integral is J_n(e,x)=sum_(k>=0) m_k(e) x^k r(k-e,e), including the vanishing terms for k<n.

Write PP_j for the principal part of a rational function at v=-j. Construct G(v,e,X)=sum_(j=1)^n G_j(v+j,e,X), each G_j(h) a polynomial in h^(-1) of degree at most five with no constant term. Starting at j=n and decreasing, set G_(n+1)=0 and

    G_j(h)=PP_(h=0) [(r(-j+h,e)+X(-j+h)^5 G_(j+1)(h))/A(-j+h)].

A(-j) is nonzero, so each local inverse is regular. Only the j+1 pole of G(v-1) contributes at v=-j. Thus

    P(v,e,X)=r(v,e)-A(v)G(v,e,X)+X v^5 G(v-1,e,X)

has no poles at -1,...,-n. The only other possible pole is at v=0, from G_1(v), and is canceled by v^5. At infinity r has constant polynomial part, and the two other terms grow at most like v^4. Consequently P is a polynomial of degree at most four in v. This proves an exact rational identity, without high-order derivatives or parameter-dependent divisions other than the fixed rational constants in the local inversions.

For 0<x<1, |e|<=1/12, evaluate at v=k-e and sum. All series converge absolutely, since m_k is bounded and the rational functions have polynomial growth for k large. The shifted moment recurrence telescopes:

    J_n(e,x)=P(theta-e,e,X) S(e,x)
               - X [v^5 G(v-1,e,X)]_(v=-e).

The last term is the boundary term at k=0 (m_0=1). Here the notation P(theta-e,e,X) means the coefficients in X are on the LEFT of the derivatives: no derivative of X occurs in this formula. At e=0 the boundary evaluation is regular, since v^5 cancels the pole of G_1(v). Modulo e^5 the terms from j>=2 in this boundary evaluation vanish; only the pole at j=1 contributes. This is an exact expression in 1 and the 25 original jets theta^i S_j, 0<=i,j<=4. The proof does not assert their linear independence.

## 2. Closed principal-part formula

The recursion can be unrolled. Define the analytic local functions

    B_(j,t)(h,e) = h^5 r(-t+h,e)
             * prod_(s=j)^(t-1)(-s+h)^5
             / prod_(s=j)^t A(-s+h),    1<=j<=t<=n.

Then

    h^5 G_j(h) = sum_(t=j)^n X^(t-j) B_(j,t)(h,e) mod h^5.

Indeed multiplying a principal part by a function analytic at h=0 allows one to discard its regular part before taking the next principal part. Induction on the descending recursion proves the formula. Thus the highest power of X in G_j is at most n-j.

At h=e=0 all factors defining B_(j,t) after the removal of the pole are nonzero. Its exact constant term is the balanced factorial ratio

    B_(j,t)(0,0)=
    (-1)^(n-t) (6n)! ((t+n-1)!)^5 (6(j-1))! t!
    / [6^(6(n-t+j-1)) (n!)^6 ((t-1)!)^5 ((n-t)!)^5
       ((j-1)!)^6 (6t)!].

To verify it, the numerator of r at -t contributes (-1)^(5n) times ((t+n-1)!/(t-1)!)^5. Removing (v+t)^5 from D_n contributes ((t-1)!(n-t)!)^5 with sign (-1)^(5(t-1)). The shifted factors contribute [((t-1)!/(j-1)!)]^5 with sign (-1)^(5(t-j)). Finally

    abs(prod_(s=j)^t A(-s)) =
      (6t)!/(6(j-1))! * (j-1)!/t! * 6^(-6(t-j+1)),

with sign (-1)^(5(t-j+1)). Substitution of c_n gives exactly the displayed ratio and sign. It also covers j=t and t=n by the empty product convention.

## 3. Stage 154: the improved denominator bound

Let d_m=lcm(1,...,m). In the factorial ratio in section 2 the sum of all factorial arguments, counted with their multiplicities, is equal in numerator and denominator. For each prime power p^r, this implies the difference of the sums of floors is bounded below by minus (number of numerator factorials minus one), here -7. To see it, subtract the equal sums of unrounded arguments divided by p^r and use the fractional parts; their sum on the numerator side is strictly less than eight, while those on the denominator side are nonnegative. The floor difference is an integer. All factorial arguments are at most 6n, so no additional terms occur for p^r>6n. Legendre's valuation formula therefore proves that the reduced denominator of the factorial ratio without its explicit power of 6 divides d_(6n)^7. The explicit power of 6 is cleared by 6^(6n), since 0<=n-t+j-1<=n-1.

Next divide B_(j,t)(h,e) by its nonzero constant term. The relative factors are linear factors or inverse powers of linear factors with constant term one, whose nonconstant coefficients are integer multiples of reciprocals of nonzero integers of absolute value <=6n. This follows directly by listing the numerator factors -t-i+h+e, the denominator factors i-t+h for i!=t, the shifted factors -s+h and the factors -s+l/6+h of A. The latter have reciprocal constants 6/(l-6s). Expanding these factors at h=e=0 shows that a coefficient of total degree r+q has denominator dividing d_(6n)^(r+q). Therefore, at x=a/b in lowest terms with 0<a<b, the coefficient [h^r e^q] h^5 G_j(h) for 0<=r,q<=4 has denominator dividing

    6^(6n) a^(n-j) d_(6n)^(7+r+q).

The factor a^(n-j) clears all powers X^(t-j). In particular 6^(6n) a^(n-1) d_(6n)^15 clears all partial fractions of G modulo e^5. These are bounds in the ordinary partial fraction basis, not the high-order Newton differential basis.

The polynomial P is exactly the polynomial part at infinity of r-A G+X v^5 G(v-1). The polynomial part of r is c_n; each monomial v^k/(v+j)^l has integer coefficients in its polynomial part (expand (1+j/v)^(-l) at infinity). Coefficients of A have denominators dividing 6^5. The extra X adds at most one factor a. Thus

    K_n=6^(6n+5) a^n d_(6n)^15

clears every coefficient of P, and the rational boundary term modulo e^5, at the marked rational point. For the latter, v^5 G_1(v) is a polynomial with the same partial fraction coefficients, evaluated at v=-e, and all other terms vanish modulo e^5. The conversion from (theta-e)^i S to theta^i S has integer coefficients. This proves that K_n clears all 26 coefficients of every [e^j]J_n, j<=4.

The same bound for the coefficients of theta applied to P or to the rational boundary term follows because these coefficients are polynomials in X of degree <=n, with coefficient denominators cleared by 6^(6n+5) d_(6n)^15. The operator theta acts on X^k by -k X^k. Differentiating the period jets introduces at most (theta-e)^5 S. The scalar equation of stage 152 reduces this derivative modulo e^5 to

    (theta-e)^5 S = x/(1-x) sum_(i=0)^4 [v^i]A(v) (theta-e)^i S.

Hence K'_n=6^5(b-a) K_n clears the coefficients of all first theta derivatives as well. This bound applies at both rational arguments. In particular the factor (b-a)^(5n) in the old sufficient clearing factor is replaced by b-a, and d_(36n)^28 by d_(6n)^15. No claim is made that the actual reduced denominators obey these growth rates as equalities.

The estimates remain insufficient for the desired arithmetic smallness: even ignoring the lcm factor, the product of the new sufficient clearing factor with the stage-148 analytic bound (x/4)^n has geometric base 6^6 a x/4>1 at both arguments. This only shows that the available upper bounds do not certify smallness; it does not show divergence of the actual minimally cleared residual. The independent-row condition has also not been proved. A rank or independence statement for the 26 linear values alone would not establish independence of their products with log and pi.

## 4. Verification

The exact script audit/stage154-pole-shift.mjs constructs the descending principal part recurrence in Q[h,e]/(h^5,e^5) for n=1,...,4 and both rational arguments. It compares with the independently unrolled product formula and the factorial constant term, checks the local coefficient divisibility and final polynomial/boundary denominators, and verifies the rational identity at nonnegative integer k modulo e^5, including the regularized boundary at k=0. It reports 1044 counted checks, PASS in the JS tool runtime. The finite checks do not replace the all-order algebraic proof above. The derivative clearing factor is proved analytically here; the script does not check the full derivative reduction or independently calculate the special values.

Observed common denominator digit counts for P and the rational boundary in the (theta-e)-basis:

| n | x=8/1331 | x=27/125 |
|---:|---:|---:|
| 1 | 7 | 7 |
| 2 | 22 | 21 |
| 3 | 37 | 36 |
| 4 | 49 | 49 |

These are finite exact observations, not a proof of asymptotic minimality. No historical full regression, CI run or independent expert review. Earlier Betti and Barnes identifications remain dependencies. Neither ordinary invariant Hodge rank is determined; both remain 0 or 1. No general Hodge proof or counterexample is claimed.

Reproduce: node audit/stage154-pole-shift.mjs

Research decision. The direct pole shift avoids high-order differential denominators completely for the undifferentiated forms. The remaining substantive arithmetic question is whether more cancellation in the actual coefficients, or a different integral normalization, can yield sufficiently small independent integer forms and a valid passage to the Wronskian relation. The present bound does not do so; extending the finite table cannot substitute for that theorem.
