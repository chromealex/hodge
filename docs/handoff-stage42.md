# HODGE — handoff, stages 41–42

Base: 25fa316ce992877d2b7d729d249d8a9832b98dc9.
Source: a57282e30cdc6a86cd2ed77270fee42382fbdf18.
Tests: fc4f55944c7321ef881ca7f8d005fde5fc4a0f9f.
Mathematical notes: e1393ade94abc92e9a13879149dd8719164929c5.

## Delivered

- Exact graded Jacobian quotient in all degrees relevant to the weight-four variation. The regular sequence Hilbert function and Laurent monomial graph certify the calculations uniformly on the nonzero smooth Dwork pencil.
- For a hypothetical invariant rational Hodge class, the full sextic deformation space has dimension 426 and the infinitesimal Hodge map (multiplication by P^2) has rank 306. Its 120-dimensional kernel is spanned by the permutations of (0,0,0,1,2,3). These correspond to the H^{3,1} half of the 240-block mixed orbit (1,1,1,2,3,4).
- Common annihilator dimensions in degrees 0,6,12 are 0,0,1; the only middle-degree kernel is the line of P^2. Exact block minors of the form +/-t^a(t^6-1)^(n-1) justify uniform nonvanishing. The first hypothesis (surjectivity) of Voisin's weak-absolute criterion fails; the other first-order calculations do not justify applying the theorem to the actual reduced Hodge locus.
- Exact second-order period constraints: 120 independent quadratics on K, each with six type-A terms and one type-B term. Their coefficients A and B=t^3 A+(t^2/3)<v,eta2> cannot both vanish. The 840 possible monomials have disjoint supports across equations. Verified lex leading-monomial matchings give local dimension upper bounds 88,80,91 for the A-only, B-only and both-nonzero cases, respectively. Thus the natural Hodge scheme has tangent dimension 120 and local dimension at most 91. It is not smooth as an analytic scheme if the hypothetical class exists; no singularity conclusion for its reduced germ or positive lower bound on its dimension is implied.
- Hessian rank-one locus argument: for t^6 not in {0,1,15625}, the full abstract automorphism group is (mu_6^4) semidirect S_6, of order 933120. Its action on the invariant rank-five block is by scalar permutation sign. No group-algebra projector can separate H^{2,2} from H^{4,0} in that block. Both target fibers satisfy these hypotheses.
- Ordinary rational invariant Hodge rank is still unknown (zero or one). None of these geometric constraints establishes nonexistence of a rational vector, adelic absoluteness, or the missing special-fiber Betti comparison. The conditional ranks from stage 40 remain unchanged.

## Verification

Python 3.13.5 environment. Executed locally:

    python3 invariant_deformations.py
    python3 -m unittest discover -s tests -p test_invariant_deformations.py -v
    python3 -m unittest discover -s tests -v

Six new tests passed in 3.178 seconds. The combined available suite of 41 tests (35 previous and six new) passed in 65.959 seconds. The new tests check every graph relation in the specified graded degrees, independently recompute the multiplication rank using weighted disjoint-set quotients at p=13 and p=17, verify uniform Laurent minors and the annihilator census, check pole reduction and quadratic supports (including a direct enumeration control), independently compare full lex exponent vectors and check disjoint leading pairs, and validate Hessian identities and the exceptional rank-one torus control.

Published Git blobs match the tested local source and test files:

- invariant_deformations.py: b33045855b251590fd42154973db2bfa148a02c9
- tests/test_invariant_deformations.py: b5bb42a3af2e8c1227ce3153eb16df98169e83fa

No full historical repository checkout or remote CI run is claimed. Tests verify finite symbolic and arithmetic calculations, not the general residue, Hodge-locus or automorphism theorems. Independent expert review remains necessary.

## Next steps

Study the actual higher-order Hodge equations in the surviving tangent-cone directions, distinguishing the scheme tangent from the reduced locus, and investigate whether genuine positive-dimensional components provide a justified deformation/absoluteness argument. Seek nonlinear correspondences rather than a projector from the automorphisms of a single fiber. Even isolating a hypothetical Hodge locus does not exclude its class or prove absoluteness. Continue to separate arithmetic monodromy and motivated tensors from ordinary rational Betti Hodge classes; no general Hodge conjecture proof or disproof is claimed.
