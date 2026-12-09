Status: proof by standard theorems, 2026-12-09, NOT yet independently reviewed. Scripts: `transposition_check.py`
(d = 6, purely combinatorial), `coverage_fs.py` (any d; rank tests certified exactly modulo a prime p ≡ 1 mod d
above which ζ_d reduces, `exact.py`: full column rank mod p on a column set K with rows supported in K implies the
same over Q(ζ_d)).

# Reflection quotients are Fano: a one-paragraph criterion that closes the sextic atlas

## Lemma R (d = 6, fourfolds)

Let X_s = {Σ x_k^6 + Σ_{m∈S} s_m x^m = 0} ⊂ P^5 be smooth, and suppose x_i and x_j have the same exponent in every
monomial of S. For a persistent character a with a_i ≠ a_j, the class e_a (flat transport of the Fermat eigenclass) lies
in the C-span of algebraic classes of X_s. Hence every rational Hodge class in the span of such characters is algebraic.

**Proof.**
1. For t ∈ μ_6^6 put r_t = t∘(i j)∘t^{-1}: x_i ↦ c x_j, x_j ↦ c^{-1} x_i, c = ζ^{t_i − t_j}. Since (i j) preserves every
   X_u and t maps X_u to X_{tu}, r_t preserves X_s. It is a reflection of P^5: fixed hyperplane {x_i = c x_j} and the
   isolated point x_i = −c x_j, other coordinates 0. F_s at that point is 2 + (terms in s), nonzero for very general s.
2. So Y = X_s/r_t is smooth and π: X_s → Y is a double cover ramified along D = X_s ∩ {x_i = c x_j} ∈ |O(1)|. Hurwitz:
   π^*K_Y = K_X − D = −H since K_X = O(6 − 6). Hence −K_Y is ample: Y is a smooth Fano fourfold, rationally connected
   (Campana; Kollár–Miyaoka–Mori), and HC holds for H^4(Y) (Conte–Murre 1978; also Bloch–Srinivas).
3. For any rational Hodge class λ of X_s, λ + r_t^*λ is an r_t-invariant Hodge class, = π^*μ with μ Hodge on Y, hence
   algebraic. r_t acts on e_a by e_a ↦ ε·ζ^{(t_i − t_j)(a_j − a_i)}·e_{σa} (σ = (i j), ε = ±1 the sign on Ω; ζ = e^{2πi/6}).
4. λ ranges over the rational span of the Galois orbit of a (all persistent, so Hodge on X_s). The C-span of the classes
   λ + r_t^*λ therefore contains e_a + ε ζ^{k(a_j − a_i)} e_{σa} for k = t_i − t_j = 0, 1. As a_j − a_i ≢ 0 (mod 6) the two
   phases differ, so e_a is in the C-span of algebraic classes. A rational class in the C-span of rational algebraic
   classes is in their Q-span. ∎

No cycle is constructed, and no Villaflor formula, smoothness of a Hodge locus, or monodromy is used.

## General degree (fourfolds): criterion FS

**For d ≥ 7 one transposition is not enough**: then π^*K_{X/r} = (d − 7)H, not Fano. FS uses whole groups and needs
total ramification Σ > d − 6, i.e. at least d − 5 reflections counted with (order − 1); the code checks this per
character (coverage_fs.py, `score`). Lemma R itself is used only for d = 6.

For degree d the same argument with a group H = ∏ (μ_r ≀ S_{T'}) × ∏ μ_{r_j} (permutations of equal-column coordinate
sets T' on which a has distinct entries, together with diagonal μ_r on T' where r divides the exponents and the a_i;
diagonal reflections elsewhere) gives, by Hurwitz over all reflection hyperplanes (x_i = 0 of order r, x_i = z x_j of
order 2), π^*K_{X/H} = (d − 6 − Σ_{T'} [(r−1)|T'| + r·C(|T'|,2)] − Σ_j (r_j − 1))·H.
If this is negative X/H is klt Fano and the same transfer works; characters are separated by an exact rank test over
twisted conjugates t H t^{-1} (coverage_fs.py). For d = 6 FS reduces exactly to Lemma R (47084 = 47084 classes on the atlas).

## Theorem A (fourfolds, all degrees 6 ≤ d ≤ 11)

For every d ∈ {6, 7, 8, 9, 10, 11}, the Hodge conjecture holds for the very general member of every Hodge-locus
component through the Fermat point of degree-d fourfolds that is smooth there with monomial tangent space (S = T1).
**Only this framework**: components that are singular at Fermat or have non-monomial tangent (joins for prime d,
plane loci, T1 > S families) are not covered by Theorem A.
(For d = 7, 11 there are none.) For d ≤ 5 HC is known for all smooth fourfolds. Inputs: ATL-1 (component criterion),
PERSISTENCE, Lemma R / FS, F, J (Fermat HC: Shioda d ≤ 20), PQ; finite computations in this folder. d = 12 is running.

## Consequences (fourfolds; with F, J, PQ of README.md)

| d | monomial components (S = T1) | fully covered |
|---|---|---|
| 6 | 123 | **123** (55428 / 55428 classes) |
| 7 | 0 | — |
| 8 | 39 | **39** (27625 / 27625) |
| 9 | 3 | **3** (2020 / 2020) |
| 10 | 18 | **18** (38490 / 38490; needs the wreath products μ_r ≀ S_m) |
| 11 | 0 | — |

- The two open catalog families of fano-quotients/README.md (80 and 208 classes) are covered by Lemma R alone,
  so the catalog becomes 49081 / 49081, 221 / 221.
- Lemma R alone covers all 1170 classes of the Dwork pencil, all 672 of the 2-parameter family and all 540 of the
  3-parameter family. **This is a much shorter proof of the main theorems of papers 1 and 2**, and it suggests that
  experts may regard these statements as easy. The papers should be revisited in this light before arXiv.

## What to check (reviewer)
- the sign/phase formula for r_t on e_a (only "the two phases differ" is used);
- that persistent ⇒ Hodge on the very general member and that the transported e_a are eigenvectors of r_t;
- Hurwitz for the double cover and the Fano ⇒ RC ⇒ HC(H^4) chain;
- for FS with several transpositions and d > 6: klt + Q-factorial quotient, Hurwitz with all reflection hyperplanes.
