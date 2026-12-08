# BSD theory stage 24 — full odd-conductor EK control and explicit relative trace partition

## Status

Continue theory-stage23.md at 1c24e902. We implement an exact finite unramified-ring evaluator, including the general torsion F1 addition chain, scaled mixed derivatives, CRT decomposition and weighted sums. It computes all three full critical Katz interpolation residues for the small odd-conductor control E_3 at p=5, with a second precision and independent distribution and unit-rotation checks. On E_10011 we compute an explicit partition of the large conductor orbit into relative traces of degree 15 over degree 2208. We do NOT evaluate the corresponding large-field arithmetic traces yet. No new rank equality or global Kummer origin is established.

## 1. Sources and normalization

Bannai–Kobayashi, Algebraic theta functions and the p-adic interpolation of Eisenstein–Kronecker numbers, Duke Math. J. 153 (2010), 229–295, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163 . This stage visually checked preprint pp.16–17 and 44–45, specifically Proposition 1.16 (distribution), Theorem 1.17 (Taylor coefficients) and Theorem 3.11 (interpolation, including the trivial local character convention). The stage23 derivative and stage22 interpolation convention are retained; the present control tests the actual weighted sum with a nontrivial odd conductor rather than only one Gaussian-unit orbit.

Write K_(k,l)(P)=(-1)^(k+l-1)(k-1)! e*_(l,k)(z_P,0)/A^l, where A=area(Gamma)/pi as in stage23. For a positive integer m with mP nonzero, the distribution identity is

    sum_{T in E[m]} K_(k,l)(P+T) = m^(k-l) K_(k,l)(mP).

Indeed BK Proposition 1.16, with a=(m), b=(1), gives the translated theta sum as m^2 times the theta function for lattice m*Gamma at (m^2 z,w). Homothety turns this into m times the theta function for Gamma at (mz,w/m) with translated point mP. Differentiating gives the displayed factor. This is an independent identity for the computed derivatives, not a way to discard quadratic character weights in the target trace.

## 2. A degree-eight unramified ring without constructing a number field

Use E_3:y^2=x^3-9x. The ring at working modulus M=5^s is

    R_s=(Z/MZ)[x,y]/(x^4-18x^2-27, y^2-x^3+9x).

The first polynomial is the monic 3-division polynomial. Multiplication is carried out in the eight-element basis 1,x,x^2,x^3,y,xy,x^2y,x^3y. The code checks x^(5^4)=x but x^(5^2)!=x modulo 5, so the quartic is irreducible: the polynomial divides T^(5^4)-T, and an irreducible factor of degree four must occur. It checks y^(5^8)=y but y^(5^4)!=y, so the quadratic over the quartic field is irreducible. The ring is consequently an unramified extension of degree eight at every working modulus. Invert units by exponentiation modulo the residue field and Newton iteration, checking the result in R_s. The lifted scalar i satisfies i=2 mod 5 and i^2=-1 at the working precision.

P_3=(x,y) has exact order three, and [i]P_3 is independent by explicit checks. Put

    sqrt(3)=(3/2)*(x^2/9-1).

The ring relation proves its square is three. The point P_2=(3i,3sqrt(3)(1-i)) has order four with 2P_2=(0,0), and is primitive for the (1+i)^3 component. The checks are exact at working precision. The point Q=P_2+P_3 has order 12 and generates the conductor torsion as an O_K-module.

The general F1 recurrence proposed in stage23 is now implemented: compute (N-1)P=-P by a binary addition chain, maintaining the accumulated slope C such that F1(mP)=mF1(P)+C. Return -C/N. Here N is either 4 or 12, prime to 5. All actual chord or tangent denominators inverted are units: they are explicitly checked by the ring inverse routine. A pole cannot arise from two distinct nonopposite prime-to-5 torsion points having the same reduction, since reduction on this torsion is injective.

## 3. Mixed derivatives with rigorously sufficient precision

The stage23 formula for H_(a,b) has origin corrections 2n^2/5 at (0,4) and 48n^4/5 at (0,8). Instead of a rational fraction field, store 5^floor(b/4) H_(a,b) and 5^floor(b/4) U_(a,b). The floor inequality makes every coefficient in the scaled exponential-derivative recurrence integral, including the cross terms.

For weights (17,0),(13,4),(9,8), the final normalized derivative is U_(k-1,l+1)/(l+1). The maximum power of 5 needed for the final division is 25: for l=4, one factor comes from scaling and one from l+1=5; for l=8, two come from scaling. Accordingly, to compute the output mod 125 use working modulus 3125, and to compute output mod 625 use working modulus 15625. Verify divisibility coefficient by coefficient before dividing, then invert the prime-to-5 part. This is an absolute precision proof for the evaluated expressions, not simply rounding modular denominators. All machine Number integer operations in this small-degree implementation are within 2^53: multiplication reduces each pair of input coefficients before accumulation; the largest basis reduction coefficient is less than M, and the basis length is eight. Binomial coefficients are small and factorials through 17 are exact integers.

## 4. Full CRT trace and independent identities on E_3

The conductor is (1+i)^3*(3) of norm 72. Its ray representatives modulo Gaussian units are parameterized by (a,b) in F_3^2 minus (0,0), with the 2-primary component fixed to one. The primary Gaussian normalization makes the finite weight the quadratic character of a^2+b^2 modulo 3, denoted chi. Thus the exact weighted sum is

    S_(k,l) = sum_{(a,b)!=0} chi(a^2+b^2)
               K_(k,l)(P_2+[a+bi]P_3).

For every term, construct the point independently by CRT multiplication of Q: choose a' congruent to a mod 3 and 1 mod 4, and b' congruent to b mod 3 and 0 mod 4. Check [a'+b'i]Q equals the component construction. Evaluate all four Gaussian-unit rotations of each representative independently (32 point evaluations), checking covariance K(uP)=u^(-k-l)K(P). Including the finite character of the rotated representative, the direct weighted sum divided by four agrees with the CRT sum for every weight. This tests sign and unit orientation. In addition, the unweighted sum including T=0 agrees with the distribution identity in section 1 for m=3, at both precisions. The weighted sums have zero coefficients on the other seven basis elements, which is an exact scalar descent check.

For p=5 the central CM character of E_3 at the two split primes is minus the primary generator, since the quadratic twist character at norm 5 is -1. Let pi=-1-2i and pibar=-1+2i. At the selected embedding pi is divisible by 5. For these weights the Euler factors in the stage22 convention are

    (1+pi^k/(5*pibar^l)) (1+pi^l/pibar^k).

The first is 1 at both precisions (k-1>=8); the second is evaluated exactly in the scalar ring. The full normalized interpolation residue is V=72^l S times these two factors. The weights all have the same total 17, so their p-adic period normalization is common. We fix the conductor generator Q rather than assume independent arbitrary scalings at the three weights.

Executed values:

| weight | S mod 125 | V mod 125 | S mod 625 | V mod 625 |
|---|---:|---:|---:|---:|
| (17,0) | 39 | 122 | 539 | 372 |
| (13,4) | 92 | 2 | 592 | 252 |
| (9,8) | 87 | 32 | 87 | 32 |

The values V all reduce to 2 mod 5, consistent with a common nonzero constant term on this rank-zero control. They are not divisible by 25 and cannot be passed to the rank-two quadratic interpolation. Both precisions agree upon reduction; distribution and weighted-sum checks pass for all three weights at both precisions. This is a genuine full small-conductor arithmetic calculation. It is not an independent comparison with an external implementation of the Katz measure and does not by itself establish the characteristic-ideal normalization on every unresolved curve.

## 5. Explicit CRT/Frobenius partition for the large target E_10011

The three odd inert factors are 3,47,71; the prime-to-5 torsion components lie in unramified extensions of degrees 8,2208,360 respectively (the Frobenius orders of pi in the Gaussian residue groups, independently recomputed). The twist has sign +1 at norm 5, and pi acts trivially on the primary 2-component. The 47-component group has exactly 2208 elements, so pi generates it. Every orbit of the diagonal Frobenius action can be normalized to have 47-coordinate one. The remaining ambiguity consists of powers of pi^2208, acting trivially on the 3-component and with order 15 on the 71-component. Its explicit generator modulo 71 is 7+17i.

The orbit script exhaustively enumerates F_71^* in the Gaussian sense, i.e. (F_71[i])^*, partitions its 5040 elements into 336 disjoint cosets of the order-15 subgroup, and records the lexicographically first representative of each coset. There are 168 positive and 168 negative quadratic-character cosets; the character is constant in each because the subgroup has odd order. The 3-component contributes eight choices. The resulting exact set of 2688 seeds covers the full set of 89026560 conductor representatives once each after applying the 33120 Frobenius powers. The product of the three norm-character values at pi is +1, checked explicitly, so the weighted function is compatible with Frobenius. This is stronger than merely dividing the total count by the orbit length: we have concrete reproducible seed coordinates, without constructing the large extension.

The compositum of the 3- and 47-component fields is the degree-2208 unramified field, since 8 divides 2208. The 71-component field has degree 360; its intersection with the base has degree gcd(360,2208)=24. The full compositum has degree 33120=2208*15. Hence each seed trace admits the exact transitive decomposition

    Tr_(33120/1)(K(P)) =
      Tr_(2208/1)( Tr_(33120/2208)(K(P)) ).

The inner trace has only fifteen conjugates, over the smaller degree-2208 ring. The 2-,3-,47-components stay fixed in this inner trace. This determines an implementable next approach using a relative extension polynomial, quotient trace or direct 15-conjugate sum and subsequent base trace. The large fields have NOT been constructed in this stage. Trace transitivity does not automatically reduce the total number of evaluated terms; a genuine polynomial/rational trace evaluator or additional arithmetic optimization is still needed. The 2688 seeds are a partition certificate, not completed critical values.

## 6. Reproduction and limits

    node bsd/theory-stage24-check.mjs
    node bsd/theory-stage24-orbits.mjs

The arithmetic and orbit scripts ran in isolated JavaScript and passed. Each standalone script rechecks its saved JSON report on replay. Mac replay has not yet been performed. Next implement a relative unramified extension constructor and trace evaluator (start with a smaller two-prime conductor to test transitivity and weighted trace). The full normalized critical values for E_10011, its quadratic initial form, and the missing global Kummer comparison have not been obtained. No new rank equality or general BSD proof is claimed.
