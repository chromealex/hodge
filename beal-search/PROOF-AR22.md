# PROOF-AR22 — Exact weight elimination and divisor-gap certificates

## 1. Scope and all ordinary weights
Use AR21 with X+Y=Z, pairwise coprime integers X,Y,Z>1, X a pth power and Z an rth power, p,r>=3. Fix a unitary split X=AB, Z=CD, so the four factors are pairwise coprime, allowing units. Set A=a^p,B=b^p,C=c^r,D=d^r, and U=BC,V=AD.

The relation Y=sU+eps*tV with positive integer s,t and eps=+1 or -1 is equivalent to a positive integer g satisfying
 gB = C mod A, gD = A mod C,
 gD>A, gB!=C,
 s=(gD-A)/C, t=|C-gB|/A, eps=sign(C-gB).
Indeed AR21 gives gB=C-eps*tA, gD=A+sC, and conversely these imply sBC+eps*tAD=CD-AB. The gcd of the two left-hand reduced factors is exactly g since gcd(B,D)=1. The congruences define a unique residue g0 modulo AC by CRT (a modulus 1 is vacuous). Every sufficiently large g=g0+kAC therefore gives positive weights with eps=-1, for EVERY unitary split of EVERY primitive input, without any power conditions. The square discriminant follows automatically. But large g violates the strict descent bounds gB<Z for minus I and g<C for II. Power preservation is not automatic.

## 2. Exact elimination
For a fixed split, minus-branch Certificate I (t,g pth powers) is equivalent to all the following:
 M^p-N^p=C, M>N>=1,
 b|M, a|N, M^p<Z,
 gD=A mod C, with g=(M/b)^p.
Forward: M=b*root_p(g), N=a*root_p(t). Conversely set g=(M/b)^p,t=(N/a)^p. The difference gives the first congruence, and the second ensures s integral. Also gB>C implies gD>CD/B=Z/B>A, so s>0. The output height is M^p. The extra congruence is essential to reconstruct AR21 weights; without it the representation still gives an additive power triple but not necessarily a weighted certificate.

Certificate II of either sign (s,g rth powers) is equivalent to
 M^r-N^r=A, M>N>=1,
 d|M, c|N, M^r<Z,
 gB=C mod A, with g=(M/d)^r.
Set s=(N/c)^r; the difference gives gD=A+sC, and M^r<Z is exactly g<C. The remaining congruence gives integral t=|C-gB|/A. It is positive: if gB=C, then gcd(B,C)=1 forces B=1 and g=C, contrary to strict height. Choose eps=sign(C-gB); require gB>C if restricting to minus specifically. Primitivity and perfect-power preservation follow from AR21. Thus these are necessary and sufficient tests for the specified certificates, not unconditional existence results.

For positive Certificate I instead use M^p+N^p=C, b|M,a|N, with g=(M/b)^p, gD=A mod C, gD>A and C<Z. All candidates are bounded by C^(1/p); the difference inversion below does not apply to the sum.

## 3. Divisor-gap inversion and necessary bounds
For fixed e>=2 and L>0 every representation M^e-N^e=L with M>N>=1 has gap k=M-N dividing L. For each divisor k, (N+k)^e-N^e is strictly increasing on nonnegative integers by its binomial expansion. Hence at most one positive N per gap; exact integer bisection either recovers it or excludes it. Also
 L >= M^e-(M-1)^e >= M^(e-1),
since (1-1/M)^e<=1-1/M. Therefore M<=floorRoot(L,e-1), a finite bisection range independent of the weights. Discard k with k^e>=L because N>=1.
At most tau(C) difference representations need testing for minus I and tau(A) for II of either sign. This is a candidate-count bound given divisors, not a polynomial-time complexity bound for factorization.
Necessary bounds are C>=max(a,b)^(p-1) for minus I, A>=max(c,d)^(r-1) for II. If C^p<Z^(p-1), the minus I height test is automatic for any candidate; if A^r<Z^(r-1), likewise for II. These bounds ensure height only, not existence.

## 4. Structural coverage obstruction
Every strict AR21 power certificate requires C,D>1. For plus I, C=tA+gB>=2 and C<Z implies D>1. For minus I, C=gB-tA is a difference of two distinct positive pth powers, so C>1 (minimum gap 2^p-1>1); also gB>C and gB<Z force D>1. For II, g<C and g>=1 imply C>1; D=1 would give g=A+sC>C, impossible.
Hence no strict AR21 power certificate can handle prime-power Z, irrespective of how s,t are chosen. This is a failure of coverage, not an assertion that such a hypothetical Beal counterexample exists. No theorem here forces a minimal counterexample out of that case.

## 5. Status, literature and verification
CRT, elementary difference factorization and monotone inversion are standard. The combined exact weight elimination and coverage audit are recorded as PRIORITY UNRESOLVED; no claim that these elementary arguments are previously unknown. An actual limited web search on 2026-12-09 for fixed differences of equal powers and generalized Fermat solved cases located Ratcliffe and Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688, https://www.sciencedirect.com/science/article/pii/S072308692500043X. Related background only, not a source for the particular reduction or evidence of novelty. No comprehensive audit or independent review.
Ordinary signed weight existence is settled, but the power conditions are still equivalent to restricted smaller perfect-power identities. No new unconditional Beal signature solved, no universal descent, no proof of Beal. Mac BNF untouched.
Reproduce node beal-search/verifyAR22.mjs. Tests use exact BigInt. The initial regression found no positives with the small simultaneous exponent-2/3 fixture grid; separate lower-exponent positive controls were added to cover both inversion branches. They are NOT Beal counterexamples: minus I uses (A,B,C,D)=(1,4,3,7), p=2, with g=t=1,s=2; II uses (9,7,16,25), r=2, with g=s=t=1. The other side need not be a higher power in these synthetic controls.
