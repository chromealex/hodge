# Twisted refinement: collective cross-section convolution beyond thin paths

Baseline 025950d15abde24870050fb7f0696862cde49983. Date 2026-12-09.
This investigates a specific class of nonlinear gauge-covariant transverse averages as a possible replacement for the bare winding variables of TWISTED-COMPACTIFICATION-INVESTIGATION.md. A uniform conditional Fourier estimate for noncentral SU(2) densities with bounded directional log curvature gives an obstruction even for these thick averaged transporters, not merely thin paths. The estimate is exact in the original Wilson measure and applies to growing transverse cross-sections. It is not a bound for unrestricted gradient flow or a construction of a renormalized effective action. The strict infrared inequality and all six original internal gates remain open.

## 1. A conditional group estimate without central symmetry

Let p be a strictly positive smooth probability density on SU(2) relative to normalized Haar. Use the round S^3 metric, imaginary unit basis X_1,X_2,X_3, and vector fields L_i acting by q -> exp(t X_i)q. Suppose, for each i,
    -L_i^2 log p(q) <= h
pointwise, with h>=0. Only an upper on the negative directional second derivative is needed. By integration by parts on compact Haar,
    E_p (L_i log p)^2 = -E_p L_i^2 log p <= h.
In particular the score has zero mean. Let D_n be the unitary irreducible representation of SU(2) of dimension d_n=n+1, with infinitesimal generators J_i. Define the matrix M_n=E_p D_n(q). For any unit vector v in the representation space, differentiation of D_n(exp(t X_i)q) and Haar integration by parts give
    J_i M_n v = -E_p[(D_n(q)v-M_n v) L_i log p(q)].
Vector Cauchy-Schwarz, with unitarity, proves
    ||J_i M_n v||^2 <= h (1-||M_n v||^2).
For the stated round normalization the SU(2) Casimir is -sum_i J_i^2=n(n+2) I. Summing yields
    n(n+2) ||M_n v||^2 <= 3h (1-||M_n v||^2),
and hence for every n>=1
    ||M_n||_op^2 <= 3h/[3h+n(n+2)].                     (1)

This bound applies to genuinely noncentral densities, without a common field direction or an assumption of convexity. It is independent of the dimension of any exterior field on which the density depends. For h=0 it forces all nonconstant Fourier blocks to vanish, as expected. The ingredients are standard compact-group integration by parts and the Casimir identity; no novelty is asserted for them in isolation.

Now take m independent SU(2) variables, each with a density satisfying the same bound, and interleave arbitrary deterministic left and right translations or inversions. At fixed conditioning data their product has Fourier block norm at most
    [H/(H+n(n+2))]^(m/2), H=max(1,3h).
Unitary translations and adjoints preserve the bound. Convolution on a compact group multiplies Fourier blocks, without needing them to be scalar or mutually commuting. By the Bernoulli inequality, (1+x/H)^H>=1+x for H>=1 and x>=0. Since 1+n(n+2)=(n+1)^2, the preceding block norm is at most (n+1)^(-m/H).

When gamma=m/H>3, absolute uniform convergence of the Peter-Weyl series thus gives the normalized product density rho with
    ||rho-1||_infinity <= sum_(d=2)^infty d^(2-gamma)
       <= 2^(2-gamma)+2^(3-gamma)/(gamma-3) = eps(gamma). (2)
The last step is the decreasing-series integral bound. Indeed each Fourier inversion summand is d_n times a trace, bounded by d_n^2 times the Fourier operator norm. Uniform convergence and uniqueness of Fourier coefficients identify the series with the convolution probability. In particular eps(gamma)->0 exponentially as gamma->infinity. This proof neither assumes central densities nor replaces the underlying measure by a heat kernel.

## 2. Thick tube variables in the original twisted Wilson law

Use the original plaquette-sign Wilson ensemble on a finite open rectangular base Lambda_2 times two periodic compact directions of N>=4 sites, as in the preceding magnetic-twist investigation. Fixed signs b_p in {+1,-1} multiply the normalized scalar plaquette trace in the exponent beta sum_p b_p Re U_p. The estimate below works with arbitrary fixed signs; it therefore applies to the specific magnetic twist as well. Choose one longitudinal compact direction, coordinate z in Z/NZ. Let S be a finite connected set of transverse vertices in the other three coordinates, the same at every z, with a chosen root o. The tube contains the direction-z link U_(z,y) from (z,y) to (z+1,y) for every y in S. Assume the tube lies in the original lattice. Write K=|S|>=1. Choose at each z a deterministic transverse tree in S rooted at o. Let A_(z,y) be its oriented path product from (z,o) to (z,y), with A_(z,o)=I.

Use transported longitudinal link variables and one common quaternion per cut:
    V_(z,y)=A_(z,y) U_(z,y) A_(z+1,y)^(-1),
    q_z=V_(z,o),
    B_(z,y)=q_z^(-1) V_(z,y), B_(z,o)=I.

Reveal all original links other than the longitudinal tube links, and all B_(z,y) with y!=o. Call the resulting data Z. In particular every transverse tree path is revealed. At fixed revealed original links, the first transformation is fixed left/right multiplication on each tube link, preserving independent Haar. The second transformation is likewise an exact product-Haar change of coordinates: conditional on the independent root q_z, left multiplication q_z^(-1) on every other V preserves independent normalized Haar. Thus the original reference Haar in the tube is exactly Haar in the q_z and B variables. The Wilson density in these coordinates is still its original plaquette weight, not a renormalized guess.

Conditioned on Z, the N variables q_z are independent. Indeed any original plaquette containing a longitudinal link contains its two possible longitudinal edges at the SAME longitudinal base z. All other plaquettes are fixed. Every factor involving q_z belongs to that cut, including periodic seams and the signed compact corner face. At most 6K original plaquettes meet the K longitudinal links of a cut; a face meeting two is counted only once. Boundary omissions can only reduce the count.

For a fixed cut vary q_z along exp(t X)q_z with X a unit imaginary quaternion. Each varied positive link is, with fixed unit factors, a single occurrence of exp(t X)q_z, and each varied reversed link uses its inverse. Each has first and second derivative norms at most one. Every affected plaquette word has at most two such occurrences. The second derivative of its scalar part has absolute value at most four, by the product rule and unit norm of all other factors. This estimate includes shared plaquettes and needs no assumption of staple alignment. Multiplying by the coupling and the number of affected faces gives, for the exact conditional density p_z of q_z,
    -L_i^2 log p_z <= 24 beta K.
The conditional partition normalization is independent of q_z and disappears upon differentiation. The densities are positive and smooth on the compact group for every fixed exterior, including arbitrary frustrated fields. We may therefore apply (1) with
    H=max(1,72 beta K).                                (3)

This is the central new estimate for thick cuts: individual cut variables need not have central tilted-Haar densities. The integration-by-parts bound controls their convolution nevertheless.

## 3. Exact consequence for nonlinear transverse aggregation

Define an admissible tube transporter by choosing, at each cut, a measurable SU(2)-valued rule that is equivariant under common left multiplication of the transported V_(z,y), with all revealed data held fixed. Equivalently, on the conditioned variables its value has the form
    Q_z=q_z F_z(Z),
where F_z is unit quaternion valued. One may also allow a fixed Z-measurable left factor or inversion for the Fourier estimate; for a genuine oriented transport the rule above suffices. The F_z may depend on all revealed cuts, relative links and original exterior. They may not depend on other q variables beyond the displayed occurrence. This last restriction is essential. The resulting loop is W=Q_0 Q_1 ... Q_(N-1), with cyclic root identification. Require the rule to be gauge covariant when interpreting its trace as a physical observable: under vertex gauges V_(z,y) transforms by the two root gauges, and B_(z,y) by conjugation at the right root. A rule F_z that transforms by conjugation at the right root gives Q_z the correct endpoint covariance.

For example, use the projection to the unit quaternion sphere of a weighted average of all V_(z,y), with real weights measurable in Z and invariant under the required gauges. Then
    Q_z=q_z (sum_y w_y B_(z,y))/|sum_y w_y B_(z,y)|.
If the denominator vanishes, use Q_z=q_z (equivariant fallback). This includes arbitrary nonlinear selection or weighting based on the revealed relative matrices, not just independent averaging of bare winding traces. Transverse tree transport itself can be long or selected deterministically. The proof does not require independence of the relative matrices or of the weights. More generally the common left-equivariance is exactly what permits factoring out q_z.

Conditional on Z, all F_z are fixed and the q_z are independent by section 2. Their conditional Fourier bounds are uniform over Z. Thus the product of the Q_z has conditional density relative to Haar satisfying (2) with
    gamma=N/max(1,72 beta K).                           (4)
When gamma>3 we obtain, for every measurable subset A of SU(2),
    Pr(W in A | Z) <= (1+eps(gamma)) Haar(A).
The corresponding lower bound with 1-eps holds when eps<1. Averaging proves the same bounds unconditionally. These are estimates for the ACTUAL original Wilson probability, not an independence approximation for smeared holonomies. They survive finite-base local weak limits at fixed N and beta for continuous observables, and for events with null boundaries under the uniform density comparison.

The scalar conjugacy angle alpha of Haar SU(2) has density (2/pi) sin^2 alpha on [0,pi]. The magnetic twist-eater winding lies at alpha=pi/2. For 0<delta<=pi/2, even this one necessary angular condition has probability
    Pr(|alpha(W)-pi/2|<=delta)
       <= (1+eps(gamma))(2 delta+sin(2 delta))/pi
       <= (1+eps(gamma)) 4 delta/pi.                  (5)
No independence of two thick perpendicular tubes is needed; failure of this single marginal concentration suffices to rule out joint small-angle concentration when this winding is used for one coordinate. The observable and its symmetric angle test are invariant under root conjugation and center signs. At fixed physical compact length N a and logarithmic tuning beta=O(log N), for any growing tube satisfying beta K=o(N), gamma->infinity. Thus (5) tends to zero for every shrinking delta. In particular averaging arbitrarily many paths of this class does not necessarily produce a weak-field variable.

For a regular transverse box of width w in all three transverse directions K is of order w^3. If smoothing is only within a fixed physical time slice, the cross-section has two transverse spatial coordinates and K is of order w^2. The obstruction therefore applies, for example, to the respective regimes
    w=o((N/beta)^(1/3)) or w=o((N/beta)^(1/2)).
These are sufficient regimes of failure for the specified class, not optimal necessary widths for all smearings. At fixed compact physical size the corresponding physical widths a w can vanish; a fixed NONZERO physical transverse width does not satisfy this sufficient failure regime. We have no concentration theorem in that larger-width regime. A nonlinear flow mixing q variables from multiple longitudinal cuts, or an observation not respecting the displayed common-left factorization, is outside the result. It would be incorrect to infer a no-go for all gradient-flow or renormalized holonomies.

## 4. Direct physical-state consequence for spatial tubes

There is a separate actual stationary physical transfer version. Choose the magnetic compact directions both spatial and use the original restored stationary window of Stage35 at times -1,0,1. A magnetic plaquette sign modifies the spatial positive half weights; the temporal kinetic transfer is unchanged, so the positive physical ground-state construction remains applicable. Put the entire transverse tube of section 2 in the central spatial slice. Include both neighboring spatial slices, all intervening temporal links and all other original links in Z. The exterior vacuum factors are fixed; each free tube link has at most six original incident faces, including temporal faces, which contain at most one central variable. The cut conditional factorization and (3)-(4) are unchanged. The complete physical orbit X_1 is Z-measurable. Only define physical functions of W whose rule is gauge covariant and whose inputs are central-slice variables, not future data.

For any square-integrable conjugation-invariant function G(W), let f=G(W)-E_mu G(W), and let v_H=Var_Haar(G). The conditional density lower and minimization over constants give ||f||_mu^2 >= (1-eps) v_H when eps=eps(gamma)<1. Subtract the Haar mean from G; by (2), its conditional mean has absolute value at most eps sqrt(v_H) by Cauchy-Schwarz. Centering this conditional mean decreases its norm. Hence
    ||E[f|Z]||^2 <= eps^2 v_H.
Using the physical one-step Markov identity and the tower property,
    ||P f||^2 = ||E[f(X_0)|X_1]||^2
               <= eps^2/(1-eps) ||f||^2.              (6)
Here P is the actual positive normalized physical stationary transfer, not the conditional convolution of q. The estimate extends from bounded G by truncation, using the density comparison. For E_r=1_[r,1](P), 0<r<=1, spectral calculus gives
    ||E_r f||^2 <= eps^2/[(1-eps) r^2] ||f||^2.        (7)
Thus on the entire centered observable subspace of a given thick transporter of the above form, including center-even class functions, the possible overlap with any near-unit physical band is small in the regime gamma->infinity. This is an upper on spectral weight of a restricted observable family, NOT an exclusion of light states. The latter might live entirely in the interacting relative variables or in other effective degrees of freedom. No assumption of existence of such a band is made.

This direct physical statement is why the failure of bare angular concentration cannot simply be repaired by the displayed transverse averaging at small width. Even arbitrary normalization of a centered function of W leaves its relative bound (7) unchanged. It does not apply to observables with unbounded coefficients depending on the exterior unless their conditional normalization is controlled separately, or to arbitrary functions of all the revealed relative variables.

## 5. Decision and source scope

The standard compact-group identities (1)-(2) are used here for a new specific thick-cut application of the earlier private-reservoir idea. The main partial result is the actual original-Wilson bound (4)-(7): common-left-equivariant transverse link averaging in the stated width regime has conditional Haar smoothing and loses low-band information. This addresses a larger class than the thin-path estimate, without assuming independent staples in a transverse plane. It does not establish a successful physically sized effective variable, the uniform weak-coupling expansion, or a gap surviving decompactification.

The recent preprint T. Misumi, Glueball bound state and mass gap at weak coupling in SU(2) lattice gauge theory on R^2 x T^2 with 't Hooft flux, arXiv:2612.00849v1, submitted 1 December 2026, has the fixed-N scope stated in its abstract, https://arxiv.org/abs/2612.00849. We checked that abstract again on 9 December 2026. Its fixed-N theorem is not refuted by these estimates. At fixed N and beta->infinity gamma tends to zero, so the new bound is uninformative. We have not independently verified the preprint's constructive expansion, or performed a theorem-by-theorem prior-art audit of (1)-(7). The standard Fourier, Haar integration and Casimir ingredients are not claimed original.

No uniform physical-scale effective-action control, joint continuum convergence, strict IR-slab inequality, or mass gap has been obtained. No numerical test, formal verification or independent proof review was performed. No new numbered milestone or closed fundamental gate is claimed. The next actual acceptance target requires a genuinely collective non-Abelian estimate on effective/renormalized data, not another refinement of this smoothing obstruction. Do not equate loss of information in a family of observables with absence of the true physical mass gap.
