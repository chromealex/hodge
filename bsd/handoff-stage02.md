# BSD — Stage 02: distinguish local Selmer classes from global points

## Result
An exact census of positive squarefree n <= 1000:
- 608 squarefree parameters;
- 247 have nonzero Tunnell difference, so analytic and algebraic ranks are both zero;
- 127 have pure 2-Selmer rank 2;
- 74 of these have nonzero central value and therefore rank 0, not 2;
- 53 have zero central value; the census alone does not determine their rank.

In particular E_17 has A=4, B=16, 2A-B=-8, and pure 2-Selmer rank two. By Tunnell's central-value formula the L-value is nonzero, hence rank zero. The Selmer exact sequence proves dim_F2 Sha(E_17)[2]=2. Compare E_34 with pure Selmer rank two but rank two and Sha[2]=0. Both examples are unconditional deductions from known theorems, not new theorems. This is a counterexample to the naive inference "pure Selmer rank 2 implies Mordell-Weil rank 2."

Tunnell uses counts of signed integral triples for n = 2x²+y²+32z² and n = 2x²+y²+8z² when odd, and n = 8x²+2y²+64z² and n = 8x²+2y²+16z² when even. The corresponding central L-value is a nonzero factor times the square of 2A-B. Nonzero difference proves rank zero; zero difference proves only central vanishing, not the existence of rational points.

## Reproduce
```sh
node bsd/run.mjs
node bsd/census.mjs
# Optional external comparison (not executed in the current environment):
sage -python bsd/sage_check.py
```

The exact triple counter was checked against direct signed enumeration for every squarefree n<=100. The census was evaluated with an independently implemented F2 elimination and Legendre-symbol calculation. The committed CLI imports the Stage 01 implementation; the Node entrypoints and Sage script still need an independent runtime run. The prime coefficient implementation now reduces n modulo p before multiplication to avoid unsafe JS integer arithmetic at large n; a regression case at n=999983,p=9973 was checked against BigInt arithmetic.

## Next target
In the root-number +1 and pure 2-Selmer rank two subfamily, combine certified central vanishing, a nonzero second derivative, and a higher descent. A nonzero central value excludes the case; a vanishing central value does not resolve it. A nondegenerate Cassels pairing can certify rank zero in appropriate cases, but a degenerate pairing alone need not force two rational points. Seek a proved lifting criterion without assuming finiteness of Sha or BSD. No general lifting criterion is established here.

Source: J. Tunnell, A classical Diophantine problem and modular forms of weight 3/2, Invent. Math. 72 (1983), 323–334, https://doi.org/10.1007/BF01389327.
