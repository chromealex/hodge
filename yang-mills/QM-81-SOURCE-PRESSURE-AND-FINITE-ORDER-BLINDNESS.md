# QM-81 — Source-pressure criterion and arbitrary finite-order spectral blindness

Baseline 357318f79765c92018aa4653e6c8b08492bfc8ad (QM-80).
Goal: use a local product-source algebra rather than a global additive observation frame. This stage gives an exact source-pressure criterion on the actual finite stationary Wilson transfer and a finite-order no-go control, including a separate local-generator version. The criterion remains unproved at weak coupling. No interacting mass-gap lower is obtained.

## 1. Actual stationary Wilson source pressure

Use the finite spatial lattice stationary physical Wilson vacuum law pi and positive self-adjoint vacuum-normalized transfer K for duration ell=k a, k a positive integer number of lattice time steps, as in QM-78. On the full Hilbert space K1=1. Write E_pi for the vacuum expectation. The path law of the stationary Markov chain has the corresponding Wilson transfer weights. It is not the finite-periodic cylinder law with a return arc.

Fix any finite set of bounded real gauge-invariant slice observables O_1,...,O_p, e.g. contractible loop traces or bounded functions of spatially smoothed magnetic fields. For real s=(s_1,...,s_p), put V_s=sum_i s_i O_i, W_s=exp(V_s)>0. Define the two-source pressure difference

    L_s(j)=log [ E(W_s(X_0) W_s(X_j)) / (E_pi W_s)^2 ], j>=1.

The numerator is the normalized partition function with two identical slice source insertions, and the denominator is the product of the one-source partition ratios relative to the stationary no-source law. The identity follows directly by integrating the stationary path probability; no Gaussian approximation or assumption that the spatial measure is product is used. It can equivalently be defined by the exact operator matrix element <W_s,K^j W_s>_pi. Boundedness makes every quantity finite. For h_s=W_s-E_pi W_s,

    exp(L_s(j))-1 = <h_s,K^j h_s>_pi/(E_pi W_s)^2 >=0.       (1)

The last inequality follows from positivity of K, not from a sign claim for general cross-correlations. By the spectral theorem L_s(j) is nonincreasing in j. If for a common z in (0,1) and finite source-dependent C_s one proves

    0<=L_s(j)<= C_s z^j for every j>=1,                       (2)

then exp(x)-1<=x exp(x) for x>=0 gives

    0<=<h_s,K^j h_s> <= (E_pi W_s)^2 C_s exp(C_s) z^j.      (3)

Conversely a common-rate covariance upper yields (2) with the normalized covariance constant, using log(1+x)<=x. These statements are exact for the true finite physical law. They do not prove a bound on the two-source pressure at the continuum trajectory.

## 2. A countable generating source family suffices, without uniform source amplitudes

Suppose the real bounded primitive observables generate the targeted physical sigma-field (or their bounded multiplication algebra applied to the vacuum generates the targeted Hilbert sector). At fixed finite lattice this can be realized on the full gauge quotient by the complete finite loop traces of QM-79, including winding traces where necessary. If only contractible probes are used, make the cyclic-sector restriction explicit; do not identify their generated algebra with the entire torus physical space without proof.

For any finite list of primitives use all rational coefficient vectors s and W_s as in section 1. The real span of all such W_s, including W_0=1, is an algebra: multiplication adds rational coefficients on the union of the two finite lists. It is dense in the L2 space of the generated sigma-field. For a finite list this follows by applying Stone-Weierstrass on the compact closure of its bounded value range: the algebra contains constants and separates points since the single-coordinate exponential is strictly monotone. For a countable generating family, conditional expectations on increasing finite coordinate sigma-fields converge in L2, so the finite-list density gives density for the countable family. More generally the finite-coordinate cylinder functions generate the relevant measurable space and their closed span gives the same conclusion. In a continuum application to unbounded fields, use a separately justified bounded generating class; existence of real exponential moments of arbitrary unsmeared fields is not assumed.

Let E_lambda be the spectral projection of K on [lambda,1] in the centered space, with lambda>z. From (3),

    lambda^j ||E_lambda h_s||^2 <= <h_s,K^j h_s>
                                     <= C'_s z^j.

Taking j->infinity at fixed source shows E_lambda h_s=0. Thus the centered linear span of the source exponentials, and also its time-translated cyclic span, has zero spectral weight in (z,1]. Density implies the physical centered transfer norm <=z on the generated sector. In particular on that sector all h satisfy the improved estimate <h,K^j h><=z^j||h||^2, regardless of the initial source-dependent prefactors. No uniformity of C_s over source amplitudes or word length is needed, and no differentiating a bound in the source parameters is required. This is the standard positive spectral implication applied to the generating exponential algebra, not a new strict rate estimate.

For a continuum proof it would suffice to establish the common rate in the target reconstructed theory on a dense bounded local source class, or pass (2) from the fine lattices to that class for each fixed source and separation, with a common physical rate and adequate bounds on the prefactors along the chosen limit. The limit and cyclicity interfaces must be justified separately. A common rate z at a fixed physical duration ell corresponds to mass at least -log(z)/ell. Neither (2) nor its required scaling limit is derived in this stage. In particular estimates of a single source amplitude or of a fixed finite collection not known to generate the algebra are not sufficient.

## 3. Equivalent all-order mixed cumulant formulation

For two lists of bounded real primitive variables at the two slices, X_1,...,X_p at time 0 and Y_1,...,Y_q at time j, write I and J for their disjoint index sets (copies/repeated variables are allowed). Denote joint cumulants of a nonempty index subset B by kappa_B, using the ordinary moment-cumulant relation. A set block is crossing if it intersects both I and J. Subtract the moment expansions of E(prod X_i prod Y_i) and E(prod X_i) E(prod Y_i). Partitions with no crossing block cancel exactly. Thus

    Cov(prod X_i, prod Y_i)
      = sum_{partitions with a crossing block} prod_{B} kappa_B.     (4)

This is the two-product case of the classical Leonov-Shiryaev formula. Every fixed-order cumulant is uniformly bounded in j for fixed bounded observables, by the finite partition polynomial in moments. Therefore a bound C_B z^j on every crossing cumulant, with a common z<1 but order- and source-dependent constants, implies a common-rate bound on every covariance of product sources. Each partition in (4) has at least one crossing factor; bound that factor exponentially and all other factors by their ordinary finite bounds.

Conversely if all cross-slice covariances of finite products have the common rate, all crossing cumulants have it as well. Compare the joint moment array with that of independent copies of the two slice lists (same within-slice marginal laws). Every pure moment is identical; every mixed moment difference is exactly such a covariance. The cumulant polynomial of the independent lists vanishes on a crossing index set; subtract it from the actual cumulant polynomial. Each product difference is expanded by telescoping one factor at a time, and each nonzero difference is a mixed moment difference with the asserted rate. This gives the converse with finite constants depending on the fixed list. This equivalence is for bounded sources (or suitably uniformly bounded moments); no passage of cumulants of unbounded renormalized fields is implicit. It shows why only checking elementary two-point or any fixed finite-order cumulant family is insufficient without an additional interacting hierarchy estimate.

## 4. Arbitrary-order exact blind sector in positive transfer controls

Fix any integer k>=2 and let the instantaneous probability be uniform on k fair spins x in {-1,1}^k. For A subset [k] write chi_A=prod_{i in A} x_i, and F=[k]. Let P_0 project onto constants and P_F=E[ . | chi_F] be the projection onto span{1,chi_F}. For fixed 0<r<s<1 define the Markov operator

    T_s=r I+(s-r) P_F+(1-s) P_0.

This is a convex combination of three reversible Markov operators, strictly positive as a transition matrix because of the P_0 term, and strictly positive definite as a Hilbert operator. Its Walsh eigenvalues are 1 for A empty, s for A=F, and r otherwise. Its centered gap is 1-s. Compare it to T_r=r I+(1-r)P_0, with centered gap 1-r and exactly the same instantaneous law.

In fact ALL multi-time moments involving fewer than 2k elementary spin insertions are identical for these two chains, at arbitrary times, not merely approximately equal. To prove this, order the insertion times and write the expectation as the stationary operator word with multiplication by chi_{i} and intervening powers of T. Multiplication by a spin toggles its index in the current Walsh subset. Starting from the constant at the right, the scalar word is zero unless the final subset at the left is empty. The only possible distinction in a nonzero word is a time interval spent in subset F, where the propagator changes from r to s. To reach F requires at least k elementary toggles; to return to the empty subset requires at least another k. Hence fewer than 2k insertions cannot distinguish the two models. Coincident times correspond to transfer power zero and cause no difficulty. By multilinearity this includes arbitrary single-spin functions, and all cumulants of fewer than 2k elementary insertions agree since their constituent moments agree. If each primitive factor is supported on at most b spins, the same statement applies whenever the total number of individual spin slots is less than 2k, by Walsh expansion.

But the centered k-spin product chi_F has covariance s^j at time j, versus r^j in the comparison. Sending s->1 makes its common-rate obstruction arbitrarily severe while the fixed-order tested hierarchy is exactly unchanged. For any proposed finite maximal elementary order p, choose 2k>p. This is an exact finite Markov countermodel with positive transfer and uniform instantaneous law; its transition includes nonlocal refresh and is NOT a realization of Wilson gauge dynamics. It rejects an inference from the indicated finite-order data and generic transfer positivity, not an inference using additional genuine Wilson identities.

## 5. Separate spatially local generator control

The phenomenon of fast proper-subset probes and a slow product is not restricted to nonlocal update generators. On a chain of k spins, let R_i flip spin i and let R_i R_(i+1) flip the two neighbors simultaneously. For epsilon>0 consider the nonnegative generator

    H = sum_(i=1)^(k-1)(I-R_i R_(i+1))
              +(epsilon/k) sum_(i=1)^k (I-R_i).

Each term is self-adjoint nonnegative and minus H is the generator of a continuous-time reversible Markov chain for the uniform law. The strictly positive single-spin flip rates imply irreducibility and a strictly positive transition at any time t>0. The Walsh characters diagonalize H. If d(A) is the number of chain edges with one endpoint in A and one outside,

    E_A=2 d(A)+2 epsilon |A|/k.

For every nonempty proper subset A, d(A)>=1 by connectedness, so E_A>=2. The full parity instead has E_F=2 epsilon. For epsilon<1 the gap is 2 epsilon. In particular every centered observable supported on a proper subset of the k sites decays at rate at least 2, while a product supported on all k sites decays at rate 2 epsilon. More generally all products containing fewer than k elementary spin factors belong to the fast subspace after centering. This example has bounded-range spatial generator terms and the exact reflection-positive stationary time transfer exp(-tH), although it is not a relativistic Euclidean field theory or Wilson action. The k-site chain can be repeated independently in disjoint blocks if desired; the slow product is local to one such block for fixed k. If k grows with the spatial volume, this does not imply a slow state in a fixed local continuum cyclic sector. The precise all-multitime equality of section 4 is for the earlier refresh-chain example, not claimed for this local-generator example.

Thus even positivity, finite-range spatial Markov generator and instantaneous independence alone do not propagate a common elementary-source two-point decay rate to the full product algebra. A genuine interacting Wilson-law inequality controlling all relevant source products, or some structural theorem special to that law that propagates the hierarchy, is needed.

## 6. Decision, prior art, tests and handoff

The actual remaining target is an original-Wilson two-source pressure upper (2) at fixed physical scales for a generating set of real bounded local sources, or an equivalent all-order mixed-source bound (4), with a single strictly positive physical rate. There is no need to impose a uniform global observation frame or uniform prefactors over every product-source order. The exact finite-order parity comparison establishes why an arbitrarily extensive but fixed-order audit cannot replace this target. It is not a negative result about the existence of the Yang-Mills gap, and the local-generator control is not a gauge-theory counterexample.

Next step should seek an actual nonperturbative estimate on the normalized two-source Wilson partition ratio, using the finite source support and keeping the vacuum normalization exact. An inequality only for zero sources, a single fixed order, a fixed temporal separation, or the bare free control cannot establish the target. No BP, IR, SSC or continuum gate closed.

Prior art: Leonov and Shiryaev (1959), classical cumulants of products, as reviewed in Brzezinski et al. / the article Algebras with two multiplications and their cumulants, https://doi.org/10.1007/s10801-019-00898-3 (section 1.5, indexed text inspected); Stone-Weierstrass, positivity spectral implication and Walsh character diagonalization are standard. Walsh basis reference: Ryan O'Donnell, Analysis of Boolean Functions (2014), https://www.cs.cmu.edu/~odonnell/papers/Analysis-of-Boolean-Functions-by-Ryan-ODonnell.pdf (indexed passage). The general probability and spectral identities are not novelty claims. Candidate incremental material: the explicit source-dependent-prefactor generating pressure criterion tailored to the stationary Wilson transfer and the paired arbitrary-order exact moment-blindness and local-generator control. No exhaustive novelty audit or independent correctness review.

Tests: qm81-test.mjs, 17544 deterministic auxiliary checks PASS in isolated JS runtime. Includes strict positivity and exact Walsh eigenvalue sums, 12000 seeded lower-order word comparisons (k=2,...,7, four slow eigenvalues), higher product covariance and local-generator rate checks, mixed cumulant partition identity on 40 finite distributions, exponential source algebra and pressure conversion. Maximum scaled numerical residual 2.89e-15 (rounded upward). The tests evaluate finite auxiliary models and algebra, not the actual weak-coupling Wilson source pressure or a proof of the continuum gap. Full repository suite not run. Reproduce: node yang-mills/qm81-test.mjs.

Changed files: this proof/handoff, qm81-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
