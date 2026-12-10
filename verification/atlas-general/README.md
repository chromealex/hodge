Status: first pass, 2026-12-09, not independently reviewed. Thread "Обобщить атлас на другие степени и размерности".

# Monomial atlas through the Fermat point for all degrees d and dimensions

Notation: n variables, X_0 = Fermat hypersurface of degree d in P^{n-1}, dimension n-2 (even).
The sextic-fourfold atlas (verification/atlas/) is the case (d, n) = (6, 6).

## 1. A closure operator and an exhaustive search for every (d, n) — `components.py`

For a subgroup L of G = {g in (Z/d)^n : sum g = 0} put
- P(L): characters a such that for every unit u the coset u·a + L is pure (only middle-type characters) — PERSISTENCE.md.
  The unit condition is NOT automatic for d ≠ 6 (reviewer: d = 8, a = (1,2,2,5,7,7), 3a has sum 32); the code imposes it.
- T1(P): monomials m (deg d, max exponent <= d-2) with a_i + m_i >= d for some i, for all a in P.
- c(L) = <T1(P(L))>.

**Lemma C (new, elementary).** c is monotone and extensive: L ⊆ c(L).
Proof: P is antitone in L and T1 is antitone in P, so c is monotone. If m ∈ L, a ∈ P(L) and a_i + m_i <= d-1 for all i,
then a + m is a character in a + L of sum = sum(a) + d, not of middle type; contradiction. So every monomial of L lies in T1. ∎

By ATL-1/ATL-2 (atlas/PROOFS.md), monomial components through Fermat = subgroups L with P(L) ≠ ∅ and c(L) = L (closed sets).

**Corollary (completeness of the search).** Every closed L is reached from ∅ by steps K -> c(K + <m>) with K closed and
m ∈ T1(P(L)), staying inside L (monotonicity). Hence a breadth-first search "add one admissible monomial, close" from
the single-monomial closures finds all components. It needs no enumeration of all subgroups of (Z/d)^n.

Check: (6, 6) gives exactly 123 components with the same |S|-distribution as atlas/completeness.py
(1:4, 2:10, 3:18, 4:19, 5:14, 6:18, 7:15, 8:8, 9:4, 10:7, 11:2, 14:3, 15:1), in 1 min on one core instead of 112 s on 10.

Subgroups are handled through annihilators L^⊥ ⊂ (Z/d)^n (Euclid over Z, works for composite d).

### 1b. Independent completeness check (2026-12-10, `completeness_topdown.py`, PROOFS.md AG-9)

A second enumeration that shares no code or method with the BFS: for each persistent character a (mod S_n × units)
it lists all monomial-generated subgroups inside the set A(a) = {g : a+g pure for all units} and tests each for
closedness by brute force. `compare_topdown.py d` compares the lists up to S_n.

| (d, n) | (3,6) | (4,6) | (5,6) | (6,6) | (7,6) | (8,6) | (9,6) | (10,6) | (11,6) | (12,6) | (7,8) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| components, both methods | 4 | 31 | 4 | 123 | 0 | 39 | 3 | 18 | 0 | 180 | 4 |
| persistent classes | 58 | 2112 | 544 | 55428 | 0 | 27625 | 2020 | 38490 | 0 | 477469 | 25416 |

Lists agree exactly (same S up to S_n, same |S| and |P|). Sixfolds d = 3..6 not re-enumerated this way. `components_d12_n6.pkl` copied from the Mac run.

## 2. Results

| dim | d | components (up to S_n) | persistent classes (sum) | HC for every smooth member known? |
|---|---|---|---|---|
| 4 | 3 | 4 | | yes, Zucker (cubic fourfolds) |
| 4 | 4 | 31 | | yes, Conte–Murre (uniruled fourfolds) |
| 4 | 5 | 4 | | yes, Conte–Murre |
| 4 | 6 | 123 | 55428 | open (our atlas) |
| 4 | 7 | **0** | — | — |
| 4 | 8 | 39 | 27625 | open |
| 4 | 9 | 3 | 2020 | open |
| 4 | 10 | 18 | 38490 | open |
| 4 | 11 | **0** | — | — |
| 6 | 3 | 9 | 418 | open in general (cubic sixfolds: only partial results, e.g. Movasati–Villaflor arXiv 1902.00831) |
| 6 | 4 | 183 | 52419 | open in general |
| 6 | 5 | 9 | 9904 | open in general |
| 4 | 12 | 180 | 477469 | open; F∪J∪PQ∪FS cover 471359, 151/180 components full (coverage_d12_n6_summary.txt) |
| 6 | 6 | 771 | | open |
| 6 | 7 | 4 | | open |

Lists: `components_d{d}_n{n}.pkl` (S as exponent vectors, |S|, |P|); logs `run_d{d}_n{n}.log`.

Observation: for d = 7 and d = 11 (prime, n = 6) there is no component that is smooth at Fermat with monomial tangent
space S = T1. This is a statement about the S = T1 framework, not about Hodge loci in general: e.g. for d = 7 the join
f1(x0,x1)+f2(x2,x3)+f3(x4,x5) keeps 216 classes, but T1(P) has 72 monomials (x3x4x5^5 is first-order Hodge because
x3x5^6 ∈ J), so c(L) ≠ L and P dies (reviewer, proofs-review/atlas_general_d7_check.py). Those join loci through
Fermat are not smooth-with-monomial-tangent there. The small counts for d = 5 and d = 9 are the same effect.
d = 9: the three components are x^3y^3z^3 and its two extensions.

## 3. Coverage criteria that work for every d (fourfolds)

**F (Fano quotient, generalizes fano-quotients F4) — `coverage_f.py`.** r_j = gcd(d, a_j, all exponents of x_j in S).
H = ∏ μ_{r_j} preserves every member and fixes the class a. Codimension-1 ramification only along x_j = 0, so
π^*K_{X/H} = (d − n − Σ(r_j − 1))·H. If Σ(r_j − 1) > d − n the quotient is klt Fano, hence rationally connected
(Zhang 2006), its resolution is uniruled, HC holds there (Conte–Murre 1978, fourfolds only), and the H-invariant
Hodge classes of X_s are algebraic.

**J (Shioda–Katsura pieces, generalizes JOIN-BLOCKS and fano-quotients J) — `coverage_j.py`.** All non-Fermat block
pieces of dimension ≤ 1, or of dimension 2 and type (1,1) on the whole block coset. The constant part is handled as
in JOIN-BLOCKS.md, but instead of E^N we use: at the Fermat point the class is the Fermat class a of X_0, which is
algebraic for d ≤ 20 in every dimension (Shioda, Math. Ann. 245 (1979); as Thm 2.7 in Notes on the Hodge conjecture for
Fermat varieties, Experimental Results 2021 / arXiv 2101.04739; for d = 9 also Aoki, d = p²; for d prime or 4 also Ran), and the constant (isotrivial) abelian part carries algebraicity to every s.

**PQ (pair quotient, generalizes pair_quotient.py to even d = 2k) — `coverage_pq.py`.** Slots: pairs with m_i = m_j
(invariants x_i x_j and x_i^k + x_j^k, x_i^d + x_j^d = p² − 2w^k) and single coordinates with exponents in {0, k}.
Two slots give X/G = {αβ = R}, H⁴_prim(X/G) = H²_prim(D)(−1), Lefschetz (1,1) on the surface D. Twisted groups
separate characters (exact rank test). Triple slots of pair_quotient.py are special to d = 6 and not used.

| d | components | classes | F | J | PQ | F ∪ J ∪ PQ | fully covered components |
|---|---|---|---|---|---|---|---|
| 6 | 123 | 55428 | 46992 | 39644 | 23174 | 54026 | 112 (d=6-specific tools: 118) |
| 8 | 39 | 27625 | 18421 | 17119 | 21617 | 25993 | **31** |
| 9 | 3 | 2020 | 1660 | 1836 | — | **2020** | **3 / 3** |
| 10 | 18 | 38490 | 23266 | 28344 | 28842 | 35530 | **11** |

Open for d = 8 (8 components): 221111, 311111 (Dwork-like single monomials), 440000+113111, 222110+000440,
440000+202211+000044, 421100+042200+004400, 440000+112211+000044, 440000+222200+111122+004400+000044.
Open for d = 10 (7): 331111, 421111, 422200, 222220, 550000+004222, 222211+000055, 550000+222211+000055.

Per-component tables: `coverage_d{d}_n6.txt`.

**Consequence (conditional only on the standing assumptions of ATL-1 and the review of F/J):**
- nonic fourfolds: HC holds for the very general member of all 3 monomial Hodge-locus components through Fermat;
- septic and endecic fourfolds: no Hodge-locus component through Fermat is smooth there with S = T1 (the statement is vacuous; non-smooth/non-monomial loci such as joins exist);
- d = 8: 31 of 39, d = 10: 11 of 18 components fully covered (F ∪ J ∪ PQ).

### Sixfolds (J only; F needs Conte–Murre and is fourfold-only; PQ would need HC on a fourfold D)

| d | components | classes | J | fully covered |
|---|---|---|---|---|
| 3 | 9 | 418 | 258 | 3 |
| 4 | 183 | 52419 | 31523 | 61 |
| 5 | 9 | 9904 | 4000 | 2 |

Fermat input here: Ran/Shioda (d prime or 4, all dimensions). Tables: `coverage_d{d}_n8.txt`.

## 3b. Theorem G1 (all d with Fermat HC, every even dimension) — `binary_blocks_check.py`

**Statement.** Let d be a degree for which HC holds for the Fermat varieties X_d^m (all m): d ≤ 20 (Shioda), d prime or 4
(Ran, Shioda), d = p² (Aoki). Let X_s = {f_1(x_0,x_1) + ... + f_k(x_{2k−2},x_{2k−1}) + Σ_{i≥2k} x_i^d = 0} with binary forms f_i
of degree d varying independently near x^d + y^d. Then every Hodge class of the very general member is algebraic,
in every even dimension n − 2.

**Proof.** Same as JOIN-BLOCKS.md with two changes: every block piece is a point or a curve piece H^1 of
C_i = {f_i(x, y) = z^d}, so the J test always passes; and the constant part is algebraic because at the Fermat point
it is the image of the Fermat class (algebraic by the theorems cited) under the inductive correspondences, which are
invertible up to a nonzero factor; isotriviality of the fixed abelian part carries this to every s. Monodromy input (reviewer): the pieces H¹_χ of
z^d = f(x, y) with signature (r, s), rs > 0, have infinite irreducible monodromy (Deligne–Mostow; Rohde; McMullen,
'Braid groups and Hodge theory'), so they contribute nothing to the fixed part; pieces of signature (r, 0) and point
pieces have finite monodromy and are constant. ∎

Numerical check (all persistent classes pass J): d = 4..10 fourfolds and d = 4, 5, 6 sixfolds, k = 1..n/2
(`binary_blocks_check.txt`). For k = n/2 and d ≥ 7 the persistent classes are exactly the (d−1)^{n/2} characters with
a_{2b} + a_{2b+1} = d. For prime d ≥ 7 these join loci are not S = T1 components (README §2), so G1 is the right
statement there: HC for the very general member of the binary-join locus of septic, endecic, ... (d ≤ 20 or prime) varieties.
Novelty: no exact statement found (reviewer), but it is a natural extension of the Shioda–Katsura method; closest
work: Movasati–Villaflor on periods of join cycles (arXiv 2312.17222).

## 3c. Reflection quotients (TRANSPOSITION.md): the fourfold atlases d = 6, 8, 9 are closed

Quotients of X_s by permutations of coordinates with equal columns in S (and diagonal reflections) are Fano when
the ramification beats d − 6. For d = 6 one transposition suffices (Lemma R). With F ∪ J ∪ PQ ∪ FS:
**d = 6: 123/123 components (55428 classes), d = 8: 39/39, d = 9: 3/3, d = 10: 18/18** (wreath products μ_r ≀ S_m
needed for 3 components of d = 10); catalog 221/221. Theorem A in TRANSPOSITION.md.
Lemma R alone covers the Dwork pencil (1170), the 2-parameter (672) and 3-parameter (540) families.

## 4. Known results (honest)

- Fourfolds: HC is known for all smooth hypersurfaces of degree ≤ 5 (Zucker d=3; Conte–Murre, Bloch–Srinivas d ≤ 5).
  Degree ≥ 6 is open. Fermat hypersurfaces: Shioda (d < 21, d prime), Aoki (d = p²), da Silva (fourfolds, gcd(d,6) = 1).
- Monomial deformations and Hodge loci through Fermat: Movasati, Villaflor Loyola (periods, linear cycles), Otwinowska
  and Maclean (components of small codimension), Kloosterman (CI loci). Baldi–Klingler–Ullmo finiteness requires
  d ≥ 5, n−2 ≥ 3, (n−2, d) ≠ (4, 5).
- Lemma C is elementary; I have not seen it stated, but it is close to the standard Taylor-coefficient arguments.

## 5. Next

- generalize the CI roles (hl_smooth) to d = 8, 10 for the open Dwork-like components;
- d = 11, 12 fourfolds and d = 3, 4, 5 sixfolds (heavy: on the user's Mac);
- a structural statement for prime d (why d = 7 gives nothing).
