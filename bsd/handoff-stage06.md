# BSD — Stage 06: exact census through 100000

The new sieve computes all ternary representation differences simultaneously. For each binary quadratic form count signed pairs by value; for each z shift the binary array by its quadratic contribution and add the multiplicity. This is an exact integer convolution, not an approximation. The smallest-prime-factor sieve yields squarefree parameters and their odd prime divisors. A Jacobi-symbol algorithm and binary row elimination implement the same Monsky nullity using small integer bit masks. The odd matrix differs from the original implementation only by simultaneously exchanging the two block rows and columns; the even matrix is identical. References: Watkins et al., Ranks of quadratic twists of elliptic curves, section 4.1, https://www.numdam.org/item/10.5802/pmb.9/ and Tunnell, https://doi.org/10.1007/BF01389327.

Results for 1<=n<=100000:
- Squarefree: 60794.
- Root sign +1: 30389; sign -1: 30405.
- Nonzero central value and proven rank zero: 26729.
- Pure 2-Selmer rank 2 and nonzero central value: 11214.
- Pure 2-Selmer rank 2 and zero central value: 3453.
- Of those last candidates, 53 have already been certified to have both ranks 2 in Stage 05; 3400 are new research targets.

A nonzero central value and pure Selmer rank 2 implies dim Sha[2]=2 via the Selmer exact sequence. A zero central value is exact but is not a rational-point certificate. No rank or Sha finiteness is asserted for the new candidates.

All candidate IDs and histograms are saved in stage06.json. Checks: full parity with Stage 02 up to 1000, independent direct signed triple counts up to 100, squarefree and Legendre-symbol oracles, and root sign parity of the pure Selmer rank for every parameter. The Node CLI compares all squarefree parameters against the Stage 01 matrix code as well; that independent replay is pending.

## Reproduce
```sh
node bsd/analytic-run.mjs
node bsd/large-census-run.mjs
```

The implementation accepts n limits up to 1000000, but only 100000 was executed here. The next step is to prioritize the difficult central-vanishing pure Selmer rank-two cases by exact witness search and implement an actual higher-descent certificate. The finite computations are not a general proof of BSD.
