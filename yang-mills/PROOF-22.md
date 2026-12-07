# Stage 22 — controlled high-mode integration in a local imaginary-coordinate slice

Scope: pure SU(2), finite OPEN four-dimensional rectangular box with all vertex extents >=2, the positive-hemisphere imaginary-coordinate divergence slice of Stage 21. This stage integrates a specified restricted local chart over a FIXED product of orthogonal Euclidean balls. It is not an integration of all fields of the periodic Wilson measure, a global gauge section, a weak-coupling RG closure theorem, or a physical mass-gap proof. All analytic derivations are paper arguments requiring independent review.

## 1. Bare action Hessian in the actual chart of Stage 21

Let X_e be an imaginary quaternion, U_e(X)=c_e+X_e, c_e=sqrt(1-|X_e|^2)>0, and let S=ker d0* be the linear divergence-free slice in THESE coordinates. Use counting L2 norms, with max_e |X_e|<=t<=1/2. Define E(X)=sum_p(1-s(U_p(X))) and H0=d1*d1 on S, with three colors. At the origin, the Hessian is H0 by the second-order product expansion: U_e=1+X_e-|X_e|^2/2+O(|X_e|^4), and the quadratic plaquette defect is |d1 X|^2/2. The open eigenvalues and multiplicities of H0 are those in Stage 20, even though its previous nonlinear Hessian bound was in exponential coordinates. We derive a new bound in the imaginary chart rather than reusing that different-coordinate estimate.

For a signed link factor U_i=c_i +/- X_i in a plaquette product and direction Y_i, h_i=|Y_i|, the first derivative norm is <=2 h_i, its difference from its value at zero is <=2t h_i, and the second derivative in the repeated direction is the real scalar
    -|Y_i|^2/c_i -(X_i dot Y_i)^2/c_i^3.
Its difference from the second derivative at zero has magnitude <=5t^2 h_i^2, since c_i>=sqrt(3)/2>=3/4, c_i^-3<3 and 1/c_i-1<=2t^2. The chord of each factor relative to 1 is <=2t. All undifferentiated factors are unit quaternions. In the repeated second derivative of the four-factor product, a term with both directions on one factor differs from its value at zero by at most (5t^2+6t)h_i^2<=9t h_i^2: replace the differentiated factor first, then telescope the other three factors using the norm-one second derivative coefficient at zero. A term with derivatives on two different factors differs by at most 10t h_i h_j: replacing the two differentiated factors costs <=(4t+2t)h_i h_j, then replacing the remaining two factors at zero derivative norms costs <=4t h_i h_j. Summing all ordered derivative allocations and using the norm-one scalar extraction gives a bound 10t(sum_i h_i)^2<=40t sum_i h_i^2 for each plaquette. Each open link lies on at most six open plaquettes, so
    ||D^2 E(X)-H0||_S <=240t.
This is a quadratic-form/operator norm bound on the slice, not a componentwise estimate. It is valid uniformly in box size at fixed t, although the smallest eigenvalue of H0 itself tends to zero.

## 2. Derivatives of the Faddeev–Popov and Haar factors

On S, write W0 for the mean-zero vertex algebra, D=d0*d0 restricted to W0, L=max L_i and
    P=d0 D^(-1/2), T=(endpoint sum) D^(-1/2).
P is an isometry, ||T||<=2L from Stage 21. In this section P is an isometry, not the orthogonal spectral projector used in some earlier stages. The normalized symmetric FP operator on W0 is
    R(X)=D^(-1/2) M_U D^(-1/2)
        =P* diag(c_e) P - P* diag(Cross(X_e)) T,
where Cross(X_e) maps v to v cross X_e (the overall sign is as in Stage 21). Symmetry holds on the slice by the divergence identity. Since |1-c_e|<=t^2, ||Cross(X_e)||<=t,
    ||R-I||<=eta=t^2+2Lt.
Require eta<1. Then R>0 and ||R^-1||<=1/(1-eta). The relative determinant is det R. All derivatives below are along Y in S, so R' and R'' are symmetric.

The second derivative of R is solely from c_e, since the cross term is linear. In a repeated direction Y it is negative semidefinite. Its trace magnitude is bounded using the projection PP*: each scalar edge block of PP* has trace <=3, and |c_e''|<=3|Y_e|^2. Hence
    tr(-R''[Y,Y])<=9||Y||^2.
For R'[Y], the diagonal scalar coefficient |c'_e|<=2t|Y_e|. The Hilbert–Schmidt norm of P* diag(c'_e) P is <=sqrt(3 sum_e |c'_e|^2)<=sqrt(12)t||Y||, since P is an isometry and the diagonal blocks of PP* have trace <=3. The other term has Hilbert–Schmidt norm <=||diag(Cross(Y_e))||_HS ||T||<=sqrt(2)||Y|| * 2L, because the three-dimensional cross-product matrix has squared Hilbert–Schmidt norm 2|Y_e|^2. The squared norm of the sum is therefore <=(24t^2+16L^2)||Y||^2 by (a+b)^2<=2a^2+2b^2. In particular these bounds avoid a factor equal to the full vertex dimension, though the inverse Laplacian still contributes L.

Differentiate the finite-dimensional log determinant:
    D^2(-log det R)[Y,Y]
      =tr(R^-1 (-R'')) + tr(R^-1 R' R^-1 R').
Both terms are nonnegative: the first is a trace of a product of positive semidefinite matrices, and the second is the squared Hilbert–Schmidt norm of the symmetric matrix R^-1/2 R' R^-1/2. Using the preceding trace and Hilbert–Schmidt bounds gives
    0 <= D^2(-log det R) <= F I,
    F=9/(1-eta)+(24t^2+16L^2)/(1-eta)^2.
This proves convexity of the negative FP log determinant on the small convex slice region where eta<1. It is not a global Gribov-region theorem.

The positive Haar-coordinate contribution to log J of Stage 21 is H(X)=-(1/2)sum_e log(1-|X_e|^2). Its Hessian is positive, with repeated directional form
    sum_e [ |Y_e|^2/(1-|X_e|^2) +2(X_e dot Y_e)^2/(1-|X_e|^2)^2 ],
and thus
    0<=D^2 H<=h I, h=(1+t^2)/(1-t^2)^2.
Combining these identities yields -h I<=D^2(-log J)<=F I on the slice. The finite-dimensional volume factor of Stage 21 is used as the prescribed local density. No global orbit-counting multiplicity is assumed in this calculation.

## 3. Fixed-domain high-sector integration

Set W(X)=beta E(X)-log(J(X)/J(0)), beta>0. Define
    a=240 beta t+h, b=240 beta t+F, Dmix=max(a,b).
Then on the convex chart
    beta H0-a I <= W'' <= beta H0+b I.
Choose orthogonal H0-invariant subspaces S_l,S_h of the slice, with high eigenvalues >=mu>0; in the full splitting they exhaust S. It suffices to select full color eigenspaces; for diagnostics one may freeze other coordinates. Fix a closed Euclidean ball of radius r_l in S_l and a closed ball of radius r_h>0 in S_h, and assume r_l^2+r_h^2<=t^2. Every sum x+y of coordinates in these balls has L2 norm <=t and hence every link norm <=t. The local density is smooth on a neighborhood of the product domain, by strict FP positivity and the hemisphere condition. We integrate with induced Lebesgue measure on the slice:
    Z_h(x)=int_{||y||<=r_h} exp[-W(x+y)] dy, F_eff(x)=-log Z_h(x).
The high domain is FIXED, independent of x, which is essential: a moving gauge boundary would generate additional derivative terms. This is a restricted local chart model. We do not infer equality with a marginal of the unrestricted torus measure or assign the chart any unproved total Gibbs probability.

Let m_h=beta mu-a. If m_h>0, the high conditional measure with density proportional to exp[-W(x+y)] on its ball is strictly log-concave with Hessian >=m_h I. Its Poincare/Brascamp-Lieb variance estimate on this convex domain is Var(g)<=m_h^-1 E||grad_y g||^2. One proof uses the weighted Neumann Poisson equation for the centered g: integration by parts and the weighted Bochner identity bound E[(L u)^2] below by m_h E||grad u||^2, since the boundary second fundamental form of the ball is nonnegative. Then E[g^2]=E[grad g dot grad u] and Cauchy-Schwarz give the estimate; smooth approximation extends it to smooth g not satisfying the Neumann condition itself. The usual convex-domain version of Brascamp-Lieb gives the same inequality. A zero-dimensional high sector is trivial and does not require this estimate.

Differentiate under the fixed compact-domain integral:
    grad F_eff=E_x W_x,
    F_eff''=E_x W_xx-Cov_x(W_x,W_x).
The covariance is positive semidefinite. Because H0 has zero mixed block for the chosen splitting, ||W_yx||<=Dmix by compression of the symmetric perturbation W''-beta H0. For a low test direction v, grad_y(v dot W_x) has norm <=Dmix||v||. The Poincare bound gives Cov<=Dmix^2/m_h I. There is also a bounded-domain bound without Poincare: v dot W_x has oscillation <=2r_h Dmix||v|| by the mean value theorem on the high ball; its variance is at most one quarter of squared oscillation. Take the smaller:
    c=min(Dmix^2/m_h, r_h^2 Dmix^2).
Thus
    beta H0_l-(a+c)I <= F_eff'' <= beta H0_l+b I.
This is an actual differentiated marginal estimate, not just comparison of two unnormalized integrands. It proves high conditional control when m_h>0 and, if beta lambda_open>a+c, low strong convexity on this restricted product chart. It explicitly does not prove a nonzero infrared mass term independent of lambda_open. The covariance contribution lowers the effective Hessian; neither its magnitude bound nor FP positivity proves that the remaining interacting transverse modes have a positive physical transfer gap.

## 4. Exact arithmetic and diagnostics

The calculator uses rational t,beta,mu,r_l,r_h, checks the product-domain condition, the relative FP criterion and high strong convexity. It supplies upper bounds on derivative errors and on the two covariance estimates, with an explicit low-eigenvalue lower bound from Stage 20. The high threshold is a hypothesis about the selected subspace. The spectrumSplit diagnostic enumerates tensor mode eigenvalue intervals for bounded open boxes; a mode is assigned to the high sector only when its rigorous lower endpoint is >=mu. Ambiguous modes are assigned low, which may weaken the split but never violates its high threshold. Every color eigenspace is retained together. Counts are checked against the exact slice dimension. The certificate for general symbolic volume does not need to enumerate all modes and is conditional on a nonempty selected high sector satisfying its stated eigenvalue bound.

The numerical evaluator constructs local fields U(X) in imaginary coordinates, evaluates the open Wilson action with the stable quaternion chord formula, and computes the relative FP determinant on a mean-zero orthonormal basis and the Haar log factor. Small floating-point diagnostics check derivatives and explicitly perform midpoint quadrature of one high coordinate with one low coordinate on a 2^4 open box; all other slice coordinates are frozen for this diagnostic. The two test fields have H0 eigenvalues 4 and 6, are orthogonal and divergence-free, and are normalized. This is not a numerical integration of every high mode of a large lattice. The exact rational certificate and paper proof, not the quadrature or finite differences, justify the inequalities. Implementation budgets for the spectral enumeration (4096 vertices), dense determinant (81 vertices), and quadrature (128 points) are diagnostic budgets only.

## 5. Remaining obstruction

The method handles a fixed finite chart and fixed bare open action; actual weak-coupling RG must still control boundary-dependent terms, compatible nonlinear gauge charts across blocks, integration outside the small-field product region, and the new effective interactions after each step. The Stage 19 unconditional estimates and Stage 21 local Jacobian are not by themselves a justification for discarding these contributions. The FP bound grows with L and low free eigenvalues shrink as L^-2; the sufficient inequality can fail for growing boxes. Even a positive effective Euclidean Hessian on a finite restricted chart is not a uniform physical Hamiltonian gap. No ultraviolet running-coupling remainder, infrared entrance, full-spectrum estimate or continuum construction is proved. Independent mathematical review and formal verification remain open.

References: PROOF-18.md (open chart and quadratic energy); PROOF-20.md (open quadratic spectrum); PROOF-21.md (local FP/Haar change of variables); Carlen, Cordero-Erausquin and Lieb, Asymmetric covariance estimates of Brascamp-Lieb type and related inequalities for log-concave measures, Ann. IHP Probab. Stat. 49 (2013), 1–12, https://www.numdam.org/item/AIHPB_2013__49_1_1_0/ ; Saumard and Wellner, Log-concavity and strong log-concavity: a review, https://pmc.ncbi.nlm.nih.gov/articles/PMC4847755/.
