# QM-39 — persistent sheet events and physical transfer low-band exclusion

Baseline ac7f16169862c6ad10a4f410063bfe39737ba117, 2026-12-10. Follow QM-38. This proves an actual energy-relative projection estimate for specified instantaneous gauge-invariant spatial line cancellation events, on the full finite-volume physical Wilson transfer. It is not a gap estimate on the complement, not a continuum limit, and not a proof of the Millennium problem.

## 1. Instantaneous events and arbitrary temporal length

Let N=2^k>=4, beta>=1. Spatial torus N^3, temporal period n>=3 arbitrary. Use QM-38 coordinates and spatial direction-1 links with x=z=0, y arbitrary, at time t. Set D=2-q dot (S_++S_-), r=|S_++S_-|, with the two direction-3 spatial staples in the same endpoint convention. Then D>=2-r>=0. Define instantaneous gauge-invariant events B_t as either (i) N^(-1) sum_y D>=s, or (ii) N^(-1) sum_y(2-r)>=s, or (iii) at least f N of the sites have r<=delta, for 0<f<=1, 0<=delta<2 and s=f(2-delta). All imply N^(-1) sum_y D>=s. Use s>0; empty events cause no problem.

Apply the site-plane reflection positivity and chessboard argument of QM-38 to A=intersection over all t of B_t, tiling x,z only, K=N^2/2. All t and y are spectators for reflection. This geometry does not require n=N or n a power of two. Each tile contributes 2nN distinct 13 plaquettes; all tiles partition all V=nN^3 plaquettes of that orientation. The disseminated event implies total nonnegative Wilson energy E>=V s/2. QM-38's normalized product Haar-ball partition lower bound Z>=exp(-VC_beta) applies unchanged with V=nN^3, C_beta=6 log(beta)+4 log(24 pi^3)+3. Thus

    mu_(beta,N,n)(intersection_t B_t) <= min(1, exp[-n N (beta s-2 C_beta)]).

This is a persistent-event estimate, not independence of times. For arbitrary t pattern the same dissemination bounds the cost of the selected slices, but that is not needed here. There is no assumption of a mass gap or O(4) input.

## 2. Exact physical trace and restricted transfer radius

On H_phys=L^2(SU(2)^(3N^3))^G with normalized spatial product Haar and G the site gauge group, let M be multiplication by exp[-beta E_spatial/2]. Let C be the product over links of convolution with k(g)=exp[-beta(1-Re g)] and G0 the orthogonal Haar gauge projector. The Wilson transfer is T=M C M restricted to H_phys; equivalently on the full space G0 M C M G0, zero on the orthogonal complement. All factors commute with gauge averaging except for no required mutual commutation of M and C. C is positive injective by the positive SU(2) character coefficients of k (expand the exponential of beta times half the fundamental character in tensor powers); every spin occurs, so all Peter-Weyl convolution eigenvalues are positive. The character expansion also gives finite trace for C (one-link trace k(I)=1). M is bounded and boundedly invertible at fixed N,beta. T on H_phys is positive, injective, compact and trace class. Its top eigenvalue lambda0>0 is attained. Neither the size of the second eigenvalue nor its uniform separation is used. Put P=T/lambda0 and H_a=-log(P)/a by spectral calculus, with its usual nonnegative quadratic-form domain, for a>0.

Q is multiplication by the indicator of B_0. Gauge invariance guarantees Q preserves H_phys. It is an orthogonal projection. The periodic Wilson path integral is Tr_phys T^n: inserting a gauge average between consecutive slices integrates the temporal links and multiplying the two adjacent M factors reproduces each spatial action once. With the gauge-invariant indicator at each slice the same integral is Tr_phys[(QTQ)^n], since Q^2=Q and cyclicity. Hence the persistent-event probability is their exact ratio. No replacement by a fictitious heat-bath generator and no vacuum approximation are made.

For any nonzero positive compact trace-class operator A, norm(A)^n<=Tr A^n<=norm(A)^(n-1) Tr A; thus (Tr A^n)^(1/n) -> norm(A). The zero operator case is immediate. Taking n->infinity at fixed N,beta,a gives the operator bound

    ||QPQ|| <= d,   d=min(1, exp[-N (beta s-2 C_beta)]).

The temporal trace normalization cancels exactly in the root limit. No uniformity of the convergence in spatial volume or beta is asserted or needed, because the resulting inequality holds for each pair N,beta with explicit d. The classical transfer construction is due to Luescher and Osterwalder-Seiler; the trace-radius step is standard. The candidate increment is their combination with the anisotropic persistent cancellation event and the quantitative bound on the actual physical low band.

## 3. Energy-relative and sharp low-band bounds

Since ||Q P^(1/2)||^2=||QPQ||, for every psi in the physical Hilbert space,

    ||Q psi|| <= sqrt(d)||psi|| + ||(I-P^(1/2))psi||
               <= sqrt(d)||psi|| + sqrt(<psi,(I-P)psi>).

The second inequality follows from (1-sqrt(p))^2<=1-p on [0,1]. For finite H_a form energy, 1-exp(-a E)<=a E gives

    ||Q psi||^2 <= 2 d ||psi||^2 + 2a <psi,H_a psi>.

More generally the coefficients can be (1+eta)d and (1+1/eta)a for eta>0. For E_Lambda=1_[0,Lambda](H_a), Lambda>=0, P^(-1/2) E_Lambda has norm at most exp(a Lambda/2). Therefore

    ||Q E_Lambda||^2 <= min(1,d exp(a Lambda)).

This sharper bound avoids the O(a) additive term on a genuine spectral band, including the vacuum. It is an exact finite-cutoff operator norm inequality on the full physical space, not an expectation over equilibrium configurations.

## 4. Simultaneous control of all spatial lines

Take any union of M_line instantaneous events B_i from section 1, each with a common threshold s and with arbitrary translated lines and ordered distinct spatial directions for link and paired-staple normal. Their multiplication projectors commute. For Q_union their union projection, Q_union<=sum_i Q_i as forms. Therefore

    P^(1/2) Q_union P^(1/2) <= sum_i P^(1/2) Q_i P^(1/2),
    ||Q_union P^(1/2)||^2 <= d_union=min(1,M_line d).

Repeat section 3 with d_union. In particular there is NO factor M_line multiplying the energy coefficient 2a. For all 6 ordered spatial direction pairs and every line position, M_line=6N^2. The translated tiling (and coordinate permutations) still has the same bound; no independence or commutation of Q_i with P is assumed.

Choose u>0 and s=(2 C_beta+u)/beta. If s exceeds the maximum possible value the corresponding event is empty. Otherwise d<=exp(-Nu) and d_union<=min(1,6N^2 exp(-Nu)). Thus for any fixed physical spectral cutoff Lambda, every normalized physical state in ran E_Lambda has total squared norm on configurations with even one exceptional line at most 6N^2 exp(-Nu+a Lambda). Outside that union every line's mean amplitude deficit 2-r is at most s, of order log(beta)/beta. Its weighted alignment defect D-(2-r) also obeys this line average bound if B_i uses D. These are simultaneous line-average bounds, not pointwise link bounds, and do not imply uniform field direction alignment.

For fixed s>0 and the inherited trajectory beta=(kappa+o(1))log(1/a), N~W/a along powers of two, d=exp[-(kappa s W+o(1)) a^(-1) log(1/a)]. The union count is subleading. The form estimate has vanishing coefficient 2a; the fixed-Lambda low-band estimate is exponentially stronger. The scaling is a line length, not the area exponent of QM-38 for a physical square spacetime sheet.

## 5. What is and is not closed

This closes the particular QM-38-to-QM-39 target for instantaneous line events. It does not give a lower bound for H_a on vacuum-orthogonal states supported in the good complement. In particular, even a sequence of putative arbitrarily small positive energies may be entirely in that complement. Small vacuum probability alone would not have sufficed: consider a two-state positive symmetric contraction with eigenvalues 1 and r close to 1 and with the Q-supported ground-state squared amplitude p arbitrarily small. Then QPQ=p+r(1-p) on ran Q, arbitrarily close to one despite the small vacuum probability. The persistent-event estimate is essential. The physical low-band result does not transfer a spacetime event directly to a single-time observable; we explicitly chose spatial events and their persistence. No BP, IR, SSC or historical continuum gate closure.

Next: prove a coercive inequality on the good low band, exploiting the transported field and gauge constraints, with physical normalization; or identify an actual low-band obstruction inside that good set. A mere frozen-exterior conditional gap, or a gap for an auxiliary update dynamics, is not sufficient.

## 6. Prior art and checks

Classical sources: M. Luescher, Construction of a Selfadjoint, Strictly Positive Transfer Matrix for Euclidean Lattice Gauge Theories, CMP 54 (1977), 283-292, https://doi.org/10.1007/BF01614090 (DESY abstract inspected); K. Osterwalder and E. Seiler, Gauge Field Theories on a Lattice, Ann. Phys. 110 (1978), 440-471, https://doi.org/10.1016/0003-4916(78)90039-8 (publisher abstract inspected); QM-38's chessboard source and S. Friedli and Y. Velenik, Statistical Mechanics of Lattice Systems, section 10.4 (search excerpt inspected, https://www.unige.ch/math/folks/velenik/smbook/). Trace norm radius, spectral calculus and the projection inequality are elementary established tools. The exact Wilson physical-transfer restriction and its combination with the specific line cancellation budget is the candidate technical contribution; no exhaustive novelty search or independent review.

Executed 159574 deterministic JS controls in an isolated runtime: 117004 rectangular geometry and exponent checks, 42558 two-dimensional positive contraction trace and energy/low-band algebra checks, 12 counterexample parameter checks. Companion qm39-test.mjs reproduces them. Tests are not a proof of the Wilson analytic inequalities; no full repository suite, simulation, or continuum construction was run.
