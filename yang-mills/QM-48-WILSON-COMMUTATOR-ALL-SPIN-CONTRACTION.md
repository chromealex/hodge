# QM-48 — uniform all-representation commutator contraction in Wilson vacuum fibres

Baseline f31f9f2cbd4dac8d910e60394dcbcf9167446a04, 2026-12-10. Follow QM-47, using the earlier QM-9 tilted Haar projection lemma. This is a genuinely nonabelian vacuum-fibre result: all nontrivial normalized characters of a local commutator have a uniform polynomial loss, and products of these character magnitudes are exponentially suppressed under an actual Wilson conditional vacuum law. A central convolution operator with this law has a uniform-in-representation contraction, but it is NOT the physical Wilson transfer or an established comparison to its low band.

## 1. Conditional geometry in the actual Wilson vacuum

Use the stationary three-slice temporal-gauge vacuum construction of QM-44/47. At an interior spatial base x choose the two oriented elementary plaquettes in planes (1,2) and (1,3), based at x. Let their holonomies be U,V. Their private positive direction-1 links have bases x+e_2 and x+e_3 respectively, and each occurs only in its own chosen plaquette. On a periodic N^3 torus N>=4 the two private links share no elementary spatial plaquette: their displacement e_2-e_3 is not a single transverse unit step. Fix all other middle-slice links and both temporal neighbor slices. The two private links are then independent; each has the exact single-link Wilson conditional tilted Haar law exp(h dot q)/Z with |h|<=6 beta (four spatial and two temporal staples). Multiplication by fixed unit quaternions on either side and inversion preserve Haar and merely rotate or reflect the tilt. Thus the two plaquette holonomies themselves have independent tilted Haar laws with this field bound. This requires neither good aligned staples nor small beta.

The physical vacuum marginal nu=Omega^2 dU_middle is obtained by integrating the other slices. Conditional on the middle-slice exterior alone it is therefore a mixture of these independent tilted Haar fibres. All uniform conditional bounds below survive this mixture by the tower property. Independence of the vacuum marginal itself is NOT asserted. The commutator C=UVU^-1 V^-1 transforms by conjugation at x. The two plaquette orientations are fixed as above; character observables and the commutator angle are gauge invariant.

## 2. A two-center commutator estimate

Write B=1+6 beta, C0=3 pi^3 exp(1/2)/8 and C2=4 C0=3 pi^3 exp(1/2)/2. The elementary QM-9 section 1 projection estimate for any tilted S^3 Haar law with field norm H<=6 beta and any real 2-plane P is

    Pr(|Pq|<=u) <= min(1,C2 B u^2), u>=0.

Recall its proof: under Haar the projection is uniform on the unit disk, the remaining circle integration contributes I0(|h_perp| sqrt(1-|z|^2)); the radial cap normalization gives exp(H)/Z<=C0(1+H)^(3/2). On |z|<=1/2 split |h_perp|>=H/2 (use I0(v)<=2 exp(v)/sqrt(1+v)) and the other case (the exponent is <=sqrt(3) H/2); both bound the disk density relative to uniform by C2(1+H). For larger radii the probability bound is trivial. See QM-9 for details. No new external probabilistic theorem is needed.

Set s=|Im U|^2. The probability of s<e is at most C2 B e, by projecting onto any fixed 2-plane contained in the imaginary subspace. Given U with s>0, write X for the squared projection of V onto the 2-plane of imaginary vectors perpendicular to Im U. Its orthogonal complement in R^4 is also a 2-plane. Thus

    Pr(X<e | U)<=C2 B e,
    Pr(1-X<e | U)<=C2 B e.

Take e=(4 C2 B)^(-1)<1/2. Then Pr(s>=e)>=3/4 and the conditional probability of e<=X<=1-e is >=1/2. Their joint event has probability >=3/8. Quaternion algebra gives exactly

    t=|Im U cross Im V|^2=s X,
    Re C=1-2t,
    sin^2(theta_C)=4t(1-t), theta_C=arccos(Re C).

Since s<=1, t(1-t)>=s X(1-X), which on the specified event is >=e^2/2. Consequently uniformly over every frozen exterior and neighbor pair,

    E[t(1-t)] >=3 e^2/16,
    E[sin^2(theta_C)]>=3 e^2/4.

This controls the distance from BOTH central elements, rather than only the small-commutator region around I as in QM-9. It remains valid under the conditional vacuum mixture in section 1. In U(1) sin^2 of the commutator angle is identically zero, so this positive estimate cannot carry over to the Abelian case.

## 3. All-spin absolute character contraction

For each irreducible SU(2) representation of dimension d>=2, the normalized character at angle theta is

    c_d(theta)=chi_d(theta)/d=(1/d) sum_(k=0)^(d-1) exp(i(d-1-2k)theta).

Pair successive terms. Each pair has absolute sum 2|cos theta|, and at most one term is unpaired. Since 2 floor(d/2)/d>=2/3,

    |c_d(theta)| <=1-(2/3)(1-|cos theta|)
                 <=1-(1/3) sin^2(theta).

This includes both central angles by continuity and is uniform in d. Taking the conditional expectation and using section 2 proves the explicit actual vacuum-fibre estimate

    E[|chi_d(C)|/d | middle-slice exterior] <=1-delta_beta,
    delta_beta = 1/[64 C2^2 (1+6 beta)^2].

Indeed the loss is at least e^2/4. The numerical prefactor 1/(64 C2^2) is about 2.65732e-6; the constant is deliberately crude. This is an absolute character estimate, not merely a bound on a possibly cancelling signed mean. No assertion is made that matrix elements for a noncentral conditional law contract by this same constant.

For a fixed exterior one may explicitly average the law of C by an independent Haar conjugation to obtain a central probability m_e. This averaging preserves characters. The unconditioned actual vacuum commutator law m is already central by gauge invariance at x. In either central case the right convolution operator R_m f(g)=integral f(gc) m(dc) on L^2(SU(2),Haar) is self-adjoint (C and C^-1 have the same conjugacy class), preserves constants, and by Schur's lemma and Peter-Weyl acts on each irreducible matrix-coefficient subspace as the scalar E chi_d(C)/d. Therefore

    ||R_m||_(centered L^2) <=1-delta_beta.

This is an auxiliary group convolution, diagonal in representations, NOT mixing between distinct representation labels. Its centered norm bound is also valid for each explicitly centralized conditional law. For comparison, the classical Frobenius commutator identity for independent Haar U,V gives E chi_d(C)=1/d, hence convolution eigenvalue 1/d^2 and exact centered norm 1/4. One can derive it by Schur averaging over U, followed by character orthogonality in V. The Haar result is known literature, not a new proof of a gauge-theory gap.

## 4. Many genuine Wilson witnesses and amplification

On a torus N divisible by four choose base points with all coordinates multiples of four, and the same two plaquettes per base as in section 1. For any chosen subset of m such bases, all 2m private direction-1 links are distinct and no spatial plaquette contains two: within each pair their separation has two nonzero transverse components, and between bases at least one coordinate differs by a multiple of four, up to offsets by at most one. Across the periodic seam the same local argument applies. Each chosen plaquette contains precisely its designated private link. Fix all other middle-slice links and both temporal neighbors. The exact conditional law is a product over all private links. Therefore for arbitrary nontrivial dimensions d_j, even if they grow with N, beta or j, the product of absolute normalized characters obeys

    E_nu[ product_(j=1)^m |chi_(d_j)(C_j)|/d_j | exterior]
          <= (1-delta_beta)^m <= exp(-m delta_beta).

The final conditioning is only on the middle-slice exterior; product independence was used BEFORE integrating out temporal neighbors, not after. This is a genuine multipoint estimate for gauge-invariant local scalar observables of the original vacuum, uniform in every fixed exterior, not a fictitious independent vacuum ansatz. A similar proof works for any placement satisfying the private-link criterion.

On the inherited logarithmic trajectory beta=O(log(1/a)), m of order (1+6 beta)^2 log(1/eta) suffices for the bound eta in (0,1). At any fixed positive physical volume there are O(a^-3) available bases, so the necessary m fits eventually for fixed eta. In fact using all available bases gives suppression at least exp[-c N^3/(1+6 beta)^2] with an explicit constant. No interpretation of this product as a single physical large Wilson loop, or as a product of commutators transported to a common base, is justified. Independent artificial centralization followed by convolution would have an analogous product multiplier bound, but independent conjugations of already parallel-transported holonomies cannot be inserted into a physical observable for free.

## 5. Natural worst-fibre scale and limitation

In the special identity frozen exterior and identity temporal neighbors, each private holonomy has central tilted density proportional to exp(H Re q), H=6 beta (inversion does not change it). For H>0, integration of the derivative of sin^3(theta) exp(H cos theta) on [0,pi] gives

    H E sin^2(theta)=3 E cos(theta)<=3.

The independent imaginary directions are uniform on S^2, so E t=(2/3)(E sin^2(theta))^2. The fundamental normalized character of the commutator is 1-2t. Hence its expected loss is <=12/H^2, showing that the order beta^-2 cannot in general be improved for all fixed-neighbor fibres and all representations by this direct local commutator convolution. This is a bound for one special frozen fibre, not a lower or upper asymptotic for the actual unconditional Wilson spectrum.

The uniform contraction and the many-witness estimate satisfy the nonabelian-versus-U(1) filter. However the contraction acts on an auxiliary Haar variable; the character product is a multiplication observable in the vacuum. Neither yields a uniform inequality comparing the physical Wilson transfer energy with a commutator-resampling energy on its own physical state space. A low-energy state reweighting by |f|^2 may destroy the conditional tilted law; the above product bound is for vacuum conditional expectation, not arbitrary normalized physical states. In particular even many ultraviolet commutator fluctuations need not imply infrared mass. Next acceptance target: construct an actual gauge-covariant resampling or transport operator on the Wilson vacuum Hilbert space, and bound its collective commutator Dirichlet form by physical transfer energy, with no exponential loss in beta or number of links. No BP, IR, SSC or continuum gate closure.

## 6. Prior art and controls

The SU(2) character formula, Schur averaging, Peter-Weyl, and Frobenius identity are classical; see Michael Magee and Doron Puder, Surface Words are Determined by Word Measures on Groups, Israel J. Math. 241 (2021), 749–774, arXiv:1902.04873 (abstract inspected, https://arxiv.org/abs/1902.04873). The exact single-link tilted Haar geometry and projection estimate were already proved in QM-9; related vMF conditional laws appear in the indexed preprint The exact threshold of the total-variation Dobrushin criterion for SU(2) lattice Yang-Mills theory in dimensions three and higher (arXiv:2611.02636). Candidate incremental material: two-center conditional bound, uniform absolute all-spin character contraction, and its actual Wilson vacuum multipoint extension. No exhaustive novelty audit, priority claim, or independent review.

Executed 121683 deterministic JS control cases in an isolated runtime: 12000 quaternion trace/angle identities, 65535 uniform character-bound samples, 44100 private-link packing and plaquette incidence checks, 48 scale/constant arithmetic checks. They do not sample the actual SU(2) vacuum, independently verify the analytic proof, or compute the Wilson physical spectrum. Companion qm48-test.mjs reproduces the controls. Full repository suite not run.
