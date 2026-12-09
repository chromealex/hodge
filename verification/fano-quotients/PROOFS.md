# Possibly new proofs (thread "Fano quotients / join blocks", 2026-12-09)

For the independent reviewer. Details and code: README.md in this folder.

## FQ-1. Fourfold Fano-quotient criterion (F4)
- **Statement.** In a monomial deformation of the Fermat sextic fourfold, suppose x_i enters every monomial with exponent divisible by e in {2,3}, and e | a_i. Then the Hodge classes in the span of such characters a are algebraic on every smooth member.
- **Proof.** X/mu_e is a klt Fano fourfold, by Hurwitz: pi^*K = -(e-1)H. So it is rationally connected and its resolution is uniruled. Conte-Murre gives HC there, and transfer plus Q-homology-manifold injectivity bring it back to X.
- **What to check.**
  - The Hurwitz computation, in particular that no other divisor has inertia.
  - Exact citations: Conte-Murre 1978, and Zhang 2006 (log Fano is RC).
  - Injectivity of rho^* on H^4 of the quotient.
- **Count.** 6542 of the 6910 open catalog classes.
- **Expected novelty.** Low: a standard argument applied to a new catalog.

## FQ-2. Join pieces (J)
- **Statement.** If every non-Fermat Shioda-Katsura block piece of a persistent class is a point, a curve, or a surface of type (1,1), the class is algebraic. The tools are Lefschetz (1,1) on the block surface, E^N for curves, and Tate-Murasaki.
- **What to check.**
  - The per-block piece rule (Y_B if s_B = 0, otherwise S_B with an extra coordinate).
  - That pure total cosets give a constant type per block.
- **Count.** 3150.

## FQ-3. Threefold piece with Fano quotient (J3)
- **Statement.** H^3(T)_chi of a 4-variable block threefold is of coniveau 1 whenever T/K is Fano (Bloch-Srinivas). Hodge classes in H^1(C) ⊗ H^3(T)_chi are then algebraic, via lifting to a divisor on C x Gamma.
- **Count.** 296, all of them also in FQ-1.
