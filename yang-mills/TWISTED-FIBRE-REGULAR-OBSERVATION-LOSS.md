# Unique flat magnetic orbit and finite-precision observation loss on the actual physical band

Baseline cc2893363c72f7da2e21f2adbcb4d8205ec44e5c, 2026-12-09. The branch advanced beyond 872ba8e4 to the orbit-response obstruction. Rather than iterate symmetry-only posterior bounds, test a separate necessary interface of the fibre-relaxation programme: whether regular observations of compact links after relaxation can retain physical quantum information. We prove a conditional uniform estimate and a fixed-cutoff unconditional large-flow-time result for an explicitly specified noisy observation channel, not for arbitrary renormalized probes or the exact noiseless finite-time flow. No quantum mass gap or continuum gate is proved.

## 1. The corrected-flat set is one gauge orbit

Use the original signed N-by-N SU(2) compact fibre, n=N^2, round link product metric and compact action S. In the exact tree gauge of TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md the coordinates are the two based windings A,B and the corrected plaquettes Q_1,...,Q_(n-1), with the final plaquette determined by product Q_i=-[A,B]. Corrected flatness means every Q_i=I and hence [A,B]=-I, equivalent to AB=-BA.

Write A=a+u, B=b+v in unit quaternions. Conjugation by B takes A to -A, so scalar invariance implies a=0. Similarly b=0. Their anticommutator is then -2 u dot v, so u,v are perpendicular unit imaginary vectors. Every such ordered pair is related to the fixed ordered pair (i,j) by an orientation-preserving rotation of imaginary space, realized by conjugation by a unit quaternion. By the exact tree reconstruction this common root conjugation identifies all corrected-flat configurations in the tree gauge. Undoing the tree gauges proves the flat set F_N is exactly one orbit of the full periodic vertex gauge group. Existence also follows from the same reconstruction with A=i,B=j,Q_i=I. This does not claim that full three-dimensional flat connections or data involving transverse/base links have only one orbit.

Use ambient chord distance on the product of quaternions, and choose one flat representative F. Define d(U,F_N)=inf_g ||g.U-F||_ell2. Chord distance is bounded by the Riemannian product distance; gauge actions are ambient isometries.

## 2. Uniform collapse of regular single-fibre observations after entry

Let S_*(N)=n(1-cos(pi/n)) and 0<theta<1, with gamma=4(1-sin(pi sqrt(theta)/2))>0 from TWISTED-FIBRE-FLOW-BASIN.md. If S(U)<=theta S_*, its exact independent fibre flow Phi_s stays in that sublevel, obeys S(Phi_s U)<=S(U) exp(-gamma s/n), and has remaining Riemannian path length at most 2 N sqrt(S(Phi_s U)/gamma). Its limit is flat, hence belongs to F_N. With tau=s/n, n S_*<=pi^2/2 gives
    d(Phi_(n tau) U,F_N) <= D_theta exp(-gamma tau/2),
    D_theta=2 sqrt(theta pi^2/(2 gamma)).             (1)
If the initial field enters that basin at some earlier time s0, the same statement applies with s=n tau of additional flow after s0. No bound on s0 at physical scale is assumed. The uniqueness of the flat orbit now implies for every gauge-invariant observable O with chord-Lipschitz constant L_O on the link product,
    |O(Phi_(n tau) U)-O(F)| <= L_O D_theta exp(-gamma tau/2).
Uniform regularity of an N-dependent family of observables is an extra hypothesis. This is not a statement for arbitrary rescaled, unbounded, or increasingly ill-conditioned observables.

At every finite N and finite s, Phi_s is a smooth bijection with inverse Phi_(-s), equivariant under vertex gauges. Thus the exact noiseless full compact observation preserves its sigma algebra, including its gauge-invariant part. It cannot be declared information-losing merely because (1) holds; an inverse-flow observable can have very large Lipschitz constant. The following result makes the precision assumption explicit.

## 3. A dimension-independent noisy gauge-invariant observation theorem

For a compact fibre field V let Z=V+sigma xi in the ambient real quaternion space R^(8n), where xi has independent standard normal real coordinates and sigma>0 is a specified per-real-coordinate standard deviation. Let Y be the orbit of Z under the same vertex gauge group, acting linearly and orthogonally on the ambient space by left and right unit quaternion multiplications. One may equivalently use any measurable gauge-invariant function of Z; the bounds below remain valid by data processing. This is an auxiliary finite-precision observation model, not an assertion that physical Wilson smearing includes additive Gaussian noise. Compactness of the acting group on the finite-dimensional ambient space ensures its quotient has a standard Borel structure. The quotient law conditional on V is unchanged by replacing V by any gauge copy.

Let X be any original random physical state or configuration, and V(X) a specified compact-link observation. Suppose on a measurable event G determined by X the orbit distance d(V(X),F_N)<=d. For every pair x,x' in G, choose gauge copies of their observed means each within d of F (the infimum is attained by compactness). Their difference has Euclidean norm <=2d. The Gaussian laws of these two ambient observations have chi-square divergence
    chi2(N(m,sigma^2 I)||N(m',sigma^2 I))
        = exp(||m-m'||^2/sigma^2)-1.
This follows by completing the square in the exact likelihood-ratio second moment. By the data-processing inequality for chi-square divergence (conditional Jensen on the likelihood ratio), the orbit-valued conditional laws Q_x,Q_x' have
    chi2(Q_x||Q_x') <= q := exp(4 d^2/sigma^2)-1.    (2)
This argument uses independently chosen gauge copies for the pair; no measurable global gauge selection is needed.

Assume P(G)>0 and write P_G for the law of X conditional on G. Let Q_G=int Q_x P_G(dx). Convexity of chi-square in its second measure gives
    chi2(Q_x||Q_G) <= int chi2(Q_x||Q_x') P_G(dx') <= q.
For example one may take the image of the centered nondegenerate Gaussian as a common dominating probability; each Q_x has positive density relative to it, and convexity follows from that of the reciprocal. Integrating over x proves
    chi2(law_G(X,Y)||P_G tensor Q_G)<=q.
By Cauchy-Schwarz for the joint density minus one relative to the product, for all square-integrable real or complex functions f(X),g(Y),
    |Cov_G(f,g)| <= min(1,sqrt(q))
                    sqrt(Var_G f Var_G g).           (3)
For complex variables use the conjugated covariance; the same proof works. Equation (3) is a maximal-correlation estimate for all observables of this specified noisy gauge quotient, not just for a few chosen bounded probes. Its constant is independent of the ambient dimension and the conditional law of X on G. It requires the pairwise orbit-distance control; no claim of independence on the complement of G is made.

## 4. Actual low-band overlap conditional on the basin-entry probability

Use the original stationary physical slice law mu and normalized positive physical transfer P from the earlier magnetic fibre investigations; f is a centered normalized physical slice function in its spectral band E_r=1_[r,1](P), 0<r<=1. Independently of the original path sample the Gaussian observation noise. Let
    G={S(Phi_(s0) U)<=theta S_*}
for the prescribed fibre of the original slice, and V=Phi_(s0+n tau) U. This is a gauge-invariant event on the original slice. By (1), on G the observed means satisfy the hypothesis of section 3 with d=D_theta exp(-gamma tau/2).

Suppose the actual conditional probability of G^c given a neighboring physical orbit is at most p0 uniformly (almost surely in that orbit), and put p=mu(G^c)<=p0. The positive-transfer rare-event compression from TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md gives
    E_mu |f|^2 1_(G^c)<=b:=min(1,p0/r).
Recall that this bound follows from reversibility, ||1_(G^c) P 1_(G^c)||<=p0 and P>=r E_r; it is not obtained by treating the excited-state law as the vacuum law.

For any centered g(Y) with unconditional second moment one, Cauchy-Schwarz bounds the contribution to E[f conjugate(g)] on G^c by sqrt(b). If p<=1/2, the conditional covariance on G contributes at most min(1,sqrt(q)): indeed multiply (3) by 1-p and bound each conditional variance by its conditional uncentered second moment, at most 1/(1-p). The conditional means term on G has magnitude at most p sqrt(b)/(1-p) <=sqrt(b). To see this, centering gives E[f 1_G]=-E[f 1_(G^c)] and the latter has modulus <=sqrt(p b); similarly |E[g 1_G]|<=sqrt(p). Divide their product by 1-p. Thus
    |E f conjugate(g)| <= min(1, sqrt(q)+2 sqrt(b)),   (4)
    q=exp(4 D_theta^2 exp(-gamma tau)/sigma^2)-1.
The bound also holds trivially with right-hand side 1 when p0>1/2 (then 2 sqrt(b)>=1). By Hilbert-space duality it bounds the L2 norm of the conditional expectation E[f|Y] uniformly over these unit centered band functions. If the band contains no nonconstant vector the statement is vacuous. It is an upper on overlap, NOT a proof of absence of band states. Observations involving base links, arbitrarily many other fibres, or revealing the original data are not covered by this estimate.

## 5. Two different limit statements

At fixed finite N,beta, the strict-saddle classification and absolute continuity in TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md gave a uniform-exterior upper p0(s0)->0 as s0->infinity for failure to enter this basin. That estimate also holds given the neighboring physical orbit by averaging. Hence at every fixed cutoff, sigma>0 and r>0, take s0 large and then tau large in (4): the overlap of all centered physical-band functions with all noisy gauge-invariant single-fibre observations tends uniformly to zero as the total flow time tends to infinity. More explicitly take s0 half the total time, with the remaining half n tau; both terms in (4) tend to zero. This uses the genuine original measure.

In a joint refinement limit the earlier uniform physical entry problem is still open. IF one obtains p0(s0)->0 along a sequence with s0=O(n), r bounded away from zero, then for any desired positive error and fixed sigma>0 one can choose an additional diffusive duration tau independent of N to make (4) small. Alternatively if sigma decreases, the required condition for the first term to vanish is exp(-gamma tau)/sigma^2->0. A fixed finite tau and fixed sigma in this estimate only give a constant upper, not necessarily a vanishing overlap as N grows. No uniform conditional basin-entry bound or noise scale appropriate to actual renormalized physical probes is proved. Per-coordinate fixed noise is a specified observation precision, not the physical lattice spacing; different precisions must be analyzed explicitly.

This establishes a separate warning about the auxiliary classical relaxation programme: reaching the unique flat orbit at high precision cannot be used as evidence that the resulting regular compact-only observables faithfully represent the quantum infrared sector. Proving retention for the intended observation class is an independent obligation. In particular do not combine this loss estimate with a hypothetical relaxation theorem to assert a mass gap: missing overlap could be due to the observation channel rather than absence of physical excitations. Full compact plus base data, exact invertible observations, and appropriately renormalized probes may evade the obstruction.

## 6. Handoff, literature and diagnostics

The twisted-torus holonomy relation and twist-eater constructions are classical, e.g. Appendix C of arXiv:hep-th/0204037, JHEP 05 (2002) 025, and Appendix A of JHEP 11 (2014) 101 (twisted gradient-flow coupling); public indexed excerpts checked. Yamamura, The Yang-Mills gradient flow and lattice effective action, DOI 10.1093/ptep/ptw097, discusses finite-flow effective laws; public publisher text checked. These are not sources for a quantum retention theorem of the present kind. Gaussian likelihood ratios, chi-square data processing, and the inherited basin and band compression are standard or previously proved inputs. Candidate incremental result is (4), combining unique magnetic flat orbit, uniform basin path length, a precise finite-precision gauge-quotient channel and actual physical-band rare-event compression. No exhaustive novelty audit or independent correctness review.

Diagnostics: 30 numerical quadratures for two scalar Gaussian means +-d, d=.01,.05,.1,.25,.5,1 and mixture weights .1,.25,.5,.75,.9, checking joint chi-square divergence against exp(4d^2)-1. All passed, maximal ratio <=.250. The first attempted script had a JS unary-minus/exponent syntax error before any calculation; corrected and reran. The diagnostics are scalar examples, not Wilson simulations or analytic verification of the full theorem. No executable files changed; full repository tests not run.

Next research decision: pause the unproved saddle-posterior approach unless it supplies both actual conditional physical-time entrance and retention of a specified nontrivial physical observation. The preceding orbit-response obstruction already excludes a Ward-only solution. A direct IR-slab, fixed-cube or collective effective-law route with a genuine spectral estimate remains preferable to additional auxiliary relaxation refinements. No numbered stage or historical continuum gate closure; strict infrared inequality and mass gap remain open.
