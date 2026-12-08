# HODGE — handoff, stages 53–54

Base: 75b360c132df280c1892cbf2bea2bf56fa364cfe.
Source: 507a4eaf91697ef8f4740eefb2fc3229b94e3dfc.
Tests: 095ffe3289998d0c45656b9105df4ff97f5f6efa.
Mathematical notes: 791bc7855c85dd84f96d8cd023b9d4eaa3e56901.

## Delivered

- Correctly distinguished the Dwork scalar period f(t) and the period g(z)=t*f(t) of the rational z=t^6 model. The latter obeys product(theta_z-j/6)g=z*theta_z^5*g; the standard hypergeometric variable is 1/z.
- Exact rational Witt decomposition of the companion invariant form with two hyperbolic planes and one line. Identified the five-dimensional orthogonal space with trace-free self-adjoint endomorphisms of a four-dimensional symplectic space; verified E(v)^2=(v0*v4+v1*v3+v2^2)*I.
- Explicit rational GSp4 lifts of the determinant-twisted companion generators, with multipliers 3 and 1 and exact local characteristic polynomials. Orthogonal and symplectic Lie centralizer dimensions are both (2,2,6); together with the prior full connected geometric monodromy, the adjoint parabolic Euler characteristic gives cohomological rigidity.
- Matched the conditions of Patrikis's generalized Kuga-Satake lifting theorem (arXiv:1407.1942, Theorem 3.2 in the preprint) to the rank-five Dwork system. This provides a route to a motivated realization of an l-adic rank-four spin lift after finite extensions, conditional on review of the identification and theorem's hypotheses. The author page, publication and preprint abstract were located; the exact theorem statement was checked in an accessible transcript. The original PDF could not be opened in the browser, so checking the published statement remains a review item.
- On the Betti side, a nonzero invariant rational Hodge vector is equivalent to a trace-free symplectically self-adjoint Hodge endomorphism of a rank-four weight-three Hodge structure with types (3,0),(2,1),(1,2),(0,3). Such an endomorphism must square to a positive rational scalar. Its two possible cases are a rational rank-two plus rank-two Hodge splitting or a self-adjoint real quadratic field action.
- Conditional on the prior full motivated group, the original invariant motive cannot belong to the motivated abelian tensor category: the SO5 adjoint Hodge grading has p-indices up to +/-3, which cannot occur for the adjoint of the Mumford-Tate group of an abelian-type Hodge structure. This does not exclude arbitrary abstract Betti descriptions with a smaller special group.
- No explicit algebraic/motivated correspondence identifying the particular Betti spin model with the motivated l-adic lift was constructed. No theorem comparing all the relevant Hodge endomorphisms with the arithmetic commutant was proved. The invariant rational Hodge rank and earlier conditional rank bounds remain unchanged. No general Hodge conjecture proof or disproof, and no priority claim.

## Verification

SymPy 1.14.0. Executed locally:

    python3 spin_lift.py
    python3 -m unittest discover -s tests -p test_spin_lift.py -v

Standalone certificate completed. Initial new test suite: 5/5 PASS in 0.595 s. Repeated new suite: 5/5 PASS in 0.609 s. Also replayed the five available stage-52 regression tests in their prior workspace: 5/5 PASS in 1.097 s. Thus 10 available tests passed in the last two invocations, not a full historical-suite run.

New local and remote Git blob hashes match:

- spin_lift.py: a60fb91203aab5f6d622b0255ea36e359fa7d278
- tests/test_spin_lift.py: 10a43a7b2ce04c39c6647085c53c068fdfba46e9

No complete historical checkout or remote CI run. Unit tests check finite matrix identities and weights, not the general Hodge, rigidity, or motivic comparison theorems. Independent expert review remains necessary.

## Next steps

Identify the particular rigid symplectic rank-four local system by explicit middle convolution or another geometric construction. Seek a motivated correspondence matching the relevant Betti and l-adic realizations, followed by a theorem controlling the indicated Hodge endomorphisms, without assuming general absoluteness or Mumford-Tate equality. Retain the unified Chow-support proof for noninvariant blocks and obtain external review of that proof. Unrestricted rationality of the remaining Hodge line is open.
