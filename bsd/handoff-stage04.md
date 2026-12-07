# BSD — Stage 04: targeted conic search

The Stage 03 triangle enumeration was replaced for unresolved parameters by a direct search of 2-coverings. For x>n write x=d0*A²/T², x−n=d1*B²/T², x+n=d2*C²/T². Each d is positive squarefree with prime support in 2n, and d2 is the squarefree kernel of d0*d1. Existing Kummer classes including torsion are excluded.

For a reduced denominator, gcd(T,d0*A)=1. Necessary congruence filters normalize either T=1 mod p^k if T is a unit, or A=1 mod p^k if T is not a unit (and d0 is a unit). These are necessary local tests, not sufficient conditions for p-adic or rational solvability. They are only search filters.

Choose two coordinates and the conic d*a²−e*b²=h*t², h being the difference between the offsets 0,−n,+n. Search for a small affine rational base (a,b,t). Intersect with lines of slope l/m. The resulting homogeneous point has
A=−a(dm²+el²)+2eblm,
B=b(dm²+el²)−2dalm,
T=t(dm²−el²).
Check the third quadratic equation f*C²=d*A²+q*T² by exact integer division and square root (q is the remaining offset difference). Only accept exact curve points, and only retain those increasing the Kummer dimension. Use residue tables to reject impossible values before the BigInt check. The modular filters and incomplete base/parameter search are heuristics, never proofs of absence.

## Results
20 of the 20 remaining candidates have certified rank 2. Combined with Stage 03, 53/53 now have exact algebraic rank two and Sha[2]=0. Remaining parameters: none.
All new points are stored in stage04.json. Their equations, conic parametrizations, and independent Kummer subgroup dimensions were checked before the commit. The Node CLI verifies the stored points with the Stage 01 rank algorithm; --recompute additionally repeats the bounded search. The CLI has not yet been run on the user's Mac.
Analytic ranks have not been independently certified beyond E_34. No general rank-two lifting theorem, full BSD formula, Cassels pairing or 4-descent implementation is claimed.

## Reproduce
```sh
node bsd/covering-run.mjs
node bsd/covering-run.mjs --recompute
```

## Next
Certify nonvanishing second derivatives for all 53 via rigorous Mellin enclosures. Search remaining parameters (if any) using alternate bases, greater limits or 4-descent. Prove a criterion for lifting Selmer classes in an infinite subfamily rather than extrapolating from a finite census.
