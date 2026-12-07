# BSD Stage 20 — targeted search via locally soluble 2-coverings

Stage 18 and 19 Mac replays passed. The new search considers the 3453 candidates with central vanishing and pure 2-Selmer dimension two, preserving every prior witness. This executed batch targets unresolved n<=10000.

## Local Kummer image

Use the positive triples (d0,d1,d2), with d2=sf(d0*d1) and primes supported on 2n. At each odd p|n, the images of the rational two-torsion (0,0),(n,0) in (Q_p*/squares)^2 are (-1,-n) and (n,2). Their valuation pairs (0,1),(1,0) are independent. Since E(Q_p)/2E(Q_p) has size four, these generate the entire local image. Thus only valuations and Legendre symbols are needed; no search proportional to p. At p=2 the image has size eight. Enumerate genuine local x coordinates X/T² whose three nonzero factors have square product (valuation parity and unit mod 8), stopping only after finding eight distinct class pairs. All local codes represent actual local points. At infinity positive classes are admissible; outside 2n the usual good-reduction unramified Kummer criterion imposes no extra restriction on these supported units. The positive half of Sel_2 has size eight (the negative branch is a torsion translate). Check that exact cardinality for every one of the 3453 parameters and check that all existing point classes are present. This computation is not a proof of rational solubility.

## Global search

Select a conic from d_i A²-d_j B²=(offset_i-offset_j)T², with offsets (0,-n,n). Search for a primitive contact point P using bounded integer coordinates, including infinity when d_i=d_j. For the diagonal quadratic form Q, parametrization U=Q(V)P-2B_Q(P,V)V satisfies Q(U)=0 by bilinearity. V ranges over the coordinate plane complementary to a nonzero coordinate of P, with two parameters m,l. Unlike Stage 04, this formula works with a contact at infinity. Normalize the quadratic coefficients by their content. For the omitted third equation, precompute necessary congruence conditions for d_i A²+(offset_k-offset_i)T²=d_k C² modulo 64,9,25 and small odd primes. Iterate the sparsest residue table first and evaluate remaining filters. All arithmetic in these filters and in the contact search is exact integer Number arithmetic in the specified ranges; the square-root proposal is checked by squaring. Reconstruct accepted hits with BigInt, verify both conic equations, normalize denominators and verify the resulting E_n equation. Retain only points increasing the positive Kummer subgroup dimension (initial dimension one from (n,0)). Positive rational points represent the subgroup modulo the sign-changing torsion translate; rank lower bound is this dimension minus one. Monsky provides the matching upper bound two. The independent certificate implementation is used in the CLI for every stored curve.

No missing contact or bounded-search failure constitutes a negative certificate.

## Results

{
  "parameterLimit": 10000,
  "parameterHeight": 180,
  "conicContactBound": 120,
  "candidates": 3453,
  "previousRankTwo": 322,
  "processed": 299,
  "conicAttempts": 1693,
  "missingContacts": 343,
  "newRankTwo": 184,
  "additionalIndependentPoints": 309,
  "totalRankTwo": 506,
  "rankAtLeastOneOnly": 963,
  "noIndependentPointYet": 1984
}

All 3453 positive local images were checked, including the classes of all existing rational witnesses. New exact points and parametrization certificates were generated and checked in JavaScript. Node replays remain pending. The new algebraic rank-two cases require independent analytic certificates; they do not prove a general rank-two converse. No assumption of BSD was used.

Run:
```sh
node bsd/covering-wide-run.mjs
node bsd/covering-wide-run.mjs --recompute
```
