# BSD Stage 28 — exact binary quartic chart reduction and deeper witness search

Stage 25–26 were independently replayed on the user's Mac. Stage 27 certifies odd-prime Selmer corank two at two distinct good ordinary primes for all 88 outstanding cases; that does not prove a second rational point. This stage targets precisely those curves.

From the conic parametrization in Stage 20, form the integral homogeneous quartic F(m,l)=f(d A(m,l)^2+q T(m,l)^2), where f is the omitted squarefree coefficient. A square value produces the omitted coordinate after normalization. Compute all coefficients by exact polynomial convolution. Search for integer parameter transformations M with nonzero determinant and square content scale s such that F(M v)=s^2 G(v). First remove detected square content. At a bad prime p dividing 2n, use the index-p lattice m=r l mod p when F(r,1)=0 mod p² and its m derivative is zero mod p. All transformed coefficients are divisible by p². Include the infinity chart with F(1,0)=0 mod p² and the l derivative zero mod p. When all coefficients are divisible by p, find candidate roots using F/p mod p after stripping square content. Gauss reduction chooses a shorter integral basis of the lattice, preserving its determinant up to sign. Try small unimodular shears as well. Choose transformations only if they strictly reduce the maximum absolute quartic coefficient after square-content extraction, for at most eight rounds. The transformations are **search heuristics**, not a complete minimization algorithm; index-p charts may omit solutions elsewhere.

The accumulated matrix and scaling are verified by a coefficient-by-coefficient BigInt identity. On the reduced model apply 18 modular bit masks to the bounded primitive parameter box. Evaluate survivors with BigInt and an exact integer square root, map them to the original conic parameters, then reconstruct the rational elliptic-curve point and verify its curve equation and Kummer independence. The transformation and rank certificates for every accepted hit are replayable without rerunning the expensive search. A failed search is not a negative certificate.

Results:
{
  "targets": 88,
  "height": 1024,
  "contactBound": 384,
  "quarticAttempts": 803,
  "reducedQuartics": 643,
  "reductionSteps": 2383,
  "missingContacts": 145,
  "exactQuarticTests": 7865,
  "newRankTwo": 22,
  "additionalPoints": 29,
  "rankOneOnly": 62,
  "noPointYet": 4
}

All curves in this set already have a classical analytic-rank-two certificate from Stage 26. The new algebraic rank-two witnesses therefore add the same number of equal-rank certificates. They also show that the full rational Selmer vector spaces at both Stage 27 primes are Mordell–Weil tensor spaces and their primary Sha groups are finite. No explicit generalized Kato class and no general rank-two converse is claimed.

The full bounded search and independent rank/transform checks ran in the JavaScript tool runtime. Mac replay pending.

Reproduce:
```sh
node bsd/quartic-reduced-run.mjs
node bsd/quartic-reduced-run.mjs --recompute
```
