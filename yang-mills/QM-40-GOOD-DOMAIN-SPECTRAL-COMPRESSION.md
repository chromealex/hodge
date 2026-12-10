# QM-40 — good-domain compression preserves the physical spectrum

Baseline 8f3c8a53632582e02f3b13222803df15b4bebed8, 2026-12-10. Follow QM-39. The actual physical Wilson transfer on a finite periodic spatial N^3 torus (N a power of two >=4) is reduced to its compression to a simultaneous good-line domain with explicit spectral and bounded-physical-time errors. This is a quantitative reduction, not a proof of coercivity on the domain or a continuum gate closure.

## 1. Good-domain definition and compression

Use the positive injective compact physical contraction P=T/lambda0=exp(-a H_a) from QM-39. Choose u>0 and s=(2 C_beta+u)/beta. Let Q be the multiplication projection on the union of the 6N^2 bad spatial line events using the actual paired-plaquette defect D, as in QM-39. Set G=I-Q and d=min(1,6N^2 exp(-Nu)). If a threshold is above the maximal defect, the corresponding event is empty. QM-39 proves ||QPQ||<=d. The good-domain transfer B=GPG acts on ran G; regard it also as a zero-extended operator on the full physical space. This is a killed transfer, not the transfer of a theory with independently renormalized local couplings. The good domain has nonempty interior by continuity at the identity configuration and s>0; it supports infinitely many physical functions, e.g. functions of a winding trace varying near the identity. B is strictly positive as a quadratic form on ran G by injectivity of P. Its integral kernel is strictly positive on that domain, since the finite-volume Wilson temporal kernel and spatial weights are strictly positive. Positivity improvement gives a simple top eigenvalue for both P and B (the standard compact positive-kernel Perron argument). No lower bound on their separation from the second eigenvalue is assumed.

Write A=P^(1/2) G P^(1/2), R=P^(1/2) Q P^(1/2). Then P=A+R, 0<=R<=d I because ||R||=||QPQ||, and A and B have identical positive eigenvalues including multiplicities: they are X*X and XX* for X=G P^(1/2). Hence by compact positive min-max, with eigenvalues numbered starting at 0 and zero padding if necessary,

    0 <= lambda_j(P)-mu_j(B) <= d     for every j>=0,
    1-d <= mu_0 <= 1.

This avoids the O(sqrt(d)) error of a direct block-norm comparison. The top normalization is not silently discarded.

## 2. Physical energies, gap, and counting functions

Put E_j=-log(lambda_j)/a and E_j^G=-log(mu_j/mu_0)/a. For E_j<=Lambda and d exp(a Lambda)<1,

    log(1-d)/a <= E_j^G-E_j <= -log(1-d exp(a Lambda))/a.

Indeed mu_j>=lambda_j-d, mu_j<=lambda_j, and mu_0 in [1-d,1]. Consequently all eigenvalues of bounded physical energy, with multiplicity, have errors O(d/a) when a Lambda is bounded and d tends to zero. Conversely any mu_j/mu_0>=exp(-a Lambda) implies lambda_j>=(1-d) exp(-a Lambda), hence E_j<=Lambda-log(1-d)/a. These two inclusions give counting-function sandwiches at shifted energy thresholds; no equality of counts exactly at a spectral boundary is claimed.

The dimensionless gap g=1-lambda_1 and normalized good gap g_G=1-mu_1/mu_0 obey

    |g-g_G| <= d.

Proof: lambda_1 lies in [mu_1,mu_1+d] and mu_1/mu_0-mu_1 lies in [0,1-mu_0] subset [0,d]. Thus a good-domain lower g_G>=c a for some c>0 independent of cutoff and the intended volumes implies a physical mass lower liminf (-log(lambda_1)/a)>=c whenever d=o(a). Conversely the original dimensionless gap and the good gap differ by o(a). This is a genuine spectral equivalence, not an estimate of g_G.

For N~W/a at fixed W>0 along allowed powers of two, d/a^k ->0 for every fixed k. The same holds for any volume sequence with N>=W_min/a eventually. Volume and continuum existence/reconstruction are separate questions; no exchange of these limits is needed in the finite-volume estimate.

## 3. Bounded physical-time dynamics with good endpoints

For integers n>=1,

    G P^n G = X P^(n-1) X*,
    B^n = X A^(n-1) X*.

Since P and A are contractions, telescoping gives ||P^k-A^k||<=k d, and ||X||<=1, hence

    ||G P^n G-B^n|| <= (n-1)d.

For d<1, ||(B/mu_0)^n-B^n||=1-mu_0^n<=n d. Thus

    ||G P^n G-(B/mu_0)^n|| <= (2n-1)d.

Here the normalized B power acts on ran G, zero-extended for n>=1. At n=floor(t/a)>=1 and t bounded this error vanishes faster than any power under the preceding scaling. No commutation of G and P, no stochastic independence, and no operator monotonicity of powers are used. This is a good-endpoint comparison; no unconditional equality of all correlation functions or continuum fields is claimed.

## 4. Symmetry and remaining coercivity problem

The simultaneous good domain defined via D is invariant under gauge transformations, spatial translations, cubic rotations/reflections and global Z2 electric center transformations (flip links crossing a fixed spatial dual plane). Every spatial plaquette contains an even number of flipped links; its real trace is unchanged. The temporal convolution is invariant under simultaneous flips of corresponding links in both slices, and gauge averaging commutes with the flips. Thus G,P commute with these center symmetries; the comparison in section 1 holds separately on every center-character sector, with the original global vacuum normalization. Do not separately normalize charged sectors to unit top eigenvalue: that would erase their energy cost. No charged/neutral gap follows from symmetry.

The missing coercivity inequality can now be formulated purely on the good domain:

    <f,(mu_0 I-B) f> >= c a mu_0 ||f||^2,
    f in ran G, f orthogonal to the normalized top eigenvector of B.

This is exactly the required lower bound g_G>=c a. It must be proved with cutoff and volume control; the spectral reduction is not a proof of it.

An explicit classical obstruction to a purely deterministic local-curvature argument remains even inside the good domain. On a periodic N^3 lattice set U_i(x)=exp(theta_i J/N), J a fixed unit imaginary quaternion. Every spatial plaquette is I because the three links commute, and D=0 and r=2 for every ordered pair and every site. Yet the gauge-invariant winding trace is cos(theta_i), varying continuously with theta_i. Even the center-even observable cos(2 theta_i)=2 cos(theta_i)^2-1 varies. A static extension with temporal links I also has zero temporal plaquette action. Consequently no deterministic estimate of a nonconstant winding observable relative to a single value by the sum of local plaquette defects can hold on the good domain, even in the neutral center sector. These are gauge-inequivalent flat holonomies, not a proof of a quantum low-energy excitation: the flat set has Haar measure zero, and fluctuations and kinetic energy can lift such classical directions. No claim that these produce gapless states.

A separate abstract obstruction is the finite positive contraction diag(1,exp(-a^2),d) with G onto the first two coordinates. It obeys ||QPQ||=d for arbitrarily small d but its first positive energy is a. This only rules out inference of a gap from the compression bound alone, not a gap for Wilson theory.

Next acceptance target: control the actual good-domain normalized kernel on the vacuum-orthogonal physical sector, including the neutral winding directions (or rigorously show they decouple from the infinite-volume local sector). A uniform Poincare/conductance bound or another physical-transfer coercivity argument is required; no BP, IR, SSC or historical continuum gate closure.

## 5. Prior art and checks

The equality of positive spectra of X*X and XX*, compact min-max, telescoping and classical flat torus holonomies are standard. Preliminary search inspected the displayed min-max statements in Robert Froese's compact operator lecture notes (https://personal.math.ubc.ca/~rfroese/math512/compact.pdf, Theorem 1.10 search excerpt) and standard lattice holonomy definitions in Loops, Knots, Gauge Theories and Quantum Gravity, section 6.3 (Cambridge excerpt). No full literature audit. Candidate incremental result is the application of the O(d) spectral comparison to the explicit QM-39 physical Wilson compression, including physical-time, normalization and center-sector bookkeeping. No originality or independent review claim.

Executed 28339 deterministic JS controls in an isolated runtime: 21618 spectral/gap/energy comparisons on explicit 2x2 and 3x3 contractions, 4242 power comparisons, 2475 quaternion holonomy and flatness checks, 4 abstract obstruction checks. Companion qm40-test.mjs reproduces them. Tests do not establish the analytic Wilson inequalities, no full repository suite, no continuum or Monte Carlo run.
