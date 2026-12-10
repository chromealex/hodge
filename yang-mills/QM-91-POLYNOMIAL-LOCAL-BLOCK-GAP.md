# QM-91 — Polynomial local Wilson gap and two-link anchor refresh

Baseline c2ed24b8371267da25946500858d17f927638e91 (QM-90).
Result: replace the exponential conditional comparison loss by a polynomial lower bound of order beta^-4 for good anchors, and remove anchor degeneracy in a two-physical-link conditional block by an exact heatbath refresh. Uniform in the exterior and volume. No inherited defect moment is needed. This is a local auxiliary Markov gap, not the physical transfer gap.

## 1. A uniform local proposal density

Use the isotropized isolated commutator of QM-90: independent Haar h,k,l, q=a^-1 h a h^-1, c=k q k^-1 q^-1, z=l c l^-1. Let r=|Im a|. For r>0 the variable t in Re q=1-r^2(1-t) is uniform on [-1,1]. On t in [0,1/2], an event of probability 1/4, s^2=|Im q|^2>=r^2/2 (since Re q is nonnegative and at most 1-r^2/2). Conditional on q, Re c is uniform on [1-2s^2,1]. The independent conjugation by l gives uniform angular direction at each noncentral scalar value. Relative to Haar SU(2) with scalar density (2/pi)sqrt(1-y^2), the conditional multiplier density is pi/(4s^2 sqrt(1-y^2)) on that interval. Hence for 0<delta<=min(1,r), on the geodesic ball B_delta about identity (angle theta<=delta), y=cos theta satisfies 1-y<=delta^2/2<=2s^2. Also sqrt(1-y^2)=sin theta<=delta, and s^2<=1. Integrating just the t event yields the measure domination
    nu_a(dz) >= [pi/(16 delta)] 1_{B_delta}(z) dg.       (1)
Endpoint singularities are harmless, and the inequality is between measures. This is an all-angle local density bound for the actual randomized word, not a Gaussian approximation. nu_a is central and symmetric as in QM-90.

## 2. Uniform differential Poincare inequality for the conditional Wilson tilt

Let rho(b) dg be the single-link conditional law with rho proportional to exp(beta dot(b,A)), |A|<=6. A rotation of the round unit S^3 puts the density in the form exp(kappa cos theta) with kappa=beta |A|>=0 and theta in [0,pi]; normalized Haar is round volume. The radial probability p(theta) dtheta is proportional to sin^2(theta) exp(kappa cos theta), and the independent angular law is uniform on the unit S^2. The radial density is unimodal: its logarithmic derivative is 2 cot theta-kappa sin theta, negative above pi/2; below pi/2 the sign changes once, from positive to negative, because 2 cos theta decreases and kappa sin^2 theta increases. Include kappa=0 with mode pi/2.

For any smooth scalar function v on [0,pi] and mode m, Cauchy-Schwarz gives |v(t)-v(m)|^2 <= |t-m| integral_{between m,t} |v'(s)|^2 ds. On the right side of m use p(t)<=p(s) for t>=s>=m, and on the left use p(t)<=p(s) for t<=s<=m. Integrating and reversing the integrals on each side gives
    Var_p(v) <= integral |v-v(m)|^2 p <= (pi^2/2) integral |v'|^2 p.
For the angular part use the standard uniform unit S^2 Poincare inequality (first nonzero Laplace eigenvalue 2). Decompose variance into mean angular variance plus radial variance of the angular average. The derivative of the angular average is controlled by Jensen; the spherical metric is dtheta^2+sin^2(theta) dOmega^2, so the angular gradient squared on S^2 is at most the corresponding tangential gradient squared on S^3. Thus
    Var_rho(f) <= Cp integral |grad f|^2 rho dg,
    Cp=pi^2/2,                                          (2)
uniformly in kappa and the staple axis. Smooth approximation extends the statement to the appropriate Sobolev space. This elementary nonsharp bound does not require convexity of the potential everywhere.

## 3. From local differences to a polynomial Metropolis gap

Fix a noncentral anchor and let K_a be the single target-link Metropolis kernel for the symmetric proposal nu_a. Use the round bi-invariant metric on SU(2). For 0<delta<=min(1,r) with kappa delta<=1, the ratio of target densities at b and bz for z in B_delta is at least exp(-1) in either direction, since the log tilt has Lipschitz constant kappa. Define
    I_delta(f)=integral rho(b) dg(b) integral_{B_delta} (f(bz)-f(b))^2 dg(z).
The reversible Metropolis Dirichlet form E_a=1/2 integral min(rho(b),rho(bz)) (difference)^2 dg(b) nu_a(dz), together with (1), gives
    E_a(f,f) >= pi/(32 exp(1) delta) I_delta(f).         (3)

Define the normalized radial bump eta_delta(z)=Z_delta^-1 (1-(theta(z)/delta)^2)_+^2, with support B_delta, and smoothed g(b)=integral eta_delta(b^-1 y) f(y) dg(y). The notation x_+ means max(x,0). For theta<=delta/2 the unnormalized bump is >=9/16 and Haar radial density (2/pi)sin^2 theta >=(8/pi^3)theta^2 since delta<=1. Integrating proves Z_delta>=3 delta^3/(16 pi^3). Hence with B=16 pi^3/3,
    ||eta_delta||_infinity <= B delta^-3,
    ||grad eta_delta||_infinity <=4 B delta^-4.
The Haar volume of the support is <=2 delta^3/(3 pi) from sin theta<=theta. Consequently
    integral |grad eta_delta|^2 dg <= D delta^-5,
    D=32 B^2/(3 pi).
The kernel is continuously differentiable, including at the support boundary and at identity. Jensen gives integral (f-g)^2 rho <= B delta^-3 I_delta(f). For the gradient, differentiate the kernel in b, using invariance of the round metric and the fact that its integral is one. Subtract f(b) inside the differentiated integral and apply vector Cauchy-Schwarz on the support. This gives
    integral |grad g|^2 rho <= D delta^-5 I_delta(f).
All these comparisons are initially for smooth f; for each fixed finite beta, rho is bounded above and below by positive constants, so approximation in L2 extends the final bounded-kernel Dirichlet inequality to all L2 functions.

By Var(f)<=2 integral(f-g)^2 rho+2 Var(g), and (2)-(3),
    Var_rho(f) <= (2 B+2 Cp D) delta^-5 I_delta(f),
    gap_Poincare(K_a) >= c_* delta^4,
    c_*=pi/[32 exp(1)(2 B+2 Cp D)].                    (4)
No global exp(-12 beta) factor occurs. This estimate is deliberately conservative; the exponent four results from the local density and smoothing bounds and is not claimed optimal. It does not assert an absolute gap for a possibly nonlazy Metropolis kernel.

For beta>=1 take epsilon0 as in the small-ball estimate of QM-90 and choose delta=epsilon0/(1+6 beta). On the good-anchor event r>=epsilon0/sqrt(beta), delta<=r and kappa delta<=1. Thus (4) gives the uniform good-anchor gap
    gamma_beta=c_* epsilon0^4/(1+6 beta)^4.              (5)

## 4. Remove the bad-anchor degeneracy with a genuine conditional block

On the ordinary periodic 4D lattice of side N>=4, fix the target positive link j=(x,mu). Use the local witness of QM-90 with anchor plaquette p in two different directions d,e neither equal to mu, at x. Let i be the d-directed edge of p based at x+hat e (opposite the d-edge at x). Then i and j are perpendicular, have disjoint endpoints, and no plaquette contains both: perpendicular edges of a plaquette share a corner. These statements hold on the stated torus. Fix all links except i,j, retaining arbitrary exterior, and write their original physical variables as u,b. Since no Wilson plaquette contains both, their conditional density is exactly the product rho_i(u) rho_j(b), each a six-staple tilt with |A|<=6. The anchor holonomy a(u), which uses i but not j, is a Haar-isometric image of u (possibly inverse, left and right translations), and its trace does not depend on b. The completed target proposal from QM-90 has central multiplier law determined solely by |Im a(u)|, so it remains symmetric in b and leaves u fixed. This description uses physical link coordinates, not a chart in which updating i would artificially change b.

Let Q be exact conditional heatbath of i, and K the conditional Metropolis update of j given u. Q is the orthogonal projection onto functions of b in the conditional product law; K is self-adjoint and stationary there. The block kernel L=Q K Q is self-adjoint and stationary. It is implemented by refreshing i, proposing the isolated commutator on j with the new anchor, then refreshing i again. The heatbath is an additional primitive move, not itself claimed to be a word in the original chart conjugations. Each refresh uses its exact one-link conditional law, available independently of b in this block. On the functions of b, L acts as the averaged operator Kbar=integral K_a rho_i du, while it annihilates the orthogonal complement of ran Q.

The small-ball estimate (5) of QM-90 gives probability at least 1/2 for the good anchor, uniformly over the exterior: its proof uses only the single-link density bound and Haar translations, not the joint plaquette moment. By (5) here and nonnegativity of every conditional Dirichlet form,
    <v,(I-Kbar)v>_(rho_j) >= (gamma_beta/2) Var_(rho_j)(v).
For arbitrary block observable F with mean zero decompose F=QF+(I-Q)F. The two components are orthogonal; L vanishes on the latter and restricts to Kbar on the former. Hence exactly
    <F,(I-L)F> >= ||(I-Q)F||^2+(gamma_beta/2)||QF||^2
               >= min(1,gamma_beta/2) Var_block(F).
Since gamma_beta<=1 this proves the conditional block Poincare gap
    gap(L | exterior) >= c_* epsilon0^4/[2 (1+6 beta)^4].  (6)
The lower bound holds for every fixed exterior, every target and beta>=1. There is no small exceptional exterior set and no exponential density-comparison loss. The gap here is for the refresh-commutator-refresh block operator, not for individual primitive chart moves accepted separately. Exact anchor heatbath also changes radial values; the new bound is not a pure-swap non-Abelian gap for both coordinates.

## 5. What follows, and what does not

The block Dirichlet form controls the conditional variance of the two links by a polynomial factor uniformly. In the actual finite-volume Wilson law one may integrate this inequality over the exterior and sum such blocks. To obtain a volume-uniform global gap one would additionally need a global approximate tensorization or other collective estimate bounding total variance by the sum of local block conditional variances. It does not follow from the local product conditional law, because different blocks interact through their exteriors. Even a global gap of these auxiliary Euclidean link updates would not identify the physical transfer spectrum without a separate argument. The use of a heatbath in the block and the freedom to choose other small-step proposals mean the block result is not a unique signature of confinement. For the specific commutator target update the U(1) multiplier is identically one and the b-coordinate does not mix, but this algebraic distinction is not a massless Abelian control for the physical infrared problem.

Next target: assess whether summing these block forms supplies a new independently justified variance factorization on gauge-invariant coarse fields, rather than relabeling the standard heatbath problem. In particular establish or refute a uniform collective comparison under an explicit massless control before making a physical claim. No BP, IR, SSC or continuum gate closed.

Prior art: the single-link tilt is the classical von Mises-Fisher density on a sphere, e.g. Said et al., Approximation of Densities on Riemannian Manifolds, Entropy 21 (2019), 43, https://www.mdpi.com/1099-4300/21/1/43 (section describing the vMF distribution inspected). Spherical Poincare inequalities, convolution smoothing, Metropolis Dirichlet comparison, and heatbath projections are standard. Candidate incremental contribution: the explicit local Haar density of the QM-90 commutator, the polynomial conditional comparison (4) using the uniform tilt estimate, and its nondegenerate local two-link realization (6). No exhaustive literature audit, priority claim, or independent correctness review.

Tests: qm91-test.mjs, 103683 deterministic auxiliary checks PASS in isolated JS runtime; maximum scaled algebraic residual 2.220e-16. Includes radial bump quadrature and constants at several beta, commutator radial support/density inequalities, exhaustive link-pair plaquette separation on N=4,5,8, and finite product-law QKQ energy identities. The analytic Poincare and smoothing estimates are not inferred from these tests. No Wilson Gibbs simulation, measured spectral gap, or full repository suite. Reproduce: node yang-mills/qm91-test.mjs.

Changed files: this proof/handoff, qm91-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append.
