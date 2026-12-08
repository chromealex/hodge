# Stage 175 — complete conditional link rotations and the actual vacuum momentum obstruction

Scope: actual finite periodic spatial SU(2) Wilson theory with stationary restored three-slice path, beta>=1 for the asymptotic estimate, spatial extents >=4. Analyze the complete family of density-compensated link rotations on a plaquette-independent color and show that high auxiliary Casimir labels are already present in the physical vacuum. Obtain an actual vacuum bound on the fraction of low labels using the earlier unconditional Wilson defect estimate when applicable. This is a limitation of the Stage174 auxiliary momentum criterion, not a physical mass-gap upper or a construction of the interacting continuum. Independent analytic review required.

## 1. Complete conditional rotation representation

Use the restored stationary window [-1,1] of Stage73, with full endpoints. Choose a nonempty plaquette-independent set F of positive spatial links at the central slice. One may choose a color of a proper spatial conflict coloring; no two selected links share a spatial plaquette. Let Z be all other raw variables in the window, including both complete endpoint slices and temporal links. The actual conditional law of the selected quaternions q_e is exactly
    nu_Z(dq)=prod_(e in F) k_(h_e)(q_e) dHaar(q_e),
    k_h(q)=exp(h dot q)/z(|h|), |h_e|<=6 beta.
The true stationary vacuum endpoint weights are fixed. The fields h_e are Z-measurable. They include beta and all six incident staples (four spatial, two temporal). No claim of independence under the stationary single-slice marginal is made.

Write w_Z(q)=prod_e k_(h_e)(q_e). The unitary map from conditional L2(nu_Z) to L2(product Haar) is M_Z f=sqrt(w_Z) f. The density-compensated shifts of Stage174 for independent left rotations of every selected link and each of the three unit Lie algebra generators are conjugate by M_Z to ordinary left translations on the selected group factors. Indeed the exact likelihood factor for a Haar-preserving rotation R is w_Z(R^-1 q)/w_Z(q), and multiplication by sqrt(w_Z) cancels it. One may rotate the generators by any Z-measurable orthogonal adjoint matrices without changing the sum of their squared norms. The full path Hilbert space is the direct integral of these conditional spaces against the actual exterior law.

The sum C_F of the squares of all three auxiliary selfadjoint generators at each selected link is the positive fiber operator unitarily equivalent to -sum_e Delta_e in product Haar, with the round unit S^3 normalization. More formally use its closed nonnegative quadratic form, or define by unitary conjugation of the product Laplacian and direct integral. Its joint link Casimir labels n_e are nonnegative integers with eigenvalues n_e(n_e+2), as in Stage45. The joint projection of all labels zero is rank one in each fiber (constant Haar functions); in the original conditional L2 it is the line spanned by w_Z^-1/2. Thus completeness of this family is true at each fixed exterior. Its zero-momentum line is NOT the actual conditional constant-function line unless w_Z is constant. The exterior variable itself is untouched by this group, so even this complete fiber family does not span the full physical fluctuation space.

## 2. Exact vacuum Casimir identity

The physical vacuum in the stationary representation is the constant function 1, embedded as the constant path function. Under M_Z it is the normalized product vector psi_Z=prod_e sqrt(k_(h_e)). For a single e put H=|h_e|, r(H)=z'(H)/z(H) (r(0)=0). Since the round gradient of a linear quaternion functional h dot q has squared norm H^2-(h dot q)^2, its score obeys the exact Haar integration identity
    E_(k_h) |grad log k_h|^2
       = -E_(k_h) Delta log k_h
       = 3 E_(k_h) (h dot q)=3 H r(H).
The first equality follows by integrating the divergence of k_h grad log k_h on the compact sphere; the second uses Delta q_j=-3 q_j. Hence
    <sqrt(k_h), -Delta sqrt(k_h)>_Haar = (3/4) H r(H).
All these functions are smooth on the sphere and bounded at fixed beta. For the actual conditional law, h_e dot q_e equals beta times the sum of the six incident half traces at that link. Thus after averaging over Z, the original physical vacuum has the EXACT auxiliary quadratic-form expectation
    <1,C_F 1> = (3 beta/4) sum_(e in F) sum_(p incident e) E_mu s_p.  (1)
Here mu denotes the actual stationary path law for temporal faces as well as spatial faces. If d_* is an actual upper on the expected defect of every incident face, then
    (9/2) beta |F| (1-d_*) <= <1,C_F 1> <= (9/2) beta |F|.
When the lower is negative it can be replaced by zero. The actual unconditional Stage18 bound in its regime passes to the stationary limit at fixed spatial geometry (time circumference first); a trivial defect upper is 2. Along a weak-coupling sequence where d_* tends to zero, the vacuum auxiliary Casimir per selected link grows linearly with beta, although its physical energy is exactly zero. This statement concerns the physical vacuum itself, not a separate classical field.

## 3. Stronger vacuum statement: the fraction of small labels

For H>=1 prove the elementary one-link overlap estimate
    |<1,sqrt(k_h)>_Haar|^2 = z(H/2)^2/z(H) <=256 H^(-3/2).             (2)
By rotation reduce to h=H I. With chord radius r=|q-I|, q_0=1-r^2/2; normalized Haar on S^3 has radial density (2/pi) r^2 sqrt(1-r^2/4) on [0,2], bounded above by r^2. Therefore
    z(H/2) <= exp(H/2) integral_0^infty r^2 exp(-H r^2/4) dr
             = exp(H/2) 2 sqrt(pi) H^(-3/2)
             <4 exp(H/2) H^(-3/2).
On the chord cap of radius H^-1/2, the integrand in z(H) is >=exp(H-1/2), and the Stage18 Haar cap lower gives z(H)>=exp(H-1/2)/(8 H^(3/2)). Dividing proves (2), since 128 exp(1/2)<256. For H<1 use the trivial overlap bound one.

Let Pi_<=K be the Haar Peter-Weyl projection onto labels 0<=n<=K on a single link, K integer >=0. Its dimension is
    D_K=sum_(n=0)^K (n+1)^2=(K+1)(K+2)(2K+3)/6.
For any Haar L1 and L2 function psi, ||Pi_<=K psi||²<=D_K ||psi||_1²: the projection kernel is the sum of matrix-coefficient kernels (n+1) chi_n(q q'^-1), whose absolute value is <=D_K by |chi_n|<=n+1. Apply this to sqrt(k_h), obtaining the upper min(1,256 D_K H^-3/2) if H>=1. These are probabilities of the auxiliary link label in the actual conditional vacuum vector, not observations of the original classical link value.

Control the ACTUAL distribution of H_e using the six incident defects. At fixed Z,
    6-H_e/beta <= 6-H_e r(H_e)/beta
                = E[sum_(p incident e) d_p | Z].
Consequently the unconditional probability of H_e<3 beta is <=2 d_*, by Markov's inequality and the assumed actual uniform face-mean bound. The condition beta>=1 ensures H>=3 beta implies H>=1. On the complementary event, (2) and the label bound imply an upper min(1,256 D_K (3 beta)^-3/2). Thus for the physical vacuum in the direct-integral Haar representation the probability of label n_e<=K is <=
    v_K=min(1,2 d_*+256 D_K (3 beta)^-3/2).                          (3)
This holds for each e, uniformly in the surrounding volume. At fixed Z the label measurements of the conditional vacuum factor over F because psi_Z is a product; we do NOT need this independence after averaging correlated Z.

Let X_K be the fraction of selected links whose simultaneously measured auxiliary labels are <=K. All link Casimirs commute in each fiber and their direct integrals commute, so this is a well-defined bounded spectral observable on the path Hilbert space. Equations (3) and Markov give
    E_vac X_K<=v_K,
    Pr_vac(X_K>=epsilon)<=min(1,v_K/epsilon), epsilon>0.             (4)
When d_*->0, beta->infty and K=o(sqrt(beta)), the right side tends to zero for fixed epsilon>0, uniformly in |F| and volume. Indeed D_K=O((1+K)^3). In particular even any FIXED auxiliary low-label cutoff retains a vanishing fraction of links in this precise vacuum diagnostic. This is stronger than just a large vacuum expectation of C_F, which alone might have come from rare large labels. It does not assert an asymptotic value of the physical gluon energy or that a vacuum state in the original transfer has a particular raw Haar label distribution of Stage25; our representation is the conditional PATH representation of Stage174.

The d_* input must be verified for the geometry and trajectory used. For example Stage18 at large compatible extents, with its finite-volume weak-field estimate and stationary time limit taken first, provides d_*=O(1/beta) when the remaining boundary term is bounded. We do not derive an independent physical cutoff relation.

## 4. Correct vacuum-relative projection and the missing collective step

In the same direct integral let E be conditional expectation onto Z in the original probability space. Under M_Z this is exactly the projection onto psi_Z, not the auxiliary zero-Casimir line. For every physical f(X_0),
    ||(I-E) f(X_0)||² = E Var(f(X_0)|Z)
       <= <f,(I-P²)f>,                                             (5)
using the complete neighboring slice and the exact physical Markov identity of Stage73. Thus all bounded physical energy states are close to the conditional VACUUM shape multiplied by an arbitrary exterior function, in precisely this representation. This is the meaningful relative suppression; the auxiliary high labels themselves are not excluded. Equation (4) only estimates the actual exterior law in the vacuum. It is not automatically an estimate under the squared exterior function of an arbitrary physical state. Conversely (5) leaves the exterior norm and its correlations completely uncontrolled.

The lower-energy criterion of Stage174 remains mathematically consistent: any actual high-frequency weight of the vacuum must obey its vacuum term sqrt(beta L)/(2 Lambda) in the individual-generator bound. It would be incorrect to sum absolute high-frequency weights for the complete family and infer a positive physical energy from their abundance. The exact vacuum identity (1) and concentration (4) show why auxiliary completeness alone cannot accomplish this. Subtracting a scalar vacuum expectation from C_F does not produce a nonnegative operator with the vacuum in its kernel: the actual conditional vacuum shape is not the Haar constant. The conditional ground-state transform can recover the projection (5), but the collective exterior variance is still the unresolved term.

No new independent weak-coupling maximal correlation upper for Stage169, no mass gap, continuum construction, cutoff law or all-group extension is obtained. All Stage153 global gates remain open. The next direction should focus directly on the actual collective exterior law or a genuinely vacuum-relative long-distance estimate, rather than improve the auxiliary high-momentum thresholds. Independent analytic review required.

## 5. Implementation

continuum-vacuum-momentum-obstruction.mjs computes exact rational dimension and outward bounds for the actual vacuum Casimir and low-label fraction, taking a caller-supplied actual defect upper. It uses floor(sqrt(floor(3 beta))) for an outward rational replacement of the square root in (3). A finite product-vector check illustrates the label fraction identity; these are arithmetic diagnostics, not Wilson integration, actual spectral computation, or independent proof verification. No novelty claim.
