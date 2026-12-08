# Stage 191 — exact two-sided latent spatial law and optimal additive reconstruction

Scope: actual finite periodic spatial SU(2) Wilson theory, spatial periods >=4, beta>0 (algebraic beta=0 limit), ordinary stationary temporal-gauge path of Stage183 with invariant physical restriction. Augment EVERY time bond by the exact independent Gaussian likelihood. Eliminate all raw outer slices from the conditional law of an interior slice, obtain an optimal additive two-sided reconstruction estimate, and exhibit an all-latent-field obstruction to uniform polynomial conditional spatial heatbath bounds. No claim that the latent-only attenuated observation of Stage189 is equivalent to the enriched observation of Stage190. No weak-coupling mass gap or continuum construction. Independent analytic review required.

## 1. Exact full path augmentation, no outer raw fields needed

Let X_t be the stationary raw spatial field, mu=h² Haar, T(U,V)=w(U)w(V) exp(beta sum_e U_e dot V_e), with w²=exp(beta S_spatial), S_spatial the sum of spatial plaquette half traces (constant action normalization is irrelevant). Use the actual ground state h and eigenvalue lambda of the raw positive transfer as in Stage183. The raw path restricts to the physical invariant P. For every time bond t -> t+1 independently augment conditional on the entire original path by
    xi_t = sqrt(beta)(X_t+X_(t+1))+G_t,
with independent standard Gaussian noise on all ambient coordinates, independent of the original path. This construction keeps its full joint law, including the interacting vacuum.

On any finite interval [l,r] of at least two bonds the raw path density is h(X_l) h(X_r) prod T /lambda^(r-l) with Haar reference. Multiply by the Gaussian likelihoods relative to standard Gaussian reference. Each likelihood cancels exactly the temporal interaction beta X_t dot X_(t+1) and leaves the separate linear fields sqrt(beta) xi_t dot X_t and sqrt(beta) xi_t dot X_(t+1), with a constant exp(-beta M). Thus conditional on all the internal bond observations, ALL the spatial slices in that finite interval are independent. The endpoint densities have b=w h as their one-sided prior; for every interior time t the exact conditional law is
    pi_(xi_(t-1),xi_t)(dU)
      proportional to w(U)^2 exp[sqrt(beta)(xi_(t-1)+xi_t) dot U] Haar(dU).    (1)
This is a genuine LOCAL three-dimensional Wilson spatial Gibbs law with a linear quaternion field. The unknown vacuum h does not occur in (1). The actual distribution of the observations still contains the vacuum and spatial correlations. There is no assertion of an independent product over spatial links.

In particular the conditional law of X_t given only its two adjacent observations is exactly (1), by applying the formula to [t-1,t+1]. The same formula holds given ANY larger finite interval of observations, since the interior conditional factor does not depend on the added fields. For finitely many distinct interior slices their conditional joint law given a large enough finite observation window is the product of the laws (1). Let the windows increase to all integer bonds; the martingale convergence theorem for bounded cylinder tests yields the same finite-dimensional conditional product identity given the full observation path. The identity extends to integrable tests by truncation. No thermodynamic limit is taken here. It follows also that conditional on xi_t the complete left and right augmented half paths are independent: finite-dimensional factorization on either side of the separating bond, or the original Gaussian rank-one likelihood cancellation, proves this before passing to the increasing windows. All statements are gauge covariant under simultaneous spatial vertex gauges. This is the temporal-gauge augmentation; it is not an assertion of independence of original restored raw fields under unrelated gauges.

A spatial plaquette-independent color in (1) has an exact product tilted-Haar conditional law upon fixing the other spatial links, as in Stage73, but the external fields in (1) are not bounded uniformly because Gaussian observations are unbounded. Their actual distribution is specified by the augmentation and cannot be replaced by arbitrary independent external fields.

## 2. Two-sided physical observability without raw environment

For a fixed central slice U=X_0, put L=xi_-1, R=xi_0. The left and right observations are independent and identically distributed conditional on U by the original reversible stationary Markov path and independent Gaussian noises. Their individual joint laws with U are the Stage183 joint law. Write Jf=E[f(U)|R] (the same function for L by reflection) and J* for its conditional adjoint; P=J*J, a positive selfadjoint Markov contraction. For physical f set
    h_f=(I+P)^-1 f
using the bounded inverse, since P>=0. This notation is unrelated to the ground-state function h. Define the two-sided additive predictor
    A_f(L,R)=Jh_f(L)+Jh_f(R).
At fixed U its two summands are independent, with conditional mean P h_f(U) each. They have L² norm squared <h_f,P h_f>, and their mutual inner product is ||P h_f||². The cross inner product with f(U) is 2 <f,P h_f>, which is real because h_f is a selfadjoint function of P applied to f. Expanding the prediction error gives exactly
    E |f(U)-A_f|²
      = ||f||²-4<f,P h_f>+2<h_f,P(I+P)h_f>
      = <f,(I-P)(I+P)^-1 f>.                            (2)
This works for complex f using real parts. For all physical L² f, the exact conditional mean on (L,R) minimizes squared error, so
    D_two(f):=E Var(f(U)|L,R)
             <= <f,(I-P)(I+P)^-1 f>.                   (3)
For a normalized eigenstate Pf=r f the right side is (1-r)/(1+r), compared with the one-sided posterior residual 1-r. For arbitrary normalized f in the actual band H_phys=-log(P)/a<=E, the spectral theorem gives
    D_two(f)<= tanh(aE/2)<=aE/2.
No eigenfunction or energy-band assumption is needed in (2)-(3). Both sides annihilate constants. The bound is independent of beta and spatial volume. By (1), D_two is exactly the expected conditional variance of f in the ACTUAL local spatial law with the sum of the two random linear fields.

## 3. Optimality among all additive single-bond predictions, even on a long path

In the two-sided setting the residual f(U)-A_f is orthogonal to every function of L alone, and to every function of R alone. Indeed conditional on L, E[f(U)|L]=Jf(L), while E[Jh_f(R)|L]=J P h_f(L), by conditional independence given U. Since (I+P)h_f=f, their difference after also subtracting Jh_f(L) is zero. Reflection gives the identical identity given R. This proves that A_f is the orthogonal projection of f(U) onto the closure of the sum of the two single-observation L² subspaces. No assertion that this additive subspace equals the space of all functions of the pair is made.

More generally if j<-1, conditional on L the observations xi_j lie in the independent left half path, while the residual depends only on L and the right half path including U and R. Thus E[f(U)-A_f | xi_j]=0, by the separating-bond conditional independence of section1 and the preceding conditional zero mean. For j>0 the same argument uses R. Therefore A_f remains the optimal additive estimator even when one allows arbitrary finite sums of functions of single bonds anywhere in the latent path, or their L² closure. Nonadditive predictors of multiple bonds are allowed in (3), but by (1) the exact conditional mean of the central slice on the entire observation path is already the conditional mean on (L,R). These are different optimality statements. The finite rational eigenmode normal equations tested in the diagnostic correspond to Cov(Jf(xi_i),Jf(xi_j))=r^(|i-j|+1) for a normalized centered eigenmode and cross correlation with f(X_0) equal to r^(j+1) for j>=0 or r^(-j) for j<0. The general proof above does not rely on an eigenbasis expansion.

## 4. A real worst-external-field obstruction in the spatial posterior

It is tempting to claim that (1) always has a polynomial lower for its single-link heatbath sum, independent of the values of the Gaussian fields. Here is an actual four-link conditional example that rules out such a claim. This is a fixed-exterior block statement, not an upper bound on the unconditioned spatial posterior or on its actual physical spectral states.

Choose four parallel x-directed spatial links with bases at one fixed x coordinate and transverse coordinates 0, +e_y, -e_y, +e_z. Spatial periods >=4 ensure that the three leaves are distinct, share exactly one spatial plaquette each with the center, and share none with one another. All transverse links and all other fixed x links may be set I. The spatial half traces involving two free links are then exactly their quaternion dot products. The remaining spatial terms give linear fields in each free link. The observed field sqrt(beta)(L+R)_e is an arbitrary real quaternion at each link, since the Gaussian joint density has full support. Choose its value at each of the four free links to compensate the linear frozen spatial terms and realize the following exact conditional law at the prescribed exterior:
    exp(beta W), W=A dot q + sum_(i=1)^3 (B_i dot v_i+q dot v_i),
    B_i=(3/4) J_i, A=-(3/5) sum_i J_i,
where the J_i are orthonormal imaginary axes. No bound on the Gaussian external field values is assumed or needed for this construction. It is an actual conditional density of (1), not a claim that the random observed fields equal these values with positive probability.

For completeness repeat the Stage179 barrier argument at these fields. Write q=x I+sum u_i J_i, x²+|u|²=1. Maximizing over the leaves yields
    W<= sum_i [sqrt(25/16+(3/2)u_i)-(3/5)u_i]
       <=15/4-|u|²/20.
The scalar functions have derivative zero at zero and second derivative <=-36/343. Equality of the exact maximum 15/4 occurs only at q=+-I and v_i=+-(4/5)I+(3/5)J_i with common sign. Reflection of the real coordinates of all four quaternions preserves W. Write H=A+sum v_i and D={x Re H<=0}. If |x|<=1/2 the above loss is at least 3/80; otherwise some leaf real part differs from its optimal value by >=2/7 and |q+B_i|>=1/2, so the loss is at least 1/49. Hence W<=15/4-1/64 on D.

The sum of norms of all coordinate derivatives of the displayed W is bounded by |A|+3+sum_i(|B_i|+1)<=30 (a conservative bound), and replacing each free unit quaternion by a point in a chord cap of radius 1/4096 about the maximum changes W by at most 30/4096<1/128 by multilinear telescoping. Stage18's Haar cap bound yields conditional probability
    pi(D) <= (8*4096³)^4 exp(-beta/128).
The sign of x is a centered unit-variance test by exact reflection symmetry. Only the center refresh contributes to its heatbath energy, and predicting it by sign(Re H) bounds that energy by 4 pi(D). The center sign also restricts from a gauge-invariant loop along the center and a fixed parallel x link on the +e_y+e_z diagonal, joined by transverse paths (all frozen transverse and diagonal links I). This loop is contractible and therefore even under all spatial center seam transformations. Its sign is a permitted neutral invariant test before freezing the exterior. Thus the fixed-exterior four-link rate-one heatbath gap is <=4(8*4096³)^4 exp(-beta/128), not uniformly polynomial in beta over all latent/exterior fields. The example uses exact prescribed fields, not a probability assertion about drawing them, and no global neutral heatbath or transfer upper follows. Perturbing the fields need not preserve equal wells or the centered trial variance uniformly in beta; no such robustness estimate is asserted.

## 5. Remaining information cost and next research obligation

Equations (1)-(3) remove the actual vacuum function and all full raw neighbor slices from the central CONDITIONAL density by observing two adjacent latent bonds. They give a genuine volume-free improvement in relative observability, rather than a new criterion that assumes this improvement. However the two observations carry more information than the single attenuated observation Y of Stage190. The identity from that stage
    E Var(f(U)|Y) = D_att + E Var(E[f(U)|Z,Y]|Y)
still contains an uncontrolled second term. Equation (3) does not bound it, and the two-sided predictor cannot be treated as a function of Y alone. The field law of the pair (L,R) retains the full interacting dynamics. Likewise the conditional spatial law (1) is local but need not have an all-exterior polynomial heatbath lower, as section4 proves for its conditional blocks. A useful next step must use the ACTUAL distribution of its Gaussian fields or a collective conditional variance estimate, not uniform worst-exterior factorization or merely the explicit formula for (1).

No independent weak-coupling collective lower of Stage176, fixed-physical-time contraction of Stage169, covariance-weighted Poincare constant of Stage183, independent scale relation, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 global gates remain open. Independent analytic review required.

## 6. Implementation

continuum-two-sided-latent-posterior.mjs computes exact rational reconstruction budgets and checks additive normal equations on finite eigenmode covariance matrices, a nonconstant-weight finite factorization model, spatial star geometry and rational barrier constants. The finite models are diagnostics only; they do not integrate Wilson fields, evaluate actual physical eigenvalues or independently verify the analytic proofs.
