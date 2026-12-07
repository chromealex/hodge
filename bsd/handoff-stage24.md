# BSD Stage 24 — multi-prime cyclotomic bounds and the fine Selmer obstruction

Stage 23 produced actual exact coefficients of a nonzero scalar multiple of the ordinary p-adic L-function via level-32 modular symbols, quadratic twists and the unit-root measure. This stage uses those calculations as seeds and searches multiple good ordinary primes p=1 mod 4, skipping p|n. Stage 23's unresolved n=761 at p=5 is certified by c2=4 modulo 13 at p=13. The ordinary main conjecture and the rank-zero and rank-one converses justify the same corank-two conclusion as in Stage 23. No transfer from the 2-Selmer corank is used.

The schedule tries the cheapest remaining prime/level pair, using the number of signed character residues times half the number of unit classes as a work estimate. A per-trial and per-curve budget is enforced. At a given prime, residues at different depths must agree on their common precision. Nonzero lower coefficients are treated as contradictions, not suppressed. If no second coefficient is proved nonzero, the curve remains unresolved. All results retain the trials and their exact moduli.

For each certified curve with a known infinite-order rational point, evaluate its formal logarithm exactly at the prime actually used. This requires only a backwards-compatible optional prime argument to the Stage 22 witness function. The theorem of Castella for admissible auxiliary choices then gives nonzero generalised Kato classes. This stage does not compute the actual classes.

## Refined sufficient criterion

Let S=Sel(Q,V_p E), W=E(Q) tensor Q_p, D=T_p Sha tensor Q_p, and F=ker(loc_p:S->H^1_f(Q_p,V_p E)). Assume dim S=2 and a non-torsion rational point P is known. Because loc_p(P) is nonzero and the target has dimension one, loc_p(W) is the whole target and dim F=1. From 0->W->S->D->0, the restriction F->D is surjective: subtract a scalar multiple of P from any representative of D to kill its localization. Its kernel is W intersect F and has dimension r-1. Thus:

- if r=1, F maps isomorphically to D (dimension one);
- if r=2, D=0 and F lies entirely in W.

The nonzero Kato class spans F. Hence proving its image in D is zero is equivalent to r=2 (and finiteness of the p-primary Sha). This equivalence is a linear algebra consequence of the exact sequence and the cited nonvanishing theorem, not a proof of rational origin. An independent height/regulator or motivic cycle argument is still required. A known single rational point and a nonzero degree-two p-adic coefficient do NOT by themselves prove rank two. For certified cases with no known point, do not claim nonzero localization or Kato nonvanishing.

## Executed summary

{
  "candidates": 440,
  "certifiedOddPrimeSelmerCorankTwo": 440,
  "knownRankTwoFiniteAtPrime": 325,
  "onePointKatoNonvanishing": 101,
  "noPointKnownCorankTwo": 14,
  "unresolved": [],
  "ordinaryPrimeDistribution": {
    "5": 319,
    "13": 96,
    "17": 23,
    "29": 2
  },
  "depthDistribution": {
    "2": 380,
    "3": 59,
    "4": 1
  },
  "actualKatoClassesComputed": 0,
  "newRankTwoProofs": 0
}

The batches through n=10000 were executed in JavaScript, and contains both previously known rank-two examples and cases with only a rank-one lower bound. The external Mac replay is pending. No new Mordell-Weil rank-two proof, no actual generalized Kato class and no full BSD formula are claimed.

Reproduce: node bsd/cyclotomic-wide-run.mjs
