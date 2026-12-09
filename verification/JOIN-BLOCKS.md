# Sums of binary blocks: the whole Hodge ring of the very general member (`join_blocks.py`)

## Statement

Take a family whose deformation monomials involve only disjoint pairs of variables. Its members are
X_s = {f_1(x_0, x_1) + f_2(x_2, x_3) + f_3(x_4, x_5) = 0}, with binary sextics f_i whose free coefficients vary independently.
A block may also be Fermat (x^6 + y^6), or single variables.

**Claim.** Every Hodge class of the very general member is algebraic. This needs no cycle construction and no Villaflor formula.

## Argument

1. **Inductive structure** (Shioda-Katsura 1979, Shioda 1979; stated for arbitrary smooth f, g, e.g. Thm 1.5 of arXiv 2106.06117).
   - For X = {f(x) + g(y) = 0}, the dominant rational map S_f x S_g --> X, with S_f = {f + u^6 = 0}, together with the join of
     Y_f = {f = 0} and Y_g = {g = 0} by lines, gives an isomorphism of Hodge structures
     [H_prim(S_f) (x) H_prim(S_g)]^{mu_6} (+) [H_prim(Y_f) (x) H_prim(Y_g)](-1) -> H_prim(X).
   - The isomorphism is induced by algebraic correspondences.
   - Iterating over the blocks writes H^4_prim(X_s) as a sum of pieces
     H^1(C_1) (x) ... (x) H^1(C_k) (x) (points), where C_i = {f_i(x, y) = z^6} are smooth plane sextic curves (genus 10) or Fermat curves.
2. **Persistent classes lie in fixed parts.**
   - A Hodge class of the very general member is Hodge on a dense set, so it is invariant under the identity component of monodromy (Deligne, André).
   - The blocks vary independently, so the monodromy contains the product of the block monodromies.
   - Hence the invariants in H^1(C_1) (x) ... (x) H^1(C_k) are the tensor product of the fixed parts H^1(C_i)^{G_i}.
3. **Fixed parts are powers of E = C/Z[zeta_3].**
   - By the theorem of the fixed part, H^1(C_i)^{G_i} is a constant sub-Hodge structure. It equals H^1 of an abelian subvariety B_i of J(C_i(s)), and B_i is isomorphic to its value at the Fermat point.
   - At the Fermat point B_i lies in J(Fermat sextic curve). Every simple factor of that Jacobian has CM by a subfield of Q(zeta_6) = Q(sqrt -3), so it is isogenous to E, and J ~ E^10.
4. **Conclusion.**
   - The Hodge conjecture holds for E^N (Tate, Murasaki; see arXiv 2105.04695, Thm 2.33).
   - The classes are therefore algebraic on prod B_i, then on prod J(C_i) via Poincaré reducibility, then on prod C_i via Abel-Jacobi.
   - The inductive correspondences then carry them to X_s.

## Catalog

There are 6 of 221 families of this kind, with 6492 persistent classes and 876 of them not covered before:

| family (deformation monomials) | persistent |
|---|---|
| (0,0,0,0,2,4), (0,0,0,0,4,2) | 1201 |
| (0,0,0,0,3,3) | 1337 |
| (0,0,0,0,2,4), (0,0,0,0,3,3), (0,0,0,0,4,2) | 1065 |
| (0,0,0,0,2,4), (0,0,0,0,4,2), (0,0,2,4,0,0), (0,0,4,2,0,0) | 869 |
| (0,0,0,0,2,4), (0,0,0,0,4,2), (0,0,3,3,0,0) | 959 |
| (0,0,0,0,3,3), (0,0,3,3,0,0) | 1061 |

New total: **40227 of 49081 classes, 62 of 221 families fully covered.** The other sources are the pair criterion (24409) and roles with smooth Hodge locus (HL-SMOOTH.md).

## Limits

- The argument fails for blocks of 3 or more variables. The fixed part of H^2 of a surface, or of H^3 of a threefold, has no known algebraic realization.
- Of the 8854 remaining classes, 6978 lie in join-type families (blocks of size 3 or 4). Shioda's structure applies to them, but the step that closes the binary case does not.
- Novelty has not been checked. The argument is a direct extension of Shioda's method for Fermat varieties.
