# Round 4 — cheap first tests for N1–N4 (2026-12-11)

## N1 Matuzas fifth Bessel moment — ALIVE
- Independent PARI check: ∫K0^5 dt = (π/4)[(125−13r)Re L²+(41r−125)Im L²], L=L(f,2), relative error <1e-57 (physics/n1-bessel5).
- f = 60.3.b.a = mfinit([60,3,-15]) form 1, field y^4+3y^2+1 = Q(i,√5)-type, not CM.
- New structural fact: a_p^2 ∈ Q for all p ≤ 97. a_p ∈ Z·√(−1)^? for p≡1 (mod 3) and ∈ √5·Z·… for p≡2 (mod 3).
  Hence the Galois conjugation √5→−√5 acts as the twist by χ_{−3}: f^σ = f⊗χ_{−3} (inner twist),
  and complex conjugation acts as the twist by χ̄_{−15}. So the projective Galois representation is defined over Q.
  The motive descends over Q(√−3) / Q(√5): the same "Asai / Ind" shape as our ψ=5/3 work (U = Ind π, Q(√19)).
  The quadratic L² form is then natural: A0 should be the Deligne period of a rank-3/4 Q-motive (Asai or Sym²-type)
  built from f over the inner-twist field. That would turn the conjecture into a Deligne-period statement plus Shimura/Sturm algebraicity.
- Next: (1) identify the K3 / Kloosterman twisted-moment motive of Lim–Tu–Yu and its decomposition; (2) test whether A0 is
  a combination of products c±(f)·c±(f^σ) with Q(√5) coefficients; (3) look for an Asai L-value interpretation.

## N3 Heisenberg → AKLT path (spin-1 BLBQ, θ∈(0, arctan 1/3)) — ALIVE, needs a new idea
- ED (periodic, S^z=0 sector): at L=10 the gap rises monotonically from 0.525 (θ=0) to 0.664 (AKLT). L=6, 8 similar. No sign of closing.
- RP test (rp.py): the bond is reflection positive iff the realigned matrix of −h is PSD up to a shift along vec(I).
  Numerical optimisation over local unitaries U∈U(3) on the mirror side (rp2.py, Nelder–Mead, 25 starts; local search, not a proof)
  never beats min-eig = −sin θ (θ=0.05, 0.2, AKLT). This matches Lu Prop. S2: a local basis change most likely cannot rescue RP;
  the violation is the Q⁺⊗Q⁺ term.
- Idea to try: "approximately RP" doubling. The squaring map in the purity bootstrap tolerates an O(sin θ) negative part
  if the purity defects are small enough. Alternatively, interpolate through a Hamiltonian H(0)+t·(H_AKLT-type RP-violating part)
  with a perturbative (Yarotsky-type) bound at each scale.

## N2 Haldane gap S=2 — NOT FEASIBLE by direct extension (for now)
- The OpenAI seed uses exact thermal traces of twisted chains of length 6, 8, 10 at β=21/2. These bound the spectrum of the spatial transfer X_β.
  Then come MPS lower bounds at n=72, 120, seed (60, 105/4) and (36→2304, 49/4→784).
- For S=2: Δ≈0.0876 and ξ≈49 (vs 0.41 and 6). The physical purity needs βΔ≈10, so β≈120. At that β the spatial correlation length is ≈ξ(0)≈49,
  so the moments must come from rings of n≳80–100 with local dimension 5. Exact traces are impossible, and certified tensor-network thermal bounds
  at that size are a separate research project. Parked.

## N4 5-body central configurations — TAKEN
- Smale's 6th problem for 5 bodies in the plane, all positive masses: Tomar 2610.13100 (Oct 2026, Lean) and Liu–Liu 2610.28168.
  Left: spatial 5-body exceptional masses (Hampton–Jensen) and planar 6 bodies (symbolic progress 2303.02853). Not checked further.
