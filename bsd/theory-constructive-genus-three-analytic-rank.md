# BSD — analytic rank-two certificate for the genus-three specialization D=210

Follow-up to theory-constructive-genus-three-exact-rank-two.md at 30f68010. We distinguish the uniform analytic lower bound for the eleven-prime progression from a rigorous second-derivative certificate at a small specialization of the genus-three family. This is a pointwise proof of rank equality, not the full BSD leading-coefficient formula or an infinite analytic-rank-two theorem. The small congruent number 210 is not asserted to be new.

## 1. Uniform analytic lower bound and the remaining gap

For the eleven-prime progression of the preceding note, the algebraic rank is two and Sha[2^infinity]=0. The residue conditions a=47 mod 840, n=11 mod 840, m=210a give m=6, n=3 mod 8. The residues of (m*n,m-n,m+n,3m-n,3m+n,3m^2+n^2) are (2,3,1,7,5,5) mod 8. Thus the positive squarefree D is 2 mod 8.

The standard congruent-number conductor and root-number formulas are C_D=16D^2 for even squarefree D, and w_D=+1 when D=1,2,3 mod 8 (negative for 5,6,7). Reference: A. Hatziiliou, The Congruent Number Problem, p.15, https://l-series.github.io/CNP.pdf (PDF index 14 visually checked); see also Koblitz, Introduction to Elliptic Curves and Modular Forms, chapter II. By the rank-zero and rank-one theorems of Gross–Zagier and Kolyvagin (e.g. H. Darmon, Rational points on modular elliptic curves, Theorem 3.22, printed p.40, https://math.mcgill.ca/darmon/pub/Articles/Research/36.NSF-CBMS/chapter.pdf, PDF index 49 visually checked), an algebraic rank-two curve cannot have analytic rank zero or one. Equivalently for the positive-sign progression L(E_D,1)=0, and the functional equation gives L'(E_D,1)=0. Thus
    ord_(s=1) L(E_D,s) in {2,4,6,...}.
No use of BSD is made here. Exact rank two is equivalent to L''(E_D,1)!=0.

Literature audit: the OpenAI October 6, 2026 preprint The two-primary Birch–Swinnerton-Dyer formula in Selmer corank at most one (https://math20.org/f/002/) explicitly has Selmer corank 0 or 1 as a hypothesis. The preceding family has full 2-primary Selmer corank 2; at every other prime the Mordell–Weil Kummer injection already gives corank at least 2. Hence low-corank converse results cannot be applied by changing primes. The Burungale–Tian rank-zero p-converse (Annals of Mathematics 203 (2026), https://doi.org/10.4007/annals.2026.203.1.1) likewise does not reach this family. The November 6, 2026 preprint of M. Calonge Fabregat (https://arxiv.org/abs/2611.09192) studies a conjectural rank-two CM comparison of the p-adic and complex leading coefficients; its abstract does not supply their unconditional equality or nonvanishing. The November 16, 2026 preprint of F. Naccarato (https://arxiv.org/abs/2611.21447) announces GRH-conditional analytic rank in {2,4} for infinitely many twists of each fixed curve, not nonvanishing on our prescribed rank-two progression. Abstracts checked; no independent proof of these new preprints is claimed.

## 2. A small specialization, algebraic side

In the genus-three construction take m=1,n=2. Then
    D=m*n*(m-n)*(m+n)*(3m-n)*(3m+n)*(3m^2+n^2)=-210.
E_D=E_210. This is a specialization of the genus-three construction, NOT of the eleven-prime progression. The displayed maps of the genus-three note give two rational points
    P=(-735/4,11025/8), Q=(490,9800).
Direct substitution verifies both. The first-coordinate Kummer classes of P,Q,T0=(0,0),T1=(210,0) are -15,10,-1,210. They are independent: prime 7 forces the T1 coefficient to vanish; prime 2 then forces the Q coefficient to vanish; prime 3 forces the P coefficient to vanish; -1 is not a square. Thus rank >=2.

For the odd primes (3,5,7), the even Monsky matrix (using the preceding note's convention) has rows
    100010
    010111
    000110
    011100
    111000
    010001
and row reduction gives
    100010
    010001
    001011
    000110
    000000
    000000.
Hence rank(M)=4, pure 2-Selmer dimension=2, rank E_210(Q)=2 and Sha(E_210/Q)[2^infinity]=0 by the Kummer exact sequence. As 210=2 mod 8 and C_210=705600=840^2, section 1 gives L(1)=L'(1)=0 exactly, without testing their numerical values. As an additional arithmetic check the numbers of triples satisfying 4x^2+y^2+8z^2=105 with z even and odd are both eight (this also matches the Tunnell criterion).

## 3. An exact analytic identity for the missing derivative

Let f(z)=sum_(j>=1) a_j exp(2*pi*i*j*z) be the weight-two normalized newform associated to E, with conductor C. For positive root number, the Mellin transform and the Atkin–Lehner relation give
    Lambda(s)=(sqrt(C)/(2*pi))^s Gamma(s)L(E,s)
             =integral_(1)^infinity f(i*y/sqrt(C))*(y^(s-1)+y^(1-s)) dy.
In fact the integral over y from 0 to 1 in the Mellin transform is changed to the second summand by y->1/y, using f(i/(sqrt(C)*y))=y^2*f(i*y/sqrt(C)). Absolute exponential decay on the remaining half-line justifies differentiating twice at s=1:
    Lambda''(1)=2*integral_1^infinity f(i*y/sqrt(C))*log(y)^2 dy.
If L(1)=L'(1)=0 then
    L''(1)=c*Lambda''(1), c=2*pi/sqrt(C).
Thus a nonzero certified interval for this integral establishes analytic rank two. This formula applies uniformly to every curve in section 1, but does not itself give a uniform sign or nonvanishing theorem.

The coefficients are computed from exact point counts a_p=p+1-#E(F_p) at good primes, the local factor 1 at additive primes, prime-power recurrence a_(p^j)=a_p*a_(p^(j-1))-p*a_(p^(j-2)) at good primes, and multiplicativity. For E_210 all bad primes 2,3,5,7 have additive reduction, so their positive prime-power coefficients are zero. Hasse's bound on the two local roots at good primes gives |a_j|<=d(j)*sqrt(j)<=2j, where d(j) counts divisors and the elementary divisor-pair bound is d(j)<=2sqrt(j).

## 4. Explicit errors and rational interval arithmetic

For E_210, c=pi/420>1/140. Put K=4096, Y=4096, and f_K(y)=sum_(j=1)^K a_j exp(-c*j*y). We bound the omitted Fourier coefficients and the omitted interval y>Y separately.

Since log y<=y-1 for y>=1,
    2*integral_1^infinity |f-f_K|*log(y)^2 dy
    <=8*c^(-3)*sum_(j>K) exp(-c*j)/j^2
    <=8*140^3*141*(2/5)^29/(4097^2) < 1/2.
Indeed exp(-c)<140/141 by exp(x)>1+x for positive x, and exp(-c*4097)<exp(-29)<(2/5)^29 since exp(1)>5/2. The geometric series yields the asserted bound. For y>=Y, exp(-c*y)<=1/2, so |f_K(y)|<=2*sum_(j>=1)j exp(-c*j*y)<=8 exp(-y/140). Using log^2 y<=y^2 gives
    2*integral_Y^infinity |f_K(y)|*log(y)^2 dy
    <=16*(2/5)^29*(140*Y^2+2*140^2*Y+2*140^3) < 1/2.
Both last rational inequalities are checked with integer arithmetic in the script. The sum of both errors is therefore <1.

On [1,Y] use the 384 cells subdividing each dyadic interval [2^k,2^(k+1)] into 32 equal parts, k=0,...,11. Write f_K=P-N with P,N the sums of positive and absolute negative coefficient terms. Both are nonnegative decreasing functions of y, as each summand is. On [a,b] the lower bound is P(b)-N(a) and the upper bound is P(a)-N(b). Multiply these bounds with log^2 y in [log^2 a,log^2 b], taking the correct endpoint for the sign of each bound, then multiply by 2*(b-a). Summing encloses the finite integral by interval rectangles without quadrature heuristics.

All transcendental evaluations use exact fixed-point integer intervals at scale 10^24, with outward rounding. Pi uses Machin's identity pi=16 atan(1/5)-4 atan(1/239), bracketing each arctangent by 32 alternating terms and its next term. Logarithms use log(x)=2 sum_(j>=0) z^(2j+1)/(2j+1), z=(x-1)/(x+1); after 32 terms the remainder is at most 2*z^65/(65*(1-z^2)). At dyadic endpoints reduce to log(2) and log(1+j/32), so 0<=z<=1/3. Negative exponentials reduce the argument by halving until <=1/2; alternating Taylor sums of orders 24 and 25 enclose the result, followed by interval squaring. Horner evaluation of the two nonnegative coefficient polynomials preserves interval bounds. The script uses BigInt for every real interval endpoint and signed floor/ceiling for integration. The small integer coefficient computations use safe exact integer arithmetic: every intermediate is far below 2^53. No floating-point approximation is used as a certificate.

## 5. Executed certificate and conclusion

The interval run gave, with outward rounding and both analytic tails already included, the following integer endpoints divided by 10^24:
    Lambda''(1) lower = 4364993128180277400395744934
    Lambda''(1) upper = 4656103944271225081006567334
    L''(1) lower = 32650072248716881365522131
    L''(1) upper = 34827576061126049470745537.
In particular 32 < L''(E_210,1) < 35. Together with the exact two lower-order zeros this proves analytic rank two for E_210, and equality of analytic and algebraic ranks for that curve. The interval does not establish rationality of the normalized leading coefficient or finiteness of the full Sha group.

The calculation is reproducible with:
    node bsd/genus-three-analytic-rank-check.mjs
The concrete eleven-prime D of the preceding note has 51 decimal digits and C_D=16D^2 has 103 digits. A direct Mellin-series certificate using a comparable cutoff c*K would require on the order of D coefficients; it is not feasible by this implementation. This is a limitation of this algorithm, not a lower bound for all possible analytic methods. No calculation of L'' for that large curve was performed.

## 6. Handoff

- Uniform result: the constructed exact algebraic rank-two progression has even analytic rank at least two; the remaining analytic rank equality is precisely second-derivative nonvanishing.
- Pointwise result: rigorous analytic rank-two certificate for the small genus-three specialization D=210 using 4096 Fourier coefficients, 384 interval cells, and explicit error bounds. Algebraic rank and 2-primary Sha also certified.
- New standalone script committed. The finite interval computation and exact algebraic reductions were executed in this session's JavaScript environment. No full repository test suite or formal proof checker was run.
- Next: exploit the CM Hecke-character expression to seek a uniform nonvanishing argument for the second derivative on the prescribed prime-value progression. An efficient finite evaluation for a large curve would still not prove infinitude. No general rank-two converse, infinite analytic-rank-two result, full leading-term formula, odd-primary Sha finiteness, or BSD proof is claimed.
