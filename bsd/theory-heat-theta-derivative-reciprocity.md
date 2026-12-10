# HEAT-051 — the tame derivative DΘ_q of the CM theta element for E34: exact definition, exact census, and the sign law V_q ≡ (q/17)·j_q

Continuation of HEAT-049 (lead: "S_q ∝ −(DΘ_q)², a rank-1-type identity over Q(i)"). Thread task: define DΘ_q explicitly, check S_q = −(DΘ_q)² exactly on hundreds of q, then look for a proof via a rank-1 identity over K = Q(i).

**Results in one paragraph.** DΘ_q is Jaswal's number D_q (Lemma 7.6 of 2612.00903v1). We compute its residue modulo a prime above p *exactly* (no rounding of the answer: a Lagrange-resolvent argument turns it into a recognition of Gaussian integers, with built-in valuation checks). On **312 pairs (p,q)** (p ≤ 97, q ≤ 7937) the normalised form of "S_q = −(DΘ_q)²", namely −(34/q)S_q/N_q ≡ Ṽ_q·c(Ṽ_q), holds in **312/312** cases. This is also an independent end-to-end check of Jaswal's Theorem 8.2 (quaternion sum = actual theta) at 312 pairs (previously ~10). Two **new** observations, 0 exceptions: (a) Ṽ_q always lies in F_p (Jaswal proves only c(Ṽ) = ±Ṽ); (b) the **sign law**

    Ṽ_q ≡ (q/17) · j_q   (mod p),

where j_q is the tame point pairing of HEAT-033 (Gaussian point X+ = [i]2P1 + 2P2). Verified on all 293 pairs with j_q ≢ 0; at the 19 pairs with j_q ≡ 0 also Ṽ_q ≡ 0. Consequence: the sign law at one admissible q per p gives C_(34,p) = 1/2 **without** Jaswal's Theorem 1.1(i) (q-independence) and **without** Theorem 8.2. **The "rank-1 over Q(i)" reduction does not exist**: j_q is a pairing of the two independent points [i]P1 and P2, i.e. a rank-2 derived regulator, and in each eigen-component E(K)⊗O_𝔭 has rank 2. The sign law is an anticyclotomic tame Mazur–Tate (Bertolini–Darmon type) leading-term identity in rank 2. A proof for all p would give Sha(E34)[p] = 0 for all p ≥ 5, p ≠ 17, which is open. **No proof obtained.**

## 1. Definitions (Jaswal 2612.00903v1, §7–8; n = 34, m = 17)

- q ≡ 1 mod 4 prime, q ≠ 17; b = least root of b² ≡ −1 mod q (as in HEAT-033/036); λ = (q, i − b). Lift b to an even integer with b ≡ 4 mod 17, b² ≡ −1 mod (17q)², and put B = b + (17q)², τ_q = (B+i)/(2(17q)²).
- θ_a = Σ_{k ∈ Z, k ≡ ±a mod q} (17/k)·exp(2πi k² τ_q) for a ∈ F_q^×/{±1}; θ_χ(τ_q) = Σ_a χ(a) θ_a.
- Π = sqrt(ϖ/π), ϖ = Γ(1/4)²/(2√(2π)); s_34 = 2√17; Θ_q = Π^{-1} Σ_a θ_a σ_a ∈ C[G_q], G_q ≅ F_q^×/{±1}.
- Theorem 7.2 (Jaswal; elementary Poisson summation; our numerics reproduce the HEAT-041 value (70 ± 30√5)/41 at (5,41)): A_q = Θ_q·Θ̄_q^ι/(q s_34).
- **Definition (DΘ_q).** g = least primitive root mod q, n = (q−1)/2:

      DΘ_q := D_q = Π^{-1} Σ_{k=0}^{n−1} k·θ_{g^k},   D̂_q = D_q/√(−α_m), α_m = 1+4i,
      V_q := D̂_q/(ψ_34(λ) − 1),   ψ_34(λ) = (34/q)·α_λ (α_λ the primary generator of λ).

  Since θ_1(τ_q) = Σ_a θ_a = 0 (L(E,1) = 0), Θ_q ∈ I and D_q is its image in I/I². By Lemmas 7.5–7.6, 34q·θ̂_a are algebraic integers in the ring class field of conductor q, and the residue Ṽ_q of V_q at a prime above 𝔭 | p lies in O_K/𝔭.
- **The identity "S_q = −(DΘ_q)²" in exact form.** Θ_q ≡ D_q t and Θ̄_q^ι ≡ −D̄_q t modulo t² give M_2(A_q) ≡ −D_q D̄_q/(q s_34) (Jaswal Prop. 7.9). With (ψ(λ)−1)(ψ(λ̄)−1) = N_q and Theorem 8.2 (M_2 = (34/q)S_q/2):

      (I)    −(34/q)·S_q / N_q  ≡  Ṽ_q · c(Ṽ_q)   (mod 𝔭),

  where c(Ṽ_q) is the residue at 𝔭 of the complex conjugate V̄_q. This is the precise meaning of S_q = −(DΘ_q)²: the constant is −N_q(34/q), and the square is the Hermitian square Ṽ·c(Ṽ).

## 2. Exact computation of the residue of D̂_q

Take p | n and ζ = ζ_p, π = ζ − 1. The resolvent R = Σ_k ζ^k θ̂_{g^k} satisfies R ≡ π·D̂_q mod π² (binomial expansion and Σθ̂ = 0). Gal(H/K) shifts indices (Lemma 7.5(ii)), so c := (34q·R)^p is fixed by the ring class group: c ∈ O_K[ζ_p]. Its p−1 conjugates are (34q·R_t)^p, R_t = Σ ζ^{tk} θ̂_{g^k}. We solve the Vandermonde system for the coordinates of c in the basis ζ^e, round them to Gaussian integers (max rounding error ≤ 1e−40 in every row), and rewrite c = Σ δ_i π^i. Because v_π(p) = p−1 and p/π^{p−1} ≡ −1 mod π (Wilson), the residue of c/π^p is −δ_1/p. Hence

    (34q)^p · D̂_q^p ≡ −δ_1/p   (mod 𝔭),

and D̂_q mod 𝔭 is the unique p-th root (Frobenius is bijective on O_K/𝔭). **Built-in checks**, all passed in every row: δ_0 ≡ 0 mod p², δ_i ≡ 0 mod p for i ≥ 1. These are equivalent to R ≡ 0 mod π^{p/(p−1)} and confirm both the vanishing θ_1(τ_q) = 0 and the integrality of the computation. The residue does not depend on any choice of prime above 𝔭 (Lemma 7.6(iii)), and none is made: all of the arithmetic is in K(ζ_p).

Scripts (bsd/heat-theta-derivative/): dtheta.py (θ_a by mpmath at D ≈ p·log10(34q·√(40q))+40 digits, resolvents, recognition, residues, quaternion S_q), jq.mjs (HEAT-036 pairing code, unchanged, j_q), batch.py, cmp.py, sgn.py; data pairs*.json, trows*.json, jrows*.json.

## 3. Census

| batch | pairs | p | q | valuation checks | (I) holds | Ṽ ∈ F_p | sign law Ṽ ≡ (q/17) j |
|---|---|---|---|---|---|---|---|
| 1 | 108 | 5…97 (≠17), 6 q each | ≤ 3917 | 108/108 | 108/108 | 108/108 | 108/108 (j ≢ 0 in all) |
| 2 | 204 | 5…31, up to 45 q each | ≤ 7937 | 204/204 | 204/204 | 204/204 | 185/185 with j ≢ 0; 19 rows j ≡ 0 have Ṽ ≡ 0 |
| total | **312** | | | 312 | 312 | 312 | **0 exceptions** |

Sign statistics (293 rows with j ≢ 0): Ṽ ≡ +j in 142 rows, −j in 151 rows. No other simple invariant (q mod 8, q mod 16, b mod 8, (34/q)) separates the signs; (q/17) does so perfectly.

Root-flip test b → q − b (λ ↔ λ̄): see §3.1.

### 3.1 Root flip
Replacing b by q − b (so λ ↔ λ̄; B, τ_q and the whole theta element change) on the first 30 pairs of batch 1 (q < 1500; batchF.py, FLIPB=1 for jq.mjs): all checks and (I) hold 30/30. j_q changes sign in all 30 rows, Ṽ_q changes sign in all 30 rows, and the sign law holds 30/30. So the law is not an artefact of the choice of root of −1; (q/17) depends on neither b nor λ.

## 4. What the sign law gives, and what it is

**Proposition (formal, given Jaswal §7).** Let p ≥ 5, p ≠ 17, and let q be admissible. If Ṽ_q ≡ ±j_q with j_q ≢ 0, then M_2(A_q) ≡ −N_q j_q²/2 ≢ 0 mod p, i.e. the value of C at q is 1/2.
*Proof.* Prop. 7.9 gives −2M_2/N_q ≡ Ṽ c(Ṽ)/q. If Ṽ ≡ ±j ∈ F_p, then c(Ṽ) = Ṽ and Ṽc(Ṽ) = j². Since q ≡ 1 mod p, M_2 ≡ −N j²/2. ∎
Combined with the Fitting-ideal inclusion direction of Jaswal Thm 1.1(ii) (audited in HEAT-039; the certificate direction needs only the inclusion), the sign law at a *single* q per p gives Sha(E34/Q)[p] = 0. Neither the q-independence (Thm 1.1(i)) nor the quaternion formula (Thm 8.2) is used. This is a genuinely shorter conditional chain than HEAT-041/049:

    sign law at one q with j_q ≢ 0  +  Fitting inclusion  ⟹  Sha(E34/Q)[p] = 0.

**Why it is not rank 1.** The lead of HEAT-049 hoped that, Θ_q being a square root, its derivative would be a rank-1 object over K. It is not:
- E(K) = E(Q) ⊕ [i]E(Q) up to finite index, Z[i]-rank 2. For p split in K, E(K)⊗Z_p = (ψ-part) ⊕ (ψ̄-part), each of Z_p-rank 2. No eigen-component has rank 1.
- j_q is the tame pairing ⟨[i]P1, P2⟩ (Jaswal Def. 4.1; computed from X+ = [i]2P1 + 2P2 and its conjugate). It is bilinear in two independent points, i.e. an off-diagonal entry of a 2×2 derived (Mazur–Tate) regulator, not the logarithm of one point.
- What the square root does: A_q ∈ I² (rank 2) becomes Θ_q ∈ I¹. This is the familiar anticyclotomic halving (Bertolini–Darmon definite theta elements: θ vanishes to half the order of L_p = θθ*). The leading term of θ is then predicted to be a derived regulator of the full rank. So the sign law is an instance of the **anticyclotomic tame Mazur–Tate conjecture in rank 2** (Bertolini–Darmon, "Derived heights and generalized Mazur–Tate regulators", Duke 1994; modern form: "An anticyclotomic Mazur–Tate conjecture for modular forms", arXiv:1612.03743), here in the CM, split-q setting. It is not a Coates–Wiles/Rubin rank-1 formula.
- Known proofs of such leading-term identities need either a Gross–Zagier formula for a point with nonzero height (rank ≤ 1) or Kolyvagin systems with a nonzero initial term. In rank 2 neither is available, and the identity for all p implies finiteness of the p ≥ 5 part of Sha for a rank-2 curve, which is open for every curve. **So a proof via a rank-1 identity over Q(i) is impossible in principle, and a proof of the rank-2 identity is out of reach with current tools.**

## 5. Status and novelty

- Definition of DΘ_q: it is Jaswal's D_q (not new). The exact-residue algorithm (resolvent → p-th power in K(ζ_p) → −δ_1/p) is our own. It is general: it computes the first tame derivative of any Galois-equivariant family of CM values without numerically identifying the ring class field.
- Identity (I) on 312 pairs: a consequence of Jaswal Thm 7.2(ii) + Prop. 7.9 + Thm 8.2. Our check is independent of the author's code and verifies Thm 8.2 end to end at 312 pairs (HEAT-041 had 10).
- **New observations (no proof):** Ṽ_q ∈ F_p (sharpens Jaswal's c(Ṽ) = ±Ṽ); the sign law Ṽ_q ≡ (q/17) j_q. Not found in Jaswal or in the HEAT notes. Unreviewed.
- Conditionality: everything uses the unrefereed (self-declared AI-generated) preprint 2612.00903v1 for Thm 7.2 / Lemmas 7.5–7.6 / Prop. 7.9 (§7, classical tools, numerically confirmed here) and, for the Sha consequence, the Fitting inclusion. The census itself is exact arithmetic on independently computed objects.
- Proof via rank 1 over Q(i): **ruled out** (§4).
