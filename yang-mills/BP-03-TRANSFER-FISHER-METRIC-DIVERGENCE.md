# BP-03 — elliptic transfer covariance metric and optimal weighted divergence inverse

Baseline 6563efbb6b0e0aaa6ceff2ca88b91c206ca5f3e5, 2026-12-09. Follow BP-03-TRANSFER-WEAK-GRADIENT-BOUND.md. Construct the exact score-covariance metric on the actual Wilson stationary slice, prove a volume-independent pointwise positive lower bound and a stronger lower on directions with small temporal defects. Use this metric to construct the optimal weighted divergence inverse at fixed cutoff. Its required uniform physical-scale cost is NOT established. No continuum gate or mass gap.

## 1. Conditional covariance of the actual transfer

Use the finite stationary raw temporal-gauge lift of the Wilson pair and triple from the preceding notes, spatial periods at least four, beta>0. The configuration manifold M is the product of unit quaternion spheres, with product Riemannian metric. The vacuum measure pi=psi^2 Haar is smooth strictly positive at finite cutoff; P is the physical ground-state Markov transfer when restricted to invariant functions. Let
    S_u(x,Y)=beta sum_e u_e dot Y_e,     u in T_x M,
    C_beta(x)[u,u]=Var(S_u(x,Y)|X=x).
The real symmetric covariance form defines an endomorphism of T_x M by the product metric. It is smooth, positive semidefinite and equivariant under the simultaneous spatial gauge group, as follows directly from the actual smooth positive stationary pair kernel. Complex directions are treated by Hermitian extension. We do not assume any uniform estimate of the ground-state density.

## 2. Uniform ambient covariance lower for one tilted Haar quaternion

For a tilt exp(F dot q)/Z(H) on the unit S^3, H=|F|, rotational invariance about m=F/H (H>0) gives two covariance eigenvalues: radial Var_H(t) for t=m dot q, and tangential E_H(1-t^2)/3. By integration by parts in the scalar density exp(H t) sqrt(1-t^2), the latter equals E_H(t)/H. At H=0 the covariance is I/4.

We claim for every H>=0 that
    Cov_H(q) >= [1/(30000 (1+H)^2)] I_4.                 (1)
For 0<=H<=1 the tilt density relative to Haar is >=exp(-2), so the minimizing-constant formula for variance yields Cov_H>=exp(-2) I_4/4. For H>=1 use the scalar change z=H(1-t). The density on [0,2H] is proportional to exp(-z) sqrt(z(2-z/H)), with normalizer <=sqrt(2) Gamma(3/2)<2. On [1/8,1/4] the unnormalized density is at least 1/9, and on [3/4,1] it is at least 1/6. Consequently the probabilities of these intervals are at least 1/150 and 1/50 respectively. Their separation is at least 1/2. Using independent copies yields Var(z)>=1/30000, hence Var(t)>=1/(30000 H^2). This radial estimate is the scalar bound of PROOF-220.md section 2, reused here rather than claimed as new.

For the tangential eigenvalue, r(H)=E_H t is increasing because r'(H)=Var_H(t), r(0)=0. Integrating the H<=1 lower gives r(1)>=exp(-2)/4. Thus r(H)/H>=exp(-2)/(4H) for H>=1, which implies (1). The bound is intentionally loose. It holds for arbitrary orientations, not just for small fluctuations about the identity.

## 3. Actual collective pointwise covariance lower

Color the spatial positive links into at most thirteen classes I_c, no two links of a class sharing a spatial plaquette (conflict degree at most twelve). For fixed X=x, reveal the later neighbor Z of Y and all Y links outside I_c. Conditional on these data and X, the Y_e for e in I_c are independent tilted Haar with field magnitudes <=6 beta (four spatial and two temporal terms), as in BP-03-COLLECTIVE-CONDITIONAL-SCORE-HIERARCHY.md. The other contributions to S_u are constants on this conditional fiber. For any deterministic tangent u at x, total variance and (1) imply
    C_beta(x)[u,u] >= [beta^2/(30000(1+6 beta)^2)]
                              sum_(e in I_c) |u_e|^2
for EACH c. Averaging the class bounds yields
    C_beta(x) >= kappa_beta I,
    kappa_beta=beta^2/(390000(1+6 beta)^2).              (2)
The conditional arguments hold almost everywhere; smoothness and full support of pi extend the bound to all x. There is no volume-dependent lower bound on the prior in (2). For beta>=1, kappa_beta>=1/19110000. No upper covariance bound independent of volume is inferred.

There is a stronger defect-dependent lower. Write
    d_e(x)=1-x_e dot E[Y_e|X=x].
On the conditional fiber of a class, let the corresponding link conditional defect be d_e^G=1-x_e dot E[Y_e|G]. If d_e^G<=1/4, then H>0, r(H)>=3/4 and x_e dot m>=3/4. Since u_e is tangent at x_e, |m dot u_e|^2<= (1-(x_e dot m)^2)|u_e|^2 <=(1/2)|u_e|^2. The perpendicular part of u_e has squared length >=|u_e|^2/2. Its conditional variance is therefore at least (3/4)/(6 beta) times |u_e|^2/2, i.e. |u_e|^2/(16 beta). Markov's inequality and the tower property give Pr(d_e^G<=1/4|X=x)>=(1-4d_e(x))_+. Repeating conditional variance on a color class and averaging the class bounds proves
    C_beta(x)[u,u] >= (beta/208)
                         sum_e (1-4d_e(x))_+ |u_e|^2.   (3)
This is a pointwise weighted lower, stronger than (2) in sufficiently aligned directions. It does NOT control arbitrary tangent fields concentrated on exceptional configurations. For comparison each diagonal block has trace at most 2 beta^2 d_e(x): the tangent component of Y_e at x_e has squared norm 1-(x_e dot Y_e)^2<=2(1-x_e dot Y_e), and subtracting the conditional mean can only reduce the trace. The inherited stationary temporal defect estimate from BP-03-NATURAL-SCALE-MASK-CONCENTRATION.md implies E_pi d_e=O(1/beta) along its bounded entropy-parameter regime. This makes the averaged diagonal upper and the deterministic-component version of (3) of order beta there; it does not bound the full collective covariance operator from above, because off-diagonal correlations may accumulate.

## 4. Strong gradient inequality in the adaptive metric

Differentiate the actual P as in the preceding note:
    d(Pf)(x)[u]=Cov(f(Y),S_u(x,Y)|X=x).
For complex f use the Hermitian covariance pairing. By conditional Cauchy-Schwarz, and taking the supremum over tangent directions (or selecting u=C_beta^(-1) grad Pf with the appropriate conjugation), obtain
    |grad Pf(x)|_(C_beta^(-1))^2 <= Var(f(Y)|X=x).
The inverse exists by (2). The bound extends from real to complex functions by adding real and imaginary parts. Thus the closed weighted diffusion form
    E_C(g)=integral <grad g,C_beta^(-1) grad g> d pi
satisfies the actual all-function comparison
    E_C(Pf) <= ||f||_pi^2-||Pf||_pi^2.                 (4)
At every finite cutoff the coefficient tensor is smooth and strictly elliptic: besides (2), a finite upper follows from bounded S_u on the compact product. No volume-uniform upper ellipticity constant is asserted. For every physical f in the spectral band P>=tau>0, invert P on that band to obtain
    E_C(f) <= (tau^(-2)-1)||f||^2.                    (5)
For H_a=-log P/a<=E this is at most (exp(2aE)-1)||f||^2. Unlike the preceding weak gradient estimate this controls a strong gradient norm, but the metric is itself interaction-dependent. In particular (2) bounds the inverse metric ABOVE rather than below. It would be a sign error to conclude from (4) and (2) an ordinary L2 gradient upper uniform in volume.

## 5. Exact optimal divergence inverse and cost

Let L_C=-div_pi(C_beta^(-1) grad) be the positive selfadjoint diffusion operator associated with E_C. At fixed cutoff this is the usual smooth weighted elliptic operator on a compact connected manifold, with compact resolvent and constants as its kernel. The coefficient tensor and pi are gauge equivariant, so the operator and its resolvent preserve invariant functions. Let lambda_C>0 be its first nonzero eigenvalue RESTRICTED to the physical invariant subspace. This number is finite-cutoff only.

For a centered smooth physical g solve L_C phi=g with centered phi and set
    u=-C_beta^(-1) grad phi.
Then div_pi u=g, with u a smooth equivariant vector field, and
    integral C_beta[u,u] d pi = <g,L_C^(-1)g>_pi.   (6)
The construction extends to L2 data in the weak sense. It is the exact minimum of this quadratic cost over vector fields with the prescribed weighted divergence, including non-equivariant competitors. Indeed the difference w between any competitor and this u has div_pi w=0. Its cross term with u in the covariance metric is -<grad phi,w>_pi=0 by integration by parts, proving the minimizing property. The best common right-inverse cost in this metric on centered physical functions is exactly 1/lambda_C, by the spectral theorem. This uses the actual covariance, which is at most the B_beta upper bound of the preceding note; it does NOT give the same cost for B_beta.

Equation (4), together with E_C(g)>=lambda_C Var_pi(g) on the physical space, yields
    ||P||_centered <= (1+lambda_C)^(-1/2),
    m_a >= (1/(2a)) log(1+lambda_C).                 (7)
Equivalently (6) provides the required inverse cost if lambda_C>=c a for common c>0. This criterion does not assume the target transfer gap, but the uniform lower lambda_C>=c a remains UNPROVED. The distinction between constructing the inverse and controlling its norm is essential.

A necessary spatial test for this route follows from (2). Denote by lambda_sp the physical gap of the ordinary weighted spatial diffusion -div_pi grad. Since C_beta^(-1)<=kappa_beta^(-1) I, its Rayleigh quotient comparison gives
    lambda_C <= lambda_sp/kappa_beta.
In particular lambda_C>=c a would require lambda_sp>=kappa_beta c a. A purely local bound on C_beta does not prove that condition. Nor does an ordinary spatial gap alone establish the stronger adaptive diffusion gap, without independent collective control of C_beta. On any centered transfer spectral band the variational consequence (5) also gives an upper on the corresponding ordered eigenvalues of L_C by min-max (when the band has finite dimension); this is not an independent lower bound.

## 6. Handoff and limits

The actual new ingredients are the collective pointwise lower of the transfer score covariance (2)-(3), the strong adaptive gradient comparison (4), and the precise optimal inverse construction using that elliptic metric. The previous unknown vacuum Hessian is no longer needed explicitly in the cost. The remaining unknown is the uniform collective Poincare constant of the adaptive physical measure. This is a different sufficient route from the original four-dimensional block Poincare criterion; no equivalence between their uniform constants has been shown. The local covariance bounds and the elliptic identities also have Abelian counterparts and cannot alone distinguish a massless model. A genuinely non-Abelian physical-scale coercivity estimate is still required. No claim of an independently controlled 1/a inverse cost, BP-03 completion, historical continuum gate closure, or Yang-Mills mass gap.

Prior art: the radial estimate is inherited from PROOF-220.md. The general von Mises-Fisher covariance formula is classical, see First and Second Moments of Spherical Distributions That Are Relevant for Biological Applications, Axioms 14 (2025), 743, DOI 10.3390/axioms14100743 (Theorem 1 web excerpt inspected on 2026-12-09). The conditional score identity is inherited from the preceding note. Weighted elliptic Poisson equations, the minimizing divergence inverse and min-max are standard Hilbert space and elliptic tools. Candidate technical application is the actual volume-free Wilson covariance lower with its local temporal-defect refinement and the resulting adaptive metric comparison. No exhaustive novelty audit or independent correctness review.

Diagnostics actually run in Python/SciPy/NumPy in this turn: 241 tilted-Haar radial and tangential covariance checks for H=0 and 240 geometrically spaced positive values from 0.0001 through 6000, using scaled Bessel ratios. The minimum over tested H of (1+H)^2 times the smaller covariance eigenvalue was .25, above the conservative 1/30000 bound. 120 seeded finite conditional covariance-metric Cauchy-Schwarz checks for random weighted score vectors and functions (20 states, four score coordinates) gave minimum slack .21952327836. These checks cover scalar covariance and the metric inequality on control distributions, not the actual Wilson ground-state diffusion or its spectral gap. No executable files changed or full repository suite run. Archive the candidate derivation in ORIGINAL-PROOFS.md without incrementing the proof-progress counter.
