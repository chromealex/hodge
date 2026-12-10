# QM-80 — Distributed observation budget and multiparticle singlet obstruction

Baseline 8d649ec43acd9f0cd4f07d31dc36a0fc6f835ae6 (QM-79).
Question: does replacing one global bounded noisy observation by a positive-density family of independent-budget local channels solve quantitative physical low-band coverage? The answer is negative in the declared massless free-color comparison, even though its extensive budget removes the specific single-mode count obstruction of QM-79. The stronger obstruction is the superextensive two-mode singlet subspace. This does not establish such a subspace for the interacting Wilson theory, nor is absence of a full low-band local frame a diagnostic of gaplessness.

## 1. Exact distributed observation budget in the original physical measure

At fixed finite spatial lattice let pi be the stationary physical Wilson vacuum measure and let K be its centered positive self-adjoint vacuum-normalized transfer at a specified physical duration ell, as in QM-78. For a finite family of blocks B, let F_B be gauge-invariant real vector observations, each possibly on a different observation space. Use Y_B=F_B(X)+sigma_B Z_B with sigma_B>0 and standard Gaussian noise. Define O_B f=E[f(X)|Y_B], on centered physical L2(pi), and H_B=O_B*O_B. No conditional independence between block data is needed for the following result; only the individual channel laws matter. In particular overlap of the supports does not affect the argument. By QM-79,

    0<=H_B<=I, tr H_B<=h_B=exp(d_B^2/sigma_B^2)-1,

where d_B is the essential observation diameter; the tighter exponential-moment bounds of QM-79 can also be used. For nonnegative deterministic weights w_B define S=sum_B w_B H_B and H_tot=sum_B w_B h_B. Then S is positive trace class, tr S<=H_tot. For any orthogonal projection E of rank at least D (use a D-dimensional subspace when the rank is infinite),

    inf_{f in ran E, ||f||=1} <f,S f> <= H_tot/D.             (1)

Proof: take D orthonormal vectors in ran E and sum their S quadratic forms; the sum is <=tr S. At least one of the vectors has quadratic form at most H_tot/D. This is a necessary budget, not a sufficient frame construction. In particular any lower bound sum_B w_B ||O_B f||^2>=kappa||f||^2 on ran E requires kappa D<=H_tot.

For a positive-density family of fixed physical-size blocks in a physical torus of side L, assume there are at most b L^3 blocks, w_B<=w and h_B<=h independently of cutoff and L. Then H_tot<=b w h L^3. This assumption describes the proposed bounded per-block budget, not a statement that all possible observation schemes have extensive trace. It applies to the actual Wilson measure regardless of its unknown spectral multiplicities. When the selected physical low band is empty the desired lower is vacuous; no claim of an interacting lower bound on D is made.

Time translation alone at a bounded additional budget cannot repair this count. Let O_B K^j, j>=0, denote the channel acting on time-propagated states, with nonnegative weights w_(B,j). Since 0<=K<=I,

    tr (K^j H_B K^j)=tr (H_B^(1/2) K^(2j) H_B^(1/2))
                      <=tr H_B.

This holds by the trace identity for trace-class products, without commutation of K and H_B. Hence (1) applies to sum_(B,j) w_(B,j) K^j H_B K^j with budget sum_(B,j) w_(B,j) h_B, also for a countable family with finite budget by monotone summation. A bounded number of time translates per block, or summably weighted translates with bounded total weight per block, leaves the same O(L^3) scale. Unweighted infinitely many times are not covered. The additive family is NOT the single joint posterior E[f|all Y_B]; joint observations can have synergy, as shown below.

## 2. Superextensive low-band dimension in the declared free singlet comparison

Use the three-color transverse quadratic Wilson model of QM-70 and QM-79, excluding the spatial zero modes and longitudinal modes. For each of M distinct nonzero momentum pairs +/-m on a spatial periodic n^3 lattice, select a real cosine oscillator of one transverse polarization. Write X_(i,c) for the real stationary coordinate of mode i and color c=1,2,3, with variance v_i>0. All distinct mode/color coordinates are independent centered Gaussians. The vacuum-normalized one-step Gaussian transfer has conditional means r_i X_(i,c), r_i=exp(-omega_i), omega_i=2 asinh(sqrt(q_i)/2), q_i=4 sum_d sin^2(pi m_d/n). Innovations are independent across modes and colors. Its physical energies satisfy omega_i/a<=2 pi |m_i|/L with L=na.

For each unordered pair of DISTINCT oscillator labels i<j define the quadratic state

    f_ij=(sum_(c=1)^3 X_(i,c) X_(j,c))/sqrt(3 v_i v_j).

These functions are centered, norm one and global adjoint-color singlets. They lie in the stated linearized local gauge quotient, not the full nonlinear local SU(2) gauge theory. Orthogonality: expanding the covariance between two such functions, independence and zero means force each mode label to occur twice. With distinct unordered pairs at least one mode occurs once, so the covariance is zero. When the pairs coincide, only equal color labels survive and the numerator variance is 3 v_i v_j. Conditional independence between distinct modes gives the exact transfer eigenvalue r_i r_j on f_ij; its physical energy is (omega_i+omega_j)/a.

Fix any Lambda>0. Take

    R=min(floor(Lambda L/(4 pi sqrt(3))),floor((n-1)/2)),
    M=((2R+1)^3-1)/2.

Use one representative for every pair +/-m with integer coordinates in [-R,R]^3 excluding zero, no Nyquist degeneracies because R<n/2. Every selected single-mode energy is <=Lambda/2. Thus all D=M(M-1)/2 distinct two-mode singlets have energy <=Lambda. Along L->infinity and a->0, eventually the second cutoff in R is not restrictive, M grows as a positive constant times L^3, and D grows as a positive constant times L^6. The same holds at sufficiently small fixed a. This count is a lower bound on the dimension of the full spectral band, not an exact multiplicity or upper estimate. Clarification of QM-79: its O(L^3) count referred to the particular constructed same-mode singlet family, not the dimension of the whole low band.

At physical transfer duration ell their eigenvalues are >=lambda=exp(-ell Lambda). Apply (1) to this explicit orthonormal family in the Gaussian comparison. For any O(L^3) bounded additive observation budget there exists a normalized singlet state in the band satisfying

    sum_B w_B ||O_B f||^2 <= H_tot/D = O(L^(-3)).            (2)

The bound does not require the observations themselves to be local; it follows even for arbitrary nonlinear bounded-diameter probes. It is an obstruction stronger than the QM-79 single global channel budget. It shows that the proposed distributed local frame cannot cover the full free low band at every fixed positive Lambda. It does NOT prove that the interacting theory has the same low spectrum or that an interacting gap follows from this frame failing. Nor can (2) alone bound the QM-78 hidden compression defined using the JOINT observation projection: the summed marginal operators and joint posterior projection are different objects.

Even in a massive free oscillator model, if a chosen energy band includes a two-particle continuum above twice the one-particle mass, the same count obstruction applies by choosing a fixed positive momentum ball below half the cutoff energy. Consequently the additive-frame failure is not specific to a massless theory. The point in the massless model is that it occurs for arbitrarily small positive Lambda. In a gapped interacting theory, choosing Lambda below the gap avoids the obstruction by having no states, but assuming this would be circular.

## 3. Exact distinction between separate and joint block information

A declared finite product control shows why passing to multi-block observations is a real change, not a notational refinement. Take independent fair spins X_1,...,X_n in {-1,1}. Observe Y_i through independent binary symmetric channels with E[Y_i|X_i]=r X_i, 0<=r<=1. Let f_ij=X_i X_j for i!=j. The f_ij are centered orthonormal states. For every b,

    E[f_ij|Y_b]=0,

because at least one factor remains an independent centered spin. Thus the sum of ALL separate block visibility energies is exactly zero on each pair state, even in the noiseless limit r=1. The joint two-site channel instead satisfies

    E[f_ij|Y_i,Y_j]=r^2 Y_i Y_j,
    ||E[f_ij|Y_i,Y_j]||^2=r^4.

The identity follows from independence of the pairs (X_i,Y_i) and the elementary conditional mean E[X_i|Y_i]=r Y_i. It also shows that a family of all pair observations can resolve the full pair-product span: for f=sum_(i<j) a_ij f_ij, conditioning on Y_i,Y_j leaves only its own coefficient, and the sum of these pair-channel energies is r^4 sum |a_ij|^2. The number of pair channels is n(n-1)/2, consistent with the quadratic budget. A single joint observation of all Y_i also has positive visibility on this span (indeed exactly r^4), despite every separate marginal being blind.

This remains a counterexample to local completeness even if the physical dynamics is a gapped product spin transfer: choose independent reversible positive single-spin eigenvalue s in (0,1). The centered full gap is 1-s, while each pair-product state has eigenvalue s^2 and the same observation blindness. If the band includes those states, even noiseless one-site observations cannot give its additive lower frame. This is a finite auxiliary model, NOT a Wilson realization.

For actual Gaussian-noise block data with conditionally independent observation noises, the joint pair channel (Y_B,Y_D) can be rescaled to a standard Gaussian with observation (F_B/sigma_B,F_D/sigma_D). Its squared diameter is at most d_B^2/sigma_B^2+d_D^2/sigma_D^2. The QM-79 trace bound therefore gives a pair-channel budget at most exp(d_B^2/sigma_B^2+d_D^2/sigma_D^2)-1, bounded independently of volume at fixed individual budgets. All pairs of O(L^3) blocks permit a total O(L^6) budget. This is only an upper budget, not a lower frame bound in the Wilson model; it does not prove that the pair channels capture its physical modes. With conditionally independent noises a hierarchy of k-block channels likewise has diameter-squared budget bounded by the sum of the k rescaled squared diameters. No claim is made that any fixed k suffices for the interacting low-band or continuum local algebra.

## 4. Alternative to global frame coverage

For a fixed physical Hilbert space, an exact common long-time exponential rate on a spectrally cyclic family of centered sources is sufficient for spectral exclusion, without a uniform lower frame constant. For example, suppose <h,K^m h><=C_h z^m for every source h in a family, all integer m>=1, a common z<1, with finite source-dependent C_h. Positivity gives zero spectral measure of h on (z,1]: for any lambda>z, the measure on [lambda,1] is <=C_h(z/lambda)^m for all m, hence zero. The same is true of every time translate and their linear span. If their cyclic span is dense in the centered physical space (or in the targeted continuum vacuum sector), the spectral projection on (z,1] vanishes there. This is the standard spectral implication already emphasized in the continuum-first roadmap, not a new proof of a strict rate. An exact common rate on products of local sources could in principle avoid the global uniform additive frame bottleneck. A finite list of single-block correlations, or absolute numerical errors even uniformly small in time, do not suffice (QM-78).

Decision: do not spend further stages trying to construct an extensive additive bounded-noise frame for a whole arbitrary multiparticle band. The actual unresolved target is a strictly interacting long-distance correlation inequality on a complete local product-source algebra at a fixed physical scale, or a proof of spectral exclusion on the intended continuum cyclic sector. Products/joint observations are necessary to consider, but their larger budget is not a dynamical estimate. No new interacting decay, original block Poincare, BP, IR, SSC or continuum gate is closed.

## 5. Prior art, tests and handoff

The trace of a sum of positive analysis operators is standard frame theory. See Casazza and Kutyniok, Frames of subspaces, Contemp. Math. 345 (2004), 87-113; the definitions and synthesis identities are reviewed in Some equalities and inequalities for fusion frames, SpringerPlus 5 (2016), https://doi.org/10.1186/s40064-016-1685-8 (open web text inspected). The trace/dimension principle is classical, as are Gaussian oscillator products and independent product conditional expectations. Candidate incremental application: the O(L^6) explicit distinct-mode global-color singlet count against an O(L^3) distributed noisy observation budget in the existing free Wilson comparison, the time-translate extension, and the precise separate-versus-joint observation qualification for QM-78/79. No general novelty claim, no exhaustive literature audit, and no independent proof review.

Tests: qm80-test.mjs, 6025 deterministic auxiliary checks PASS in isolated JS runtime, including product Gaussian polynomial quadrature (three modes, three colors), singlet orthogonality and transfer factors, momentum counts, exhaustive binary spin conditional observation controls, and trace budget arithmetic. Maximum scaled numerical residual 3.56e-14 (rounded upward). The test counts are not interacting vacuum measurements or a verification of the full proof. Full repository suite not run. Reproduce: node yang-mills/qm80-test.mjs.

Changed files: this proof/handoff, qm80-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append. The existing QM-79 dossier is left intact; its family-count clarification is recorded explicitly in section 2 here.
