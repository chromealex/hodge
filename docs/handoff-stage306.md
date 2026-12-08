# HODGE — stages 305–306: simultaneous auxiliary forms and an effective cyclic determinant

Base: 8f63f688270c2b95d4cecde45e26f6d100bb06fc. Scope: replace approximation of the entire comparison matrix by polynomial auxiliary rows adapted to the two Hodge vanishing conditions. Prove a degree-linear zero estimate and a uniform bound on the exceptional points of a maximal-contact auxiliary row. This is a functional zero estimate, conditional on the historical geometric irreducibility, not a special-value theorem.

## 305. A sharp-in-degree elementary multiplicity bound

Retain the stage-288 pole basis b=(b1,...,b5)^t and its equation D b=M(c)b/(1-c), D=6c partial_c. A column y(c) of period pairings with a flat cycle satisfies the same differential equation. A rational Hodge vector at a smooth real marked parameter a has y1(a)=y2(a)=0: b1,b2 span F^3 by the invariant Griffiths calculation (stages 34,286). Conversely, for a rational Betti vector the two vanishing conditions suffice, by the polarized Hodge decomposition and conjugation. This does NOT imply the remaining y3,y4,y5 are rational or even algebraic. In the following construction allow all complex initial values in S=span(e3,e4,e5), which contains the period vector of any hypothetical rational Hodge class.

Put delta=6c(1-c) partial_c, acting on scalar functions, and define the row operator
    L p=delta p+p M(c).
For a polynomial row p in Q[c]^5 of degree at most d, the iterates p_j=L^j p are polynomial rows of degree <=d+j and satisfy delta^j(p y)=p_j y. Define Delta_p=det stack(p_0,...,p_4), degree <=5d+10. If p is nonzero then Delta_p is not the zero polynomial: the row differential module is irreducible by the historical connected geometric SO5 monodromy certificate (stages 37–40 and 99–100), so a nonzero row is cyclic. Indeed if the first five iterates were dependent then the span would stop growing before reaching dimension five and be a nonzero proper differential submodule, since the Leibniz rule gives L(f p_j)=delta(f)p_j+f p_(j+1). This contradicts irreducibility. Multiplication of the covariant derivative by the nonzero rational factor 6c(1-c) does not change differential submodules.

There is a universal conifold factor, beyond the crude degree estimate:
    (c-1)^6 divides Delta_p.
To prove it set z=c-1. The residue of the first-order system at z=0 is -R/6, R=M(1), with eigenvalues 0 of multiplicity four and -5/2 of multiplicity one, semisimple. The eigenvalue differences are zero or +/-5/2, none a nonzero integer. The standard Fuchsian normal form follows by a power-series gauge recursion (nI-ad(residue) is invertible for all n>=1, and its inverse is O(1/n) as n grows, yielding convergence by the usual majorant recursion). Thus choose a local fundamental matrix F with four analytic columns and one z^(-5/2) times an analytic column, and determinant z^(-5/2) times an analytic unit. The four analytic scalar functions p F_i are linearly independent over C: a constant relation would force the corresponding combination of columns of stack(p_j) F to vanish identically, contrary to its nonzero determinant. By constant invertible column operations on these four functions, their orders can be taken to be distinct nonnegative integers, hence at least 0,1,2,3 in increasing order. The operator delta= -6z(1+z) partial_z never lowers the order of an analytic or fractional-power series. It follows that the four analytic columns of stack(p_j) F have total minimum order at least 6, and the fifth has order at least -5/2. Dividing the determinant by det F gives ord_(c=1) Delta_p>=6. This is an all-degree argument, not an interpolation of the computed determinants.

At an ordinary point x!=0,1 choose r independent solution columns y_i and write m_i=ord_x(p y_i). Every such order is finite by cyclicity and uniqueness for the linear system. Complete the columns to a local fundamental matrix. The row-j entry in the i-th selected column has order at least max(0,m_i-j), because delta is a unit multiple of differentiation at x. In the determinant expansion distinct selected columns use distinct row indices. Thus
    ord_x Delta_p >= max(0,sum_(i=1)^r m_i - r(9-r)/2),
using the sum of the r largest indices from 0,1,2,3,4. For one column this gives m<=ord_x Delta_p+4. Combining the conifold factor and degree bound proves the explicit uniform zero estimate
    ord_x(p y)<=5d+8
for every nonzero solution y and ordinary x. For several chosen independent columns the total order is likewise bounded by 5d+4+r(9-r)/2. The estimate holds over C and makes no assumption that y is a rational Betti period. It does not bound the order of approximation to an evaluated nonzero number away from x.

## 306. Maximal-contact auxiliary rows for the Hodge initial subspace

Fix either marked a=a_num/b_den and use u=(c-a)/a. Write F_a(u) for the normalized fundamental matrix with F_a(0)=I; its coefficients are rational, given by the stage-292 recurrence. Let d>=0 and choose
    N=5(d+1), m=floor((N-1)/3).
Write p(u)=sum_(j=0)^d p_j^* u^j, with N unknown rational coefficients. Impose
    p(u) F_a(u) e_i=O(u^m), i=3,4,5.
There are 3m<N homogeneous rational linear equations, so there is a nonzero solution p, which can be cleared to a primitive integer row in u. It is not assumed to be a unique solution, or that the equations are independent. These are simultaneous linear constraints on a polynomial row, not a rational approximation of all 25 matrix entries. At the hypothetical Hodge solution its pairing with p vanishes to order at least m, by the initial subspace condition. This high local vanishing is imposed by construction for EVERY initial vector in S; it is not evidence that a nonzero rational Hodge vector exists.

Because u is affine in c, the degree bound and conifold factor of stage 305 remain valid. Applying the r=3 order estimate at a gives
    ord_a Delta_p >= max(0,3m-9).
The two distinct forced factors leave a polynomial factor of degree at most
    E=5d+4-max(0,3m-9)<=11.
For d=0,1 check the bound directly; for d>=2, 3m>=5(d+1)-3 yields E<=11. Thus for EVERY degree d and every nonzero row satisfying the auxiliary constraints, there are at most eleven ordinary exceptional points away from a, counted with multiplicity, at which the first five covariant rows fail to span the fiber. Moreover at any ordinary x distinct from a, ord_x Delta_p<=11, so every nonzero solution has ord_x(p y)<=15. The rows L^j p for 0<=j<=15 must therefore span the fiber at x: a nonzero common null vector would define a solution with the first sixteen scalar derivatives vanishing at x, contrary to the zero estimate. This proves an all-degree bounded derivative-recovery statement, not just finite normality of a Padé table. It applies in particular at the other marked parameter. It does not imply the resulting evaluated rows are small after arithmetic normalization.

### Explicit height control, and its weakness

The following elementary coefficient bound is included to avoid claiming that a high-order zero alone provides a small integer linear form. For either marked a, on |u|<=1/2 the original normalized system has coefficient M(a(1+u))/(6(1+u)(1-a(1+u))). Since a<=27/125, |c|<=81/250, |1-c|>=169/250 and |1+u|>=1/2, the maximum absolute row sum is bounded by 100 (bound the last row by 197+5|c|, the other rows directly). Picard iteration gives ||F_a(u)||<=exp(50)<2^80, the last inequality following from e<3 and 3^5<2^8. Hence each Taylor coefficient of index j has magnitude <=2^(80+j). The integer recurrence of stage 292, now used at both marked a, gives sufficient common clearing integer (6(b_den-a_num))^j j!. For all constraints through order m-1 one may use
    L0=(6(b_den-a_num))^(m-1) (m-1)!,
    B0=2^(80+m) L0.
After clearing, the rectangular constraint matrix has integer entries of magnitude <=B0. The number of unknowns is N and the number of equations is K=3m<N. For any positive integer H with H^(N-K)>(2N B0+1)^K, the integer box {0,...,H}^N has more points than possible image vectors (each coordinate lies between -N B0 H and N B0 H). Two points collide, so their difference gives a nonzero integer row with coefficient magnitude <=H. For example take
    H=(2N B0+1)^ceil(K/(N-K))+1.
This is a fully explicit height bound for some auxiliary row (not necessarily the row returned by Gaussian elimination). At maximal contact N-K is only 1,2 or 3, so log H=O(d^2 log(d+2)) for the fixed starting point. With a fixed proportional slack in m the bound improves to O(d log(d+2)), but the exceptional-degree budget then grows linearly with d rather than staying <=11. Neither bound gives exponentially small integer-normalized values at the remote point. No arithmetic information about the initial period coordinates has been added. In particular these forms are locally designed at one parameter, not at a point where independent evaluated values are known to be rational.

### Exact fixtures

The script solves the simultaneous homogeneous system for d=0,...,6 in both directions. It clears to a primitive row, computes the polynomial cyclic determinant exactly, tests all forced factors, and checks rank at the opposite marked point. In relative u the implemented integer row operator is b_den times the original L; this constant does not affect zeros or rank.
| Starting c | d | required contact m | constraint rank | conifold order | origin order | target order | coefficient height digits |
|---|---:|---:|---:|---:|---:|---:|---:|
| 27/125 | 0 | 1 | 3 | 10 | 0 | 0 | 1 |
| 27/125 | 1 | 3 | 8 | 10 | 5 | 0 | 1 |
| 27/125 | 2 | 4 | 12 | 10 | 10 | 0 | 1 |
| 27/125 | 3 | 6 | 18 | 7 | 12 | 0 | 7 |
| 27/125 | 4 | 8 | 24 | 6 | 18 | 0 | 24 |
| 27/125 | 5 | 9 | 27 | 6 | 21 | 0 | 33 |
| 27/125 | 6 | 11 | 33 | 6 | 27 | 0 | 58 |
| 8/1331 | 0 | 1 | 3 | 10 | 0 | 0 | 1 |
| 8/1331 | 1 | 3 | 8 | 10 | 5 | 0 | 1 |
| 8/1331 | 2 | 4 | 12 | 10 | 10 | 0 | 1 |
| 8/1331 | 3 | 6 | 18 | 7 | 12 | 0 | 7 |
| 8/1331 | 4 | 8 | 24 | 6 | 18 | 0 | 31 |
| 8/1331 | 5 | 9 | 27 | 6 | 21 | 0 | 43 |
| 8/1331 | 6 | 11 | 33 | 6 | 27 | 0 | 78 |
All 14 particular rows have target determinant order zero; five evaluated covariant rows suffice in those fixtures. The uniform theorem only guarantees the first sixteen. The contact numbers are lower bounds imposed by the equations, not asserted exact orders. Constraint rank can be smaller than the number of equations, as happens already at d=1. No universal maximal-contact normality assertion is made.

## Verification and research boundary

Run node audit/stage306-auxiliary-cyclic.mjs. Equivalent exact rational and integer execution in the JS runtime: 98 counted checks PASS. The all-degree conifold factor, multiplicity estimate, exceptional-degree bound and height estimate are mathematical deductions from the explicit connection and the prior irreducibility certificate, not numerical extrapolations. Historical geometric monodromy and the residue/Hodge identification were not independently rebuilt; no full regression, CI or external review. No complex smallness estimate at the remote point, special-value independence, or ordinary Hodge rank determination. The construction avoids full-matrix approximation, but a functional zero estimate is not a theorem about arithmetic values. Both marked ordinary invariant Hodge ranks remain 0 or 1. No proof or counterexample of the Hodge conjecture.
