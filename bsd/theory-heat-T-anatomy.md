# HEAT-049 — anatomy of the identity (T): what is elementary, what equals the hard part of BSD

Continuation of HEAT-046 (identity (T_q)) and HEAT-047 (p^k lift). Task: attack (T) directly. Is it equivalent to the hard part of BSD, or are there special cases or weakenings that can be proved? **Answer: (T) splits into four layers. The first three are proved or reduced to audited results. The fourth (the value of the constant) carries all the difficulty: its nonvanishing form is *equivalent* to Sha(E34)[p]=0. No weakening of (T) that still gives finiteness avoids it.**

Notation as in HEAT-046. q ≡ 1 mod 4 prime, q ≠ 17. For x ∈ F_q^x let c_q(x) ∈ Z be the sum of sign(q,a2)·w(α mod 17) over the normal-form quaternions α of norm q whose kernel slope is x. Then θ_q = Σ c_q(x)[x] ∈ Z[F_q^x] and S_q = Σ c_q(x) log_g(x)^2.

## Layer 0: the slopes 0 and ∞ carry weight 0
Numerically c_q(0)=c_q(∞)=0 for every q tested. Not needed below.

## Layer 1 (θ_q ∈ I): Σ_x c_q(x) = 0
- Follows from Jaswal Thm 8.2: the trivial-character component is a multiple of L(E34,1)=0. L(E,1)=0 is known because rank E(Q) ≥ 1 (Coates–Wiles).
- Checked directly as an integer identity for every n ≡ 1 mod 4, n ≤ 1200, **including composite n** (heat-T-zeroth-moment-check.py). So the weight-2 theta series Σ_α sign·w(α) q^{N(α)} of the quaternary coset appears to vanish identically. An elementary proof via a Sturm bound would need the exact level (probably 18496 = cond E34) and is not done.

## Layer 2 (θ_q ∈ I^2): first moment vanishes. PROVED, elementary given Layer 1
**Lemma A.** For every q: c_q(x^{-1}) = c_q(x) and c_q(-x) = c_q(x).
Proof. Write α ↦ (A,B,C,D) = (a0+a1 b, a2+a3 b, -a2+a3 b, a0-a1 b), b^2=-1 mod q. Conjugation by k sends (a0,a1,a2,a3) → (a0,-a1,-a2,a3), hence (A,B,C,D) → (D,C,B,A). The kernel slope satisfies C + D h = 0, so h → -D/C = 1/h. Conjugation by i sends (a2,a3) → (-a2,-a3), hence h → -h. Both maps preserve the norm and the normal-form set (a0 odd > 0; a1,a2,a3 even of any sign), so they are bijections on norm-q normal forms. sign(q,a2) depends only on q mod 8 and a2/2 mod 2, so it is invariant under a2 → -a2. The weight w depends only on (A,B,C,D) mod 17 (with b=4). Its invariance under (A,B,C,D) → (D,C,B,A), (A,-B,-C,D) and (D,-C,-B,A) was **checked exhaustively on all 78,336 invertible residue matrices mod 17** (heat-T-symmetry-check.mjs: 0 failures). ∎
**Corollary.** Let n be odd with n | q-1. Then Σ c_q(x) log x ≡ 0 mod n.
Proof. By Lemma A and log(x^{-1}) = -log x, the first moment M_1 satisfies M_1 ≡ -M_1 mod q-1. So 2M_1 ≡ 0 mod q-1, hence M_1 ≡ 0 mod (q-1)/2 ⊇ n. Here Layer 1 makes the first moment independent of the choice of log lift. ∎
This is the tame analogue of "the sign is +1, so L'(E,1)=0". It is the Mazur–Tate "order of vanishing ≥ 2" at level q: θ_q ∈ I^2 after inverting 2. This part of the refined conjecture is therefore elementary for E34, apart from Layer 1. Novelty: the method (functional equation ⇒ even order) is classical; the finite-check proof for this quaternion model is ours.

## Layer 3 (q-independence): the ratio (34/q)S_q / (N_q j_q^2) mod p does not depend on q
This is Jaswal Thm 1.1(i) (audited HEAT-039/041): M_2(A_q) = -C_p N_q j_q^2 with C_p independent of q. HEAT-047 lifts it to p^k as a candidate.
**Consequence (special case of (T) proved for all q):** if C_p = 1/2 is verified at *one* admissible q, then (T_q) mod p holds for **every** admissible q. The census of §5 gives this for **every prime 5 ≤ p < 26000, p ≠ 17 (2,857 primes)**, and for 583 more primes up to 74,869. So: **(T_q) holds modulo every prime p < 26000 dividing n_q, for every q**, conditional only on the audited preprint Thms 1.1(i) and 8.2. What remains open is (T_q) modulo primes p ≥ 26000 and modulo prime powers (the latter beyond Jaswal; see HEAT-047).

## Layer 4 (the value C_p = 1/2): this is the hard part
Let (T^≠) be the nonvanishing weakening: "for each p ∉ {2,3,17} there is an admissible q with j_(q,p) ≢ 0 and S_q ≢ 0 mod p".
- (T^≠) at p ⟺ C_p ≠ 0 (Layer 3) ⟺ Sha(E34)[p] = 0 (Jaswal Thm 1.1(ii); the ⟸ direction uses Kataoka / Burungale–Flach equality).
- So **(T^≠) for all p ⟺ Sha(E34)[p]=0 for all p ∉ {2,3,17}**, which together with Sha[2]=0, the 3-primary certificate (HEAT-029) and Sha[17^inf] is finiteness of Sha. That is exactly the hard part of BSD for E34.
- Any weakening of (T) that still gives finiteness must imply C_p ≠ 0 for almost all p, i.e. (T^≠) for almost all p. By the all-or-nothing lemma (HEAT-045), varying q gains nothing. **So there is no easier weakening.** The remaining freedom is only *which p* are handled; §5 handles all p < 26000.
- (T) itself (the exact constant 1/2 = #Sha·Tam/32 with #Sha=1) is stronger than finiteness. It is the Mazur–Tate refined conjecture at level q for all q, which Burns showed follows from the equivariant Tamagawa number conjecture (ETNC) for h^1(E)(1) over Q(ζ_q)^+. ETNC is not known for rank 2. Hence:

  ETNC(E34, Q(ζ_q)^+ for all q)  ⟹  (T)  ⟹  (T^≠)  ⟺  Sha(E34)[p]=0 for all p ∉ {2,3,17}.

  Layers 1–3 are proved or audited. Layer 4 ⟺ the finiteness problem itself (for its nonvanishing form).

Possible attack on Layer 4. Via Thm 8.2, Σ_x c_q(x)χ(x) ∝ |θ_χ(τ_q)|^2 ∝ L(E, χ, 1) for characters χ of F_q^x, with real CM theta values. Then S_q is a tame second derivative at χ=1 of χ ↦ |θ_χ(τ_q)|^2. Writing |θ_χ|^2 = θ_χ·θ_{χ̄}, the second derivative at χ=1 equals 2·(first derivative of θ_χ)·(first derivative of θ_χ̄), because θ_1(τ_q) = 0. So S_q is, up to a constant, a **product of two first-order tame derivatives** of a *single* CM theta function. That is a rank-1-type object, and j_q^2 is the square of a rank-1-type tame log (of the Gaussian point X+ and its conjugate). This factorisation suggests the most promising route: a **tame Coates–Wiles / Gross–Zagier formula for the first derivative of θ_χ(τ_q) in terms of j_q** (one CM point, one Gaussian point). That is formally a rank-1 problem over K=Q(i), where E(K) carries the Z[i]-structure. Not attempted to completion here. The step "θ_1(τ_q)=0, so the second derivative factors" is formal, but the identification of the |θ|^2 coefficients with c_q at composite level is not verified.

## 5. Census behind Layer 3 (all p < 26000)
- heat-c34-prime-power-check.mjs, EXP=1 QPER=2, run in four chunks over p ∈ [2890, 26000) (4,884 rows, largest q = 3,686,833). Combined with the q<300000 full-modulus run of HEAT-046 (12,926 q): **every prime 5 ≤ p < 26000, p ≠ 17, has an admissible q with j_(q,p) ≢ 0, and at every such row 2C_(34,p) ≡ 1 mod p.** 0 exceptions. There are 3,440 covered primes in total, the largest 74,869. The pairs (p, q, C) for p < 26000 are in heat-T-coverage-p26000.json.
- Conditional consequence (audited preprint Thms 1.1, 8.2): **Sha(E34/Q)[p] = 0 for every prime 5 ≤ p < 26000, p ≠ 17, and for 583 further primes up to 74,869.** This extends the conditional bound p ≤ 5000 of HEAT-041. The unconditional bound is still p ≤ 2000 (HEAT-038/041).

## Status
- Proved: Lemma A and the Corollary (θ_q ∈ I^2 away from 2, given Layer 1), by finite check plus a bijection.
- Reduced: Layer 1 to Thm 8.2 + L(E,1)=0 (also checked for n ≤ 1200, composite n included).
- Conditional theorem (audited preprint): (T) mod p for all q, for all p < 26000; hence Sha[p]=0 for those p.
- Equivalence: the nonvanishing form of (T) ⟺ Sha(E34)[p]=0 for p ∉ {2,3,17}. So (T) is **not** easier than the hard part of BSD; it is between finiteness and ETNC.
- New lead: S_q factors as a product of two first tame derivatives of one CM theta function. This gives a rank-1-type target over Q(i).
