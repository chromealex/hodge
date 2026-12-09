# HEAT-050 — "local Tamagawa compensation at a prime with full p-torsion": strict assessment

The idea, as brought by the user: *if the quadratic coefficient of the ordinary cyclotomic theta element is nonzero, then in an extension ramified at a prime with full p-torsion, the extra local Tamagawa numbers can compensate the whole order of this coefficient.* Question: is it true, and is it a real path to finiteness of Sha in rank 2, or a reformulation?

**Verdict.**
- As literally stated, the local factors are not Tamagawa numbers.
- In the corrected form (norm-index / tame local terms at q) the compensation is *numerically confirmed* for E34.
- It yields another **sharp criterion for one prime p at a time**: the Jaswal/Kurihara type, now at the auxiliary primes Jaswal excludes. It is **not** a path to finiteness. The obstruction of HEAT-045 (all-or-nothing in the auxiliary prime, all difficulty in p) persists unchanged.

## 1. What the local factor really is
- Let q ∤ 34p be a prime of good reduction, and F/Q the cyclic degree-p subextension of Q(ζ_q) (requires p | q-1). E has good reduction at the prime above q in F, so **c_v(E/F) = 1**: no Tamagawa number appears.
- The local term that does appear is the norm index, both in the comparison of BSD over F with BSD over Q and in the equivariant (Mazur–Tate / ETNC) formula. For a totally ramified degree-p extension at good q (Mazur, control theorem):
    [E(Q_q) : N E(F_w)] = #(E(F_q)/p E(F_q)) = #E(F_q)[p].
  It equals p^2 exactly when E[p] ⊂ E(F_q) (full p-torsion), p when E(F_q)[p] ≅ Z/p, and 1 when p ∤ N_q.
- So the precise form of the claim is: in the leading I^2/I^3 coefficient of the theta element at level q, the tame local term (of size #E(F_q)/p) cancels the p-adic order that Jaswal's formula M_2 = -C_p N_q j_q^2 would otherwise force through the factor N_q.

## 2. For E34 "p | N_q" already means full p-torsion (proof)
Let q ≡ 1 mod 4 be a prime (ordinary for E34), π ∈ Z[i] its Frobenius (ππ̄ = q), and p ≠ 2, 17.
Then E(F_q) ≅ Z[i]/(π-1) as a Z[i]-module, and N_q = Norm(π-1).
- **p inert.** p | N_q ⟹ p | π-1 ⟹ E(F_q)[p] ≅ Z[i]/p = E[p].
- **p = 𝔭𝔭̄ split, q ≡ 1 mod p.** Say 𝔭 | π-1. Then π̄ ≡ q π^{-1} ≡ 1 mod 𝔭, so 𝔭̄ | π-1 by conjugation. Hence p | π-1 and the p-torsion is full. ∎

**Consequence:** for E34, Jaswal's admissibility condition p ∤ N_q excludes *exactly* the full-p-torsion primes. The idea is therefore precisely "extend Thm 1.1 to the excluded q". There is no partial-torsion case (and none was observed).

## 3. Numerical test (new): the theta order at full-torsion q
Script heat-full-torsion-theta-order-check.py. It uses the same quaternion model (Thm 8.2) and computes the I-adic coefficients (binomial moments mod p) of θ_q ∈ F_p[Z/p].
- p=5, full torsion: q = 101, 181, 461, 521, 761, 941. Coefficients (I^0, I^1, I^2) = (0, 0, nonzero) in all 6 cases.
- p=13, full torsion: q = 3329, 6709, 8893, 13313, 13417, 16693. (0, 0, nonzero) in all 6 cases.
- Control, p ∤ N_q: also (0, 0, nonzero).
So at full-torsion q the theta element still has order exactly 2 and its quadratic coefficient is a **unit**. Jaswal's formula with the factor N_q ≡ 0 would give 0, so at these q the correct formula must contain a compensating local term. This is the corrected claim of §1, **confirmed** for E34 at 12 primes. It agrees with the Mazur–Tate weak vanishing conjecture, which predicts no extra vanishing at good primes. Caveat: Thm 8.2 (theta = quaternion model) was audited for admissible q. Its use at p | N_q is a Poisson-summation identity that should not depend on admissibility, but this was not rechecked.

## 4. Does it give finiteness? No: it is the same per-p structure
- At fixed p, the natural theorem in this regime is of Kurihara/Kim type: if q has full p-torsion and E(Q)/p → E(F_q)/p is an isomorphism (such q exist with positive density, e483fbd/cea7065), then a nonzero quadratic coefficient gives Sel_p^{q-strict} = 0. Hence Sel_p(E/Q) ↪ E(F_q)/p ≅ F_p^2, so Sha[p] = 0. This needs the Fitting-ideal divisibility over F (the Kataoka direction), with the extra local term; for CM curves it comes from Rubin's main conjecture. It is plausible but **not written in the literature for this case**.
- Conversely, Sha[p] ≠ 0 ⟹ dim Sel_p ≥ 4 > 2 ⟹ Sel^{q-strict} ≠ 0 at *every* such q ⟹ the coefficient vanishes at every full-torsion q. **All-or-nothing in q again.** Varying the auxiliary prime cannot produce nonvanishing; the whole difficulty is still the dependence on p.
- The auxiliary prime depends on p, and is even larger: Frobenius must be trivial on E[p], so q ≫ p^2. No characteristic-0 object independent of p appears.
- The hypothesis "the quadratic coefficient of the cyclotomic theta element is nonzero" already gives Sha[p^∞] = 0 at that p directly (λ = 2 criterion, HEAT-038). In that case the compensation adds nothing to finiteness at p.

## 5. What it is good for
1. A second sharp per-p criterion at the primes Jaswal excludes. Useful as an independent cross-check of certificates.
2. Possible uniformisation: the compensated formula should read M_2(q) = -C_p · (local full-torsion term) · (tame regulator), with the **same** C_p as at admissible q (since C_p ↔ #Sha·Tam). Testing that the constant agrees would be strong evidence for the Kurihara–Tate identity of 47b589c. That identity is the real content, and it is the same open problem as (T) (HEAT-046/049).
3. Not useful for Sha[17^∞]: the local factor at the bad prime 17 is not touched by auxiliary q.

## Status
- Corrected the statement: norm index, not Tamagawa numbers.
- Proved (§2): for E34, p | N_q ⟹ full p-torsion.
- Numerical confirmation (§3): the quadratic coefficient is a unit at 12 full-torsion primes.
- Logical verdict (§4): a per-p criterion, all-or-nothing in q; it does not give finiteness. No priority claimed for the criterion (Kurihara, Kim arXiv:2203.12159).
