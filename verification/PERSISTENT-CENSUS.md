# Independent check of the persistent census (1170)

Status: independent recomputation plus a written argument. Not externally reviewed.

This directory does not import any other code in the repository. It rederives, from first principles and one published theorem (Katz), the number of rational Hodge classes on a very general member of the sextic Dwork pencil

    X_t : x0^6 + ... + x5^6 - 6 t x0 x1 x2 x3 x4 x5 = 0,   t^6 != 1.

## Result

    python3 verification/persistent_census.py
    cd verification && python3 -m unittest test_persistent_census -v

| quantity | value |
| --- | --- |
| dim H^4_prim | 2605 |
| dim H^{2,2}_prim | 1751 |
| eigenspaces (blocks) of the torus W | 1296 |
| blocks entirely of type (2,2) | 750, total dimension **1170** |
| (2,2) characters in mixed blocks | 581 |
| mixed blocks that are Kummer-induced | 0 |

1170 + 581 = 1751, matching the repository's census (README, stages 1-2), now obtained by an independent route.

## Argument

**1. Characters.** Let W be the group of diagonal (z0..z5), z_i^6 = 1, product 1, modulo the scalars. W acts on every X_t. At t = 0, H^4_prim has the basis of Fermat characters a in {1..5}^6 with sum(a) = 0 mod 6. By Griffiths residues, x^(a-1) gives type (4-q, q) with sum(a) = 6(q+1), so the (2,2) part is sum(a) = 18. The counts 2605 and 1751 are checked in the script.

**2. Blocks.** A character of W is a mod (1,...,1). So the W-eigenspace containing a is spanned by the totally nonzero shifts a + k(1,...,1), k in Z/6. W acts on the whole family, so each eigenspace E_a is a sub-local-system over the smooth locus. Its Hodge numbers are constant: the W-isotypic pieces of F^p are holomorphic subbundles. Hence a block that is entirely (2,2) at t = 0 is entirely (2,2) on every smooth fiber. Its classes are Hodge classes on every fiber. The union of pure blocks is stable under complex conjugation (a -> 6-a keeps sum 18), so it is defined over Q.

**3. Mixed blocks carry no persistent class.** Let P be the Q-span of the flat classes (on the universal cover of the smooth t-locus) that are of type (2,2) on every fiber. P is stable under monodromy and under W, so P (x) C is the sum of its intersections with the blocks, and each intersection is a sub-local-system of E_a. Katz [K, Thm 5.3] identifies E_a, after pullback along t -> t^6, with a twist of [6]^*H, where H is the hypergeometric sheaf with upstairs all characters of order dividing 6 and downstairs {-a_i}, after cancellation. The script checks three things for every block:

- the rank of H equals dim E_a, which is Katz's Lemma 3.1 and Lemma 5.2;
- the cancelled lists are disjoint, so H is irreducible [ESDE 8.4.2];
- for every mixed block, the lists are not invariant under a nontrivial shift of order dividing 6. So H is not Kummer-induced, and by Clifford theory with the cyclic quotient, [6]^*H stays irreducible.

So in a mixed block, E_a is irreducible on the t-line. Its intersection with P is 0 or E_a. It cannot be E_a, because E_a has non-(2,2) members. The 30 Kummer-induced blocks are all pure, which the script also asserts, so they do not matter.

Katz's statement is l-adic. Irreducibility passes to the topological local system over C by Artin comparison: the topological monodromy is dense in the l-adic one.

**4. Very general fiber.** A rational class outside P is Hodge only on a proper analytic subset of the simply connected parameter cover, which is discrete in dimension one. There are countably many rational classes. So outside a countable set of t, the rational Hodge classes in H^4_prim are exactly P, of dimension 1170.

Together with the cycle constructions (types A, B, D of rank 810, and type C of rank 360 in docs/type-c-family.md), this gives the rational Hodge conjecture for very general X_t. That still depends on review of the cycle-class computations.

## What still needs review

- Matching Katz's eigensheaf indexing with the Fermat characters. Only ranks, the disjointness of the lists and shift invariance are used, and all three are symmetric under a -> -a.
- The descent from the t-line to t^6. Here it is avoided by checking that [6]^*H is irreducible directly.
- The irreducibility criterion for hypergeometric sheaves: Katz, *Exponential Sums and Differential Equations* (ESDE), Cor. 3.6 / 8.4.2, and Beukers-Heckman over C for the corresponding differential equations.

## References

- [K] N. Katz, *Another look at the Dwork family*, in Algebra, Arithmetic and Geometry (Manin Festschrift), Progr. Math. 270 (2009). https://math.nyu.edu/~tschinke/.manin/final/katz/katz.pdf
- N. Katz, *Exponential Sums and Differential Equations*, Ann. of Math. Studies 124 (1990).
- F. Beukers, G. Heckman, *Monodromy for the hypergeometric function nFn-1*, Invent. Math. 95 (1989).
