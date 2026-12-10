# AR136 — Uniform logarithmic Vandermonde certificate and necessary hidden-class rank

## 1. Scope and actual status

Retain AR85, AR93, AR99-RUN-01/AR100, AR127, AR130/134 and AR135. The trace curve is T: Tr(epsilon^4 z^11)=0, with its map to the genus-five curve C/E and J. The principal-ideal Kummer certificate forces every T(Q) point into the single p=241 analytic branch t=-2 mod p with all three U residues 1. Its parameter t is injective on T(Q). AR135 has proved #T(Q)<=7, hence at most six distinct primitive reduced coefficient quadruples in the retained Beal branch, with all earlier modular and descent hypotheses. This stage proves a stronger linear independence statement and an exact valuation of a chosen logarithmic minor. It does NOT reduce those unconditional-in-class-parity numerical caps or exhibit any additional rational point.

Actual CI: AR135 run 48566764732, job 149223539418 SUCCESS (standalone Node), including the output tracePointUpper 7 and reducedPrimitiveCoefficientQuadrupleUpper 6. AR134 independent GP census job 149216398032 SUCCESS (110 distinct norms and 176 ideals up to 1000). The ordinary class quotient certification job 149161839913 was still in progress at last observation. No new class-group certificate.

## 2. Analytic setup

Use the same p=241, N=242 and three split embeddings, in the same ordered 15 invariant differential coordinates as AR135. Write P for the known t=-2 point, h=t+2, and D(h)=[Q(h)-infinity] in the simultaneous local Jacobian. Put

    B(h)=Lambda(N D(h)),   e=B(0)/p.

The exact AR135 formal-kernel calculation proves e integral with reduction ell=[40,133,199,33,143,30,67,106,108,146,188,78,118,51,171]. If v_n are the actual integral Taylor coefficient vectors of the analytic differential pullback on h in p Z_p, tiny integration gives

    B(h)=p e + N sum_(n>=0) v_n h^(n+1)/(n+1).

The analytic series converges for every h in p Z_p. These are simultaneous logs in the fixed common 15-coordinate basis. For a rational trace point the vector B(h) lies in the global Q_p logarithm span V of J(E), with dim V<=7. This uses the genuine global P log, not an arbitrary offset. AR135 computed reductions v_0,...,v_7 and checked the rank of the first seven rows together with ell is eight.

## 3. Divided differences uniformly handle coincident residues

Take m<=7 distinct nonzero h_1,...,h_m in p Z_p, and consider the m+1 local classes at h=0,h_1,...,h_m. They need not be rational for the local determinant statement. Let

    G(h)=(B(h)-B(0))/h=N sum_(n>=0) v_n h^n/(n+1).

Replace the rows G(h_i) by Newton divided differences
G[h_1], G[h_1,h_2], ..., G[h_1,...,h_m]. This triangular row transformation has determinant equal to the inverse Vandermonde product prod_(i<j)(h_j-h_i). The divided difference of h^n at j nodes vanishes for n<j-1; for n>=j-1 it is the complete homogeneous symmetric polynomial of degree n-j+1 in those nodes. This elementary identity follows inductively from the divided difference recursion, or from the Newton interpolation of monomials. Consequently, writing k=j-1, all terms n>k have valuation at least n-k-v_p(n+1)>=1, since k<=6 and p=241. The estimate tends to infinity and justifies termwise division even when the nodes agree to arbitrarily high p-adic precision. For n+1<241 it is immediate; otherwise v_p(n+1)<=(n+1)/241, which gives the claimed strict bound. The leading n=k term is integral because k+1<=7. It follows that

    G[h_1,...,h_j] mod p = (N/j) v_(j-1) mod p.

In particular all these normalized rows are integral. No separation assumption such as distinct reductions of h_i/p is needed.

## 4. Explicit nonzero minors and valuation

For every m=0,...,7, the archived AR135 data give a unit minor of the m+1 by 15 matrix [ell; N v_0; (N/2) v_1; ...; (N/m) v_(m-1)]. In fact the first m+1 columns work in every case. The exact units modulo 241, in increasing m, are

    40, 59, 181, 156, 240, 196, 220, 75.

Let I_m denote those column indices. Subtract B(0) from each other row of the log matrix, divide those rows by their h_i, divide the first row by p, then perform the Newton transformation above. The resulting determinant on I_m is a p-adic unit with the stated residue. Thus, for the actual unnormalized log matrix (scaled by N),

    v_p det([B(0);B(h_1);...;B(h_m)] restricted to I_m)
      = 1 + sum_i v_p(h_i) + sum_(i<j) v_p(h_j-h_i).

The residue after division by p*prod_i h_i*prod_(i<j)(h_j-h_i) is exactly the listed unit. All factors are nonzero. This is a uniform independence certificate for any distinct parameters in the disk, regardless of closeness. Since N is prime to p, the corresponding determinant for unscaled Lambda has the same valuation. For m=0, it states the known log has valuation one in the first coordinate.

In addition, the integral normalized rows e and the m divided differences form a basis of a saturated lattice in their Q_p span: a unit minor provides a left inverse over Z_p. Hence the reduction of the entire saturated log span of these m+1 points is precisely

    S_m = span_Fp(ell,v_0,...,v_(m-1)).

This holds for the actual logs, not just for their truncated polynomial models. The exact determinant valuation does not determine the index of the subgroup in the global Mordell-Weil lattice; p-adic log saturation and global p-divisibility are different.

## 5. Arithmetic consequences and a falsifiable extremal test

If P,Q_1,...,Q_m are distinct rational trace points, with m<=7, their simultaneous logs are Q_p-linearly independent by the determinant formula. Their classes in J(E) are therefore Z-linearly independent (indeed independent over Q modulo torsion). In particular m=7 would contradict rank<=7, recovering AR135's bound without Strassmann. Every subset of the actual at most seven trace points also gives independent classes. Thus any other trace point has divisor class outside Q*[P-infinity], irrespective of the still unknown global rank.

If k distinct primitive reduced coefficient quadruples occur in the retained branch, AR113's reconstruction gives k distinct rational points other than P. Consequently
    rank J(E) >= k+1.
By AR127's actual local rank certificate, dim Sel_2(J/E)=1+c_S(L), so rank J(E)<=1+c_S(L). Therefore
    k <= min(6,c_S(L)).
Using AR132/133, the degree-66 field K=L(sqrt(-11)) has S-class 2-rank exactly 2 c_S(L), and its S-class number is divisible by 2^(2k). This is a necessary lower bound if k solutions exist, not an upper bound on the unknown class group. In particular six distinct primitive quadruples would require global rank seven, c_S(L)>=6, and the degree-66 S-class number divisible by 4096. No class parity, no new numerical point bound, no full Beal family exclusion is asserted.

If there are seven rational trace points, their logarithms must span the entire global space V since dim V<=7. Its saturated reduction must therefore be exactly S_6. The verifier constructs the eight independent explicit mod-241 linear functionals spanning S_6^perp:
    20, 45, 184, 20, 59, 236, 66, 1, 0, 0, 0, 0, 0, 0, 0
    48, 33, 135, 142, 111, 90, 5, 0, 1, 0, 0, 0, 0, 0, 0
    88, 78, 156, 218, 196, 171, 214, 0, 0, 1, 0, 0, 0, 0, 0
    11, 21, 141, 177, 46, 112, 68, 0, 0, 0, 1, 0, 0, 0, 0
    167, 219, 24, 136, 215, 1, 79, 0, 0, 0, 0, 1, 0, 0, 0
    147, 224, 19, 240, 123, 198, 145, 0, 0, 0, 0, 0, 1, 0, 0
    73, 154, 234, 154, 225, 148, 16, 0, 0, 0, 0, 0, 0, 1, 0
    101, 189, 217, 133, 215, 232, 192, 0, 0, 0, 0, 0, 0, 0, 1
For any actual global divisor class D, scale its nonzero simultaneous log by a rational p-power into an integral vector; its reduction must satisfy all eight equations in that extremal case. An independently certified global log vector violating even one equation proves #T(Q)<=6. A local divisor not proved global is not a valid test, and no new global divisor or global annihilator is claimed here. The exact tests also provide lower-dimensional S_m for all prefixes; in an assumed equality rank=m+1 these constrain every global log. This is an explicit next-step target rather than an attempt to infer new points from random residue data.

## 6. Execution and provenance

The verifier reads ar135-result.json, checks the dimensions and known log, recomputes all eight minors, and constructs nullspaces of every prefix. It tests the exact determinant identity on synthetic integral degree-eight logarithm polynomials at three node configurations for every m=0,...,7, using BigInt modulo p^160, unit inverses and fraction-free Bareiss determinants. These 24 fixtures include parameters differing only at depth five; the largest predicted and observed valuation is 113. Both valuation and leading unit agree. They are tests of the finite algebraic implementation, not computations of actual logarithms of additional global rational points. The infinite analytic assertion is proved by the convergent divided-difference argument above, not inferred from fixtures. Exact arithmetic actually executed in the connector runtime. Standalone Node verifier and CI prepared but not yet observed. Reproduction: node beal-search/verifyAR136.mjs.

Classical Newton interpolation, p-adic tiny integration and restriction-of-scalars Chabauty are standard; AR93/113/114/135 credit Siksek, arXiv:1010.2603, and the relevant integration methods. No priority claim or comprehensive novelty audit for the specialized valuation identity or application. Full Beal remains open. Next examine the still-running unconditional ordinary class certificate; seek a verified global log outside the explicit extremal space or a rigorous class-rank bound rather than extending the CRT modulus.
