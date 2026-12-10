# HEAT-052 — Step 1 for E34: which "global rank-2 class" is closest?

Request (2026-12-10). The user's plan for finiteness of Sha in rank 2 is: global rank-2 class → nonvanishing of its (Kato) realisations → integral index control → one annihilator N → finiteness. This note examines **step 1 only**, for E34: y² = x³ − 1156x (LMFDB 18496.j3, CM by Z[i], rank 2, ord L = 2). It compares the known candidates, says what each gives for E34, and ends with one concrete computable task.

Scripts: `kolyvagin_params.py` (log: `kolyvagin_params.log`, about 1 s, cypari2).

## 0. Bottom line

- Step 1, read literally, is **already a theorem for E34, one prime at a time**. Castella (arXiv:2204.09608, Thm B) constructs a generalised Kato class κ_p ∈ Sel(Q, V_pE) for CM curves of sign +1, with κ_p ≠ 0 ⇒ dim Sel = 2. For E34 this is an *equivalence*: κ_p ≠ 0 ⇔ Sha(E34)[p^∞] is finite (Lemma 1 below). So the class exists, but it gives no new information. Its nonvanishing *is* the statement we want, and no formula computes κ_p independently. κ_p localises to 0 at p, so any reciprocity law for it is second order.
- Over Q no candidate gives a class in characteristic 0 with **fixed** auxiliary data that controls all p. This matches HEAT-046 and the Kudla verdict.
- **Closest candidate to a genuinely global object: derived Heegner classes** κ_ℓ = [D_ℓ y_ℓ] over an auxiliary imaginary quadratic field F ≠ Q(i). These are the only candidates that are algebraic points, not p-adic limits. Kolyvagin's structure theory applies to them for CM E with F ≠ K. One ν = 1 class gives Sha[p^∞] finite (Lemma 4). They also come with a conjectural *uniform* formula: Darmon's refined Mazur–Tate conjecture for Heegner points, the Heegner analogue of our tame identity (T_q). For CM E34 the Kolyvagin primes are unusually simple (Lemma 3): every prime ℓ ≡ 3 mod 4 with ℓ ≡ −1 mod p works on the E side, since a_ℓ = 0 automatically.
- New numerical observation (Lemma 3(c)): at every such ℓ the tame localisation E(Q)/p → E(F_ℓ)/p has rank exactly 1 at all tested (ℓ, p). It therefore cuts out a canonical **tame fine line**, the ℓ-analogue of the line ker(res_p) that Castella's κ_p spans. The concrete task DH-1 tests whether κ_ℓ lies on it.

## 1. Candidates, specialised to E34

| candidate | what it gives for E34 | what is missing | can nonvanishing be checked numerically? |
|---|---|---|---|
| **Darmon–Rotger generalised Kato classes** (diagonal cycles, weight-1 g,h with V_g⊗V_h ∋ 1); for CM f this is **Castella 2204.09608** (g,h CM by K=Q(i) itself) | Theorem for p ≡ 1 mod 4, p ≥ 5 under the auxiliary λ-hypotheses (L-value nonvanishing, λ_i(𝔭)≢λ_i(𝔭̄)). κ_p spans ker(res_p) = the line of t(Q)P − t(P)Q, with t the formal log. κ_p ≠ 0 ⇔ Sha[p^∞] finite (Lemma 1). | No characteristic-0 cycle: κ_p is a Hida-family limit at a weight-1 point. Its reciprocity law is second order, since κ_p localises to 0. No formula for κ_p's scale in terms of L-values. The admissible triple (λ0,λ1,λ2) for E34 has not been written down. | Not in practice. It would need p-adic iterated integrals (DLR) at level ≥ 18496·cond(g)·cond(h). |
| **Bertolini–Darmon–Venerucci / Bertolini–Seveso–Venerucci** (Beilinson–Kato vs Heegner; balanced diagonal classes, Garrett exceptional zeros) | BDV is rank 1 (Perrin-Riou conjecture). BSV/Venerucci rank-2 statements come from **exceptional zeros at a split multiplicative prime**. | E34 has CM, so it has potentially good reduction everywhere. There is no multiplicative prime, so the BSV exceptional-zero mechanism never applies (Lemma 2). | — |
| **Kato / BKS cyclotomic derivative** | k = b·C_p·H⁻¹l (repo: theory-rank-two-kato-transversality). It is nonzero iff the order-2 coefficient C_p ≠ 0. | Per p. Its nonvanishing is Banwait's unit criterion, which fails when p divides Reg_p (E34: p = 61, 997). The large-image hypothesis of BKS Thm 1.3 fails for CM. | Yes, via c₂(p) (done in repo up to 2000). Still per p. |
| **Kings–Loeffler–Zerbes Beilinson–Flach** | For f and g,h all CM by the same K, Rankin–Eisenstein/BF classes reduce to elliptic units (Rubin). For E34 this reproduces the Rubin class. | Rank-1 object: one unit line (STRING-104: core rank 1, exterior square of the base theta unit = 0). | Same as Rubin/Ohshita. |
| **Elliptic units / Ohshita order-2 derivatives** (STRING-96…107) | Characteristic-0 theta units. Nonzero residues at p = 5, 13, 61. With the Fitting equality, minimal derivative order = r = 2. | Kolyvagin-type primes ℓ ≡ 1 mod p move with p. The scale needs the full Rubin–Ohshita comparison (conditional). | Yes, per p (done for 5, 13, 61). |
| **Mazur–Tate / Kurihara (tame)**, HEAT-046/048/051, KMT1 | Identity (T_q): one q covers all p | n_q. Census: 12,926 q with 0 failures. | No proof. It is a rank-2 tame Gross–Zagier formula. | Yes (done). |
| **Derived Heegner classes** over F ≠ Q(i) (Kolyvagin; Kolyvagin's conjecture proved by Burungale–Castella–Grossi–Skinner 2312.09301 for ordinary p split in F; Kim's rank-2 criterion; Calonge Fabregat 2611.09192 Thm C) | Algebraic points D_ℓ y_ℓ ∈ E(F[ℓ]). One nonzero ν=1 class gives Sha(E34)[p^∞] finite (Lemma 4). For CM, one ℓ ≡ −1 mod M serves every p ∣ M on the E side (Lemma 3). | Kim's criterion is stated under a large-image hypothesis, so a CM version is needed. Proving ν = 1 for all p needs a uniform leading-term formula (Darmon 1992 refined conjecture), which is open in rank ≥ 2. | **Yes, and not done for E34 at the level of the class's position** → task DH-1. |
| Kudla / higher Gross–Zagier | Over Q, only first derivatives (bsd/kudla-program). | Closed. | — |

## 2. Lemmas (for the reviewer; ORIGINAL-PROOFS HEAT-052)

**Lemma 1 (Castella's class is tautological for E34).** Let p ≡ 1 mod 4, p ≥ 5, p ≠ 17, and assume the auxiliary hypotheses of Castella's Theorem B for some admissible triple. Then κ_p ≠ 0 ⇔ Sha(E34/Q)[p^∞] is finite.
*Proof.* (⇒) is Thm B: dim Sel(Q,V_pE) = 2 = rank E(Q), since rank 2 is proved by descent (bsd/README). For (⇐): if Sha[p^∞] is finite, then Sel = E(Q)⊗Q_p, which has dimension 2. P = (−16,120) has infinite order. The formal logarithm is injective on E(Q_p)⊗Q_p, so res_p(P⊗1) ≠ 0 and res_p is nonzero. Thm B, second part, gives κ_p ≠ 0. ∎
So the class is a witness, not a source. Proving κ_p ≠ 0 needs an independent formula, which is step 2 of the plan.

**Lemma 2 (no exceptional-zero route).** E34 has no prime of multiplicative reduction. Its j-invariant is 1728, which is integral, so the reduction is potentially good at every prime (additive at 2 and 17, good elsewhere). The rank-2 formulas of BSV/Venerucci, which need p split multiplicative, therefore never apply to E34 or to any CM curve. ∎

**Lemma 3 (CM Kolyvagin primes and the tame fine line).** Let ℓ ≠ 17 be a prime with ℓ ≡ 3 mod 4, and let p be an odd prime with p ∣ ℓ+1.
(a) a_ℓ = 0 and E(F_{ℓ²}) = E[ℓ+1] ≅ (Z/(ℓ+1))².
(b) Frob_ℓ acts on E[p] with eigenvalues +1 and −1. If the image of G_Q on E[p] contains the split Cartan subgroup (p ≡ 1 mod 4), then Frob_ℓ is conjugate to complex conjugation in Gal(Q(E[p])/Q). By CRT, ℓ ≡ 3 mod 4 together with ℓ ≡ −1 mod M handles every p ∣ M at once.
(c) E(F_ℓ)[p^∞] is cyclic. The reduction map t_ℓ: E(Q)/p → E(F_ℓ)/p ≅ Z/p has rank ≤ 1, so its kernel contains the vector t_ℓ(Q)P − t_ℓ(P)Q (the **tame fine line**).
*Proof.* (a) ℓ is inert in Q(i), so E is supersingular at ℓ and a_ℓ = 0 for ℓ > 3. The characteristic polynomial of Frob is x² + ℓ, so Frob_{ℓ²} = Frob² = −ℓ, and E(F_{ℓ²}) = ker(−ℓ − 1) = E[ℓ+1]. (b) Frob² = −ℓ ≡ 1 on E[p]. Frob is not a scalar, because Frob∘[i] = [−i]∘Frob (ℓ is inert in Q(i)), so its eigenvalues are ±1. In the normaliser of the split Cartan, every element [[0,a],[b,0]] with ab = 1 is conjugate by a diagonal matrix to [[0,1],[1,0]]. (c) Frob fixes exactly a line of E[p], so E(F_ℓ)[p] has dimension 1. ∎
Numerical check (`kolyvagin_params.py`): (a) holds for all ℓ < 20000 (with E(F_{ℓ²}) checked for ℓ < 3000), 0 failures. Tame lines (t(P), t(Q)): p=5: ℓ=19 → (1,2), ℓ=59 → (1,0), ℓ=79 → (0,1); p=13: ℓ=103 → (1,4), ℓ=467 → (1,2); p=29: ℓ=347 → (1,5); p=41: ℓ=163 → (1,38). In every case shown the rank is exactly 1. The 2×2 tame determinant over F_{ℓ²} vanishes identically, because μ_p ⊄ F_ℓ.

**Lemma 4 (one ν=1 derived Heegner class suffices).** Let F = Q(√−D) be an imaginary quadratic field, F ≠ Q(i), in which 2 and 17 split (Heegner hypothesis), with rank E34^F = 1 = ord L(E34^F,s). Let p ∤ 2·17·D·#(O_F^×) be such that Kolyvagin's structure theorem applies to (E34/F, p); for CM this is expected because E[p] is irreducible over F and the image contains nontrivial scalars, but it has not been checked. If some ν = 1 class κ_ℓ is nonzero mod p, then Sha(E34/Q)[p^∞] is finite.
*Proof.* Sel_{p^∞}(E/F) = Sel(E/Q) ⊕ Sel(E^F/Q). The basic Heegner point y_F is torsion, because ord L(E/F) = 3, so κ_1 = 0 and ν_min = 1. Kolyvagin's theorem says one eigenspace has corank ν_min + 1 = 2 and the other has corank ≤ ν_min = 1. The E^F part has corank 1 (Gross–Zagier–Kolyvagin) and the E part has corank ≥ 2 (rank 2). So the E part is the corank-2 part, and its corank equals the rank. ∎
Admissible F with D < 300 (from the script): D = 15, 47, 55, 87, 111, 127, 151, …; class numbers 2, 5, 4, 6, 8, 5, 7, ….

## 3. Verdict

The candidate closest to a *proof* is the derived Heegner class. It is the only object that is algebraic, carries a working Kolyvagin structure theory for CM with F ≠ K, and has a uniform conjectural formula: Darmon's refined Mazur–Tate conjecture for Heegner points, whose leading term is a tame rank-2 regulator. Castella's κ_p is closest *in form* to the requested "rank-2 class", but for E34 it is equivalent to the conclusion. The missing piece is the same in every candidate. It is a rank-2 leading-term formula (tame or p-adic) with a fixed rational constant: Calonge Fabregat's q_p = q_∞, our (T_q), or Darmon's refined conjecture. No method for it is known. Its numerical shadows are what can be tested.

## 4. One concrete computable task: DH-1

**DH-1. Position of the derived Heegner class of E34 relative to the tame fine line.**
- p = 5: F = Q(√−111) (h = 8, 5 split in F; the same F Calonge Fabregat used for the 2-isogenous E_{−289}). Kolyvagin prime ℓ = 19 ([F[19]:F] = 160). Tame line: t(P) = 1, t(Q) = 2, so the predicted direction is 2P − Q mod 5.
- p = 13: F = Q(√−55) (h = 4, 13 split). ℓ = 103 ([F[103]:F] = 416). t = (1,4), so the predicted direction is 4P − Q mod 13.

Compute the Heegner points y_ℓ on X_0(18496) → E34 numerically for all conjugates, then the Kolyvagin derivative D_ℓ y_ℓ, then κ_ℓ ∈ Sel_p(E34/Q) ≅ E(Q)/p. The last step uses reductions at primes of F[ℓ] of degree 1, as in Jetchev–Lauter–Stein (2009) for 389a1. Sel_5 has dimension 2 by STRING-107.

Outcomes:
1. κ_ℓ ≠ 0 gives ν = 1 and, by Lemma 4, an independent Heegner certificate of Sha[5^∞] = 0 and Sha[13^∞] = 0 (a cross-check of STRING-107 and Calonge Fabregat).
2. **Main test:** does κ_ℓ lie on the tame fine line ker t_ℓ (H0), or off it (H1)? H0 would be a new tame analogue of Castella's Thm B ("κ spans the fine line"). It would reduce nonvanishing to a single scalar, which can then be compared with Darmon's leading coefficient and with C = 1/2 from (T_q). Either answer is new data on the rank-2 leading term.

Cost: Im τ ≈ √(D)·ℓ/(2A) with A ≥ 18496 gives |q| ≲ 0.16, so a few hundred coefficients per point at moderate precision. The hard part is recognising the algebraic point, or reducing mod p via degree-1 primes, in a degree-160 (respectively 416) extension. By the project rule (more than 10 minutes), this runs on the Mac.

## 5. DH-1 outcome (2026-12-10): the direction test is a theorem; the nonvanishing test is not worth running

**Lemma 5 (tame Castella: κ_ℓ lies on the tame fine line).** Setting of Lemma 4, with ℓ ≡ 3 mod 4 inert in F, p odd, p | ℓ+1, ℓ ≠ 17. Let λ = ℓO_F. Then loc_λ(κ_ℓ) = 0. Hence, if κ_ℓ ≠ 0, it lies in the E(Q)-part and κ_ℓ ∈ F_p·(t_ℓ(Q)P − t_ℓ(P)Q). Examples: 2P−Q mod 5 at ℓ = 19; Q at ℓ = 59; P at ℓ = 79; 4P−Q mod 13 at ℓ = 103.

*Proof.* (i) λ is principal, so it splits completely in F[1]. Every prime λ' of F[ℓ] above λ is totally ramified over F[1], with inertia group G_ℓ = ⟨σ⟩ of order ℓ+1, and residue field F_{ℓ²}. All σ^i τ y_ℓ therefore have the same reduction mod λ' for a fixed τ. So red_{λ'} P_ℓ = (Σ_{i=1}^{ℓ} i) · Σ_τ red(τ y_ℓ) = (ℓ(ℓ+1)/2) · X, with X ∈ E(F_{ℓ²}) = E[ℓ+1] (Lemma 3a).
(ii) An element Y of E[ℓ+1] ≅ (Z/(ℓ+1))² lies in pE[ℓ+1] iff ((ℓ+1)/p)·Y = 0. For Y = (ℓ(ℓ+1)/2)X this holds, because 2p | ℓ+1. The formal group at λ' is pro-ℓ, hence p-divisible, so P_ℓ ∈ pE(L) with L = F[ℓ]_{λ'}. Thus res_L(loc_λ κ_ℓ) = Kummer(P_ℓ) = 0.
(iii) ker(H¹(F_λ,E[p]) → H¹(L,E[p])) = Hom(Gal(L/F_λ),E[p]) is the transverse subspace. κ_ℓ is unramified at λ because ∂_λκ_ℓ is the image of loc_λκ_1 and κ_1 = 0 (y_F is torsion, of 2-power order). An unramified class restricts injectively to L: L/F_λ is totally ramified, so G_L surjects onto Gal(F_λ^ur/F_λ), and Frob_{ℓ²} acts trivially on E[p]. So loc_λκ_ℓ = 0.
(iv) loc_λ on the E(Q)-part factors through E(Q)/p → E(F_ℓ)/p, which has rank 1 (Lemma 3c). Its kernel is the tame fine line. ∎

This is the transverse-condition formalism of Kolyvagin systems (Mazur–Rubin), applied when κ_1 = 0. Its output for E34 is the same statement that Castella's Thm B gives at p: the rank-2 class sits on the line cut out by its own prime. So H0 of DH-1 holds **by proof**, and no computation is needed for it.

**What remains is only the scalar s_ℓ (is κ_ℓ ≠ 0?). This is not worth computing now:**
- Its answer only re-verifies Sha[5^∞] = 0 and Sha[13^∞] = 0, which are already known (STRING-107; Calonge Fabregat route).
- Cost, measured with `heegner_forms_explore.gp` (Heegner forms for Δ = −111·19², β = 3189). For 2 of the 160 classes, the search k ≤ 2000 finds no form [18496k, B, C] with B ≡ β mod 2N. Others need k up to 1670. So the points sit at Im τ ≈ 3·10⁻⁶ … 5·10⁻³ (near non-Atkin–Lehner cusps of X_0(2⁶·17²)), and even 30 digits need more than 10⁶ q-expansion terms. Deciding κ_ℓ mod p then needs the algebraic point of degree 160 over F. Its height grows like Σi² ≈ 2·10⁴ times ĥ(y_ℓ), so this needs thousands of digits. The alternative, the Bertolini–Darmon level-raising computation on the definite quaternion algebra of discriminant ℓ' (another Kolyvagin prime) with Eichler level 18496, has about 10⁵ ideal classes.

Verdict: DH-1 is closed by Lemma 5. The open content is the same as everywhere else: a uniform formula for the scalar s_ℓ (Darmon 1992, the leading term in rank 2). No Mac run was made.

## Sources
- F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, arXiv:2204.09608 (Thms A–C, Remark 1.3.1).
- M. Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic BSD quotient of CM elliptic curves of rank two, arXiv:2611.09192 (Conj. 3.8, Thms A–D, Hyp. 5.1).
- B. Banwait, Second derivatives of p-adic L-functions and Sha of rank-two CM elliptic curves, arXiv:2609.08431.
- A. Burungale, F. Castella, G. Grossi, C. Skinner, Non-vanishing of Kolyvagin systems and Iwasawa theory, arXiv:2312.09301.
- V. Kolyvagin, On the structure of Selmer groups, Math. Ann. 291 (1991); H. Darmon, A refined conjecture of Mazur–Tate type for Heegner points, Invent. Math. 110 (1992); Bertolini–Darmon, Derived heights and generalized Mazur–Tate regulators, Duke 1994 (vanishing order only — to verify).
- D. Jetchev, K. Lauter, W. Stein, Explicit Heegner points: Kolyvagin's conjecture and non-trivial elements in the Shafarevich–Tate group, J. Number Theory 129 (2009).
