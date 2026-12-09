# Fano quotients and block pieces: 6822 of the 6910 open catalog classes (`census.py`)

Status: proposed proof by standard theorems, not reviewed. Run: `python3 dump_remaining.py && python3 census.py` (~2 min).

## Result

Before this note the catalog stood at 42171 of 49081 persistent classes and 74 of 221 families fully covered
(pair criterion, roles with smooth Hodge locus, binary blocks). The three criteria below cover 6822 of the 6910 remaining classes.

**New total: 48993 of 49081 classes, 219 of 221 families fully covered.**

| criterion | open classes it covers |
|---|---|
| F4: fourfold Fano quotient | 6542 |
| J: join pieces are curves or (1,1) surface pieces | 3150 |
| J3: one threefold piece with a Fano quotient | 296 |
| any of them | 6822 (280 of them only by J or J3) |

F4 alone covers 42953 of all 49081 persistent classes. That gives a second, independent proof for most classes that were already covered.

There are still 88 open classes, in 2 families whose non-Fermat monomials connect all six variables:
- {x2x3x4x5^3, x2^2x3^2x4^2, x0x1x4^2x5^2, x0^3x1^3}: 24 of 80 classes open.
- {x2x3x4^2x5^2, x2^3x3^3, prod x_i, x0^2x1^2x2x3}: 64 of 208 classes open. This family contains the Dwork monomial.

Markman's theorem turned out not to be needed. The exact statement is: the Hodge conjecture holds for abelian varieties of dimension <= 5 (Markman, arXiv:2509.23403, Cor. 1.3, from the algebraicity of Weil classes on all abelian fourfolds of Weil type, arXiv:2502.03415, together with Moonen-Zarhin). The reason it is not needed: every constant piece that appears is a power of E = C/Z[zeta_3] (classical, Tate-Murasaki), a (1,1) piece (Lefschetz), or lives on a Fano quotient.

## F4: fourfold Fano quotient (`fano_quotient.py`)

**Claim.** Let X_s = {sum x_j^6 + sum_m s_m x^m = 0} be a catalog family with very general member smooth. Fix a coordinate x_i and e in {2,3}. Suppose e divides the exponent of x_i in every monomial of the family, and e divides a_i. Then every rational Hodge class in the span of such characters a is algebraic on X_s.

**Proof.**
1. **The group action.** g = mu_e acting on x_i alone preserves every X_s. It acts on the flat transport of delta_a by zeta^{a_i}, so these classes lie in H^4(X_s, Q)^{mu_e}. The set of such a is stable under a -> -a, so their span is defined over Q.
2. **The quotient is Fano.** Y = X_s / mu_e is normal and has quotient singularities, so it is klt and Q-factorial. The only divisor with nontrivial inertia is D = X_s ∩ {x_i = 0}, with inertia of order e. The point e_i is not on X_s, because x_i^6 has coefficient 1.
   - Hurwitz gives K_X = pi^*K_Y + (e-1)D.
   - K_X = O(0) for a sextic fourfold, so pi^*K_Y = -(e-1)H.
   - Hence -K_Y is ample, and Y is a klt Fano variety.
   - Concretely, Y is the hypersurface G(y, x) = 0 of degree 6 in P(e,1,1,1,1,1), with y = x_i^e. This is a degree 6/e cyclic cover of P^4.
3. **Hodge conjecture on Y.** Y is rationally connected (Zhang 2006, log Q-Fano), so a resolution rho: Y~ -> Y is uniruled. The Hodge conjecture holds on smooth uniruled fourfolds (Conte-Murre, Math. Ann. 238 (1978); see arXiv:2105.04695, Thm 2.19 and Cor. 2.22).
4. **Back to X.** H^4(X)^{mu_e} = H^4(Y, Q) by transfer. Y is a Q-homology manifold, so rho^* is injective and rho_* rho^* = id. A Hodge class lambda on X gives the Hodge class rho^* lambda_Y = [Z] on Y~. Then pi^* rho_* Z represents lambda, up to a nonzero factor.

The criterion uses no persistence and no explicit cycles. It fails exactly when every x_i that enters a mixed monomial with an exponent prime to e has a_i prime to e. For example it covers 0 of the 1170 Dwork classes.

## J: join pieces (`classify.py`)

Group the variables into connected blocks of the deformation monomials. The other variables form one Fermat block. Shioda-Katsura (JOIN-BLOCKS.md, step 1) decompose H^4_prim(X_s) by algebraic correspondences into tensor products of block pieces. For a non-Fermat block B and character a, let s_B = sum_{i in B} a_i mod 6. The piece is then
- H^{|B|-2} of Y_B = {f_B = 0} with character a_B if s_B = 0;
- H^{|B|-1} of S_B = {f_B + u^6 = 0} with character (a_B, 6 - s_B) otherwise.

Its type is p = sum(char)/6 - 1. `census.py` checks the bookkeeping: sum of piece dimensions + 2·twists = 4 and sum of p + twists = 2 for all 49081 classes.

The class a + A is pure, and the blocks vary independently, so each block coset has constant type. This was checked on all 17400 block cosets of the open classes. Hence the block piece H_chi ⊕ H_chibar (chi = the character restricted to the block symmetry group) is a constant Hodge structure of pure type. Cases:
- **Curve piece (dim 1).** As in JOIN-BLOCKS.md: an abelian subvariety of the Jacobian with constant Hodge structure, isogenous to E^k.
- **Surface piece of type (1,1).** The whole isotypic Q-piece consists of Hodge classes for every s, so it is algebraic on S_B or Y_B by Lefschetz (1,1).
- **Points and Fermat blocks.** Fermat blocks reduce to Fermat curves, so to E^10.

If every non-Fermat piece is one of these, the class is a sum of products of algebraic classes and Hodge classes on products of curves with Jacobians ~E^N. Those are algebraic (Tate-Murasaki), and the correspondences carry them to X_s.

**Observation.** No open class has a surface piece of type (2,0) or (0,2). That is the place where Kuga-Satake or Markman would have been needed.

## J3: one threefold piece

In 776 open classes, one 4-variable block B has a piece H^3(T)_chi, T = {f_B + u^6 = 0} in P^4, of type (2,1) or (1,2). It is tensored with a curve piece.

Let K be the diagonal group generated by mu_{k_j} on single coordinates, with k_j = gcd(6, exponents of x_j in the family, char_j), and k_u = gcd(6, char_u).
- Hurwitz gives pi^*K_{T/K} = (1 - sum_j (k_j - 1)) H.
- If sum_j (k_j - 1) >= 2, T/K is a klt Fano threefold, hence rationally connected.
- Bloch-Srinivas then gives H^3(T)^K = H^3(T/K) of coniveau 1: there are a curve Gamma and a correspondence with H^1(Gamma)(-1) -> H^3(T) surjective onto this part.
- A Hodge class in H^1(C) ⊗ H^3(T)_chi lifts, by semisimplicity, to a Hodge class in H^1(C) ⊗ H^1(Gamma). That class is a divisor on C x Gamma by Lefschetz, so the original class is algebraic.

This covers 296 of the 776 classes. All of them are also covered by F4.

## Novelty

The ingredients are classical: cyclic covers and Conte-Murre, Shioda-Katsura, Lefschetz, Bloch-Srinivas. An expert would probably call F4 a standard argument. What is new here is only its application to the catalog. Novelty has not been checked against the literature on HC for cyclic covers of P^4.
