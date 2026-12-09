# Finite atlas of Hodge loci for sextic fourfolds: step 1

## Program

Baldi–Klingler–Ullmo (Invent. Math. 2024, arXiv 2107.08838) prove a finiteness result for the universal family of smooth degree-d hypersurfaces in P^{n+1} with n >= 3, d >= 5, (n,d) != (4,5). There, the Hodge locus of positive period dimension is a *finite* union of special subvarieties. Sextic fourfolds (n = 4, d = 6) satisfy the hypotheses.

So the Hodge conjecture for all sextic fourfolds reduces to three parts:

- the very general member of finitely many special subvarieties;
- recursively, their special subvarieties;
- the special points of period dimension zero, which are not covered by finiteness.

Our tools prove the conjecture for very general members. This step finds which of our families *are* special subvarieties.

## Criterion: a family is a whole Hodge-locus component near Fermat

Let P = P(M) be the persistent characters of the monomial family Phi_M, and Z_M the component through Fermat of the locus where all of P stays Hodge.

- Its tangent space is T(Z_M) = {G : G x^{a-1} = 0 in R_18 for all a in P}. Each condition is monomial, so T is spanned by monomials. Call T1 the monomials in it other than x_i^6 and x_i^5 x_j.
- S = {m : P(M + m) contains P} are the monomials along which P persists to all orders (Taylor criterion). If P(S) = P, then GL.Phi_S lies in Z_M.
- **If S = T1**, then dim GL.Phi_S >= rank at Fermat = dim T(Z_M) >= dim Z_M. So Z_M is smooth at Fermat and Z_M = GL.Phi_S near Fermat. In that case the monomial family is, up to coordinates, a full special subvariety, and HC for its very general member is HC for the very general member of that special subvariety.

## Results (`atlas/saturate.py`, `atlas/special.py`)

Of the 221 catalog families:

- **72 are exactly a Hodge-locus component through Fermat** (S = T1, P(S) = P).
  - 70 of them are already saturated (S = M).
  - This includes the Dwork pencil (|S| = |T1| = 1), the 2-parameter family (2) and the 3-parameter family (3).
- **21 of the 72 are fully covered by proofs** (pair criterion, roles with smooth Hodge locus including the new types of a20b205, binary blocks). For these 21 special subvarieties of the moduli of sextic fourfolds, the Hodge conjecture holds for the very general member. The table is below.
- 149 families have T1 > S. Monomial directions that are Hodge to first order fail at higher order. Either Z_M extends in non-monomial (curved) directions, or the Hodge locus is non-reduced there. This is the next step.
- 5 families are inconsistent: adding all of S at once destroys some persistence. Then the maximal monomial families are not unique.

## Update: all 72 components proved

Combining all the sources gives the catalog 48993/49081, 219/221 families:
- pair criterion;
- roles with smooth Hodge locus;
- binary blocks;
- Fano quotients and join pieces (verification/fano-quotients, e16a1ff).

The two open families are not among the 72 components (they have T1 > S). For the 2 components with S != M, the coverage was recomputed on the saturated family Phi_S itself, and all 188 classes are covered there too. So **all 72 components are fully covered: the Hodge conjecture holds for the very general member of 72 special subvarieties (Hodge-locus components through Fermat) of the moduli of sextic fourfolds**, including the Dwork pencil and the 2- and 3-parameter families. This assumes the standing assumptions and the independent review of e16a1ff. The table below predates this update.

## Completeness of the monomial part (`completeness.py`, 921d9fc)

**Theorem (finite check).** The monomial components through Fermat are exactly 123 up to S6. Here a monomial component means a Hodge-locus component Z through the Fermat point that is smooth there and equals GL.Phi_S near Fermat for a monomial set S.

**Proof.**
1. For such Z, P = P(S) is the set of classes persistent on Z. Z is smooth with tangent span(S) + J_6, which equals T(HL(P)), so S = T1(P).
2. P(S) depends only on L = <S> mod 6. So Z is determined by a subgroup L of G = {g in (Z/6)^6 : sum g = 0} with P(L) != {}, S(L) := T1(P(L)) and <S(L)> = L.
3. Conversely, every such L gives a component, by the ATLAS criterion.
4. G = H2 + H3 (CRT). There are 374 subspaces of H2 and 2664 of H3, and all pairs were enumerated: 112 s on 10 cores.
5. The result is exactly the 123 components of STRUCTURE-C, with the same |P| for each. By |S|: 1:4, 2:10, 3:18, 4:19, 5:14, 6:18, 7:15, 8:8, 9:4, 10:7, 11:2, 14:3, 15:1.

**Scope.** This does not cover:
- monomial families at which the Hodge locus is singular at Fermat (T1 > S: possibly components of a reducible or curved locus, see the formal-curve runs);
- non-monomial components, such as sextics containing a plane (STRUCTURE-C §4).

## Role-covered families: HC on every component through Fermat, known or not

**Proposition.** Suppose P = P(M) is the union of the supports of roles. Each role is a Fermat CI surface Z_i with smooth Hodge locus (HL-SMOOTH.md) and support inside P. Let Z be any component of the Hodge locus HL(P) through Fermat: monomial, curved or non-reduced. Then every class in span(P) is algebraic on every member of Z near Fermat, and hence on the very general member. If moreover Z contains Phi_M (at least one component does), then P is the set of all Hodge classes of the very general member of Z, and the Hodge conjecture holds for it.

**Proof.**
1. Each lambda_i = [Z_i] lies in span(P), so it stays Hodge on Z. Since HL(lambda_i) is smooth and equals the CI locus N_i near Fermat, Z_i deforms over Z near Fermat.
2. The torus mu_6^6 fixes P as a set of characters, so it permutes the components of HL(P) through Fermat. The torus images t.Z_i are again roles with smooth HL and the same support. The span of the t.lambda_i is the span of the supports, which is P.
3. If Z contains Phi_M, the classes persistent on Z lie inside P(M) = P, and they contain P by definition.

So this needs neither the components nor their completeness. **20 catalog families satisfy it:** 2 smooth components (Dwork, 2-param), 17 with T1 > S (singular or curved locus, see FORMAL.md) and 1 inconsistent family. For the 17, this gives HC on the hidden components that FORMAL.md only detects numerically.

| family | P | type |
|---|---|---|
| ((1, 1, 1, 1, 1, 1),) | 1170 | smooth |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (1, 1, 1, 1, 1, 1)) | 360 | T1>S |
| ((0, 0, 0, 0, 3, 3), (1, 1, 1, 1, 1, 1)) | 672 | smooth |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (0, 0, 1, 1, 1, 3), (0, 0, 1, 2, 2, 1), (0, 0, 2, 0, 0, 4), (0, 0, 2, 1, 1, 2), (0, 0, 2, 2, 2, 0), (0, 0, 3, 0, 0, 3), (0, 0, 3, 1, 1, 1), (0, 0, 4, 0, 0, 2), (0, 0, 4, 1, 1, 0)) | 80 | T1>S |
| ((0, 0, 0, 0, 3, 3), (0, 0, 0, 1, 1, 4), (0, 0, 0, 1, 4, 1), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 0, 3), (0, 0, 0, 3, 3, 0), (0, 0, 0, 4, 1, 1), (0, 2, 2, 0, 1, 1), (0, 2, 2, 2, 0, 0)) | 24 | inconsistent |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (1, 1, 1, 0, 1, 2), (1, 1, 1, 1, 2, 0)) | 48 | T1>S |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (1, 1, 1, 0, 2, 1)) | 48 | T1>S |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (1, 1, 1, 0, 3, 0), (1, 1, 1, 3, 0, 0), (2, 2, 2, 0, 0, 0)) | 96 | T1>S |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (1, 2, 2, 0, 1, 0), (3, 0, 0, 0, 3, 0), (3, 0, 0, 3, 0, 0)) | 32 | T1>S |
| ((0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (1, 1, 1, 0, 1, 2)) | 48 | T1>S |
| ((0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (1, 1, 1, 1, 0, 2)) | 48 | T1>S |
| ((0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0), (1, 1, 1, 1, 1, 1)) | 48 | T1>S |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 3, 3), (0, 0, 0, 0, 4, 2), (0, 0, 1, 1, 0, 4), (0, 0, 1, 1, 1, 3), (0, 0, 1, 1, 2, 2), (0, 0, 1, 1, 3, 1), (0, 0, 1, 1, 4, 0), (0, 0, 2, 2, 0, 2), (0, 0, 2, 2, 1, 1), (0, 0, 2, 2, 2, 0), (0, 0, 3, 3, 0, 0)) | 80 | T1>S |
| ((0, 0, 1, 1, 1, 3), (0, 0, 2, 2, 2, 0), (0, 1, 1, 1, 1, 2), (0, 2, 0, 0, 0, 4), (0, 2, 1, 1, 1, 1), (0, 3, 0, 0, 0, 3), (0, 3, 1, 1, 1, 0), (0, 4, 0, 0, 0, 2)) | 78 | T1>S |
| ((0, 0, 1, 1, 1, 3), (0, 0, 2, 2, 2, 0), (1, 2, 0, 0, 1, 2), (3, 0, 0, 0, 3, 0)) | 20 | T1>S |
| ((0, 0, 1, 1, 2, 2), (0, 0, 3, 3, 0, 0), (1, 2, 1, 2, 0, 0), (3, 0, 0, 3, 0, 0), (3, 0, 3, 0, 0, 0)) | 28 | T1>S |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 3, 3), (0, 0, 0, 0, 4, 2), (0, 1, 1, 1, 0, 3), (0, 1, 1, 1, 1, 2), (0, 1, 1, 1, 2, 1), (0, 1, 1, 1, 3, 0), (0, 2, 2, 2, 0, 0)) | 78 | T1>S |
| ((0, 1, 1, 1, 1, 2), (1, 0, 1, 1, 1, 2), (2, 4, 0, 0, 0, 0), (3, 3, 0, 0, 0, 0), (4, 2, 0, 0, 0, 0)) | 108 | T1>S |
| ((0, 1, 1, 1, 1, 2), (1, 1, 1, 1, 1, 1), (2, 0, 0, 0, 0, 4), (2, 1, 1, 1, 1, 0), (3, 0, 0, 0, 0, 3), (4, 0, 0, 0, 0, 2)) | 312 | T1>S |
| ((0, 1, 1, 1, 1, 2), (1, 0, 0, 0, 1, 4), (1, 1, 1, 1, 2, 0), (2, 0, 0, 0, 2, 2), (3, 0, 0, 0, 3, 0)) | 48 | T1>S |

## Honest limits

- These components are deep in the stratification: dimension 1–7 modulo GL, out of 426 moduli. The atlas also needs the large (top) components and every layer in between.
- Finiteness is ineffective, so we cannot certify that a list is complete.
- Special points of period dimension zero remain outside the program.

## The 72 components (covered = proved classes)

| generating monomials | persistent | covered | dim (monomials) |
|---|---|---|---|
| ((0, 0, 0, 0, 3, 3),) | 1337 | 1337 **full** | 1 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2)) | 1201 | 1201 **full** | 2 |
| ((1, 1, 1, 1, 1, 1),) | 1170 | 1170 **full** | 1 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 3, 3), (0, 0, 0, 0, 4, 2)) | 1065 | 1065 **full** | 3 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 3, 3, 0, 0)) | 1061 | 1061 **full** | 2 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 3, 3, 0, 0)) | 959 | 959 **full** | 3 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 2, 4, 0, 0), (0, 0, 4, 2, 0, 0)) | 869 | 869 **full** | 4 |
| ((0, 0, 0, 0, 3, 3), (1, 1, 1, 1, 1, 1)) | 672 | 672 **full** | 2 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 0, 3, 0, 3), (0, 0, 0, 3, 3, 0)) | 661 | 661 **full** | 3 |
| ((0, 0, 1, 1, 1, 3), (0, 0, 2, 2, 2, 0)) | 654 | 654 **full** | 2 |
| ((0, 0, 0, 2, 2, 2), (0, 0, 3, 1, 1, 1)) | 654 | 654 **full** | 2 |
| ((0, 0, 0, 0, 3, 3), (1, 1, 1, 3, 0, 0), (2, 2, 2, 0, 0, 0)) | 630 | 630 **full** | 3 |
| ((0, 0, 0, 2, 2, 2), (1, 1, 1, 1, 1, 1), (2, 2, 2, 0, 0, 0)) | 540 | 540 **full** | 3 |
| ((0, 0, 0, 0, 3, 3), (1, 1, 1, 2, 0, 1)) | 360 | 360 **full** | 2 |
| ((0, 0, 0, 2, 2, 2), (1, 1, 1, 0, 0, 3), (2, 2, 2, 0, 0, 0)) | 324 | 324 **full** | 3 |
| ((0, 0, 0, 0, 3, 3), (0, 1, 1, 1, 0, 3), (0, 1, 1, 1, 3, 0), (0, 2, 2, 2, 0, 0)) | 300 | 300 **full** | 4 |
| ((0, 0, 1, 1, 1, 3), (0, 0, 2, 2, 2, 0), (0, 3, 0, 0, 0, 3), (0, 3, 1, 1, 1, 0)) | 300 | 300 **full** | 4 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 0, 1, 1, 4), (0, 0, 0, 1, 4, 1), ... (7) | 228 | 228 **full** | 7 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), ... (6) | 216 | 216 **full** | 6 |
| ((0, 0, 1, 1, 1, 3), (0, 0, 2, 2, 2, 0), (1, 1, 0, 0, 0, 4), ... (6) | 216 | 216 **full** | 6 |
| ((0, 0, 0, 2, 2, 2), (1, 1, 3, 0, 0, 1), (2, 2, 0, 0, 0, 2)) | 196 | 196 **full** | 3 |
| ((0, 0, 0, 2, 2, 2),) | 1062 | 1044 | 1 |
| ((0, 0, 0, 0, 3, 3), (0, 2, 2, 2, 0, 0)) | 888 | 864 | 2 |
| ((0, 0, 0, 2, 2, 2), (2, 2, 2, 0, 0, 0)) | 846 | 828 | 2 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 2, 2, 2, 0, 0)) | 810 | 654 | 3 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0)) | 724 | 616 | 3 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 0, 2, 2, 2), (0, 0, 0, 4, 1, 1)) | 724 | 616 | 3 |
| ((0, 1, 1, 1, 1, 2),) | 708 | 636 | 1 |
| ((0, 0, 1, 1, 2, 2), (0, 0, 3, 3, 0, 0)) | 646 | 486 | 2 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 2, 2, 1, 1)) | 646 | 486 | 2 |
| ((0, 0, 0, 0, 3, 3), (1, 1, 2, 2, 0, 0), (3, 3, 0, 0, 0, 0)) | 622 | 462 | 3 |
| ((0, 0, 0, 0, 3, 3), (0, 1, 1, 4, 0, 0), (0, 2, 2, 2, 0, 0), (0, 3, 3, 0, 0, 0)) | 616 | 528 | 4 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), (2, 2, 2, 0, 0, 0)) | 612 | 480 | 4 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (1, 1, 1, 3, 0, 0), (2, 2, 2, 0, 0, 0)) | 606 | 444 | 4 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (1, 1, 2, 2, 0, 0), (3, 3, 0, 0, 0, 0)) | 598 | 380 | 4 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 1, 1, 4, 0, 0), ... (5) | 560 | 366 | 5 |
| ((0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), (0, 0, 0, 4, 2, 0)) | 491 | 437 | 4 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 0, 3, 0, 3), (0, 0, 0, 3, 2, 1)) | 491 | 437 | 4 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 0, 3, 1, 2), (0, 0, 0, 3, 3, 0)) | 491 | 437 | 4 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 0, 2, 1, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 4, 2, 0)) | 491 | 437 | 4 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), ... (6) | 464 | 328 | 6 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 1, 1, 2, 2), (0, 0, 2, 2, 1, 1), (0, 0, 3, 3, 0, 0)) | 456 | 360 | 4 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 2, 2, 0, 2)) | 454 | 422 | 2 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (1, 1, 1, 1, 0, 2), (1, 1, 1, 1, 2, 0)) | 420 | 372 | 4 |
| ((0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), ... (5) | 420 | 312 | 5 |
| ((0, 1, 1, 1, 1, 2), (2, 0, 0, 0, 0, 4), (2, 1, 1, 1, 1, 0), (4, 0, 0, 0, 0, 2)) | 420 | 372 | 4 |
| ((0, 0, 0, 0, 3, 3), (0, 1, 2, 3, 0, 0), (0, 2, 4, 0, 0, 0), ... (5) | 419 | 351 | 5 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 1, 2, 3, 0, 0), ... (6) | 381 | 235 | 6 |
| ((0, 0, 0, 0, 3, 3), (0, 1, 1, 2, 1, 1), (0, 3, 3, 0, 0, 0)) | 376 | 208 | 3 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 0, 2, 0, 4), ... (7) | 336 | 282 | 7 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 2, 2, 0, 2), (0, 0, 2, 2, 2, 0)) | 336 | 224 | 4 |
| ((0, 0, 0, 2, 2, 2), (0, 0, 2, 0, 2, 2), (0, 0, 2, 4, 0, 0), (0, 0, 4, 2, 0, 0)) | 336 | 224 | 4 |
| ((0, 0, 0, 2, 2, 2), (0, 2, 2, 0, 0, 2)) | 332 | 284 | 2 |
| ((0, 0, 1, 1, 2, 2), (0, 0, 3, 3, 0, 0), (2, 2, 1, 1, 0, 0)) | 324 | 244 | 3 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), ... (7) | 320 | 218 | 7 |
| ((0, 0, 0, 2, 2, 2), (1, 1, 2, 0, 0, 2), (3, 3, 0, 0, 0, 0)) | 300 | 148 | 3 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 1, 1, 0, 4), (0, 0, 1, 1, 3, 1), ... (5) | 280 | 268 | 5 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 1, 1, 1, 3), (0, 0, 1, 1, 4, 0), ... (5) | 280 | 268 | 5 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 1, 3, 1, 1), (0, 0, 2, 0, 2, 2), ... (5) | 280 | 268 | 5 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), ... (5) | 280 | 268 | 5 |
| ((0, 0, 0, 0, 3, 3), (0, 1, 1, 2, 0, 2), (0, 3, 3, 0, 0, 0)) | 250 | 190 | 3 |
| ((0, 0, 1, 1, 2, 2), (0, 0, 3, 3, 0, 0), (1, 1, 0, 0, 2, 2), ... (6) | 232 | 184 | 6 |
| ((0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), ... (8) | 221 | 143 | 8 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), ... (6) | 200 | 88 | 6 |
| ((0, 0, 1, 1, 2, 2), (0, 0, 3, 3, 0, 0), (1, 1, 0, 0, 4, 0), ... (6) | 200 | 88 | 6 |
| ((0, 0, 0, 0, 3, 3), (0, 1, 2, 2, 0, 1), (0, 3, 0, 0, 0, 3), (0, 3, 0, 0, 3, 0)) | 194 | 170 | 4 |
| ((0, 0, 0, 0, 2, 4), (0, 0, 0, 0, 4, 2), (0, 0, 1, 1, 0, 4), ... (8) | 188 | 140 | 11 |
| ((0, 0, 0, 1, 1, 4), (0, 0, 0, 2, 2, 2), (0, 0, 0, 3, 3, 0), ... (8) | 188 | 140 | 11 |
| ((0, 0, 0, 2, 2, 2), (1, 2, 2, 0, 0, 1), (3, 0, 0, 0, 0, 3)) | 188 | 140 | 3 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 1, 2, 0, 3), (0, 0, 1, 2, 3, 0), ... (7) | 171 | 163 | 7 |
| ((0, 0, 0, 0, 3, 3), (0, 0, 0, 3, 0, 3), (0, 0, 0, 3, 3, 0), ... (7) | 171 | 163 | 7 |
| ((0, 0, 0, 1, 2, 3), (0, 0, 0, 2, 4, 0), (0, 0, 0, 3, 0, 3), ... (7) | 171 | 163 | 7 |
