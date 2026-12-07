# Stage 24 — local representation tails, physical trace bounds and finite-volume obstruction

Scope: pure SU(2) Wilson transfer on a finite periodic spatial 3-torus with vertex extents >=2. This stage gives an actual all-beta local high-representation bound for the full interacting normalized transfer, and explicit finite-volume trace estimates. The simultaneous cutoff bound still contains a volume factor. No new uniform weak-coupling mass gap, continuum construction, or novelty claim. All analytic arguments require independent review.

## 1. Normalization and a useful representation damping inequality

Use Stage 01/04: H=L2(product Haar), H_inv is the physical subspace. The normalized one-link kinetic convolution K has positive eigenvalues r_n=I_(n+1)(beta)/I_1(beta), n>=0, with multiplicity d_n^2=(n+1)^2 on the full link Hilbert space, and 1=r_0>r_1>...>0. Write L=product_e K, W=exp(beta sum_(spatial p) s(U_p)), S=L^(1/2) W L^(1/2). The operator S preserves H_inv and has the same nonzero spectrum there as the usual transfer W^(1/2) L W^(1/2) by the AA*, A*A identity. In this document lambda0 means the largest physical eigenvalue of S and A=S/lambda0 on H_inv. A is positive trace class, with simple eigenvalue 1; the normalized spectral ratios agree with the physical transfer. The spatial torus has V sites, M=3V links, P=3V plaquettes, and each link occurs in four spatial plaquettes, including distinct periodic faces for extent two.

For integer nu>=1, the ratio R_nu=I_(nu+1)(beta)/I_nu(beta) equals E[t] for the probability density proportional to exp(beta t)(1-t^2)^(nu-1/2) on [-1,1], as proved in Stage 04 by integration by parts. Integrating the derivative of exp(beta t)(1-t^2)^(nu+1/2) over the interval also gives
    beta E[1-t^2]=(2nu+1)R_nu.
Since E[t^2]>=R_nu^2, put x=(2nu+1)/(2beta)>0 to obtain R_nu^2+2x R_nu<=1. Thus
    R_nu <= sqrt(1+x^2)-x = 1/(sqrt(1+x^2)+x) <= 1/(1+x).
The logarithmic inequality log(1+x)>=x/(1+x) follows by integrating 1/(1+t) on [0,x]. Multiplying the ratios nu=1,...,n and bounding every denominator by 2beta+2n+1 yields the all-beta estimate
    r_n <= exp[-D_n],  D_n=n(n+2)/(2beta+2n+1).
This is a nonasymptotic, exact bound, albeit not optimal. It does not rely on a Taylor truncation at large beta. The separate positive Bessel series also gives intervals for small materialized representation cutoffs, as in Stage 04. The recurrence I_nu-I_(nu+2)=(2nu+2) I_(nu+1)/beta implies R_nu<=min(1,beta/(2nu+2)).

## 2. A volume-independent single-edge omitted-sector norm for the full operator

Let P_(e,>N) be the orthogonal projection onto Peter-Weyl labels n_e>N on one link e; it commutes with L and the gauge projection. Remove ONLY the four spatial plaquette factors that contain e from W, writing W=W_rest W_e, e^(-4beta)<=W_e<=e^(4beta). The operator S_rest=L^(1/2) W_rest L^(1/2) factors on the full link Hilbert space into K on e and S' on the remaining links, since W_rest is independent of U_e. S' has its top eigenvalue lambda_rest attained on a gauge-invariant vector: the equivalent W_rest^(1/2) L_rest W_rest^(1/2) has a continuous strictly positive kernel on the remaining compact link space, so its unique normalized positive top eigenfunction is invariant by gauge symmetry (Stage 01); apply the AA* correspondence to obtain a top eigenvector for S'. All these multiplication and kinetic operators commute with vertex gauges on the remaining graph. Tensoring that vector with the constant on e is physical and has top eigenvalue lambda_rest for S_rest. No gauge projection is lost in this comparison.

The positive form inequalities e^(-4beta) S_rest <= S <= e^(4beta) S_rest imply lambda0>=e^(-4beta) lambda_rest. On the high-edge range the kinetic factor has norm r_(N+1), by monotonicity of the ratios. Consequently on the physical space
    ||P_(e,>N) A P_(e,>N)|| <= min(1, e^(8beta) r_(N+1))
                             <= min(1, exp[8beta-D_(N+1)]).
This is volume independent for a SINGLE edge and valid for every beta>0. It is an actual interacting operator estimate, not the spectrum of the isolated kinetic part. The argument also permits removal of any set of edges: delete each plaquette that meets the set once, with number at most four times the number of edges. The normalization comparison then gives the product of individual kinetic tail factors times the corresponding exponential cost. We do not use that refinement for the union bound.

Let P_N project onto ALL edge labels <=N within H_inv, Q_N=I-P_N. These link-label projections commute, so split the complement into mutually orthogonal subspaces according to the first high edge in a fixed ordering. For v in the complement write v=sum_e v_e with each v_e in the high-edge range. Positivity of A gives Cauchy-Schwarz for its form, hence
    <v,A v> <= (sum_e sqrt(<v_e,A v_e>))^2
             <= M min(1,exp[8beta-D_(N+1)]) ||v||^2.
Use A<=I to cap the result:
    ||Q_N A Q_N|| <= min(1,M exp[8beta-D_(N+1)]).
Also A^B<=A for integer B>=1; the same bound holds for Q_N A^B Q_N. One MUST NOT raise the compressed norm to the B-th power, because the cutoff need not be invariant under A. For example A=diag(1,0), Q the rank-one projector onto (1,1)/sqrt(2), has Q A^B Q=Q A Q=Q/2 for every B>=1. This is the reason for the separate one-link and simultaneous-cutoff certificates.

With s=ceil(log2 M), a sufficient cutoff for complement norm <=2^(-j), integer j>=1, is D_(N+1)-8beta >= s+j, since exp(-x)<=2^(-floor(x)) for x>=0. The left side is strictly increasing with N: the derivative of n(n+2)/(2beta+2n+1) is positive for n>=0. The implementation searches for the least integer satisfying this sufficient inequality, NOT the least cutoff needed for the true operator. The bound scales roughly linearly with beta and logarithmically with volume at large N. If a separate rigorous estimate r on the second eigenvalue of P_N A^B P_N is available (in a retained space of rank >=2), then Stage 17's positive-block min-max gives lambda_1(A^B)<=r+||Q_N A^B Q_N||. This is a conditional full-spectrum bridge: the retained spectral estimate itself is still missing at weak coupling. The code does not construct the full compressed matrix.

## 3. Physical cutoff rank and a sharper kinetic trace upper

Choose a maximal spanning tree of the connected graph. Every physical orbit has a representative with tree links identity. Restrict a physical finite-cutoff function to tree gauge: restriction is injective, since all such functions are continuous and gauge invariant, and every orbit intersects tree gauge. In each remaining link the function belongs to the Peter-Weyl subspace with n<=N: setting other coordinates to identity leaves the representation expansion on that link unchanged. The number of remaining links is D=M-V+1. Thus
    rank P_N <= [(N+1)(N+2)(2N+3)/6]^D,
since the one-link dimension is sum_(n=0)^N (n+1)^2. This does not assert equality, because residual simultaneous conjugation still imposes invariance.

A related tree integration improves the upper bound on the actual physical kinetic trace, without a representation truncation. For B>=1 let k_B be the normalized B-fold convolution of the positive central density exp(beta s)/Z_1. It is positive and integrates to one. Its character expansion has coefficients d_n r_n^B, so by |chi_n|<=d_n,
    0< k_B(g)<=k_B(1)=sum_(n>=0) d_n^2 r_n^B.
This sum is finite by Stage 04's factorial bound. Let Pi be Haar averaging over vertex gauges. Since L^B commutes with Pi, tr_(H_inv) L^B=tr_H(L^B Pi). Its continuous integral kernel gives the trace formula
    tr_(H_inv) L^B = integral dU dg product_e k_B(U_e (g.U)_e^-1).
The trace identity can be justified directly from the absolutely uniformly convergent Peter-Weyl expansions: integrate their diagonal term by term and apply the finite-label gauge projections, then take the absolutely convergent trace sum. Bound every non-tree factor by k_B(1). For fixed U integrate g leaf-by-leaf along the tree: the leaf variable appears in precisely one remaining tree factor, and Haar invariance gives integral one for that factor, whether the group variable appears as itself or its inverse. The residual root integral is also one. Positivity justifies the inequality before the integrations. Therefore
    tr_(H_inv) L^B <= k_B(1)^D.
This improves the naive exponent M to the cycle rank D; we do not claim a volume-independent full trace. It applies also to periodic multigraphs of extent two.

For a matching illustration of volume growth, choose disjoint elementary spatial plaquettes in directions 0,1, with nonoverlapping 2-by-2 vertex squares, independently at every coordinate in direction 2. There are K=floor(L0/2) floor(L1/2) L2 such plaquettes, sharing no links. On each choose either the constant or the fundamental character of its loop holonomy. Haar independence, character orthogonality and the fact that the product of the loop's four independent Haar variables is Haar give an orthonormal family of 2^K physical functions formed by products of those choices. Each is a kinetic eigenfunction with eigenvalue r_1^(4j) if j plaquette characters are chosen; every chosen edge is fundamental, all others trivial. Hence
    tr_(H_inv) L^B >= (1+r_1^(4B))^K.
At fixed beta>0 and fixed B, the excited kinetic trace diverges exponentially in K as the spatial volume grows, despite the exactly positive, volume-uniform dimensionless kinetic gap (Stage 04). This is a rigorous obstruction to demanding a small global excited trace uniformly in volume as a necessary condition for a gap. It is a statement about the KINETIC model, not a lower bound for the interacting normalized trace. The full trace method of Stage 23 is sufficient, not necessary. A successful thermodynamic proof should instead control spectral norm or sufficiently rich correlations without needing the entire excited trace to remain small.

For arithmetic at materialized beta,N,K, use Stage 04 positive Bessel series intervals, round retained ratios outward on a dyadic grid, and bound the first omitted ratio by r_N_upper min(1,beta/(2(N+2))). The first omitted summand d_(N+1)^2 r_(N+1)^B is then bounded explicitly. The recurrence ratio estimate bounds later majorant ratios by
    ((N+3)/(N+2))^2 [beta/(2(N+3))]^B
and these decrease with the label. When this is below one, the positive geometric remainder bounds all omitted trace terms. Fail honestly when the Bessel or representation cutoff is insufficient. Raising the outward rounded upper one-link trace base to D, and the certified lower cycle base to K, preserves the bounds. Large volume powers are represented symbolically. If dyadic rounding makes the lower r_1 endpoint zero, the computed lower is just one; the mathematical strict r_1>0 remains true.

## 4. Actual finite-volume full excited trace estimates

The constant trial function gives lambda0>=<1,S1>=integral W>=1: L^(1/2) fixes constants and Jensen applies because each elementary plaquette scalar trace has Haar mean zero. Thus A<=exp(beta P) L on the physical space. In particular
    tr A <= exp(beta P) k_1(1)^D.
For a convenient all-beta bound on k_1(1), let b=max(1,ceil(beta)), delta=b^(-1/2). The normalized Haar cap of chord radius delta has mass >=delta^3/8 by Stage 18. On it d=1-s<=delta^2/2, so the scalar Wilson integral z(beta)=integral exp(-beta d) >=exp(-1/2) delta^3/8. Since exp(1/2)<2, k_1(1)=1/z(beta)<=16 b^(3/2)<=16 b^2. Therefore, with ceil-log2 computed on integers,
    H=ceil(2 beta P)+D(4+2 ceil(log2 b)),   tr A<=2^H.
We used log 2>=1/2 for the exponential factor. This is a loose but unconditional finite-volume upper.

Stage 01 gives the actual largest excited ratio <=1-2^(-g) with g=ceil(4 beta M), from its finite-volume Doeblin bound on the equivalent normalized transfer. For integer B>=1, positivity and the spectral theorem give
    tr A^B -1 <= (1-2^(-g))^(B-1) tr A
                 <= 2^[H-floor((B-1)/2^g)].
Do not cap this trace at one when the exponent is positive; a trace is not a probability. In particular B=1+(H+j)2^g suffices for excited trace <=2^(-j). This explicit finite-volume time power is typically enormous; it does not ensure the required bounded physical time Ba. At small beta and modest volume it can be materialized. It is not a new improvement of the finite-volume gap itself; Stage 01 already supplies that.

One may additionally use the simultaneous cutoff norm tau<=2^(-s_N) from section 2 and rank bound d_N<=2^h_N from section 3. By min-max, all eigenvalues of A with index >=rank P_N (index zero is ground) are <=tau, independent of whether the cutoff is invariant. Thus the low excited eigenvalue sum at power B is <=d_N (1-2^(-g))^B, and the high eigenvalue sum is <=tau^(B-1) tr A. Together they are <=2^u+2^v, where
    u=h_N-floor(B/2^g), v=H-(B-1)s_N.
The code bounds the sum by 2^(1+max(u,v)) and takes the smaller of this and the preceding direct trace bound. This is a split of ORDERED EIGENVALUES by a rank estimate, not an assertion that the representation-cutoff compression of A^B is a power of its compression. In particular it does not establish a small trace of that complementary compression by tau^B. The trace criterion remains volume-dependent and extremely conservative. A separate local or spectral norm analysis is necessary for thermodynamic uniformity.

## 5. Verification and limitations

All exponent, representation cutoff, dimension and volume calculations use exact BigInt rationals or symbolic integer powers; materialized time powers and Bessel precision have explicit budgets. Tests check the Bessel bounds, exact arithmetic, monotonicity, the cutoff and rank identities, symbolic large volumes, the trace split, and that conditional bridge inputs are not promoted to a mass-gap proof. They do not prove the analytic lemmas or evaluate a complete retained interacting spectrum. No independent review or Lean formalization has been performed. The results are for the finite physical spatial SU(2) transfer, and do not resolve weak-coupling infrared entrance, a uniform physical spectral gap at bounded physical time, or continuum existence/nontriviality. The previous strong-coupling results are unchanged.

References: PROOF.md (physical transfer positivity and finite-volume gap), PROOF-04.md (normalized SU(2) characters, Bessel recurrence and kinetic gap), PROOF-05.md (physical label spaces), PROOF-17.md (full-space min-max), PROOF-18.md (Haar cap), PROOF-23.md (conditional correlation and trace witness). Standard Peter-Weyl and positive-operator min-max.
