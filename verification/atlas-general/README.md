Status: first pass, 2026-12-09, not independently reviewed. Thread "Обобщить атлас на другие степени и размерности".

# Monomial atlas through the Fermat point for all degrees d and dimensions

Notation: n variables, X_0 = Fermat hypersurface of degree d in P^{n-1}, dimension n-2 (even).
The sextic-fourfold atlas (verification/atlas/) is the case (d, n) = (6, 6).

## 1. A closure operator and an exhaustive search for every (d, n) — `components.py`

For a subgroup L of G = {g in (Z/d)^n : sum g = 0} put
- P(L): characters a whose coset a + L is pure (only middle-type characters) — PERSISTENCE.md. Since u·L = L for every unit u,
  purity is Galois stable and P(L) is automatically a union of Galois orbits.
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
| 6 | 3 | 9 | | open in general (cubic sixfolds) — to check |
| 6 | 4 | 183 | | open in general |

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
