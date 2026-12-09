# PROOF-AR42 — Simultaneous pure-field descent closes three of four dyadic (3,5) twists

## 1. Statement

In the primitive dyadic branch A^3+B^5=2^r, A,B odd integers >1, r>=3, the reductions AR33, AR36, AR37 and AR38 leave four residues s=1,4,8,13 modulo 15. We prove that s=4,8,13 are impossible. Thus every such solution must have r=15k+1 with k>=1. Combined with AR40 and the C_1 argument of AR41, at most ONE primitive positive triple can remain, rather than six. The latter is a consequence of the previous rank and logarithm certificates, not a new independent rank computation. The actual remaining triple is neither known nor excluded.

The key is to use the same global unit classes simultaneously in the pure cubic and pure quintic fields, and to work on normalized curves. Only moduli 9,25,29 are needed. This is a finite necessary-condition certificate built on earlier GLOBAL class-group and nonpower obstructions. It is not a finite residue sieve in A,B,r alone. The result does not determine all rational points on the three excluded curves (e.g. AR41's degree-two divisor is not a positive linked-denominator rational point). No unrestricted Beal signature or Beal conjecture is claimed solved.

## 2. Global simultaneous descent

Write t=2^(1/3), v=2^(1/5), F3=Q(t), F5=Q(v). Both 3 and 5 are non-Wieferich primes to base 2 (2^2=4 not 1 mod9; 2^4=16 not 1 mod25). AR33 for p=3 and p=5 (interchanging the legs) excludes 3|r and 5|r, and AR36's Wieferich criterion now excludes 3|B and 5|A.

AR37 gives O_F3=Z[t], h(F3)=1 and fundamental unit epsilon=t-1; the free unit rank is one. The ideal of t^r-A is a fifth power by the pure-field argument of AR36. Consequently t^r-A=epsilon^e beta^5 with beta in O_F3, e=0,1,2,3,4 (signs are fifth powers). The exponent 0 is impossible: an exact fifth power in F3 would make the conjugate ratios fifth powers in the splitting field, contradicting AR36.

For the other leg, AR40-INDEPENDENT gives Cl(M)[3]=0 for M=F5(zeta_3), with degree 2 over F5 and O_F5=Z[v]. Extension of a 3-torsion ideal class from F5 to M is injective, since norm composed with extension is multiplication by 2. Hence Cl(F5)[3]=0. This uses the exact full class-group mod3 certificate, not an assumed class number one. As 5 does not divide A and 5 does not divide r, AR36 gives (v^r-B)=I^3 in F5 and I principal. Its unit rank is two by signature (1,2). There are no nontrivial cube roots of unity in F5 since its degree is odd. The two explicit units
 U=1+v+v^2+v^3+v^4=(v-1)^(-1),
 V=1+v+v^3
have rational norm 1 (the verifier evaluates the exact multiplication determinants). Their classes are independent modulo cubes: enumerate all 3^5 elements modulo 3O_F5, cube them modulo 9O_F5; none of U^a V^b for 0<=a,b<3 not both zero is in that set, as the verifier checks. This proves independence globally, since a unit which is a cube in F5 is a cube of an integral unit. By Dirichlet they form a full basis of the unit quotient, without a fundamental-unit saturation assumption. Thus
 v^r-B=U^a V^b gamma^3,
 where 0<=a,b<3, (a,b)!=(0,0), gamma in O_F5. The zero class is excluded by AR36 applied with p=5 and q=3. In particular it would make every conjugate ratio a cube in the splitting field. Signs are cubes.

For clarity, the AR36 pure-field ideal assertion can also be seen from splitting-field factors: distinct t^r-A*zeta_p^j are pairwise coprime outside p and 2, and the product is the exact qth power of the opposite base. At p and 2 no factor divides the norm since the corresponding base is coprime to p and odd. The splitting field is unramified outside 2,p, so the normalized valuations of the real factor in the pure field are multiples of q as well. This checks why the ideal root exists in each field.

## 3. Normalize once; no search over r

Write r=15k+s with k>=0 and 0<=s<15, x=A/2^(5k), y=B/2^(3k). Then x^3+y^5=2^s. Since t^(15k)=2^(5k) and v^(15k)=2^(3k), dividing the two equations of section 2 by these exact fifth/cube powers gives
 t^s-x = epsilon^e b^5,
 v^s-y = U^a V^bexp g^3.
Here b=beta/2^k, g=gamma/2^k are S-integers in the respective pure fields with denominators supported only at 2; bexp denotes the integer exponent called b in section 2, to avoid confusing it with the algebraic element b. Below the unit label is always (e,a,bexp). It is one fixed global label, 1<=e<=4 and (a,bexp) in F_3^2 minus zero. There are exactly 32 labels.

Every odd modulus m allows reduction of these S-integers and x,y since 2 is invertible there. Therefore local tests depend only on s and the global label, not on k. They are necessary even if the algebraic fifth/cube roots reduce to nonunits. We do not require x,y to be nonzero residues at any odd prime.

## 4. Exact finite certificates at 9 and 25

At m=9 enforce the scalar equation x^3+y^5=2^s and the quintic field cube condition in (Z/9)[v]/(v^5-2). At m=25 enforce the scalar equation and the cubic field fifth-power condition in (Z/25)[t]/(t^3-2). All power residues are exhaustively enumerated: for q=3 or 5, (w+qz)^q=w^q mod q^2 in a commutative ring, by the binomial theorem. Thus only q^d representatives are needed in degree d, namely 243 and 125; this includes all nonunit cases. Multiply by each allowed unit twist, then enumerate all x,y mod m satisfying the scalar equation. The resulting label sets are:

- s=1: mod9 forces (a,bexp)=(2,0); mod25 forces e=1.
- s=4: mod9 permits no nonzero (a,bexp); impossible.
- s=8: mod9 permits no nonzero (a,bexp); impossible.
- s=13: mod9 forces (a,bexp)=(0,1); mod25 forces e=4.

This is a finite proof of the exclusions for s=4,8. The 25-test also checks all four twists without assuming that 5 does not divide B. The table is generated, not assumed, in the verifier.

## 5. Exact joint test at 29

The following factorizations hold over F_29:
 T^3-2=(T+3)(T^2-3T+9),
 T^5-2=(T+8)(T^2+10T+6)(T^2+11T+6).
The verifier checks both identities, and each quadratic has no root modulo 29, by all 29 possible roots. All factors are distinct. By CRT, to check a power in the full quotient it suffices to check it separately in these fields. In each factor enumerate every element, raise to the required fifth or third power, multiply by the corresponding fixed unit twist, and store the exact set. This includes zero, so it remains necessary at primes dividing A or B. For each of the 29^2 pairs x,y in F_29, enforce the scalar equation and BOTH unit-twist tests, using the same label (e,a,bexp).

For s=13 the forced label (4,0,1) from 9 and 25 is NOT admitted by any pair modulo 29. Therefore s=13 is impossible. For s=1 the label (1,2,0) survives. The verifier computes the full sets (including labels eliminated at prior moduli), and intersects them; the counts of labels after 9,25,29 are respectively:
 s=1: 4,1,1
 s=4: 0,0,0
 s=8: 0,0,0
 s=13: 4,1,0.
No unbounded integer range is scanned to make these deductions.

The one remaining label is consistent with the known trivial rational point (x,y)=(1,1) on C_1: t-1=epsilon, v-1=U^(-1)=U^2*(v-1)^3. It satisfies both global unit equations with (e,a,bexp)=(1,2,0). Thus simply adding more necessary local moduli to this normalized common-label sieve cannot remove that label, although it may restrict other data. The trivial point has k=0 and is inadmissible in the original problem; survival of the label proves no nontrivial point exists or does not exist. See AR38 for the related finite-sieve obstruction. The remaining C_1 positive linked-denominator branch needs a genuinely global separation from (1,1).

## 6. Consequences and limits

The reductions AR33+AR37 leave only four twists, and this certificate removes three. It follows that every primitive odd A^3+B^5=2^r with A,B>1 and r>=3 must have r=1 mod15, r>=16, and the particular common label (1,2,0). If using AR39's external literature exclusion of 7|r, retain it as a separate deduction; this stage does not rely on it. AR41 shows the C_1 log of P=(1,1) is independent of the logs of any two distinct nonzero points in the dyadic infinity disk; AR40's rank<=2 implies at most one such rational point. Therefore at most one primitive positive integer triple remains in the specified dyadic signature. No numerical bound on r has been obtained.

This stage does not compute a 5-isogeny Selmer group of the Jacobian, reduce a Mordell-Weil rank, or determine all rational points. It uses two exact pure-field power ideal descents and nonzero unit classes. The 5-isogeny descent remains an alternative to complete C_1, as does a certified rank-one bound, which with AR41 would exclude its final disk candidate. The relevant Magma intrinsics RankBound/RankBounds for cyclic covers were checked in the current handbook https://docs.magma-maths.org/ArithmeticGeometry/HyperellipticCurves/cyclic-covers.html ; no Magma computation was run. Actual literature searches 2026-12-09 also checked the 2025 GFE survey (DOI 10.1016/j.exmath.2025.125688) and related descent literature; no scientific priority established for this specific simultaneous certificate. Classical unit theory and finite-field arithmetic are not original claims. Record as PRIORITY UNRESOLVED; no peer review.

Initial Python finite-ring/finite-field computation with exponent periods confirmed the exclusions; the independent JS verifier replays the simpler normalized certificate with exhaustive power sets instead of finite-field exponent tests, verifies unit norms and independence, and checks all scalar pairs. Run node beal-search/verifyAR42.mjs. Exact integers (BigInt norm determinants; all modular operands otherwise below the safe integer range). The stored verifier was executed in the connector JS runtime, not in a separate Node process. The earlier AR36/40/41 theoretical results are used, not independently re-proved in this certificate. Mac BNF untouched.
