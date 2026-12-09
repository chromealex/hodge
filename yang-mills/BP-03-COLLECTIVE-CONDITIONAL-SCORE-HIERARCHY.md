# BP-03 — collective conditional score hierarchy for arbitrary physical low-energy states

Baseline 16c93b4a6d3db472834ef8a73f895ec82168b014, 2026-12-09. Follow BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md. Do not iterate bare-loop or mask-count estimates. Derive a volume-independent all-orders necessary response constraint on arbitrary low-energy physical functions in the actual stationary Wilson triple. It does not supply a lower bound for their variance or close BP-03. The exact conditional hierarchy is based on tensor-product score orthogonality and does not assume a covariance bound on the interacting vacuum.

## 1. Conditional Wilson product law

Use the stationary raw temporal-gauge lift of the physical transfer from BP-03-ONE-SIDED-LOCAL-CROSS-RATIO.md and BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md. Let beta>0, spatial periods at least four, pi=psi_0^2 Haar, P the normalized nonnegative physical Markov transfer and D(f)=<f,(I-P)f>_pi. The stationary triple (X,Y,Z) has density proportional to
    h(X)h(Z)b(Y)^2 exp[beta sum_e (X_e dot Y_e+Y_e dot Z_e)],
where b contains half the spatial plaquette weight and h=b psi_0. This is the stationary open path, not a periodic temporal-gauge substitution.

For a deterministic set I of spatial links with no common elementary plaquette, reveal G_I=(X,Z,Y_(outside I)). Conditional on G_I the Y_e for e in I are independent tilted Haar quaternions with probability density
    p_e(q)=exp(F_e dot q)/Z_e,   |F_e|<=6 beta.
There are four spatial staples and two fixed neighboring temporal link values. The conditional field F_e is G_I-measurable. The ground-state factors are at the revealed endpoints. Let
    B_I(f)=E Var(f(Y)|G_I),    A(f)=<f,(I-P^2)f>_pi.
By conditional variance minimization, since X is included in G_I,
    B_I(f)<=A(f)<=2D(f)                                    (1)
on the physical space. This repeats the conditional bridge form, not a claim that it has a gap.

## 2. Exact one-link score covariance

Identify SU(2) with unit quaternions. For a fixed imaginary quaternion v use the tangent derivative
    L_v f(q)=d/dt f(exp(tv)q)|_(t=0).
This convention has speed |v| on the unit sphere; no generator-normalization factor is suppressed. Haar invariance gives integration by parts on the compact group. For the tilt p_F with H=|F|, put
    s_v(q)=L_v log p_F(q)=F dot (v q).
We have
    E_F s_v=0,
    E_F s_v^2 = -E_F L_v s_v = |v|^2 E_F(F dot q).
The first identity is the integral of a Haar derivative. The second follows by applying it to p_F s_v and using v^2=-|v|^2. By polarization the full three-dimensional score covariance in an orthonormal imaginary basis is exactly
    E_F s_i s_j = c(F) delta_ij,
    c(F)=F dot E_F q in [0,H].                         (2)
In particular this is O(beta), not O(beta^2), even at a frustrated exterior or H=0. When H>0, c(F)>0: F dot q has a distribution symmetric at zero under Haar and strictly positive tilted mean at positive H. In that case the three functions s_i/sqrt(c(F)) are centered and orthonormal in the conditional L2 space. At H=0 all scores vanish. This is a Haar integration-by-parts identity for a von Mises-Fisher density, not a new general Fisher-information theorem.

## 3. All-order conditional tensor response with no volume loss

For every nonempty subset S of I and each index assignment alpha in {1,2,3}^S, let L_(S,alpha)=prod_(e in S) L_(e,alpha_e). These derivatives commute because they act on DISTINCT links. The tensor nabla_S f is their collection, with squared norm the sum over alpha. For smooth f on the compact spatial configuration space, repeated conditional integration by parts gives
    E[L_(S,alpha) f(Y)|G_I]
      =(-1)^|S| E[f(Y) prod_(e in S) s_(e,alpha_e)(Y_e)|G_I].   (3)
Each integration is legitimate in its own link, with the other conditional scores constant in that variable. At fixed G_I all nonzero normalized products
    prod_(e in S) s_(e,alpha_e)/sqrt(c(F_e))
over different nonempty subsets and index assignments form an orthonormal family in the conditional product measure. Distinct subsets are orthogonal because an unmatched coordinate has centered score; for equal subsets orthogonality is (2) in each coordinate. Every product is centered. Bessel's inequality gives the exact pointwise conditional estimate
    sum_(nonempty S subset I, c(F_e)>0 for all e in S)
       ||E[nabla_S f|G_I]||^2 / prod_(e in S) c(F_e)
       <= Var(f(Y)|G_I).                               (4)
When any c(F_e)=0 the corresponding response in (3) vanishes, and those terms can simply be omitted in (4). Since c(F_e)<=6 beta, replacing each denominator by (6 beta)^|S| weakens the bound and allows ALL nonempty subsets. After averaging and using (1) we obtain
    sum_(nonempty S subset I) (6 beta)^(-|S|)
            E ||E[nabla_S f(Y)|G_I]||^2 <= B_I(f)<=A(f).  (5)
For arbitrary L2 functions the right side of (3) defines the weak conditional response without differentiability. The score tensors are bounded at fixed beta and number of links, and the same Bessel proof yields (4)-(5). For complex f use complex Hilbert space Bessel or real/imaginary parts. No independence of the full stationary slice is assumed.

Equivalently the collective response operator is a contraction from the conditional centered innovation into a Euclidean tensor coefficient space, integrated over the actual exterior. This covers arbitrary G_I-dependent coefficient tensors by duality, not only deterministic linear combinations. For physical f, under simultaneous gauge transformations the derivative indices at each link's starting vertex rotate by its adjoint SO(3) action, because exp(tv) is conjugated by the source gauge. The reveal sigma algebra is equivariant, the conditional tensor expectations transform accordingly, and their Euclidean squared norms are invariant. We use raw conditional integration, not an identification of raw and physical spectra.

The relation to PROOF-257.md is precise: that note bounds the response of a fixed nonlinear composite family by its conditional Gram and averages innovations back to physical space. Here (5) holds on arbitrary physical functions and for all multilinear orders on separated links at once, with normalized derivative coefficients and no assumed Gram of their unconditional curvature observables. It remains a conditional response estimate.

## 4. Consequence for the entire physical low band

The spatial link conflict graph, adjacent when two distinct links belong to a common elementary spatial plaquette, has degree at most twelve: four incident plaquettes, each with at most three other links. A greedy coloring partitions all spatial links into at most thirteen deterministic sets I_c as above. Let E_tau be the physical spectral projection of P onto [tau,1], with constants removed. For f in ran E_tau,
    A(f)<= (1-tau^2)||f||^2.
Summing (5) over these sets gives
    sum_c sum_(nonempty S subset I_c) (6 beta)^(-|S|)
          E ||E[nabla_S f|G_(I_c)]||^2
       <= 13(1-tau^2)||f||^2.                          (6)
For a physical energy band H_a<=E with H_a=-log P/a, tau=exp(-aE), the right side is at most 26 a E ||f||^2. In particular for every fixed positive integer d,
    sum_c sum_(S subset I_c, |S|=d)
          E ||E[nabla_S f|G_(I_c)]||^2
       <= 26 (6 beta)^d a E ||f||^2.                   (7)
At beta=O(log(1/a)) and fixed d,E this tends to zero uniformly in the spatial volume. Thus every normalized low-energy physical state, if present, must have vanishing total averaged mixed response of each fixed order over all these disjoint color classes. The statement includes the single-link averaged derivative responses at order one. It does not bound the ordinary gradient norm E||nabla f||^2, since conditioning can cancel derivatives, nor mixed subsets containing links in different classes. It does not exclude the existence of the band. The entire sum of normalized orders in (6) is controlled without bounding the number of subsets individually.

## 5. Exact blind direction and non-Abelian limitation

The orthonormal family in (4) is not complete in the conditional product L2 space. Already for one tilted link with F=H m, H>0, |m|=1, let g(q)=m dot q-E_F(m dot q). It has strictly positive variance because p_F is positive on the whole sphere. Its averaged derivative in EVERY imaginary direction vanishes:
    E_F L_v g = m dot (v E_F q)=0,
as E_F q is a real multiple of m by rotations fixing the mode, and v m is perpendicular to m. For a product conditional law a function of one such radial coordinate has all the score responses in (4) equal to zero. At H=0 the scores are identically zero. This disproves a generic reverse conditional estimate of variance by this score hierarchy, even before a many-link limit. The blind example depends on the conditional field, so it is a fiber counterexample, not an exhibited global slow physical Wilson function.

The noncommutativity of different imaginary generators on ONE link does not by itself cure the blindness: with the left-multiplication tangent convention L_v above, [L_u,L_v]=-L_[u,v], and the quaternion algebra has [u,v]=2 u cross v. An averaged same-link commutator is thus already a first-order response. The sign of this relation follows from composing the pullbacks f(exp(tv)q). Derivatives in different links commute exactly. The elementary score argument also has a unit-circle version, with the single imaginary direction and H bound. Hence it is not a genuinely independent non-Abelian infrared coercivity mechanism.

The precise remaining task is to bound the complementary physical modes that are invisible to the conditional score span. This would require using the interacting change of conditional field axes across overlapping observations, or another independent collective estimate; fiber completeness after adding arbitrary higher harmonics only restates the conditional variance (1), whose lower bound is not known. Do not claim that Lie brackets alone generate a quantitative gap. No uniform physical coercivity, BP-03 completion, historical continuum gate closure, or Yang-Mills mass gap.

## 6. Prior art and diagnostics

Orthogonal decomposition of functions of independent variables is classical Hoeffding/ANOVA; see the discussion in Il Idrissi et al., Hoeffding decomposition of functions of random dependent variables, J. Multivariate Analysis 208 (2025), 105444, DOI 10.1016/j.jmva.2025.105444 (indexed abstract inspected). The von Mises-Fisher family and related sphere integration identities are established; see Fischer, Gaunt and Swan, Stein's Method of Moments on the Sphere (indexed abstract inspected, https://dipot.ulb.ac.be/dspace/bitstream/2013/392560/3/2025BernoulliFGS.pdf). The full proof of (2)-(5) is elementary integration by parts and orthogonal tensor products; no claim of novelty of these tools. The candidate technical application is (5)-(7) for arbitrary actual Wilson physical states, with the full collective response across normalized multilinear orders and the explicit blind direction. No exhaustive priority audit or independent correctness review.

Diagnostics run locally with Python/SciPy/NumPy: 15 tilted-Haar radial quadratures for H from 0 through 1536 comparing the Fisher identity H E cos(theta) with H^2 E sin^2(theta)/3 and, for H>0, the scaled Bessel ratio I_2/I_1; maximum relative error 1.17e-14. 100 deterministic finite independent product-frame checks, m=1..5 and 20 seeded draws each, verifying the tensor Bessel inequality for arbitrary centered functions with normalized score columns; minimum variance slack .018415. One exact integer quaternion left-multiplication matrix commutator check. All passed. These checks cover algebra and control measures, not a Wilson simulation or the actual physical spectral gap. No executable files changed or full repository suite run. Archive candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
