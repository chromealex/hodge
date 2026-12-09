# QM-11 — exact coarse-skeleton Haar limit and low-block-energy decoupling

Baseline 70c080f2676ee1e79aaba1d92390a21cf92130f0, 2026-12-10. Follow QM-10 on the logarithmically tuned trajectory. This note treats actual unsmeared straight-link decimation, not a renormalized gauge-field RG. It extends the private-link density argument of BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md to a whole coarse skeleton and the actual Euclidean Wilson block Hamiltonian. No mass-gap or continuum gate closure.

## 1. Simultaneous geometry and conditional product law

On a periodic four-dimensional lattice of spacing a, take a regular coarse sublattice of spacing b fine links (integer b>=4, dividing the fine side lengths; at least two coarse sites per direction). For every positively oriented coarse edge e, let G_e be the ordered product of the b fine links on its straight path. Let R_e contain the b-2 interior fine links with starting offsets j=1,...,b-2 along that path. The full union R of R_e is disjoint and no elementary fine plaquette contains two distinct selected links. Indeed collinear links cannot share a plaquette; different parallel coarse lines are separated transversely by at least b; perpendicular links in a common elementary plaquette must share an endpoint, whereas the distinct coarse paths can meet only at coarse vertices, excluded from all selected links. These assertions also hold across the periodic seams. In particular every selected link appears in precisely one positively oriented coarse edge. The proof also applies to a subset of the coarse edges.

Write Z for the full configuration of all fine links outside R. For the actual Wilson measure mu with density proportional to exp(beta sum_p Re U_p), conditional on Z the selected links are independent tilted Haar SU(2) quaternions. Each field norm is at most 6 beta because a fine link meets six plaquettes in D=4. This holds pointwise in the reveal, not just for typical Z. It remains valid under any extra conditioning measurable in Z. It does not assert unconditional independence of the selected links.

Use the central tilted-Haar convolution estimate from BP-03-BARE-HOLONOMY-CONDITIONAL-MIXING.md: for one tilted link the centered L2 convolution norm is at most r=4 beta/(4 beta+1), from the integer-order Bessel coefficient bound, and the density maximum is at most D0=32(1+6 beta)^(3/2). The L2 norm of the centered density is <=sqrt(D0-1). For a product of k>=2 independent tilted links interleaved with fixed factors, the first and last centered factors yield the uniform density estimate by Cauchy-Schwarz, with k-2 intermediate L2 contractions:
    ||p_product-1||_infty <= (D0-1) r^(k-2).
Here k=b-2, so put delta=(D0-1)r^(b-4). At beta=0 the products are Haar exactly. The group can be inverted or multiplied by fixed unit quaternions without changing the estimate.

Given Z, the entire collection of M coarse links G=(G_e) is independent, and its conditional law has density p_Z relative to the product Haar measure nu on SU(2)^M. For delta<1,
    (1-delta)^M <= p_Z <= (1+delta)^M.
Put eps=(1+delta)^M-1. For eps<1,
    1-eps <= p_Z <= 1+eps.                             (1)
The lower bound follows from (1-delta)^M+(1+delta)^M>=2. The same bounds hold for the unconditional marginal p, and for every conditional marginal given a sub-sigma-algebra of Z. In particular a conditional boundary measure with fixed exterior avoiding R inherits (1). The joint law of (Z,G) relative to mu_Z tensor nu is within eps pointwise of density one.

## 2. Simultaneous multiscale limit, including overlapping loops

Measure a in fixed reference-length units. Suppose beta=O(log(1/a)), M=O(a^(-q)) for some fixed q, and b>=c/a with c>0. Since r<=exp[-1/(4 beta+1)], delta decays faster than any power of a, and so does eps. More generally b/[(1+beta) log(1/a)]->infinity suffices for superpolynomial convergence when M is polynomially bounded. Thus even a mesoscopic straight skeleton whose spacing goes to zero slowly enough can already be Haar-like.

Every collection of coarse Wilson loops, intersecting loops, commutators, and nested coarser holonomies along this skeleton is a measurable function of G. By pushforward of (1) its joint distribution is within the same relative factors of its distribution under independent Haar coarse edges. This is NOT a claim that the resulting loops are independent: overlapping words and identities are retained exactly in the reference law. It avoids the private-link assumption for EACH loop by imposing it only on the common elementary coarse edges. For example two based cycles with disjoint edge sets are independent Haar in the reference, so their group commutator has a nontrivial distribution even though the reference has no interacting action. More complicated overlapping cycles may have exact algebraic dependencies.

The coarse marginal effective action S_eff=-log p (defined up to a constant) satisfies
    osc S_eff <= log[(1+eps)/(1-eps)].
The induced single-coarse-edge heat-bath generator even has gap at least (1-eps)/(1+eps) in its own update units. Proof: for any f, the conditional-variance form of a single update is the infimum of ||f-g||^2 over functions g of the other edges. Density comparison lower-bounds this by (1-eps) times its product Haar counterpart. Sum and use product variance tensorization, and Var_p f<= (1+eps) Var_nu f. An upper gap bound (1+eps)/(1-eps) follows by testing a nonconstant one-edge function using the opposite comparison. This gap belongs to the induced coarse marginal's own artificial dynamics, not the physical transfer or the original fine block dynamics; no such identification is allowed.

## 3. Actual fine block energy and low-mode weighted marginal

This is an additional conclusion beyond bare marginal convergence. Let H=sum_B P_B, P_B=I-E_B, on L2(mu) be the actual fine Wilson block heat-bath Hamiltonian of QM-1, for any finite block family covering R. For conditional boundary measures use blocks entirely in their updated domain. Partition R into disjoint R_B subsets each contained in B, by assigning each selected link to one block that covers it. Empty parts are allowed. Write E_R=E_mu[.|Z] and h=<f,Hf>. Conditional product tensorization for the R_B given Z gives, after averaging Z,
    ||f-E_R f||^2 <= sum_B E_mu Var_(R_B) f
                   <= sum_B E_mu Var_B f = h.          (2)
The last step is monotonicity of squared projection distance, since outside B is contained in outside R_B. No comparison to an independent unconditional fine model is used. Product tensorization can be seen by the orthogonal ANOVA decomposition on the conditional product space, or the usual Efron-Stein inequality. The bound also holds when f is complex.

For a normalized f, let rho_f be the coarse marginal under probability |f|^2 mu. Put g=E_R f and d=||f-g||<=sqrt(h). If g nonzero, its normalization g0=g/||g|| is Z-measurable. By orthogonal projection, <f,g0>=||g|| and ||f-g0|| ||f+g0||=2d. Consequently TV(|f|^2 mu,|g0|^2 mu)<=d by the pointwise real-part identity for the squared-modulus difference and Cauchy-Schwarz. This also covers coarse pushforwards. The coarse marginal under |g0|^2 mu is a mixture of p_Z nu, with weights |g0(Z)|^2 mu_Z. Thus it lies between the same relative bounds (1) and has total variation distance at most eps/2 from nu. If g=0 then d=1 and the trivial TV<=1 suffices. We have proved
    TV(rho_f,nu) <= min(1,sqrt(h)+eps/2).               (3)
For all normalized f in the spectral window [0,L] of the actual fine H, replace h by L. In particular if a sequence of putative slow modes has block energy tending to zero, its |f|^2-weighted coarse skeleton law tends to independent Haar even along the logarithmic trajectory. This is a necessary statement about slow modes, not a proof that such modes exist. It also holds for any pushforward through shared/coincident coarse loop words.

There is an all-function version for hybrid observables F(Z,G) with conditional reference mean int F(Z,u) nu(du)=0 almost everywhere and finite reference norm ||F||_ref on mu_Z tensor nu. By (1),
    ||E_R F|| <= eps ||F||_ref,
    (1-eps)||F||_ref^2 <= ||F||_mu^2 <= (1+eps)||F||_ref^2.
The first inequality is conditional Cauchy-Schwarz against p_Z-1. For any normalized f,
    |<f,F>| <= sqrt(h) ||F||_mu + eps ||F||_ref
             <= [sqrt(h)+eps/sqrt(1-eps)] ||F||_mu.     (4)
Use the orthogonal splitting f=(f-E_R f)+E_R f and (2). In spectral operator form ||E_[0,L](H)F|| <= [sqrt(L)+eps/sqrt(1-eps)]||F||. No positive lower gap assumed. The reference mean part of a general hybrid observable may retain all the physical information; this estimate does not exclude it.

## 4. Decision and limits

The unsmeared multi-scale coarse-link map loses interacting marginal information by the actual conditional perimeter noise, even under normalized low-energy weights for H. Therefore measuring the abundance of noncommuting bare macroscopic coarse holonomies, or finding a large induced coarse heat-bath gap, cannot prove the true local Wilson block gap. This is not a claim about properly renormalized holonomies, extended gauge-covariant blocking with many transverse paths, flowed fields, or observables involving the fine complement. The mechanism also admits compact Abelian counterparts and is not a non-Abelian IR mass mechanism.

The constructive next direction is a positive physical smoothing scale before decimation (Wilson gradient flow, or a controlled gauge-covariant block average). The needed nonperturbative estimate is a conditional variance/covariance comparison of the actual renormalized observables, including control of modes outside their algebra. Flow smoothing by itself is not a mass argument and a four-dimensional flow can mix Euclidean time, so transfer-locality must be separately justified if using it in a transfer argument. The good-fibre gap of QM-8 remains open. BP, IR, SSC and historical continuum gates remain open.

## 5. Prior art and tests

Prior art actually consulted in this turn: Simon–Yaffe, Rigorous perimeter law upper bound on Wilson loops (1982), DOI 10.1016/0370-2693(82)90815-2 (abstract); Swendsen, Gauge-Invariant Renormalization-Group Transformation without Gauge Fixing (1981), DOI 10.1103/PhysRevLett.47.1775 (abstract); Gradient flow exact renormalization group, PTEP 2021 023B05, https://academic.oup.com/ptep/article/2021/2/023B05/6122444 (section 4 explicitly defines straight coarse link products as one part of a transformation); Lüscher, Properties and uses of the Wilson flow in lattice QCD (2010), DOI 10.1007/JHEP08(2010)071 (abstract). Straight-link blocking is standard; perimeter bounds, conditional convolution estimates, density comparisons and tensorization are standard or inherited. Candidate incremental contribution: the simultaneous skeleton geometry and full joint relative-density estimate including shared coarse words, plus the conditional low-energy marginal and hybrid overlap bounds (2)-(4) for the actual Euclidean block Hamiltonian. No exhaustive novelty audit or independent correctness review.

Actually executed qm11-test.py with Python/NumPy in the working container: 450 checks PASS (18 periodic skeleton geometry, 72 finite Q8 convolution, 72 exact conditional joint densities, 96 conditional tensorization, 96 weighted coarse marginal TV, 96 hybrid overlap). Q8 is a finite noncommutative control, not SU(2) Haar or a Wilson simulation. The tests verify finite algebraic controls, not the analytic continuum estimates or the mass gap. Full repository suite not run. Archive the candidate result separately without incrementing continuum proof progress.
