# QM-17 — sharp separator angle for arbitrary endpoint tilts and a rare-bridge obstruction

Baseline 35b29a3a0f78fc69ebfc82fd46d1dcd2b54fe90b, 2026-12-10. Follow QM-16. Analyze an actual finite Wilson cylinder with periodic transverse slices, not an arbitrary cubical DLR boundary with fixed lateral links. Obtain a sharp projective-angle criterion for arbitrary positive product endpoint weights, an exact spectral-tail separation, and an explicit reversible rare-bridge control showing why stationary mixing alone does not establish a uniform conditioned-fibre angle. The needed non-Abelian low-energy estimate is NOT proved.

## 1. Actual cylindrical Wilson separator

Let a finite three-dimensional transverse periodic spatial lattice have N_e links, with side lengths at least four. The normal coordinate of the four-dimensional cylinder is an open time direction; fix its two endpoint spatial configurations, and integrate its temporal links. Let nu be product normalized Haar on a spatial slice and x,y its spatial configurations. In the QM normalization of beta the symmetric transfer kernel is

    T(x,y)=b(x)b(y) int prod_v dg_v exp(beta sum_e x_e dot (g.y)_e),
    b(x)=exp[(beta/2) sum_(spatial p) Re U_p(x)].

Indeed the temporal link variables in a single time layer implement the gauge transformation of the next slice; integrating them gives the gauge projection. Spatial action is split half to each adjacent step; the endpoint half weights are constants or are included in boundary factors. This is the ordinary physical transfer matrix, rather than an unprojected temporal-gauge kernel assumed to describe noninvariant states. The raw tensor-product kinetic kernel is positive semidefinite by its nonnegative SU(2) character coefficients, and commutes with the orthogonal Haar gauge projection. Multiplication by gauge-invariant b preserves positivity and symmetry. T is strictly pointwise positive and continuous on the compact slice space, with a simple positive top eigenfunction psi, ||psi||_nu=1, and eigenvalue lambda_0. Gauge invariance follows also from uniqueness. All statements are at finite lattice cutoff.

Set pi=psi^2 nu and use the reversible ground-state Markov kernel

    p_j(x,y)=T^j(x,y)/(lambda_0^j psi(x)psi(y)),  j>=1,

where T^j denotes the integral kernel of the power with respect to nu. Let P be the Markov operator on L2(pi); P is positive semidefinite and selfadjoint, and p_j is its kernel relative to pi. It annihilates the gauge-variant complement, and its nonzero spectrum is physical. It has a simple eigenvalue 1 (constants).

If a separator spans k temporal steps between slices x,y, the joint law of the two cut slices after integrating the separator and both exterior wings is exactly proportional to

    l(x) p_k(x,y) r(y) pi(dx) pi(dy),                    (1)

with nonnegative wing factors l,r. For a finite bridge with fixed endpoint slices x0,x1 and left/right lengths u,v>=1, these factors are p_u(x0,x),p_v(y,x1). Any full-wing observables, including temporal links inside their wings, are conditionally independent given their respective cut slices, across the cut, by the plaquette factorization. Therefore their maximal correlation equals that of the cut slices: the upper follows by replacing functions by conditional expectations on the cut slices, which decrease centered L2 norms; the reverse follows since cut-slice functions are wing observables. This equality is for a cylinder split with complete cut slices and no additional lateral constraints. It need not describe the QM-16 finite rectangular cube with fixed lateral boundary fields. A positive angle bound for the cylinder is not a solution to that cubical problem.

## 2. Sharp projective angle: use normalized Gram overlap, not absolute entry size

We record a useful exact characterization for any continuous, strictly positive symmetric positive-semidefinite kernel K on the same compact slice space. Assume it has the pointwise Gram property (which holds for K=p_(2s), s>=1, by the integral representation below). Define

    c_K = min_(x,y) K(x,y)/sqrt(K(x,x)K(y,y)) in (0,1].
    Delta(K)=sup_(x,x',y,y') log[K(x,y)K(x',y')/(K(x,y')K(x',y))].

The normalized kernel G(x,y)=K(x,y)/sqrt(K(x,x)K(y,y)) has diagonal 1 and entries in [c_K,1] by Cauchy-Schwarz for Gram vectors. Multiplicative row and column factors cancel from every cross ratio. All cross ratios are <=c_K^-2, and the pair attaining the minimum realizes c_K^-2 by taking its two diagonal entries in the numerator. Thus

    Delta(K)=-2 log c_K.                                (2)

For any nonnegative product weights on the two slices giving a nonzero normalizable law (1), maximal correlation rho satisfies

    rho <= tanh(Delta(K)/4) = (1-c_K)/(1+c_K).           (3)

Here is a self-contained verification of the known projective contraction estimate in the required L2 setting. For two conditional distributions of y given x and x', the likelihood ratio has essential maximum/minimum ratio <=exp(Delta). If a normalized density ratio has bounds m<=1<=M, convexity of |t-1| bounds total variation by (M-1)(1-m)/(M-m); optimizing over M/m<=exp(Delta) yields tanh(Delta/4). Consequently the conditional expectation from y-functions to x-functions contracts essential oscillation by at most d=tanh(Delta/4); the reverse conditional expectation has the same bound. The joint density relative to the product of its own two marginals is bounded at a fixed cutoff, since the continuous K has strictly positive minimum and finite maximum (product weights cancel from this comparison). Hence the conditional expectation operator is Hilbert-Schmidt, sends L2 to bounded functions, and its top nonconstant squared singular value rho^2 is an eigenvalue of the two-step conditional expectation, if nonzero. Its centered eigenfunction is bounded and nonconstant, so oscillation contraction twice gives rho^2<=d^2. The case rho=0 is immediate. Real functions suffice for this real operator. This establishes (3) without assuming a stationary distribution for the tilted law.

Moreover (3) is SHARP as a supremum over arbitrary product endpoint weights. Choose two points x0,x1 attaining c_K. In a discrete model put weights proportional to 1/sqrt(K(x_i,x_i)) on each of those two points on BOTH sides. The joint mass matrix after normalization is proportional to [[1,c_K],[c_K,1]], so rho=(1-c_K)/(1+c_K). On a compact continuous full-support reference measure, approximate the two point masses with weighted normalized restrictions to shrinking disjoint neighborhoods. Continuity of K gives convergence of the two-by-two aggregated law; correlations of the two indicator functions approach the same value. Weights can be made strictly positive by adding a vanishing full-support component. If c_K=1 then the kernel factors and rho=0 identically. Thus

    sup_(product tilts) rho = (1-c_K)/(1+c_K),
    inf_(product tilts) gap(two wing updates)=2c_K/(1+c_K).          (4)

The second equality refers to the abstract two-update setting of QM-15 with cut slices in the exclusive wings. It is not a claim that arbitrary positive product tilts are realizable by actual Wilson DLR boundary conditions. Those constitute a restricted family. In particular (4) supplies a sufficient worst-tilt bound for actual cylindrical boundaries and an exact diagnostic of methods insisting on arbitrary product weights, not a necessary bound for every physical box. The standard Birkhoff-Hopf coefficient is prior art; the Gram reduction is an elementary identity.

For k=2s, the normalized kernel is literally an overlap of normalized half-cylinder vectors:

    p_(2s)(x,y)=<p_s(x,.),p_s(y,.)>_pi,
    G(x,y)=<u_s(x),u_s(y)>_pi,
    u_s(x)=p_s(x,.)/sqrt(p_(2s)(x,x)).

Thus c_K is the minimum overlap over pairs of boundary configurations, and is equal to 1-1/2 sup ||u_s(x)-u_s(y)||^2. The normalization removes pure boundary row/column self-energies. Equation (4) precisely identifies the strongest possible conclusion from a uniform worst-boundary overlap estimate without needing to bound each absolute unnormalized partition function.

For comparison, the one-step Wilson kernel after removing the b-factors is between exp(-beta N_e) and exp(beta N_e), so Delta(T)<=4 beta N_e. The classical Birkhoff-Hopf theorem and composition imply tanh(Delta(T^k)/4)<=tanh(beta N_e)^k, yielding an explicit finite-cutoff upper for rho under arbitrary product tilts. But at fixed transverse physical volume N_e grows as a^-3, k grows as a^-1 and for logarithmically growing positive beta this upper tends to one. It gives no useful continuum gap. A direct one-step minorization is therefore not the required collective estimate.

## 3. Exact spectral separation of the half-slab vectors

Let E_*>0 be a physical energy threshold, a>0 the lattice spacing, and tau=exp(-a E_*). Let Q be the spectral projection of P onto [0,tau] (include zero). For s,r>=1, write k=2s+r. The Markov semigroup identity yields

    p_k(x,y)=1+L_k(x,y)+R_k(x,y),
    L_k(x,y)=< (I-Q-P_0)p_s(x,.), P^r (I-Q-P_0)p_s(y,.) >,
    R_k(x,y)=<Q p_s(x,.), P^r Q p_s(y,.) >,

where P_0 is the constant projection. The nonconstant low spectral band in L_k is strictly above tau, with no assumption that it is empty. This is a finite-rank band at fixed cutoff. Define D_s(x)=||Q p_s(x,.)||_pi^2. The elementary spectral inequality ||P^r Q||<=tau^r gives

    |R_k(x,y)| <= exp(-a E_* r) sqrt(D_s(x)D_s(y)).       (5)

The diagonal budgets satisfy the exact trace identity

    int D_s(x) pi(dx) = Tr(Q P^(2s)) = sum_(lambda_j<=tau) lambda_j^(2s).

Zero modes contribute zero. This follows by the Hilbert-Schmidt kernel identity or the spectral expansion; p_s is bounded at each finite cutoff, so all terms are finite. A high-band diagonal trace bound gives stationary rarity of large D_s by Markov's inequality, but NOT rarity under arbitrary boundary tilts or a witness conditional update. In particular, if on a designated set D_s<=D, the high-band remainder is <=exp(-a E_* r)D there. The low-band term and the denominator of the normalized Gram overlap still have to be controlled. No uniform trace or low-band estimate at physical s,r, or transfer of the stationary rarity to the actual good-fibre condition of QM-16, is proved. Do not equate this spectral separation with mass generation.

## 4. Exact rare-bridge counterexample to stationary-gap substitution

Even for strictly positive reversible positive-semidefinite transfer matrices, a uniform stationary gap does not by itself control the conditioned separator angle in a changing family. Here is a two-state example. Fix q=1/2 and n>=1, z=q^n, p=z^6. Let the stationary probability of a rare state R be p and of state C be 1-p. On the two states set

    P=q I+(1-q) Pi,    Pi(i,j)=pi_j.

This chain is strictly positive, reversible, with eigenvalues 1,q and stationary spectral gap 1-q=1/2 for all n. The stationary maximal correlation across n steps is z->0. Condition the path at both times 0 and 3n to R, and observe states at times n and 2n. The two observed cut slices have the same probability alpha of C, by symmetry. Direct use of P^m=q^m I+(1-q^m) Pi gives

    Z=P^(3n)(R,R)=z^3+(1-z^3)p,
    alpha=(1-z)(1-z^2)(1-p)p/Z,
    J=Pr(C,C | endpoints)=(1-z)^2(1-p)p[1-p+zp]/Z,
    J/alpha=[1-p(1-z)]/(1+z).

Since the slice state is binary, its centered space is one dimensional, and the maximal correlation is precisely the nonnegative correlation of its C indicators:

    rho_bridge=(J-alpha^2)/(alpha(1-alpha)).
    1-rho_bridge=[z+p(1-z)]/[(1+z)(1-alpha)] <= 2z.        (6)

Indeed alpha<=p/z^3=z^3 and z<=1/2 imply (1+z)(1-alpha)>=1, while p=z^6<=z. Hence the bridge correlation tends to ONE, despite the stationary correlation tending to ZERO. The two-update gap of the observed pair tends to zero. The exceptional C excursion has vanishing conditional probability alpha, but normalizing its indicator captures the strong correlation. No fixed nonzero-probability observable restriction was imposed in the definition of maximal correlation. The positive bridge law is exactly of the product tilt form (1), with actual endpoint weights P^n(R,x)/pi(x) and P^n(y,R)/pi(R), up to constants. This is a finite Markov control, NOT a Wilson gauge example and NOT a disproof of the physical Yang-Mills gap. It invalidates the general inference from a uniform stationary spectral gap alone to worst conditioned-boundary block mixing. In particular it would be circular and additionally insufficient to use only an assumed vacuum mass gap as the input for QM-16.

## 5. Decision, provenance, diagnostics

The current contribution is a sharp arbitrary-product-tilt separator criterion specialized to the actual periodic-transverse Wilson transfer, an explicit high/low spectral tail decomposition, and an exact rare-bridge control. The transfer construction is established (M. Luescher, CMP 54 (1977), DOI 10.1007/BF01614090, abstract inspected; Osterwalder-Seiler, Ann. Phys. 110 (1978), DOI 10.1016/0003-4916(78)90039-8, abstract inspected). Positive kernel contraction is established (P. J. Bushell, On the Projective Contraction Ratio for Positive Linear Mappings, DOI 10.1112/jlms/s2-6.2.256, bibliographic record; S. N. Cohen and E. Fausti, Hyperbolic contractivity and the Hilbert metric on probability measures, arXiv:2309.02413, abstract). The two-projection formula and spectral Cauchy-Schwarz are standard. Prior-art search is preliminary: no priority claim for the Gram identity, sharp product-tilt consequence, or rare-bridge example, and no independent proof review. The rare-bridge comparison is useful for identifying a missing hypothesis, not a new non-Abelian mass mechanism.

Actually executed qm17-test.py with Python/NumPy in the working container: 428/428 PASS, comprising 60 Gram-diameter identities, 180 angle bounds under random product tilts, 60 sharp two-point tilt checks, 120 spectral-tail bounds in finite reversible PSD models, and 8 exact rational rare-bridge calculations. At n=16 stationary correlation is 1.52587890625e-5 and bridge correlation is approximately 0.99998474144. The printed float values at n=64,128 round to 1; rational arithmetic still distinguishes them. The script tests finite controls, not actual Wilson ensembles or a continuum theorem. Full repo suite not run.

Next research acceptance condition: derive a bound on normalized half-slab overlaps (or an averaged energy-weighted substitute) for genuine Wilson endpoint fields, uniform at logarithmic tuning and fixed physical thickness, with a separate comparison to the fixed-side cubical geometry. Specifically, obtain an independent low-energy or collective gauge-invariant contraction bound and a probabilistic control of diagonal budgets under actual boundary updates; do not assume the target mass gap. If no such mechanism is found, the cylinder projective route remains conditional. QM-8/QM-16 good-fibre gaps, BP, IR, SSC and historical continuum gates remain open.
