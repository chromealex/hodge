# QM-51 — weighted angular coercivity obstruction for admissible bimodal endpoint mixtures

Baseline 27a161adb7d9cb433b57e3d45a64183f494444da, 2026-12-10. Follow QM-50. The proposed polynomial replacement of the exponential local comparison loss cannot follow from the abstract reference-fibre properties established in QM-50 alone. We construct a strictly positive smooth SU(2) fibre with two independent endpoint tilts of precisely the permitted type and prove an exponentially small upper bound on the marginal angular gap. This is not a counterexample to the actual Wilson vacuum or its physical gap. The stronger self-consistency properties of the actual vacuum are not imposed on this abstract example.

## 1. Exact admissible reference family

Let sigma denote normalized Haar on S^3, e=(1,0,0,0), beta>=1. Choose zero spatial staple field (allowed by |h_sp|<=4). Define an endpoint probability

    alpha_beta(dw) = cosh(5 beta e dot w) sigma(dw)/Z_5,

where Z_5=integral exp(5 beta e dot w) sigma(dw), equal also to the integral of cosh by reflection. It is the equally weighted mixture of normalized von Mises-Fisher densities with tilt vectors +5 beta e and -5 beta e. In particular it obeys exactly the mixture and field-norm restriction and the polynomial Haar density upper bound D_5(beta) in QM-50. Take w,v independent with this reference law. The joint tilted midpoint law is

    pi_beta(dq,dw,dv) proportional to exp(beta q dot (w+v))
                   sigma(dq) alpha_beta(dw) alpha_beta(dv).

This is exactly the QM-50 abstract conditional-kernel structure with h_sp=0, endpoint halves independent, strictly positive smooth reference factors, and |B|=|w+v|<=2<=6. It is invariant under simultaneous sign reversal of q,w,v and under rotations fixing e. Its midpoint marginal nu_beta is strictly positive and smooth. The event B=0 has probability zero. No claim is made that alpha_beta is the reference marginal of a particular actual Wilson spatial exterior; it need not satisfy the remaining full vacuum eigenfunction constraints. The choice of e is a frozen reference axis for the abstract fibre, not a proof of a gauge-invariant physical excitation.

Let Q be conditional angular averaging at fixed w,v and fixed B dot q (B=w+v), and R the Haar-commutator angular kernel of QM-49. Let Jf=f(q). The marginal angular generator is A=J*(I-R)J. The exact QM-49 conditional bounds give

    0 <= A <= J*(I-Q)J <= J*(I-F)J,

where F is conditional expectation onto (w,v) alone. The following upper bound thus applies even to the more powerful full midpoint heat-bath replacement at fixed w,v, not just to commutator angular updates.

## 2. A sign mode that is hard to erase

Take f(q)=sign(e dot q), with arbitrary value on the equator (a null set). By simultaneous sign reversal its mean is zero, and its variance is one. Define the predictor g(w,v)=sign(e dot (w+v)), with arbitrary sign at equality (also a null set). The conditional-variance variational principle gives

    <f,A f> <= E_pi Var(f(q)|w,v) <= E_pi |f(q)-g(w,v)|^2
             =4 Pr_pi(f(q)!=g(w,v)).

Introduce independent latent signs s,t in {-1,+1} with weight 1/4 in the endpoint reference mixture. In the augmented joint probability, after the common normalizers cancel, the weight relative to sigma^3 and uniform signs is exp(beta F_st), where

    F_st = 5 s e dot w + 5 t e dot v + q dot (w+v)
         = (5s e+q) dot w + (5t e+q) dot v.

The event of wrong prediction is contained in (e dot q)(e dot (w+v))<=0. We prove on this event

    F_st <= 2 sqrt(26).

By simultaneous reversal of q,w,v,s,t it suffices to take e dot q>=0 and e dot (w+v)<=0. If s=t=+1, the term 5 e dot (w+v)<=0 and q dot (w+v)<=2, so F_st<=2. If s=t=-1, Cauchy-Schwarz gives F_st<=2 |q-5e|<=2 sqrt(26). For opposite signs, irrespective of the prediction event,

    F_st <= sqrt(26+10 e dot q)+sqrt(26-10 e dot q) <=2 sqrt(26)

by concavity of sqrt. Equator ties may be ignored; the same bound holds on either sign-compatible half of the tie by reversal. Thus the unnormalized wrong-prediction mass is at most exp(2 sqrt(26) beta).

## 3. Partition lower and explicit exponentially small gap upper

For the common augmented normalizer Z, retain latent s=t=+1 and s=t=-1 (combined latent weight 1/2), and restrict all three q,w,v to the S^3 cap of geodesic radius beta^(-1/2) about s e. Since beta>=1 this radius is <=1<pi/2. Its Haar mass is >=c0 beta^(-3/2), c0=8/(3 pi^3), by the normalized S^3 radial density and sin(theta)>=2 theta/pi. Each endpoint has s e dot w>=1-1/(2 beta), and the geodesic distance between q and either endpoint is at most 2 beta^(-1/2), giving q dot w>=1-2/beta and similarly for v. Consequently F_st>=12-9/beta on those product caps. Hence

    Z >= (1/2)c0^3 beta^(-9/2) exp(12 beta-9).

Combining the two bounds,

    gap(A) <= <f,A f>
       <= min(1, C beta^(9/2) exp[-lambda beta]),
    lambda=12-2 sqrt(26)=1.8019609728...,
    C=8 exp(9)/c0^3.

Here gap(A) is the infimum of the Rayleigh quotient on the mean-zero midpoint space; no assertion that the sign function is an eigenfunction is made. The same upper applies to the full conditional midpoint generator I-J*FJ. The cap and energy inequalities prove the result without a small-noise asymptotic or numerical estimates. The polynomial prefactor is crude. In particular for every fixed c>0,p>0 this upper is eventually smaller than c/(1+beta)^p.

The example still has polynomial reference-axis dispersion by the QM-50 proof; it has the same strictly positive angular-fibre gap 8/9 for every nonzero axis. Thus even these two properties together do not guarantee a polynomial marginal angular gap after reweighting by the midpoint temporal coupling. The obstruction is inference of the sign of the central mode from the temporal neighbors, not failure of the local angular harmonics estimate. Both the actual-witness and Haar-commutator variants have forms bounded by full conditional variance and hence face the same abstract obstruction.

On the inherited logarithmic trajectory this particular upper has exponent lambda*kappa about 0.6695, below 1. Thus it rules out the proposed uniform polynomial bound for this abstract class but does NOT by itself rule out an order-a lower even in the example, much less in Wilson theory. Nor does it prove that the exp(-12 beta) loss in QM-50 is optimal.

## 4. Corrected acceptance target

The previous target was too strong if restricted to the known field-amplitude and reference-axis estimates. To prove a polynomial local comparison for actual Wilson vacuum fibres, an additional genuinely Wilson-specific constraint is necessary: e.g. a quantitative bound on antipodal/multiple-mode weights in the endpoint reference factors, an overlap or conductance lower on the actual reweighted fibre, or a low-band restriction that excludes such sign modes. None follows from the one-link mixture representation by itself. In addition the independent collective volume problem remains, even if a useful single-link comparison can be recovered. The next step should exploit the full self-consistency Omega=lambda0^-1 M C M Omega or the spatial compatibility constraints on its conditional endpoint factors. No BP, IR, SSC or continuum gate closure.

## 5. Prior art and controls

Multimodal mixtures and poor functional-inequality constants are well-known; see Andre Schlichting, Poincare and Log-Sobolev Inequalities for Mixtures, Entropy 21 (2019), 89, DOI 10.3390/e21010089, abstract inspected (https://pmc.ncbi.nlm.nih.gov/articles/PMC7514199/). The example here concerns the specific marginal angular update and permitted SU(2) endpoint mixture structure, not the general discovery of metastability. Conditional-variance regression and elementary Laplace-type cap bounds are standard. Candidate technical increment: the explicit sign predictor, uniform constrained energy ceiling, and the exponential upper bound in exactly the QM-50 abstract input class. No exhaustive novelty audit or independent review.

Executed 123574 deterministic JS controls in an isolated runtime: 119560 constrained/unconstrained latent-sign energy inequalities, 4000 cap energy checks, 7 finite signed-coordinate reference mixture variance/prediction checks, and 7 scale/constant arithmetic checks. Unit quaternions generated by normalized cube vectors are for algebra checks only, not Haar sampling. The finite signed-coordinate law is an algebra diagnostic, not the continuous counterexample's spectrum. Full repository suite and actual Wilson simulations not run. Companion qm51-test.mjs reproduces the controls.
