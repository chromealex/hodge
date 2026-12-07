# BSD — Stage 09: explicit Cassels pairing

Stage 05/06/07 user Mac replays all PASS. The new implementation no longer requires every prime of n to be 1 mod 8. It implements the ordinary pairing for congruent-number curves, with a bounded conic search and certified local evaluations. This stage targets all 127 pure 2-Selmer rank-two cases through 1000, not yet all 14667 cases through 100000.

## Formula and representation
Use the order (x,x-n,x+n). A positive triple d=(d0,d1,d2), with square product, represents the cover d_i*u_i²=X+offset_i*T² where offset=(0,-n,n). For the omitted coordinate i, the conic H_i is d_j*u_j²-d_k*u_k²=(offset_j-offset_k)*T². A primitive integral conic point yields the corresponding primitive tangent form L_i. Cassels' pairing is the product over all places and all i of (L_i(P_v),d'_i)_v. See Wang, Congruent Elliptic Curves with Non-trivial Shafarevich-Tate Groups, section 2, formula and Lemma 2, https://arxiv.org/abs/1511.03810 ; Fisher, https://doi.org/10.1007/s40993-022-00376-z. For odd primes outside 2n the cover and conics have good reduction (coefficients of the diagonal forms and root differences are units), and the primitive conic point reduces to a nonsingular point. Hence its tangent remains a tangent to the smooth conic; the local term is trivial by Cassels' lemma. Real terms are trivial for positive target classes.

The local Kummer image is generated here by actual points obtained from rational x=X/T² for which the three squareclasses multiply to a local square. It is checked against its full known size 4 at odd p and 8 at p=2 (local group E(Q_p)/2E(Q_p) for full rational 2-torsion). The code enumerates positive triples supported on 2n, retains those matching every bad local image, and checks their number equals 2^(s+1) where s is the Monsky nullity. Positive representatives suffice: real-soluble triples with negative coordinates can be translated by rational 2-torsion, and the positive torsion class (n,2,sf(2n)) accounts for the remaining quotient. The basis is obtained by exact squareclass multiplication.

For each local contribution the roots of (X+offset_i*T²)/d_i are certified by unit square criteria, then Hensel lifted modulo p^(K+2). The computed roots modulo p^K belong to exact p-adic roots; at 2 the extra two digits avoid spurious branches. A tangent evaluation is accepted only if its valuation and unit modulo p (or modulo 8 at 2) are determined by those digits. This makes the Hilbert symbol exact, not a heuristic residue test. The pairing matrix is checked alternating and its rank is found by binary elimination. The kernel is the image of Sel_4 modulo torsion, so the nullity is an upper bound on the Mordell-Weil rank. Explicit 4-cover equations are not constructed.

## Results
{
  "count": 127,
  "resolved": 127,
  "nondegenerate": 58,
  "degenerate": 69,
  "unresolved": [],
  "specialParity": 38
}

All successfully computed matrices include tangent base points and local residues. The numerical sqrt in the bounded conic search proposes integer candidates only; exact BigInt equations certify them. A failed conic or local tangent search is explicitly unresolved and never a proof of nonsolvability. This is a general formula implementation for this curve family, but the current bounded solver is not guaranteed to terminate with a certificate for every input. Tests included standard Hilbert symbols, p-adic square roots, alternation, parity with the specialized class-number criterion, and consistency with the previously proved rank-two cases. The new Node entrypoint has not yet been run on Mac.

## Reproduce
```sh
node bsd/cassels-run.mjs
```

## Next
Extend the verified pairing census to larger n, and construct explicit 4-coverings on degenerate classes. For zero pairing the image of Sel_4 may still strictly contain the Mordell-Weil image; higher descent does not alone prove BSD. No general rank-two lifting theorem is claimed.
