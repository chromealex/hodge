# N1 — proof plan for Matuzas' conjecture on ∫K0^5 dt (2026-12-11)

## What is known (proved)
- LTY 2609.13576 Thm 1.2.2(iii): the twisted 5-Bessel (Kloosterman) L-function = L(f), f = 60.3.b.a (Galois side only).
- Chuang (period formulas, FSY quadratic relations): X J X^t = 64π^6 H_B for X = (A_j; πB_j; π²C_j), j=0..2.
  In particular 12A0² − 40π²A0C0 + 40π⁴C0² − 5π²B0² = 0 (proved).
- Matuzas 2609.22318 (proved, modular side only): ⟨f,f⟩ = 3(5−√5)/(2π⁴)|L|²; L(f^σ,2) = (r−1)(4+3i)/10·L;
  L(χ_{−4}Sym²f,2) = √15π²⟨f,f⟩. Conjectured: A0 = (π/4)[(125−13r)Re L²+(41r−125)Im L²] = (5π/2)Re[(7r−5i)L(f,2)L(f^σ,2)].

## Our checks
- A0 formula: 96 digits (pm.gp, 80-digit precision, independent PARI code).
- Same basis also gives C0 = ∫I0²K0³ dt = (1/4π)[(42+6r)Re L² + (33r−69)Im L²] (lindep; also present in Matuzas' ancillary checks).
  Together with Chuang's relation this gives B0 (= D_odd). So proving A0 and C0 settles the LTY (44) conjecture as well.
- A1, A2, C1, C2 are NOT in the span of π^k{Re L², Im L², |L|²}: they need quasi-periods (second-kind forms), as expected for a Sym² period matrix.
- Structure: a_p² ∈ Q, inner twist f^σ = f⊗χ_{−3}. The rank-3 Q-motive is Sym²M(f) (rational traces a_p² − χ(p)p²),
  twisted by χ_{−4}. Its periods are quadratic in the periods of f, which is exactly the shape of the conjecture.

## Route to a proof (Zhou-style, analytic)
1. Parseval with cosine transforms: A0 = (2/π)∫_0^∞ F2(x)F3(x)dx and C0 analogously, where F_n(x) = ∫K0^n(t)cos(xt)dt.
   F2 is a complete elliptic integral (level 4); F3 is the sunrise / 3-Bessel function (Γ1(6)-modular).
2. Find a modular parametrisation x = x(τ) for Γ0(60)-type group (level 4·15) in which F2·F3·dx/dτ becomes
   (weight-3 form) × y dτ. Then A0 becomes a Rankin–Selberg / Eichler-type integral. Zhou did exactly this for the odd moments at level 15 (1706.08308, 1801.05555).
3. Evaluate that integral by unfolding into L(f,2)·L(f^σ,2) (product, because the integrand is a product of two weight-3/2-ish pieces
   that are theta-lifts over the inner-twist field), and match the constants with Matuzas' exact modular identities.
Risk: step 2 may need a non-congruence or a two-variable parametrisation. Fallback: prove only the weaker D_odd = LTY (44) via a determinant argument.

## Progress 2026-12-11 evening
- F2(x) = ∫K0² cos(xt)dt = π K(k)/√(x²+4), k = x/√(x²+4) (checked numerically).
- F3(x) = ∫K0³ cos(xt)dt satisfies EXACTLY (residual 1e-57 at x=1,3):
  (x²+1)(x²+9)F''' + 6x(x²+5)F'' + (7x²+12)F' + xF = 0.
  This is the symmetric square (sympy check) of L2: y'' + 2x(x²+5)/((x²+1)(x²+9)) y' + (x²+2)/(4(x²+1)(x²+9)) y = 0.
  With u = 1/x² and Y = u^{1/4}Z: MUM at u=0 (x=∞), singular u = −1, −1/9. So t = −u is a Γ0(6)/sunrise-type Hauptmodul
  (singularities t = 0, 1/9, 1, ∞), but the Z-operator differs from Zagier's #C by an algebraic twist. The fit with Zagier's a_n failed.
- Obstruction for the K0²·K0³ split: F2 lives on the level-4 cover k² = 1/(1+4u), ramified at t = 1/4, which is not a cusp of Γ0(6).
  So the Parseval integral lives on a non-modular fibre product. The K0·K0⁴ split: no low-degree ODE for the cosine transform of K0⁴ was found (the first fit was spurious, residual ≠ 0).
- Literature (subagent): no even-moment (dt) Bessel ↔ L-value identity is proved anywhere; the odd level-15 case works only because f_{3,15} is CM
  (Chowla–Selberg at the disc −15 point). Our f is NOT CM, so Zhou's route does not transfer. GitHub issue trureturing #21195 (target LTY (44)) has no proof.
- New idea: the product L(f,2)L(f^σ,2) together with the inner twist f^σ = f⊗χ_{−3} points to an Asai / Hilbert-modular (Q(√5)) or Bianchi (Q(√−3))
  origin of the period. Next: identify a Hilbert modular form F over Q(√5) (or Q(√−3)) with Asai/base-change relation to f, and look for a
  Hilbert-modular parametrisation of the 5-Bessel twisted family.

## 2026-12-13: Asai reformulation (key structural step)
- Exact twist check (bc.gp, p<200, p∤60): for σ: √5→−√5, i→−i (Matuzas' σ) we have f^σ = f⊗χ_5. (The automorphism √5→−√5, i→i corresponds to χ_{−3}; complex conjugation to χ̄_{−15}.)
  Hence L(f,s)L(f^σ,s) = L(f,s)L(f⊗χ_5,s) = L(F,s), F = BC_{Q(√5)}(f), a Hilbert modular form over Q(√5) of parallel weight 3.
  The conjecture becomes: A0 = (5π/2) Re[(7√5−5i) L(F,2)]: one critical value of a Hilbert modular form over Q(√5).
- LTY trace formula m5(p) = −(−1/p)a_f(p)²p + (15/p)p³ together with a_f(p)a_{f^σ}(p) = χ_5(p)a_f(p)² gives:
  twisted 5-Bessel motive ≅ (χ_{−4}χ_5-twist of) Asai(F)(−1) = Sym²-part ⊕ Tate part (15/p)p³.
  So the Bessel periods (rows A, B, C) are periods of the ASAI motive of F. This is the same situation as our ψ=5/3 work (U = Ind/Asai over Q(√19)).
- Proof route now:
  (a) Asai integral representation: L^{As}(F,s) ∝ ∫_{SL2(Z)\H} F(z,z) E(z,s) dμ (Asai, Ghate's critical-value algebraicity), and
      the Deligne period of Asai(F) ∝ products of the two Hilbert periods (Shimura/Yoshida) ⇒ explains L(f,2)L(f^σ,2).
  (b) Geometric side: realise the twisted 5-Bessel family (twisted Kloosterman √z Sym⁵ Kl2, Chuang) inside a Kuga–Sato variety over the
      Hilbert modular surface of Q(√5) (cf. Nagano 1009.5725 and 1603.09734: K3 family whose period map is the Q(√5) Hilbert modular orbifold).
  (c) Match the cycle: A0 = ∫ over a real 2-cycle; the diagonal H ⊂ H×H gives the Asai integral.

## 2026-12-13 (2): LTY trace formula verified; geometric model = Calabi–Yau fourfold
- kl.gp: −Σ_a (a/p)·Sym⁵Kl(a) = −(−1/p)a_f(p)²p + (15/p)p³ holds for all 7 ≤ p ≤ 61, p∤60 (Sym⁵ = Kl⁵ − 4pKl³ + 3p²Kl).
  (The raw Σ(a/p)Kl⁵ includes Sym³/Sym¹ contributions.)
- Gauss-sum computation: Σ_a (a/p)Kl(a)⁵ = (−1/p)·p·Σ_{x∈T⁴(F_p)} ((S·T)/p), S = Σx_i, T = Σ1/x_i, T⁴ = (F_p^*)⁵/scaling.
  Checked by brute force (y4.c) for p = 17, 19.
- So the twisted 5-Bessel motive is the middle cohomology of the CY fourfold
      Y : w² = x1x2x3x4x5 · (x1+…+x5) · e4(x1,…,x5)   (double cover of P⁴ branched in degree 10, K_Y = 0, S5-symmetric),
  and by K0(t) = ½∫e^{−t(x+1/x)/2}dx/x:
      A0 = ∫K0⁵ dt = (π/32) ∫_{x_i>0, x5=1} (dx1⋯dx4 / x1x2x3x4) · (S·T)^{−1/2},
  i.e. A0 is the period of the holomorphic 4-form of Y over the positive real chamber.
- Reformulated target: Y is a modular CY4 whose transcendental H⁴ contains Asai(F)⊗χ_{−20} (F = BC_{Q(√5)} f) (Galois side = LTY).
  The conjecture is a statement about one period of Y. Proof route: an algebraic correspondence (Hodge/Tate-type) between Y and a
  Kuga–Sato / Hilbert modular variety for Q(√5), or a fibration of Y (e.g. by the PTvdV K3 family {S=0, e4=0}-type pencils) that makes the
  period an Eichler/Asai integral.
