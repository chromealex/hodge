# PROOF-AR106 — A length-five auxiliary prime and fourth-layer quadratic obstruction

## Scope and theorem

Continue AR85–105 with their mathematical dependencies, including the AR99 class certificate and AR104 injectivity at 98473. For the trace curve T and its genus-five quotient C, at the new prime p=980893 at most **two** of the 121 regular residue disks over t=-2 can be occupied by rational points. One is the known rational point P disk; at most one other disk can be occupied. The identity of that possible second disk is not determined. If one simultaneously imposes t=-2 at p0=98473, at most two pairs of disks at the two primes can be occupied. These are bounds on occupied disks, not a count of rational points; the global point bound 396 is unchanged. No new complete Beal family exclusion is asserted.

## 1. Exact length-five auxiliary group

Search split primes p=1 mod33 with all three epsilon_i eleventh powers. A modular Jacobi-sum scan through the successful candidate gives eligible primes 98473,215359,239713,399433 (length three) and 980893 (length five). No completeness assertion about primes beyond the successful candidate is needed. At p=980893, X_i=(62776,108563,809554), epsilon_i=(906887,556897,498005), primitive multiplicative generator 2, zeta11=232407, zeta3=618743. Multiplication by zeta3 sends the ordered roots by index permutation (2,0,1), zero-based. The first field roots and all epsilon characters are verified exactly.

For the three monic models y^2=x^11-c, c=(544601,802781,497242), the Jacobi polynomial 1+sum chi(t)eta(t-c) has the same coefficient vector
(205,-246,170,192,408,-6,-618,156,-354,-57,150).
Its cyclotomic norm (determinant of the multiplication matrix modulo Phi_11) gives N=910127612729241570710471880389=11^5*5651176414485110745729439. The cofactor m is prime to 11. The phi-kernel is rational of order eleven. As in AR89, the 11-primary module is cyclic over Z_11[zeta11] with length five, annihilated by phi^5 and 11. Exact norms and coefficients were computed, not merely a probable valuation.

## 2. Global directions at the new prime

Use AR104's certified witness 10 in F0 and AR98's certified even-field unit v=A/B. For odd weights j=9,7 project witness 10, for even weights j=8,6 project v, by exponents a^(-j) mod11, then take s(v_j)/s^-1(v_j) where s(X)=zeta3 X. For the odd weights also project the AR90 abelian cyclotomic unit family with the same exponents. The exact local log vectors (normalized to zeta11) are:
 weight 9: standard (0,9,2), abelian (5,5,5);
 weight 8: standard (6,5,0);
 weight 7: standard (7,1,3), abelian (10,10,10);
 weight 6: standard (1,0,10).
All standard vectors are nonzero and sum to zero. Constant nonzero vectors are independent of them. AR89/99 gives respective ambient dimensions 2,1,2,1, so these are bases of the ambient local images and simultaneous localization is injective at all four weights. In particular the fourth invariant (weight seven) lies in the plane annihilated by n=(2,4,5), and the third invariant (weight eight) in span(6,5,0). The fifth invariant direction is also certified; no fifth-layer exclusion is claimed here.

## 3. Exact local coordinates and third-layer test

At each embedding choose a reference R with nonzero first evaluation l: (U,Y,l)=(2,609686,10),(2,872483,9),(6,874244,4). Put B=l^-1*m[R-infinity] (integer inverse modulo 11). The five elements phi^j B, j=0,...,4, form a basis of the local primary group as an F11-vector space; the first evaluation of B is 1, since projection by m and the common cofactor in the definition of all coordinates are treated as follows. More precisely define coordinates of any class D by expanding mD in the basis phi^j B. Its leading coordinate at j is the first evaluation of a phi^j-preimage of D, because m cancels on both sides. For a class already in phi^j J this leading coordinate is exactly the normalized local (j+1)-th invariant. The lower coordinates are additive on all classes, and a higher coordinate on a class with earlier nonzero entries is just an auxiliary coordinate, not by itself a global higher invariant. This distinction is essential below.

Exact Cantor arithmetic gives the coordinates of [P-infinity] in the three embeddings:
 (0,2,6,9,4), (0,2,10,2,8), (0,2,0,9,10).
The verifier checks phi^4(mR) nonzero and phi^5(mR)=0, and all 33 sigma shifts. For a rational point Q over t=-2 mod p its reductions have U_i=zeta11^a_i, a1+a2+a3=0. Thus the local difference D=[Q-P] is (sigma^a_i-1)[P-infinity]. Since sigma=1-phi, its first and second coordinates are zero in all embeddings. Globally D lies in M1 by AR88; injectivity of weight-nine localization forces D in M2. The third vector is -2(a1,a2,a3). The weight-eight line forces a=(k,-k,0). Exactly 11 of the 121 branches pass this test, so 110 individually specified disks are excluded by this necessary condition. The global third class of D equals 7k times the fixed standard weight-eight unit class (its local vector is 7k*(6,5,0)). If k=0 it vanishes; otherwise it is nonzero.

## 4. Fourth-layer quadratic obstruction

The fourth coordinate of the local difference in embedding i with exponent a_i is
 -a_i * P_i[2] + binom(a_i,2)*P_i[1]  mod11
where the P_i coordinate arrays above are zero-indexed. This is simply the binomial expansion of (1-phi)^a-1, and is verified against the actual Cantor coordinates of all shifts. For (a1,a2,a3)=(k,-k,0), pairing the fourth vector with the annihilator n=(2,4,5) gives
 F(k)=6k^2+8k (mod11).
It is not justified to require F(k)=0 for a class whose third invariant is nonzero. Instead consider the global subgroup M2. Its third invariant maps to a one-dimensional F11-space. The linear map on M2 given by the above fourth-coordinate pairing of the local reductions vanishes on M3, the kernel of the global third invariant, because classes in M3 have actual fourth invariants lying in the weight-seven plane. Consequently this pairing factors as a homomorphism on the global third image. Since this image is a subgroup of a one-dimensional F11-space, the pairing is a linear function of that third scalar. If the third image is zero then only k=0 can occur; otherwise there exists a single slope d in F11 such that every rational Q over the fiber has F(k)=d*k. Therefore
 6k^2+(8-d)k=0.
As 6 is nonzero, at most two k occur, including k=0. This argument does not require the global Mordell-Weil image to equal the ambient Selmer space or a specific choice of d. The eleven slope cases are exhaustively verified by finite arithmetic. Relative to the full 121 branches, at least 119 are unoccupied (110 identified; another nine or more unoccupied among the eleven). The known P disk is indeed occupied; no second one is proved occupied.

## 5. Coupling to the previous prime

For a point also over t=-2 mod 98473, AR104 forces exponents (b,b,-2b). Its global third class has scalar 6b in the same weight-eight unit basis, since the local third vector is -9(b,b,-2b) and the standard direction is (4,4,3). At the new prime the scalar is 7k. As both are localizations of the identical global class, 6b=7k, hence k=4b. Before the fourth test there are at most eleven compatible pairs (rather than 121 independent pairs of surviving branches); after the quadratic obstruction at most two occupied pairs. This only applies to rational points satisfying both parameter residue conditions. No arbitrary CRT combination is claimed to be a global point.

## 6. Reproduction and limitations

verifyAR106.mjs reproduces exact finite-field Jacobi sums and determinants, directions using saved certified units, all three reference chains, 33 Cantor shifts, the third and fourth tests on 121 exponent pairs, and the cross-prime relation. Equivalent JavaScript arithmetic was actually executed in this session; the combined standalone Node script was not separately executed. Earlier arithmetic certificates for the global units are reused, not replaced by a new proof of their integrality. The level10800 nonrational job 148987801759, run 48498842231, remained in progress at the last observation; no modular conclusion is inferred. Classical descent, Jacobi sums, and Cantor arithmetic credited; the specific quadratic factorization obstruction and cross-prime coupling are PRIORITY UNRESOLVED. No exhaustive novelty audit, independent proof review, full point classification or global point bound improvement. Next classify more fibers and exploit common global fourth labels, or compute actual global higher-class representatives to fix the slope d.
