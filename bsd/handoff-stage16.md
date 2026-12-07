# BSD Stage 16 — rank-zero closure by a published theorem

User Mac reproduced Stage 14 and Stage 15, with the external 8-descent still NOT_RUN. The project had treated the 2-primary order of some rank-zero examples as awaiting proof. That was unnecessarily restrictive: Ashay Burungale and Matthias Flach, *The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication*, Cambridge Journal of Mathematics 12 (2024), no. 2, DOI 10.4310/CJM.2024.V12.N2.A2, proves the full formula in this setting. Theorem 1.1 and Corollary 2, together with the paragraph and Corollary 3 immediately following it, explicitly apply to CM elliptic curves over Q of analytic rank zero, including congruent-number curves. Source inspected: https://arxiv.org/abs/2206.09874 (v3, pp. 4–5). Published paper: https://doi.org/10.4310/CJM.2024.V12.N2.A2.

## Applicability and normalization
E_n: y²=x³−n²x has j=1728 and CM by the full ring Z[i]; the automorphism (x,y) -> (-x,iy) is defined over K=Q(i). The torsion field over K is abelian: the Galois action commutes with the CM action and lies in the units of the completed CM order. As a rational CM curve, E_n is covered by Corollary 2 when L(E_n,1) != 0, as the authors explicitly state. The nonvanishing hypothesis is certified exactly by the nonzero Tunnell coefficient. This invokes an existing theorem, not an independent proof of it.

For n=2^epsilon*m with m odd squarefree, Ken Ono, Acta Arithmetica 81 (1997), equations (3) and (4), gives the normalization of the central value and the BSD order:
#Sha(E_n) = (|a_(epsilon+1)(m)|/tau(m))²,
tau(m)=2^omega(m).
Source: https://doi.org/10.4064/aa-81-3-247-252 and https://uva.theopenscholar.com/files/ken-ono/files/024_8.pdf, p. 2. Ono's conditional use of BSD is now unconditional for the nonzero-coefficient branch, by Burungale–Flach. The coefficients were computed in Stage 14 and independently replayed by the user; the runner reruns that computation. Stage 14's field names 'analyticShaRoot' and 'provedV2Exact' remain historical: the latter specifically tracks independent algebraic certification, not all orders now known by the cited theorem.

## Finite group classification
The finite Sha has a perfect alternating Cassels–Tate pairing. Its 2-primary group therefore has the form direct sum of pairs C_(2^e_i) × C_(2^e_i), e_i>=1. The number of pairs is s/2 where s is the pure 2-Selmer dimension (rank zero). Their exponents sum to v2(#Sha)/2. Enumerate all nondecreasing partitions with these constraints. If the Cassels matrix rank c is known, exactly c/2 exponents equal one, because the radical identifies with 2 Sha[4]. The report lists all allowed types rather than claiming a unique type when the invariants are insufficient. Each type in typeCatalog is a list of possible exponent lists, with every exponent representing two cyclic factors. The exact full order is known regardless of ambiguity in group structure. Odd-primary group isomorphism types are not asserted.

## Results
{
  "limit": 100000,
  "rankZero": 26729,
  "fullShaOrderByPublishedTheorem": 26729,
  "uniqueTwoPrimaryType": 26727,
  "ambiguousTwoPrimaryType": 2,
  "independentTwoPrimaryOrder": 16645,
  "shaOrderDistribution": {
    "1": 6916,
    "4": 5048,
    "9": 3881,
    "16": 2831,
    "25": 1829,
    "36": 1493,
    "49": 1012,
    "64": 796,
    "81": 660,
    "100": 481,
    "121": 346,
    "144": 328,
    "169": 230,
    "196": 169,
    "225": 157,
    "256": 102,
    "289": 92,
    "324": 69,
    "361": 40,
    "400": 41,
    "441": 39,
    "484": 26,
    "529": 27,
    "576": 26,
    "625": 15,
    "676": 14,
    "729": 12,
    "784": 16,
    "841": 8,
    "900": 4,
    "961": 9,
    "1024": 1,
    "1089": 7,
    "1156": 2,
    "1225": 1,
    "1600": 1
  },
  "twoPrimaryTypeDistribution": {
    "1": 7306,
    "2": 3006,
    "3": 801,
    "4": 100,
    "5": 1,
    "trivial": 15281,
    "1+1": 210,
    "1+2": 22
  },
  "maxShaOrder": 1600,
  "maxShaOrderParameters": [
    72073
  ],
  "controls": [
    {
      "n": 113,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 337,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 409,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 482,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 521,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 569,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 577,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 593,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 706,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 802,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 809,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 857,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 881,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 898,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 939,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    },
    {
      "n": 953,
      "shaOrder": 16,
      "twoPrimaryExponents": [
        2
      ],
      "sha2": 4,
      "sha4": 16,
      "sha8": 16,
      "expectedBasisEightLifts": 0
    }
  ]
}

All 16 previous controls have #Sha=16 and Sha[2^infty] = C4 × C4. Consequently both nonzero pure Selmer basis classes cannot lift to Sel_8. This is now a theorem-derived expectation, not a result of running Magma. Retain the Stage 15 queue as an independent algebraic verification benchmark; do not generate or label synthetic backend output as a genuine descent.

The 16645 previously independently established 2-primary orders remain separate from the 26729 full orders obtained using the published theorem. No new proof of BSD is claimed, and no positive-rank case is closed by this theorem.

## Reproduce
```sh
node bsd/theorem-audit-run.mjs
```
The report generation and exact finite abelian group partition tests ran in JavaScript before commit; the Node runner replays Stage 14 as well. Mac replay pending.