# BP-03 — exact parallel angular-mask refresh dominated by physical transfer

Baseline 2921bf8356f865ad6197c1bcff7b1789087da1e7, 2026-12-09. Follow BP-03-ONE-SIDED-LOCAL-CROSS-RATIO.md. Replace the exponentially small cross-ratio comparison for a large fixed set by an exact randomized simultaneous refresh form. The refresh is with respect to the actual weighted half-space prior, not independent product Haar or the stationary marginal conditioned on an independently selected subset. A positive mask density alone cannot yield its collective gap.

## 1. Original stationary pair and positive splitting

Use the raw temporal-gauge lift of the stationary physical Wilson pair from the preceding note:
    dJ(x,y)=C^(-1) h(x)h(y) prod_e exp(beta x_e dot y_e) dx dy,
    h=b psi_0, pi(dx)=psi_0(x)^2 dx.
Here dx is product Haar on the m spatial SU(2) links, b contains half the spatial plaquette weight, and psi_0 is the actual positive ground state. The conditional expectation of an invariant f(Y) given X equals the physical Markov transfer applied to f. Put A(f)=E_J Var(f(Y)|X) and D(f)=<f,(I-P)f>_pi; D<=A<=2D. All statements below are at finite cutoff, and apply to raw functions for the lifted kernel as well.

For each spatial link e choose a deterministic finite measurable partition of the quaternion sphere into cells of chord diameter at most d_e<=2. It may be the single whole-sphere cell. Write L_e(y_e) for the label, and for each nonempty cell l define
    k_e(x_e,y_e)=exp(beta x_e dot y_e),
    c_e(x_e,l)=inf_(v in cell l) exp(beta x_e dot v).
The infimum is strictly positive and measurable in x_e (take the compact closure of the cell). Split k_e=c_e+(k_e-c_e) on that cell, and introduce M_e=1 for the constant part (erased link), M_e=0 for the remainder (active link). The augmented positive density is
    C^(-1) h(x)h(y) prod_(e:M_e=1) c_e(x_e,L_e)
                          prod_(e:M_e=0) [k_e(x_e,y_e)-c_e(x_e,L_e)].
Summing M over all masks recovers J exactly. Conditional on X,Y the indicators are independent Bernoulli with
    Pr(M_e=1|X,Y)=c_e(X_e,L_e(Y_e))/k_e(X_e,Y_e)
                      >= exp(-beta d_e).                (1)
The inequality follows from |X_e|=1 and the cell diameter. No spatial independence of X or Y is assumed. The construction is an asymmetric Edwards-Sokal type positive splitting adapted to the angular cells; general auxiliary-variable splitting is classical.

If d_e<=d for all e and p=exp(-beta d), the conditional mask count stochastically dominates Binomial(m,p), by the standard independent uniform coupling conditional on X,Y. Hence E|M|>=mp and
    Pr(|M|<mp/2 | X,Y)<=exp(-mp/8).                       (2)
This is the ordinary multiplicative Chernoff bound and includes the case beta=0 (all links erased). It is uniform in the unknown ground state.

## 2. Exact parallel refresh dominated by physical transfer

Let O=(L(Y),M,Y_active), where the observation records all cell labels and all values of the active links. Given O, the original one-sided weights and split density factor into a function of X times a function of the erased Y coordinates:
    h(X) prod_(e erased) c_e(X_e,L_e)
         prod_(e active) [k_e(X_e,Y_e)-c_e(X_e,L_e)]
    times
    h(Y) prod_(e erased) 1_(Y_e in cell L_e).
The fixed active Y coordinates are held throughout. This factorization establishes X independent of Y given O under the augmented measure. The conditional law of erased Y coordinates is precisely the h-weighted Haar law in the selected cells, with active coordinates held fixed. This is not a product law across the erased coordinates and not the pi-conditional law in general. It is well-defined for almost every O by disintegration; zero-density observations are irrelevant.

Thus
    E Var(f(Y)|X) >= E Var(f(Y)|X,O)
                   = E Var(f(Y)|O) =: R(f).            (3)
The first inequality is total conditional variance. Define a reversible positive Markov refresh H on pi: from Y sample O using its actual marginal conditional law given Y, then sample Y' from the law just described given O. The original pi marginal is preserved by construction, and
    R(f)=<f,(I-H)f>_pi,   0<=I-H<=I.
In particular
    D(f)>=(1/2) R(f).                                 (4)
This holds for every square-integrable physical f, regardless of gauge equivariance of the chosen labels. H need not itself preserve the physical subspace for deterministic non-equivariant partitions; we only use its quadratic form restricted to invariant functions. With the single whole-group cell the construction is equivariant under simultaneous spatial gauge transformations, and H preserves the physical subspace. Averages over multiple deterministic partitions remain bounded forms satisfying (3)-(4), by linearity of the inequality. There is NO external factor sech^2(beta k) for a mask with k erased links, and no summation multiplicity loss of an unbounded local form. The price is the changed refresh form and its actual distribution of masks and observed data.

The prior h contains the actual unknown psi_0. Its pointwise value has not disappeared from the refresh. In particular (3) does not give a parallel independent-coordinate update of pi, and even a large number of erased links may leave a global collective variable predictable from the active links or the labels.

## 3. Scale of the erased fraction and sharp product test

For the single whole-group cell d=2, (1) gives p=exp(-2 beta). If beta=O(log(1/a)) this fraction can be polynomially small in a, and its expected COUNT need not grow on every trajectory. At the natural angular scale d=beta^(-1/2), beta>=1, p=exp(-sqrt(beta)), which is subpolynomial in a at logarithmic tuning. At d=beta^(-1), p=exp(-1) is a positive constant. The latter partitions constrain updates to very small cells and reveal all coarse angular labels; a single partition can have zero R for nonconstant label-measurable functions. Averaging over partitions is allowed, but a collective lower for that average still needs proof.

In the special binary product control with uniform h and full cells, x_e,y_e are signs and k_e=exp(beta x_e y_e). The splitting c=exp(-beta) erases each coordinate with unconditional probability
    p_bar=exp(-beta)/cosh(beta)=1-tanh(beta),
independently over coordinates. Conditional on an erased coordinate, its Y sign is uniform. The induced H is exactly independent parallel sign refresh with rate p_bar. On products of sign characters of degree k it has eigenvalue (1-p_bar)^k. Its gap is p_bar, which equals the original transfer gap (the original transfer has eigenvalues tanh(beta)^k). Thus the parallel form can avoid the volume loss in product models, including all high-degree functions, unlike a sum of single-coordinate conditional variances. This is a control model and not a computation of the SU(2) spectral gap.

## 4. Strict positive countercontrol for arbitrary interacting half-space weights

The mask estimate by itself cannot imply a collective gap, even if all the temporal factors are the same bounded ferromagnetic binary interactions. Fix beta>0 and let the spatial state be m signs. Let h(y)=1 on the two constant configurations and h(y)=epsilon_m>0 otherwise, with h invariant under simultaneous sign reversal. Put epsilon_m=2^(-2m) exp(-3 beta m), and delta_m=(2^m-2)epsilon_m. Use the same joint formula h(x)h(y) exp(beta sum x_e y_e), normalizing it to probability.

This yields a reversible strictly positive transition with nonnegative spectrum: the unweighted temporal factor is a tensor product of the positive two-by-two matrices with diagonal exp(beta) and off-diagonal exp(-beta); multiplying by positive endpoint weights and normalizing the marginal is a congruence. It is not a Wilson spatial prior.

The two same-sign constant pairs alone have total unnormalized mass 2 exp(beta m). The opposite-sign constant pairs have weight 2 exp(-beta m), and the sum over pairs with at least one nonconstant endpoint is at most (4 delta_m+delta_m^2) exp(beta m), since every temporal factor product is at most exp(beta m). Hence the probability that at least one endpoint is nonconstant is at most 2 delta_m+delta_m^2/2. For the first-coordinate sign observable f, simultaneous sign symmetry gives mean zero and variance one. Its transfer form satisfies
    D(f)=2 Pr(f(X)!=f(Y))
        <= 2 exp(-2 beta m)+4 delta_m+delta_m^2 -> 0.
By (3)-(4) also R(f)<=2D(f)->0. Nevertheless every coordinate is erased with conditional probability at least exp(-2 beta), and (2) gives a positive density of erased coordinates with probability approaching one. Thus neither positive density nor a concentration estimate for the parallel mask can control the variance of a collective sign variable. The remaining active data or the half-space prior can preserve global information.

This is a rigorous counterexample to an inference for arbitrary positive endpoint weights, not a counterexample to the actual SU(2) Wilson prior. It shows what a Wilson-specific argument must rule out. A local marker or mask abundance statement, even simultaneous on an extensive set, is not sufficient.

## 5. Handoff

The new result is a bounded collective form (3) dominated by the actual physical transfer, with an extensive simultaneous update and explicit mask statistics. A sufficient next input would be a uniform physical lower R(f)>=c a Var_pi(f) (or the same lower for an average over overlapping partitions), using actual spatial interactions in h and the distribution of surviving data. Neither the ground-state prior nor the remaining physical long-wave modes are controlled by this note. Do not equate the mask count with variance capture. The argument works with Abelian bounded kernels as well, so it is not the independent non-Abelian mass mechanism. The full BP-03 and continuum gap remain open; no historical gate closure or stage-counter increment.

Prior art: R. G. Edwards and A. D. Sokal, Generalization of the Fortuin-Kasteleyn-Swendsen-Wang representation and Monte Carlo algorithm, Phys. Rev. D 38 (1988), 2009, DOI 10.1103/PhysRevD.38.2009 (publisher abstract inspected). Positive auxiliary bond splittings, conditional expectation refresh kernels and the Chernoff bound are standard. The candidate technical application is the asymmetric angular-cell split of the actual ground-state Wilson pair, the bounded all-function parallel form, its quantitative scale and the arbitrary-prior countercontrol. No originality certification or independent correctness review.

Diagnostics: 480 weighted finite quaternion-coordinate channels with m=1..4, 12 deterministic weight/function seeds, beta in {.1,.5,1,2,4}, and either antipodal signs or two nearby unit quaternions in a single cell. Explicit enumeration of all masks checked the exact original marginal, mask count lower and A>=R. Maximum relative reconstruction error 1.42e-15, minimum A-R slack 2.00e-6 and minimum erased-fraction slack 4.65e-5. These are finite control checks, not samples from the Wilson ground state. No executable files changed or full repository suite run. Archive the candidate derivation in ORIGINAL-PROOFS.md.
