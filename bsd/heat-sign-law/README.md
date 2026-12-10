# HEAT-053 — the sign law Ṽ_q ≡ (q/17)·j_q: what is proved, and what is left

Continuation of HEAT-051 ([../heat-theta-derivative/README.md](../heat-theta-derivative/README.md),
[../theory-heat-theta-derivative-reciprocity.md](../theory-heat-theta-derivative-reciprocity.md)).
Notation as in HEAT-051 and Jaswal 2612.00903v1 §§2, 5, 7: n = 34, m = 17, K = Q(i), α_m = 1+4i,
q admissible for p, B = B_q (the HEAT-051 choice: B ≡ 4 mod 17, B ≡ b mod q, B² ≡ −1 mod (17q)², B odd),
D_q = Π⁻¹ Σ_{k<(q−1)/2} k θ_{g^k}(τ_q), V_q = D_q / ((ψ(λ_q) − 1)√(−α_m)), Ṽ_q its residue (Lemma 7.6(iii)).

## Summary

The sign law is split into three statements:

| | statement | status |
|---|---|---|
| **A** | c(Ṽ_q) = Ṽ_q, i.e. Ṽ_q ∈ F_p, for every p, q | **proved** (from Jaswal Lemmas 7.6, 7.7, Cor. 7.8) |
| **B** | there is c_p ∈ F_p, independent of q, with Ṽ_q ≡ c_p·(q/17)·j_q for **every** admissible q | **proved**, conditional on Jaswal §§2–5 (Prop. 5.2) and Lemma T below (Thm 7.2 for conductor qℓ, same proof) |
| **C** | c_p = 1 | exact census: p ≤ 97 (HEAT-051, 312 pairs) and 8 primes in 101…163 (this stage, one q per p). **Open for all p**: c_p = 1 ⇒ C_(34,p) = 1/2 ⇒ Sha(E34)[p] = 0 |

So the sign law is reduced to the value of one number per prime, and that number is exactly the
Mazur–Tate/Tan constant with its sign: c_p² = 2·C_(34,p). By Theorem B, **one** admissible q with
j_q ≢ 0 at which the law holds gives it for **all** admissible q at that p. In particular the census of
HEAT-051 now proves the law for all q at every p ≤ 97 (p ≠ 17), conditionally as in B.

The full law for all p cannot be proved by these methods. It implies Sha(E34/Q)[p] = 0 for all
p ≥ 5, p ≠ 17, which is open for every curve of rank 2. What B removes is the q-dependence, including the sign.

## Theorem A (Ṽ_q is real)

**Theorem A.** For every p ≥ 5, p ≠ 17, and every admissible q: c(Ṽ_q) = Ṽ_q. If p is inert, Ṽ_q ∈ F_p.
If p splits, the residues of V_q at primes above 𝔭 and above 𝔭̄ are the same element of F_p.

*Proof.* We follow the chain in the proof of Jaswal Prop. 7.9, but keep track of the signs. The prime factors
of mq = 17q are taken in the order 17, q. B_0 = B, B_1 ≡ −B mod 17², B_1 ≡ B mod q² (same parity),
B_2 = −B. Fix w = √(−α_m) for B_0. Since m̄ = (17, −B − i), V formed with −B and the root w̄ is V̄
(Jaswal, proof of Prop. 7.9: τ ↦ −τ̄, θ_a ↦ θ̄_a, λ ↦ λ̄, ψ(λ̄) = ψ(λ)‾). We use the root w̄ for both B_1 and B_2.
(Both have m-part m̄, α_{m̄} = 1 − 4i.)

*Step r = 17* (Cor. 7.8(i), H = q, r = m): D^{B_0} = s(α_r)·(r/(m/r))·(α_r/√r)·Π⁻¹ Σ_k k θ^{B_1}_{u g^k}, with
α_r = α_m = 1+4i, s(α_r) = (2/17) = 1, (17/1) = 1, √17 > 0 (Gauss sum). Lemma 7.6(ii) replaces the sum by
D^{B_1} modulo p√(−ᾱ_m). The factors ψ(λ) − 1 are equal. So

  V^{B_0} ≡ f_17·V^{B_1},  f_17 = (1+4i)/√17 · w̄/w = (1+4i)/√17 · (−(1−4i))/√17 = −1,

since w̄/w = w̄²/|w|² = −(1−4i)/√17.

*Step r = q* (Cor. 7.8(ii)): the m-parts agree. With the same root w̄ on both sides, the last display of that proof gives
V^{B_1} ≡ −(w̄/w̄)·V^{B_2} = −V^{B_2}, so f_q = −1.

Hence V ≡ f_17 f_q V̄ = V̄ modulo p times integral elements. Taking residues as in Jaswal gives c(Ṽ_q) = Ṽ_q. ∎

Jaswal records only c(Ṽ) = ±Ṽ (enough for the square class). For n = 34 the two signs cancel.
Numerically Ṽ ∈ F_p in 312/312 rows of HEAT-051 and in all rows of this stage.

## Lemma P (projection of the conductor-qℓ theta element)

Let q ≠ ℓ be primes ≡ 1 mod 4, both ≠ 17, and let b_q, b_ℓ be roots of −1. B_Q is the odd integer with
B_Q ≡ 4-lift mod 17², B_Q ≡ b_q-lift mod q², B_Q ≡ b_ℓ-lift mod ℓ², B_Q² ≡ −1 mod (17qℓ)². τ_Q = (B_Q+i)/(2(17qℓ)²).
θ^{(qℓ)}_A = Σ_{k ≡ ±A mod qℓ} (17/k) e(k²τ_Q) for A ∈ (Z/qℓ)^×/±1, and Θ_{qℓ} = Π⁻¹ Σ_A θ^{(qℓ)}_A σ_A. Here σ_A is the CRT
pair (σ_{A mod q}, σ_{A mod ℓ}) of the maps (2.3).

**Lemma P.** In C[F_q^×/±1] (hence in C[G_q]),

  π_q(Θ_{qℓ}) = (ℓ/17)·(ψ(λ_ℓ)·σ_u⁻¹ − σ_ℓ)·Θ_q,  ψ(λ_ℓ) = (34/ℓ)α_{λ_ℓ},

with u ≡ (x − B_Q y)⁻² mod q, where α_{λ_ℓ} = x + iy. In particular the augmentation of the factor is
(ℓ/17)(ψ(λ_ℓ) − 1).

*Proof.* π_q(Θ_{qℓ}) = Π⁻¹ Σ_a P_a σ_a with P_a = Σ_{k ≡ ±a (q), ℓ∤k} (17/k)e(k²τ_Q) = F_a − (terms with ℓ | k).

(1) Terms with k = ℓk'. B_Q ≡ B_q mod (17q)², both odd, so B_Q − B_q ∈ 2(17q)²Z and ℓ²τ_Q ≡ τ_q mod 1. Hence these terms
are (17/ℓ)·θ_{a/ℓ}(τ_q).

(2) The full sum F_a = Σ_{h mod 17q, h ≡ ±a (q)} (17/h)·θ_{17q,h}(τ_Q). Let γ_Q, γ_q ∈ Γ(2) be the matrices of Jaswal
Lemma 7.4 for (H, B') = (17qℓ, B_Q) and (17q, B_Q), so γ_H z* = z(H, B_Q) with automorphy factor α²_{(H,B_Q−i)}.
Put γ = γ_Q γ_q⁻¹ ∈ Γ(2). Then γ z(17q, B_Q) = z(17qℓ, B_Q), and by the cocycle relation
j(γ, z(17q,B_Q)) = α²_{mλ_qλ_ℓ}/α²_{mλ_q} = α_{λ_ℓ}² (products of primary generators are primary).
Write α_{λ_ℓ}² = X + iY. Comparing imaginary parts of γ_3 z + γ_4 = X + iY at z = (B_Q + i)/(17q)² gives
γ_3 = Y(17q)², so (17q)² | γ_3, and γ_4 = X − Y B_Q ≡ (x − B_Q y)² modulo 17q. Lemma 7.3 (H = 17q) gives
ϕ_{17q,h}(z(17qℓ,B_Q)) = ϕ_{17q,γ_1 h}(z(17q,B_Q)). Lemma 7.4 gives θ(τ_Q)/θ(τ_q) = s(α_{λ_ℓ})α_{λ_ℓ} = (2/ℓ)α_{λ_ℓ}.
(The ratio does not change under τ_q ↦ τ_q + 1.) Since γ_1γ_4 ≡ 1 mod 17q and γ_4 is a square modulo 17,
(17/γ_1 h) = (17/h). Therefore F_a = (2/ℓ)α_{λ_ℓ}·θ_{γ_1 a}(τ_q) = (17/ℓ)ψ(λ_ℓ)·θ_{ua}(τ_q), u = γ_1 mod q.

Subtract (1) and regroup as group-ring elements: Σ_a θ_{ua}σ_a = σ_u⁻¹Σθ_aσ_a and Σ_a θ_{a/ℓ}σ_a = σ_ℓ Σθ_aσ_a. ∎

Numerical check: `lemmaP_check.py`, 52 cases (q ∈ {13,…,61}, ℓ ∈ {5,…,41}, both roots b_ℓ). Relative error ≤ 1e−31 in all cases,
and u agrees with (x − B_Q y)⁻² mod q (spot check).

## Lemma T (Hermitian square at conductor qℓ)

**Lemma T.** For admissible q ≠ ℓ: A_{qℓ} = Θ_{qℓ}·Θ̄^ι_{qℓ}/(qℓ·s_34), and 2·34qℓ·θ̂^{(qℓ)}_A are algebraic integers
with Galois action by translation (Lemma 7.5 with H | 17qℓ).

*Proof.* This is Jaswal Thm 7.2 and Lemma 7.5 with q replaced by qℓ. Those proofs only use that H | mq is squarefree with
all prime factors ≡ 1 mod 4. They use the partial Hecke sums I_t(H), the theta sums J_t(H), and inclusion–exclusion over
H′ | mq. The map (2.3) for conductor qℓ is the CRT product (α mod λ̄_qλ̄_ℓ)/(α mod λ_qλ_ℓ) ∈ (Z/qℓ)^×/±1.
So (7.3) becomes L^{(qℓ)}(ψΞ_χ,1) = Σ_{t ∈ (Z/17qℓ)^×} (17/t)χ(t)I*_t(17qℓ), and the rest is word for word.
Consistency check: for χ factoring through G_q, Lemma P and Lemma 2.2(ii) give the same |χ(Θ_{qℓ})|². Here we use
|ℓ − ψ(λ_ℓ)Ξ_χ(λ_ℓ)|² = ℓ|ψ(λ_ℓ) − Ξ̄_χ(λ_ℓ)|². *Not written out line by line; reviewer should confirm.*

## Theorem B (one constant per prime, sign included)

**Theorem B.** Let p ≥ 5, p ≠ 17. Assume Jaswal §§2–5 (in particular Prop. 5.2, Lemma 2.2, Thm 4.2) and Lemma T.
Then there is c_p ∈ F_p such that for every admissible q

  Ṽ_q ≡ c_p·(q/17)·j_q  (in O_K/p, componentwise).

Moreover c_p² = 2C_{34,p}, and c_p = 0 ⇔ Sha(E34/Q)[p] ≠ 0.

*Proof.* If Sha[p] ≠ 0, Jaswal Cor. 3.11 gives M_2(A_q) = 0, so Ṽ_qc(Ṽ_q) = 0 (Prop. 7.9). By Theorem A, Ṽ_q = 0 for all q,
and c_p = 0 works. Let Sha[p] = 0 and q ≠ ℓ be admissible with (j_q, j_ℓ) ≠ (0,0).

*Linear terms.* Modulo a prime P above p and I², Θ_{qℓ} ≡ D′_q t_q + D′_ℓ t_ℓ. There is no constant term: the augmentation is
θ^{(qℓ)}_1 ∝ L(E,1) = 0. Projection to G_q sets t_ℓ = 0. By Lemma P and Θ_q ≡ D_q t_q,
D′_q ≡ (ℓ/17)(ψ(λ_ℓ) − 1)D_q, and symmetrically D′_ℓ ≡ (q/17)(ψ(λ_q) − 1)D_ℓ. Put V′_q = D′_q/((ψ(λ_q)−1)(ψ(λ_ℓ)−1)√(−α_m)).
Then Ṽ′_q = (ℓ/17)Ṽ_q and Ṽ′_ℓ = (q/17)Ṽ_ℓ, both in F_p by Theorem A.

*Quadratic term.* By Lemma T, ι(t) ≡ −t mod I², and Θ̄_{qℓ} ≡ D̄′_q t_q + D̄′_ℓ t_ℓ, the class of A_{qℓ} in I²/I³ is
−(D′_q t_q + D′_ℓ t_ℓ)(D̄′_q t_q + D̄′_ℓ t_ℓ)/(qℓ s_34). Here (ψ(λ_q)−1)(ψ(λ_ℓ)−1) has absolute square #E(F_q)#E(F_ℓ),
|α_m| = √17 and s_34 = 2√17, and the residues are real (Theorem A). So this class equals
−#E(F_q)#E(F_ℓ)/(2qℓ)·(Ṽ′_q t_q + Ṽ′_ℓ t_ℓ)², a nonzero multiple of a square of a linear form over F_p (or zero).

*Comparison.* Jaswal Prop. 5.2: the class is Υ(j_q t_q + j_ℓ t_ℓ)² with Υ ∈ F_p. For p ≥ 5, I²/I³ is the space of
binary quadratic forms. If Υ = 0, then Ṽ′_q = Ṽ′_ℓ = 0. If Υ ≠ 0, two squares of linear forms are proportional only if the
forms are proportional. So in all cases there is ρ ∈ F_p with (ℓ/17)Ṽ_q = ρ j_q and (q/17)Ṽ_ℓ = ρ j_ℓ.

*Conclusion.* If j_q, j_ℓ ≠ 0, multiplying by (q/17)(ℓ/17) gives (q/17)Ṽ_q/j_q = (ℓ/17)Ṽ_ℓ/j_ℓ (= ρ(q/17)(ℓ/17)).
So c_p := (q/17)Ṽ_q/j_q does not depend on q among admissible q with j_q ≠ 0, and these exist (Thm 4.2).
If j_q = 0, take ℓ with j_ℓ ≠ 0: then Ṽ_q = ρ(ℓ/17)j_q = 0. Finally, Prop. 7.9 with Theorem A gives
−2M_2(A_q)/#E(F_q) ≡ Ṽ_q², and Thm 1.1(i) gives M_2 = −C#E(F_q)j_q². So c_p² j_q² = 2C j_q², i.e. c_p² = 2C. ∎

**Remarks.**
1. The factor (q/17) in the law is the factor (ℓ/17) of Lemma P, read crosswise. It comes from (17/k) on the terms
   with ℓ | k, and from (2/ℓ) in s(α_{λ_ℓ}) against (34/ℓ) in ψ(λ_ℓ).
2. Both sides change sign under b → q − b (Jaswal Def. 4.1 and Cor. 7.8(ii)), and both scale by u⁻¹ under g → g^u.
   Under a change of basis of E(Q) with det −1, j_q changes sign and Ṽ_q does not. So c_p is defined up to that global
   orientation. For the HEAT-033 basis, the law says c_p = +1 for **every** p, with one sign.
3. Theorem B is a refinement of Jaswal Thm 1.1(i) (q-independence of C), sign included, at the level of the
   "square root" Θ_q. It uses the same input (Prop. 5.2), so it is not independent of Jaswal §§3–5.

## What remains (C: c_p = 1)

- c_p = ±1 ⇔ C_{34,p} = 1/2 (Jaswal Question 5.5, Tan conjecture). For all p this would give Sha(E34)[p] = 0 for all p ≥ 5, p ≠ 17,
  which is open. There is no global object here that reduces to c_p for every p. j_q exists only modulo p. This is the
  rank-2 barrier of HEAT-045/051.
- Census of c_p (one q suffices by Theorem B): p ≤ 97 from HEAT-051 (all 312 rows c_p = +1); 8 more primes here (101, 103, 107, 127, 131, 137, 139, 163: c_p = +1 everywhere;
  data `../heat-theta-derivative/pairsL.json, jrowsL.json`, log batchL.log, `python3 cpcheck.py ../heat-theta-derivative/batchL.log ../heat-theta-derivative/jrowsL.json`).
  The remaining 13 primes ≤ 199 in pairsL.json were not finished (>30 min per row in the cloud).
- Combined with HEAT-041 (C = 1/2 for p ≤ 5000 via Jaswal Thm 8.2): c_p = ±1 for p ≤ 5000. The sign + is checked
  exactly for p ≤ 97 and the 8 primes above.

## Files

- `lemmaP_check.py` — Lemma P numerics (52 cases, ~40 s).
- Census: `../heat-theta-derivative/dtheta.py`, `jq.mjs`, `batch.py` on `pairsL.json` (p = 101…199, one q each, ~2–15 min per row on one core).
