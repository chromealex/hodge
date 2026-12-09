# Stage 232 — gauge-invariant boundary source and pair-form obstruction

Baseline 1bd14be2a86efdc4434223ffd721b1f14ea4a8ee. Actual untwisted SU(2) Wilson measure and its Stage218 retained skeleton I_B, with even b>=4, B a multiple of b, compatible spatial periods at least 2B, and compatible temporal circumference. The purpose is to test a possible next step after Stage231: controlling retained source correlations by an all-exterior local conditional angle, even on invariant functions. The result is a negative feasibility theorem for this particular approach, not a physical mass-gap estimate. Independent review required.

## 1. Two adjacent retained temporal links with untouched original stars

Let e be the positive temporal edge at a spatial supergrid vertex x and fine time t. Let f be the positive temporal edge at x+e_1 at the same time. Both are retained. The vertex of f lies on two transverse spatial supergrid planes, so every original face containing f is wholly retained: a time-space face changes at most one spatial coordinate and at least one of the two plane coordinates remains fixed. For e the same assertion follows from all three plane coordinates being on the grid (Stage219). Thus all eleven distinct original plaquettes incident to e or f are wholly retained. They share exactly one plaquette. No deleted-cell integral depends on either variable, because such a dependence would require an affected original plaquette containing that variable.

Condition the actual retained law on all its links except e,f, denoting that exterior by R. With q,r the two unit quaternions, their conditional density is precisely the product of those eleven original Wilson factors, normalized on Haar squared. This is a positive continuous conditional density for every R and holds without any approximation of the integrated interior. The same argument applies in a restored stationary window with the witness strictly in its interior and vacuum endpoint factors independent of e,f.

## 2. A frustrated exterior on the actual retained graph

Use the cancellation construction of Stage95 on these specific retained temporal stars. Set all spatial exterior links to I. The five other temporal neighbors of e and the five other temporal neighbors of f are distinct, since the spatial nearest-neighbor grid has no triangles and the periods are at least eight. All ten links are retained because their respective incident witness plaquettes are wholly retained. Independently for each list of five assign
    I, (-1+i+j+k)/2, (-1-i-j-k)/2, i, -i.
All are unit quaternions and their sum is zero. Set remaining retained exterior links arbitrarily, for example I. Denote this exterior by R_*.

For any incident time-space plaquette with spatial edges identity its scalar trace is the ambient dot product of the two temporal link quaternions (orientation reversal does not change scalar trace). Hence the ten individual staple contributions cancel exactly, leaving the shared plaquette trace q dot r. At R_* the actual conditional density is
    pi_*(dq,dr)= exp(beta q dot r) dq dr / z(beta),
    z(beta)=int exp(beta q_0)dHaar(q).
Both marginals are Haar by rotational invariance. Writing m(beta)=z'(beta)/z(beta), conditional means satisfy E[r|q]=m(beta)q and E[q|r]=m(beta)r. In particular 0<=m(beta)<1 at finite beta, and Stage30 gives
    m(beta)>=max(0,1-3/(2 beta)) for beta>0.
At beta=0 use m=0. One can also derive the bound by integrating the derivative of t exp(-beta t)sqrt(t(2-t)) for t=1-q_0, obtaining beta E t=3/2-(1/2) E[t/(2-t)]<=3/2.

## 3. The obstruction is observable with actual gauge-invariant sources

In each list of five neighbors select the face whose opposite temporal edge has been assigned I. Denote the scalar traces of these two distinct original plaquettes by F and G, choosing F incident to e and G incident to f. Neither face is the shared face. All links of both faces are retained. F depends only on q and R, G only on r and R; both are real continuous gauge-invariant functions, with |F|,|G|<=1. At R_* they are exactly q_0,r_0. Under pi_* each has mean zero and variance 1/4, and
    Cov(F,G|R_*)=m(beta)/4,
    Corr(F,G|R_*)=m(beta).                               (1)
Equivalently the connected mixed derivative at zero of the conditional log partition with sources sF+uG is m(beta)/4. No gauge-dependent quaternion coordinate has been proposed as a physical observable: the actual sources are closed plaquette traces, using their values in one exterior only to evaluate the integral. The source supports share no free variable after conditioning; the interaction comes from the original surviving shared plaquette, not from externally inserted sources.

All conditional moments are continuous functions of R because the pair kernel is strictly positive continuous and integration is over a compact product. The retained marginal on R has a strictly positive continuous density relative to product Haar in the finite periodic setting. Thus every neighborhood of R_* has positive probability; the same holds in the interior stationary-window setting. It follows that the essential supremum of the conditional normalized correlation of these gauge-invariant sources is at least m(beta), which tends to one as beta->infinity. This is stronger than merely showing a bad angle between raw link coordinates. It does NOT assert that such exteriors have a probability bounded away from zero in any limit.

## 4. Invariant-subspace form obstruction for the pair of retained-coordinate updates

Let E_e,E_f be conditional expectation on all retained coordinates except e or f, respectively, in L2 of the actual retained law, and Q_e=I-E_e, Q_f=I-E_f. These are orthogonal projections preserving gauge-invariant functions because the conditional measures and sigma algebras are equivariant. This is an auxiliary conditional-resampling form, not the physical transfer Hamiltonian.

Test the anticommutator inequality on the invariant function v=F+G. At R_*,
    Q_e v=F-mG,    Q_f v=G-mF.
Conditional inner products are in pi_*. Equation (1) gives
    ||Q_e v||^2=||Q_f v||^2=(1-m^2)/4,
    <Q_e v,Q_f v>=-m(1-m^2)/4.
Therefore the local form ratio at R_* is
    <v,(Q_e Q_f+Q_f Q_e)v>_*/<v,(Q_e+Q_f)v>_* = -m(beta).
In this display the operators are the conditional projections on the pair fiber; both preserve R, so their global forms disintegrate into the same local forms. The denominator is positive at every finite beta.

To transfer the witness to the GLOBAL invariant L2 subspace, fix any c<m(beta). The local conditional ratio is continuous near R_* by compactness, strict positivity and continuity of the single- and double-coordinate conditional integrals. The set A of exteriors on which the denominator is positive and the local ratio is less than -c is open and gauge invariant: both sources and the conditional projections are equivariant, and their integrated inner products are invariant under gauges acting on R. The marginal gives A positive measure. Use the globally invariant bounded L2 test v_A=1_A(R)(F+G). Multiplication by this exterior indicator commutes with both projections. Integrating the strict conditional inequality over A yields
    <v_A,(Q_e Q_f+Q_f Q_e)v_A>
       < -c <v_A,(Q_e+Q_f)v_A>.
The denominator remains strictly positive. Taking arbitrary c<m(beta) proves that any universal coefficient rho in
    Q_e Q_f+Q_f Q_e >= -rho(Q_e+Q_f)
on the gauge-invariant subspace of THIS retained law must satisfy rho>=m(beta). Thus the optimal coefficient cannot stay bounded away from one at weak coupling. The general upper rho=1 follows from positivity of (Q_e+Q_f)^2, so the optimal coefficient tends to one. The witness is in fact neutral under spatial center seam flips, because elementary plaquette traces and the local form functions are invariant under those flips; the exterior event defined by the local form inherits the symmetry. The same obstruction therefore holds if one restricts further to the center-even subspace. This extends the raw-pair witness of Stage95 to a specific physical-invariant and neutral retained form, without importing Stage95's full-volume finite-size geometry.

## 5. Handoff and limits

New result: actual retained boundary conditional source response (1) and a gauge-invariant, even-sector localized anticommutator witness. Stage231's beta-independent localization applies to the ORIGINAL conditional product of deleted groups with weak inserted sources. It cannot be extended to adjacent retained plaquette sources by claiming gauge invariance eliminates all strong worst-exterior pair angles. Neither raw coordinate changes nor the invariant restriction removes this explicit witness.

The result is a worst-exterior/auxiliary-resampling obstruction only. The test can concentrate on very rare boundary configurations. It does not lower-bound unconditional source covariance, the physical low-band weight of the exterior event, or the time-separated maximal correlation of the actual retained stationary path. It does not rule out a typical-exterior, energy-relative, block-scale or vacuum-specific comparison, nor prove that an optimized collective finite-size method fails on this retained graph. No estimate for the second term of Stage231's full covariance decomposition at physical time separation has been obtained.

Research decision: pause all-exterior pair-angle routes on the raw retained skeleton, including the neutral invariant version. A viable continuation needs an independent estimate on the actual vacuum-weighted collective boundary law that does not take this worst-exterior supremum, or a new retained map with a verified physical-spectrum bridge. All six global continuum gates remain open. No numerical integration, full tests, independent proof verification, or mass-gap theorem claimed. The exact geometric and Haar identities inherited from Stages218,219,95,30 and the present invariant-form argument require independent review.
