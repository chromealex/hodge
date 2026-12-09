# Continuum rebase 262 — direct infrared criterion on the reviewed construction

Baseline 7430c73caa9176c8971a4a63592a4b9f6c9b9875. Date 2026-12-09. Research decision after the user's review: stop advancing the stage counter for local estimates that do not remove an independent continuum obligation. This document is a source audit and a proved abstract spectral reduction, NOT a proof of the Yang–Mills mass gap, a new certified original proof, or a closure of the previous internal six-gate program.

## 1. External construction and compatibility

Primary sources:
- Reviewed formal construction: https://github.com/yang-mills-group/OpenAI-YM-20261028
- Scientific committee and assessment: https://github.com/yang-mills-group/YM ; https://github.com/yang-mills-group/YM/blob/main/docs/assessment-1.pdf
- Clay problem: https://www.claymath.org/millennium/yang-mills-the-maths-gap/

The November 2026 committee assessment of the first submission reports a formal construction of continuum Yang–Mills fields for compact simple groups, with the stated axiomatic properties in pure phases. Its Theorem 4.1 gives convergence of separated smeared correlations at fixed physical volume along a specified Wilson mesh and coupling family with leading logarithmic scaling. The normalized plaquette weight in equation (3) is exp[-beta sum_p(1-Re Tr(U_p)/m)]. For SU(2) this is exactly our normalized fundamental trace weight (m=2); there is no conversion factor in beta between these two expressions. This does not identify all choices of renormalized fields or all possible coupling trajectories, nor prove our Stage17 differentiable two-loop remainder hypothesis.

Theorems 5.1 and 6.1 describe the subsequent infinite-volume subsequence and phase construction. The mixture of phases need not cluster; the reported pure-phase construction has positive energy and clustering. Uniqueness of the infinite-volume limit and positive mass gap are not established. The review describes substantial independent checks and limitations; the project has NOT independently rerun the entire formal development or established every interface with the older internal construction. The later November releases are not assumed to be endorsed simply because the first submission was positively assessed.

Consequently, use the reviewed continuum family as an explicitly attributed external input, rather than make the six internal prerequisites a mandatory serial route. A fixed physical coordinate mesh along that family is supplied externally; an independent nonzero intrinsic reference mass and the entire old scale-setting program are not thereby proved. The old internal ledger is preserved as a historical record: zero of its six gates have been closed by our own proofs.

## 2. Precise direct continuum criterion (proved implication)

Let Xi denote the phase space of the selected reviewed continuum limit and nu its phase probability. Use the reported compact phase space, full-support measure and continuity of separated phase correlations. Let F be a finite linear combination of renormalized Euclidean field words smeared with smooth compact test functions at strictly ordered positive times, with supports away from all coincidence diagonals. Include the appropriate tensor reflection and adjoint in Theta. The positive-time OS word completion is the space considered here; identifying its dense ordered-word core with the exact formal reconstructed Wightman Hilbert space must be checked at the interface before claiming an all-field theorem for that implementation.

In phase xi write psi_(xi,F) for the corresponding OS vector and H_xi >= 0 for the physical Hamiltonian. By reconstruction,

    C_(xi,F)(t) = S_xi((Theta F) tau_t F)
                = <psi_(xi,F), exp(-t H_xi) psi_(xi,F)>,

where t>=0 and tau_t shifts the positive-time word forward by t. Define the mixed correlation C_F(t)=integral C_(xi,F)(t) dnu(xi). All these expressions use separated points across the reflection plane as well as within each word. No contact-term convergence is needed.

Fix one physical time tau>0 and put D_F(t)=C_F(t)-C_F(t+tau). The desired new infrared inequality is

    D_F(tau) <= rho D_F(0)                       (IR)
    for every F in the separated positive-time core,
    with one 0<rho<1 independent of F.

This is NOT currently proved. It involves only three time arguments for each F, without phase-dependent vacuum subtraction. It must hold on the whole indicated test class, not merely a finite list of observables.

Theorem. Under the reconstruction, continuity, full-support and dense-core hypotheses above, (IR) implies spec(H_xi) intersect (0,m)=empty for every phase xi, where m=-log(rho)/tau. Conversely a common gap m with the zero-energy subspace removed implies (IR) with rho=exp(-m tau). If the zero-energy subspace is the unique vacuum, this is the usual mass-gap statement on the vacuum complement.

Proof. Time translation and reflection give C_(tau_(s/2) F)(t)=C_F(t+s) for s>=0. The shifted word is still in the core. Applying (IR) to this shifted word and inducting gives D_F(n tau)<=rho^n D_F(0).

Set A_xi=exp(-tau H_xi), a positive contraction. Let mu_(xi,F) be its scalar spectral measure for psi_(xi,F) on [0,1]. Its moments are C_(xi,F)(k tau). These continuous functions of xi imply measurability of the scalar spectral measures: continuous test functions are uniformly approximated by polynomials, and a monotone-class argument gives the Borel statement. In particular the mixed scalar measure mu_F is well defined by averaging. Spectral calculus gives

    D_F(n tau)=integral_[0,1] x^n(1-x) dmu_F(x).

For every rho<b<1,

    integral_[b,1) (1-x) dmu_F(x) <= (rho/b)^n D_F(0).

Let n tend to infinity and then b decrease to rho. There is no spectral mass on (rho,1) in the mixture. The factor 1-x removes all zero-energy contributions, even if the mixture has a nontrivial zero-energy subspace.

For every continuous nonnegative chi supported in (rho,1), the phasewise expectation <psi_(xi,F),chi(A_xi)psi_(xi,F)> is continuous: approximate chi uniformly by polynomials and use the bounded continuous norm squared C_(xi,F)(0) on compact Xi. This expectation is nonnegative and has zero nu-integral. Full support makes it zero at every xi. Exhaust the open interval by such functions to obtain the vanishing spectral projection on (rho,1) applied to every core vector. The core is dense in the reconstructed OS space, so the bounded projection vanishes on the whole space. The spectral mapping under x=exp(-tau E) yields the asserted exclusion of (0,m).

Conversely, if every phase has this common gap, x(1-x)<=rho(1-x) on its spectral support, including x=1. Integrate and average to obtain (IR). QED.

The proof is ordinary spectral calculus and the OS representation; no claim of novelty is made. It removes the need to first prove an operator norm estimate on ALL lattice cutoff states or to identify a unique mixed vacuum, when the target is specifically the mass gap in the reconstructed phase space. It does NOT supply (IR).

## 3. Exact lattice input still needed

For the selected physical-volume sequence p_j and the external UV mesh N, form C_F^(N,p_j)(t) from the actual normalized periodic Wilson integrals using the reviewed renormalized and smeared fields and reflected test words. Keep F and tau fixed in physical coordinates. Translate test functions, not a purported exactly integer lattice time when the mesh is not aligned. At sufficiently large volume their compact separated supports fit.

A sufficient quantitative lattice input is

    limsup_(j->infinity) limsup_(N->infinity)
      Re[(C_F^(N,p_j)(tau)-C_F^(N,p_j)(2 tau))
        -rho (C_F^(N,p_j)(0)-C_F^(N,p_j)(tau))] <= 0

for every such F and the SAME rho<1. The reviewed convergence for separated observables along the chosen mesh and subsequence passes this inequality to (IR). No uniform convergence over F or interchange of the time-asymptotic limit with the cutoff limit is necessary; the common rho is essential. The limit order here is UV at fixed physical torus followed by the selected volume limit. This differs from our earlier stationary lattice vacuum, which first sends temporal circumference to infinity at fixed spatial lattice and beta. Their equality or comparison is NOT presumed.

At present neither the external existence theorem nor our internal estimates prove this inequality. Reflection positivity and positive energy give only rho=1. Although the ratio D_F(tau)/D_F(0) is strictly less than one for each individual F with D_F(0)>0 (integrate x<1 against the positive measure (1-x)dmu_F), the supremum over F may be one.

## 4. Explicit failure of the previously attempted implication

A positive spectral density dmu(E)=E exp(-E) dE on E>=0 gives C(t)=(1+t)^(-2). Its integrated temporal correlation is finite, but its spectrum approaches zero, and

    [C(t+tau)-C(t+2 tau)]/[C(t)-C(t+tau)] -> 1

as t tends to infinity for every tau>0. Hence translated probes alone violate every uniform rho<1 for this massless example. This is a counterexample to the abstract implication from integrated response bounds to a uniform gap, NOT a model of interacting Yang–Mills. It also explains why Stage257's filtered innovation estimates and Stage258's frame saturation cannot supply the missing strict bound. A finite number of fast or conditionally centered probes is insufficient.

The actual next acceptance condition is an independent proof of (IR), or a different independent estimate of the full reconstructed positive-energy spectrum. Do not equate any proof of the criterion's equivalence, any local lattice estimate, or the attribution of the external existence construction with proving the missing inequality. No new mass-gap proof, original-proof dossier entry, formal verification, or numerical tests are claimed. No original internal gate is marked closed by this document.
