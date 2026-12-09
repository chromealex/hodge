# Stage 240 — antisymmetric two-copy transfer and a sign-loss obstruction

Baseline 7cc934c50ca44bbb8c610984af5a087bdb5cfb2d. Change of research route: retain cancellations in the exterior square of the actual physical transfer rather than infer infrared contraction from local weak-field action estimates. Exact algebra for the isotropic SU(2) Wilson operator at each finite spatial torus, and a quantitative negative control for a specified anisotropic Wilson model with zero spatial coupling. Neither the exterior-power construction nor the determinant identity is a novelty claim. The new feasibility test concerns discarding the determinant sign. No weak-coupling physical gap, nonperturbative physical scale or continuum construction is proved. Independent review required.

## 1. Eliminate the vacuum algebraically, not by an approximate vacuum subtraction

Let T be the actual positive compact trace-class physical transfer on H=L2(X/G,m) with m the pushforward of product Haar, and kernel
    T(U,V)=w(U) w(V) b(U,V),
    b(U,V)=int_G exp(beta sum_e U_e dot (g.V)_e) dg.
An optional common kinetic normalization cancels in every ratio. The genuine interacting spatial half weight w is retained. The kernel is strictly positive, its simple top eigenvalue lambda0>0 has a positive eigenfunction, and the remaining eigenvalues lambda_j are nonnegative, by Stage27. Let A_-=(I-Swap)/2 on H tensor H, and let H_- be its range. Define
    W=(T tensor T)|H_-.
On the orthonormal exterior products phi_i wedge phi_j=(phi_i tensor phi_j-phi_j tensor phi_i)/sqrt(2), i<j, the eigenvalues are lambda_i lambda_j. Thus
    ||W||/||T||^2 = lambda1/lambda0.                     (1)
At blocked time B the analogous ratio is (lambda1/lambda0)^B because exterior powers respect products. No eigenfunction of the vacuum needs to be evaluated to FORM W; normalization by the actual top eigenvalue or an equivalent ratio estimate is still essential. The positive normalized stationary transfer P is unitarily equivalent to T/lambda0, hence its exterior-square norm is the full first excited ratio.

On the ordered-pair Hilbert space the zero extension of W has kernel
    D(U,V;X,Y)/2,
    D=T(U,X)T(V,Y)-T(U,Y)T(V,X).                       (2)
This kernel is antisymmetric in each pair separately. It is not a Markov probability kernel. The underlying operator is positive semidefinite on H_- despite its signed entries. The factor 1/2 is required with integration over all ordered pairs; there is no further factor when acting on antisymmetric functions since the exchanged term then contributes the same integral as the direct term. A different convention using one representative of each unordered pair must change the reference measure and kernel together.

For the centered neutral excitation above the true vacuum, use H_0, the even-under-all-spatial-center-seams subspace, and take exterior square OF H_0 (equivalently of its neutral quotient transfer). This is not the same as projecting H_- only onto simultaneous total even parity: that latter space includes pairs from the same odd sector. For the entire physical mass gap retain the full H_-.

## 2. Exact determinant Gram expansion using actual gauge-integrated loop features

Use Stage200's absolutely convergent kinetic kernel expansion
    b(U,X)=sum_L W_L F_L(U) F_L(X),
    W_L>=0, |F_L|<=1, sum_L W_L=b(I,I)<infinity.
Each feature F_L is the product of scalar traces of the actual strand circuits, with its definite center character. Define t_L(U)=sqrt(W_L) w(U) F_L(U). Thus T=sum_L |t_L><t_L|, with trace-norm convergence since sum ||t_L||^2<=||w||_infinity^2 sum W_L<infinity at each fixed lattice.

Fix any ordering of the countable strand configurations. Direct expansion and antisymmetry give
    D(U,V;X,Y)
      = sum_(L<M) [t_L(U)t_M(V)-t_M(U)t_L(V)]
                  [t_L(X)t_M(Y)-t_M(X)t_L(Y)].           (3)
In particular the entire diagonal L=M cancels BEFORE any bound is taken. Proportional feature pairs contribute exactly zero as well. If the two trace products share a common factor G, their antisymmetric bracket in unweighted features factors as G(U)G(V) times the antisymmetric bracket of the remaining products. This is an exact algebraic simplification, not a claim that disjoint remaining loops are independent or that all common factors can be dropped.

Equation (3) is absolutely convergent at fixed volume by the feature bound and the finite sum of W_L. With normalized wedges t_L wedge t_M, (2)-(3) give W as the positive Gram sum of these wedge features. In the neutral-only version first discard every feature with nontrivial character by the orthogonal projection in H, THEN form wedges. The representation still keeps the interacting w and the correct normalization from (1). Loop features are signed; neither (3) nor the positive Gram coefficients define a positive conditional loop probability for the two-copy endpoint kernel.

The Gram representation supplies a way to perform cancellations algebraically prior to estimates. It does NOT supply an upper on (1). For example bounding each bracket in absolute value by 2 times the product of the feature sup norms can lose all cancellation. The following control establishes that even a much stronger procedure, using the exact absolute value AFTER summing the determinant, fails to yield a uniform contraction in a genuine gapped gauge-invariant Wilson example.

## 3. Meaning of the absolute determinant operator

On the actual stationary physical L2(mu) take the ground-state normalized P with symmetric Markov density p(x,u) relative to mu, at any fixed finite spatial lattice and finite coupling. Define on the full ordered pair space
    A((x,y),(u,v))=|p(x,u)p(y,v)-p(x,v)p(y,u)|/2.
This is a nonnegative symmetric kernel invariant under each pair swap, hence it preserves the symmetric subspace and annihilates the antisymmetric subspace. Every row integral is <=1 by the triangle inequality and the Markov normalization. By symmetry and the elementary Schur bound its operator norm on pair L2 is <=1. For antisymmetric f the signed exterior-square kernel satisfies |W_normalized f|<=A |f|, so it is a candidate upper comparison.

Define two probability laws of four ordered physical orbit variables:
    d nu=p(x,u)p(y,v) d mu(x)d mu(y)d mu(u)d mu(v),
    d nu_cross=p(x,v)p(y,u) d mu(x)d mu(y)d mu(u)d mu(v).
They are the correct and crossed pairings of two independent stationary transitions. By direct integration, with TV defined as supremum over events,
    <1,A 1> = TV(nu,nu_cross) <= ||A|| <=1.              (4)
The constant test here belongs to the symmetric space of A; it is NOT an antisymmetric physical excitation. In the signed operator the same test is annihilated exactly. Thus if the pairing labels can be inferred from extensive endpoint data, even a correct absolute-value comparison loses its uniform contraction. This is a global norm statement rather than just a worst-exterior cross-ratio obstruction of Stage229.

## 4. An exact gapped gauge-invariant control: zero spatial Wilson coupling

Use the actual ANISOTROPIC Wilson model with beta_s=0 and fixed beta_t>0, spatial periods even and >=4, as allowed in Stage43. The unprojected raw transfer is the independent product of the normalized one-link convolutions
    k(q)=exp(beta_t Re q)/z(beta_t),
    z(beta_t)=int exp(beta_t Re q)dHaar(q).
Its top eigenfunction is constant and stationary raw measure is product Haar. The physical transfer is its restriction to vertex-gauge-invariant functions, equivalently the gauge-projected orbit transition. Raw stationary endpoint pairs push forward to that physical pair law, since the transfer commutes with the spatial gauge projection. This is an actual anisotropic lattice gauge model, NOT the isotropic four-dimensional weak-coupling trajectory.

The one-link convolution is positive semidefinite (the original exponential dot-product Gram kernel) and has a constant minorant e^(-2 beta_t), since its unnormalized kernel is >=e^(-beta_t) and its normalization <=e^(beta_t). On centered one-link functions its norm is therefore at most q=1-e^(-2 beta_t)<1: subtract the minorant, divide by the remaining mass to obtain a symmetric Markov contraction. The tensor product splits according to which factors are constant and which are centered, so the complete raw excited norm is <=q INDEPENDENTLY of the number of spatial links. Its physical invariant restriction has the same upper, as does the centered neutral restriction. In particular (1) is <=q for every volume in this model. A positive dimensionless spectral gap is proved for this control without appealing to the unsolved continuum theory.

Choose a family of m vertex-disjoint elementary spatial plaquettes, for example (1,2)-oriented faces with bases all coordinates even. There are m=V_s/8 such faces. They are edge-disjoint as well, including on periodic seams. Let F_j(X)=Re U_(p_j)(X). These are actual gauge-invariant, center-even observables. Each is centered under raw product Haar, with variance 1/4, since the product of four independent Haar link variables is Haar on S^3.

Put r=E_k Re q in (0,1). Its positivity follows by pairing positive and negative scalar coordinates in the strictly positive tilt, and its strict upper from full support. The fundamental quaternion mean under each one-link convolution conditional on its initial link is r times that initial quaternion. Independence of all four links' raw transitions and real multilinearity of the ordered quaternion product (inversion is conjugation on the unit group) yield exactly
    P F_j=r^4 F_j,    E F_j(X) F_j(U)=r^4/4.
This is an equality on the physical orbit space because F_j is gauge invariant. It also provides explicit nonzero physical excited modes in the neutral sector. There is no assumption of independence of arbitrary orbit coordinates; the listed plaquette trace pairs are independent because they use disjoint raw links in the product kinetic path.

Under nu of section 3 use the statistic
    Z_j=[F_j(x)-F_j(y)] [F_j(u)-F_j(v)],
    S_m=sum_(j=1)^m Z_j.
The Z_j are independent across the specified faces under the actual raw product path, and their joint distribution is the same after passage to the physical or even quotient because all are invariant. They lie in [-4,4]. Independence of the two replicas and the covariance above give E_nu Z_j=r^4/2. Under nu_cross the joint law is that of their negatives. Hence Var(S_m)<=16 m in both laws and Chebyshev gives
    Pr_nu(S_m<=0)<=64/(m r^8),
    Pr_nu_cross(S_m>0)<=64/(m r^8).
The same event S_m>0 tests (4) and proves
    1 >= ||A|| >= [1-128/(m r^8)]_+ -> 1.                (5)
All limits in (5) are at fixed positive beta_t with spatial volume tending to infinity. At beta_t=0 the statistic has zero signal and the claim is not made. If restricting to the neutral quotient first, the identical proof applies because the observations F_j are center even and its stationary two-copy law is the corresponding pushforward. At any fixed integer blocked time B>=1, replacing P by P^B replaces r by r^B in the preceding moment argument and the same large-volume limit holds, while the actual exterior-square norm is <=q^B.

Thus replacing the determinant by its modulus cannot prove a volume-uniform strict contraction by its ordinary L2 operator norm, even at any fixed blocked time in this explicitly gapped model. This obstruction is not a claim that every cancellation-preserving comparison fails or that the absolute operator has norm one in the isotropic model. It is a precise negative control for the proposed sign-free route, using physical invariant observables, rather than a toy nonphysical tensor-product Hilbert space. In fact the effect persists after quotienting all center symmetries.

## 5. Handoff and next genuine acceptance target

The exterior-square identity (1) and the exact loop determinant (3) are a new organizing route within this repository, not a new general algebraic theorem. The actual anisotropic control (5) explains why simply discarding the determinant sign, even AFTER the two terms are subtracted, is not a viable volume-uniform method. Retain the signed antisymmetric space throughout. A further step should find a specific cancellation-preserving local or multiscale representation and independently estimate it, with the original spatial interaction w included. In particular test any claimed coercivity mechanism against a free massless Abelian field with arbitrarily small nonzero Fourier frequency, and against the explicitly gapped control above. Do not equate any finite-volume eigenvalue identity with a positive mass estimate. Unknown vacuum eigenfunction subtraction is avoided by the ratio but unknown normalization and the physical scale are not solved. No claim that this research direction is unprecedented is justified without a separate literature audit. No six global continuum gates are closed. No numerical Wilson integration, full tests, independent proof verification, or mass-gap theorem claimed.
