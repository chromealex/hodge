# HODGE — stages 311–312: height tradeoffs for full-contact auxiliary systems

Base: 320cf7d22e8f00dc1248c79810c7d8b8bf1dce9c. Scope: sharpen the height tradeoffs of stages 308 and 310. Obtain an exceptional-free polynomial basis of degree <=m with sufficient log-height O(m log m), and exponential-height full-contact independent rows of degree arbitrarily close to 3m/5, including a version for any fixed rational ordinary target. These are existence and functional approximation statements, not irrationality of Hodge periods. The near-optimal degree claims depend on the earlier cyclic zero estimate, irreducibility and Frobenius arithmetic.

## 311. Factorial clearing of the explicit graph basis

Fix a marked origin a=a_num/b_den and u=(c-a)/a. Write F_a(u) for the normalized local fundamental matrix, and its last three columns as S=(A;B), with two upper rows A and three lower rows B. A(0)=0, B(0)=I_3. The explicit (not degree-reduced) basis of M_m from stage 309 is
    W_m=[[I_2,-T_<m],[0,u^m I_3]], T=A B^(-1),
where T_<m is the truncation modulo u^m. Its determinant is exactly u^(3m). The maximum row degree is <=m, instead of the approximately 3m/5 of the reduced basis.

Set L=6(b_den-a_num)>0. The independent integer recurrence of stage 292 gives L^n n! [u^n]F_a integral for all n. The graph T has the same sufficient coefficient clearing. Indeed the identity T B=A gives T_n=A_n-sum_(j<n) T_j B_(n-j), and induction proves integrality after multiplying by L^n n!, since n!/(j!(n-j)!) is integral. This is the divided-power convolution argument, and does NOT assume that inverses of arbitrary rational G-functions have common exponential denominators. Thus D=L^(m-1)(m-1)! clears all coefficients through order m-1.

For the complex size bound, stage 306 bounds the original relative connection on |u|<=1/2 by 100 in maximum absolute row sum norm. On |u|<=1/512 Picard gives ||F-I||<=exp(100/512)-1<1/4 (use exp(x)<=1/(1-x) for 0<=x<1). Hence ||A||<1/4, ||B-I_3||<1/4, ||B^(-1)||<4/3 by the Neumann series. The rectangular norm of T is <1/3 there. Cauchy yields |(T_n)_ij|<=512^n. Multiplying the first two rows by D and leaving the last three unchanged gives five integer polynomial rows of height at most D*512^(m-1), and determinant D^2 u^(3m). Primitive clearing only decreases height and changes the nonzero rational constant in front of the determinant. Therefore the sufficient logarithmic height of this exact module basis is O(m log(m+1)) at fixed a. This improves the O(m^2) bound of stage 310 at the cost of the larger degree m. No exponential height theorem for the canonical reduced basis, or even for this graph basis, is proved.

## 312. Exponential height close to optimal degree

Let ell=max(0,ceil((3m-10)/5)). By stage 310 the degree-reduced basis has row degrees d_i>=ell summing to 3m. In degree <=d, its predictable-degree property identifies a module row with a tuple of polynomials of degrees <=d-d_i (zero when negative). A rational-function subspace of rank r inside these tuples has a projection onto r coordinate positions injective over Q(u) (choose pivot columns of a spanning matrix). Its intersection with this truncated polynomial space has rational vector-space dimension at most r(d-ell+1) for d>=ell. In particular a family of rows of rational-function rank at most four spans a rational vector space of dimension at most 4(d-ell+1).

Choose integer slack s>=1 and
    d=ceil(3m/5)+s+7, N=5(d+1), K=3m, R=4(d-ell+1).
Use the 3m homogeneous contact equations of stage 306 in N unknown coefficients. Clear the truncated transport coefficients using stage 308 to an integer constraint matrix with entries bounded by B0=2^(80+m) B_(m-1)(b_den-a_num)^(m-1), with B_j as in that stage; log B0=O(m) at fixed a. The elementary inequalities
    N-K-R>=s, 5d-3m<=5s+39
follow from ell>=ceil(3m/5)-2.

A strengthened box argument supplies many independent small kernel vectors rather than just one. Let H=(2N B0+1)^ceil(K/s)+1. Map the integer box {0,...,H}^N through the constraint matrix. Its image has at most (2N B0 H+1)^K points. Some fiber therefore has more than (H+1)^R points: the ratio is at least (H+1)^(N-K)/(2N B0+1)^K and H^(N-K-R)>(2N B0+1)^K. An affine rational subspace of dimension <=R contains at most (H+1)^R box points, since projection onto a suitable set of <=R coordinates is injective. Differences from a fixed point in the fiber are integer kernel vectors of height <=H and span a vector space of dimension >R. By the preceding rank bound they cannot all lie in a rational-function subspace of rank four. Choose five rational-function independent rows among them. This is an existence proof, not an efficient enumeration algorithm.

They all have full contact m, maximum degree d, and height <=H. For s=ceil(epsilon*m) with fixed epsilon>0 the logarithmic height is O_epsilon(m), and d<= (3/5+epsilon)m+8. Each row is in M_m; factoring the five-row matrix through a polynomial module basis shows its nonzero determinant is u^(3m) times an integer or rational polynomial of degree <=5s+39. Thus all five rows are independent at every u!=0 outside an exceptional divisor of at most 5s+39 zeros counted with multiplicity. These rows need not themselves be a module basis. The exact monomial determinant and exponential height with near-optimal degree are still not proved simultaneously.

### Full evaluated rank at any chosen ordinary target, without sacrificing final contact

A second construction avoids exceptional points at a specified target at the cost of differentiated rows and a slightly larger degree. Given desired final contact m and slack s, use initial contact M=m+s+13 and degree D=ceil((3M+s)/5)-1. Set S=5(D+1)-3M; then s<=S<=s+4. The single-row pigeonhole argument with N=5(D+1), K=3M, slack S gives a nonzero integer auxiliary row p of height at most (2N B0'+1)^ceil(K/S)+1, where B0' is the preceding clearing bound at order M. For s proportional to m this is exponential in m. The cyclic determinant estimate of stage 307 gives residual degree E<=5D+4-(3M-6)=S+5. Consequently the first J+1 covariant rows, J=S+9, span the full target fiber at every ordinary x distinct from the origin. Use the divided polynomial rows q_j of stage 308 and their common exponential denominator and coefficient-height bounds. For each j<=J the contact is >=M-j>=m, and the degree is <=D+j. The parameter inequalities give
    5(D+J)<=3m+9s+103.
Thus for every fixed positive epsilon choose s=max(1,ceil(5 epsilon*m/9)); for each m and each fixed rational ordinary target distinct from the origin one can choose five integer polynomial rows with full contact >=m, independent evaluations at that target, maximum degree <=(3/5+epsilon)m+22 and height exp(O_epsilon(m)). The coefficient in the O term may depend on the origin and epsilon, and evaluation-denominator clearing on the target. A single selected set of five is NOT asserted independent at every target; the full finite list of divided rows spans at every ordinary target distinct from the origin. This is a quantitative refinement of the slack construction of stage 308, not a proof of canonical reduced-basis height.

For clarity, evaluation of the entire truncated module itself has a simple exact rank formula: at x!=0 in the u coordinate, the kernel of evaluation is (u-x) times the module truncated at one lower degree, because dividing by (u-x) preserves the contact congruence. Over the field containing x, rank is therefore dim M_(m,<=d)-dim M_(m,<=d-1)=number of reduced degrees <=d. In particular d>=max d_i gives full rank. For rational x this statement is over Q; it is not an arithmetic bound on the height of a chosen evaluation basis.

## Exact diagnostics

Run node audit/stage312-height-tradeoffs.mjs. The script constructs the explicit graph coefficients through order 15 using the independent normalized integer transport recurrence, checks the factorial clearing and contact, the monomial determinant and its evaluation at the opposite marked point. Primitive coefficient heights in selected graph bases:
| origin | m | maximum primitive coefficient digits | sufficient clearing digits |
|---|---:|---:|---:|
| 27/125 | 1 | 1 | 1 |
| 27/125 | 3 | 2 | 6 |
| 27/125 | 5 | 7 | 13 |
| 27/125 | 8 | 16 | 24 |
| 27/125 | 10 | 23 | 31 |
| 27/125 | 16 | 44 | 54 |
| 8/1331 | 1 | 1 | 1 |
| 8/1331 | 3 | 2 | 9 |
| 8/1331 | 5 | 8 | 17 |
| 8/1331 | 8 | 19 | 32 |
| 8/1331 | 10 | 26 | 41 |
| 8/1331 | 16 | 49 | 71 |
It independently checks truncated contact/evaluation rank identities for m=3,5,8,10 and the integer parameter inequalities for m=1..250 and several slacks. Equivalent exact rational and integer JS execution: 6546 counted checks PASS. The pigeonhole existence and arbitrary-order bounds are deductions, not claims to have found the short rows satisfying those bounds by a lattice search. No actual exponential-height canonical basis or remote integer-normalized smallness test was run.

## Research boundary

The missing Hodge step is unchanged: none of these statements supplies a small nonzero integer linear form in the actual Betti periods at a marked parameter, nor transfers rational Betti Hodge classes to arithmetic invariants. Contact conditions are imposed on a complex solution subspace independently of the rational Betti lattice. Exponential height with high contact is a qualitative necessary ingredient for some special-value arguments, not a sufficient one. The work uses the earlier connection, geometric irreducibility, cyclic estimate and Frobenius denominator proof; these were not independently rebuilt. No full regression, CI or external review. Both marked ordinary invariant Hodge ranks remain 0 or 1. No general proof or counterexample. Further improvements to auxiliary bases alone cannot replace a pointwise special-value or comparison theorem.
