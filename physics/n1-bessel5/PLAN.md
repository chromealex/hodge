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
