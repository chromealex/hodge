# New complete cases: the pencils (9; 2,2,2,1,1,1) and (15; 4,4,4,1,1,1)

Status: computer-verified candidate theorem. Not externally reviewed.

## Statement

Let X_t be the fourfold in P^5 given by

    (9):   x0^9 + ... + x5^9 - 9 t x0^2 x1^2 x2^2 x3 x4 x5 = 0,
    (15):  x0^15 + ... + x5^15 - 15 t x0^4 x1^4 x2^4 x3 x4 x5 = 0.

For very general t, every rational Hodge class in H^4(X_t) is algebraic. The persistent rational Hodge subspace has primitive dimension 72 for (9) and 144 for (15). It is spanned by the classes of one explicit family of surfaces, together with the images of that family under the coordinate symmetries and the torus mu_d^6.

## Construction (`cycle_engine.triple_family`)

Let d = 3k and W = (w,w,w,k-w,k-w,k-w). Put a,b,c = x0^k, x1^k, x2^k and e,f,g = x3^k, x4^k, x5^k, and U = x0x1x2, V = x3x4x5. The identity a^3+b^3+c^3 = (a+b+c)Q(a,b,c) + 3abc gives

    F_t = (a+b+c)Q(a,b,c) + (e+f+g)Q(e,f,g) + [3(U^k + V^k) - d t U^w V^(k-w)].

The last bracket is a binary form of degree k in U and V, so it splits into linear factors U - lam V, where lam is a root of 3(lam^k + 1) - d t lam^w = 0. The surface is

    S_lam = {a+b+c = 0, e+f+g = 0, U - lam V = 0},   of degree 3k * 3k * 3.

For k = 2 this is exactly family I of the sextic (90 characters).

**Flatness.** The cones {x0^k+x1^k+x2^k = 0} and {x3^k+x4^k+x5^k = 0} are integral and live in disjoint variables, so their product is integral. U - lam V is not identically zero on it: take a point of the first cone with all coordinates nonzero, and (1,-1,0) in the second, so that U != 0 and V = 0. Hence the three equations form a regular sequence on every fiber. Over the lam-cover the family is flat, and the classes are flat sections.

## Verification (exact, reproducible)

    cd verification
    python3 dwork_census.py 9 2 2 2 1 1 1
    python3 dwork_census.py 15 4 4 4 1 1 1    # about 30 s
    python3 -m unittest test_cycle_engine -v

| pencil | prim. middle (2,2) | persistent rational | unresolved blocks | covered by S_lam orbit | outside persistent |
| --- | --- | --- | --- | --- | --- |
| (9; 2,2,2,1,1,1) | 18152 | 72 | 0 | **72** | 0 |
| (15; 4,4,4,1,1,1) | 296492 | 144 | 0 | **144** | 0 |
| (6; 1^6), control | 1751 | 1170 | 0 | 90 (family I only) | 0 |
| (12; 3,3,3,1,1,1) | | 1584 | | 108 | 0 |
| (15; 3,3,3,2,2,2) | | 576 | | 144 | 0 |

Here "Covered" means Fermat characters on which a class of the symmetry orbit has a coefficient that is nonzero modulo a prime ideal over p. That is a rigorous lower bound for the rank. "Persistent" is the upper bound from the census. The two agree for d = 9 and d = 15 with w = k-1. That k is odd in both cases may be a pattern; d = 21 is too large for the current pure-Python census.

## Assumptions to review

1. Katz, Thm 5.3, applied with weights W != (1,...,1). This gives the upper bound: irreducible hypergeometric blocks, none Kummer-induced among the mixed ones. Katz's rank formula matched the block size for every block in every pencil computed, which is a consistency check of the list construction, not a proof.
2. Villaflor Loyola's complete-intersection class formula (arXiv:1812.03964), used with d = 9 and 15.
3. The Galois condition: a rational persistent subspace is a union of Galois-conjugate pure blocks (see dwork_census.py).
4. Novelty: not checked. The construction is elementary, and these cases may be known or easy consequences of known results.

These are small, special cases of the Hodge conjecture. They show that the method generalizes; they are not a step toward the general conjecture.
