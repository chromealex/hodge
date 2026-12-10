# QM-43 — volume-uniform gap for weakly coupled zero-mode parent Hamiltonians

Baseline 9520f08abf5ba63dd6d9eedd325927983b2e9e33, 2026-12-10. Follow QM-42. This stage proves an explicit uniform-in-block-count spectral gap for a declared interacting parent Hamiltonian constructed from the QM-42 vacuum. It does NOT prove that Wilson block integration produces this Hamiltonian, its vacuum weight, or its small interaction constants. The mechanism is a classical Dobrushin-type conditional Poincare comparison, with a self-contained two-projection proof.

## 1. Declared model and local scale

Let K=-Delta+sum_(i<j)|X_i cross X_j|^2 on R^9, with unique positive normalized ground state phi and energy E0. QM-42 section 3 applies also to the full space and gives its first positive excitation gap delta0>exp(-250000). Use the full-space gap, not just the gap on residual singlets, since a conditional function can have arbitrary dependence on its own coordinate. The vacuum probability measure nu(dX)=phi(X)^2 dX satisfies

    delta0 Var_nu(f) <= integral |grad f|^2 dnu.

This follows from the ground-state transform of K-E0 by integration by parts on smooth compactly supported functions, followed by form closure.

Take any finite simple undirected graph of blocks, maximum degree D. Let W=sum_(ij) w_ij(X_i,X_j) where the real bounded smooth pair functions have oscillation sup w_ij-inf w_ij<=b; assume invariance under the desired simultaneous global SO(3) color rotation. Independently invariant w are allowed. Define

    mu(dX)=Z^-1 exp(-W) product_i nu(dX_i),
    Phi=Z^-1/2 exp(-W/2) product_i phi(X_i).

Define the parent Hamiltonian H by the unitary image under f->Phi f of the closed weighted gradient form integral sum_i |grad_i f|^2 dmu. For each fixed finite graph the density tilt is bounded above and below relative to the product, so the weighted Sobolev form is closed (equivalently use closure of smooth compactly supported functions). Its exact ground state is Phi at zero energy. On smooth compactly supported functions it is the Schrödinger expression -sum_i Delta_i+sum_i (Delta_i Phi)/Phi. The parent potential is therefore adjusted to its declared correlated vacuum; it is NOT simply sum_i K_i plus the multiplication W. For example choose w_ij=b(1-F(X_i)F(X_j)), F(X)=exp(-|X|^2). This is a genuine nonfactorizing interaction if b>0 and the graph has an edge, invariant even under independent residual color rotations at each block. This particular example is not a Wilson magnetic interaction.

The physical-scale auxiliary Hamiltonian is (g_B^(2/3)/(2 ell)) H, with block length ell>0 and declared effective coupling g_B>0, using the QM-42 dilation. For a fixed finite graph this defines the entire model without approximation.

## 2. Two-coordinate conditional angle

Let E_i denote conditional expectation given all coordinates except i in L^2(mu); A_i=I-E_i are orthogonal projections. If i,j are nonadjacent, their conditional joint measure given the rest factors and E_i,E_j commute, hence A_i A_j+A_j A_i>=0.

If i,j are adjacent, fix the other coordinates. The conditional two-site probability pi has density proportional to exp(-w_ij) with respect to a product alpha times gamma, where the factors absorb all interactions with frozen neighbors. Normalization gives density between exp(-b) and exp(b). Each marginal density relative to the corresponding reference factor obeys the same bounds by integration. Consequently

    exp(-3b) <= d pi/d(pi_i times pi_j) <= exp(3b).

For pi_i- and pi_j-centered functions u(x),v(y), their covariance is the integral of u v times (density-1) against the product marginals. By Cauchy-Schwarz it is bounded by rho ||u|| ||v||, rho=min(1,exp(3b)-1). In particular the two orthogonal projections E_i,E_j on the centered conditional fibre have range angle at most rho. For completeness, the map S from the orthogonal direct sum of their centered ranges into the centred fibre, (u,v)->u+v, has squared norm <=1+rho by the covariance estimate. Its product SS* is E_i+E_j on this fibre. Therefore F=A_i+A_j>= (1-rho) I on the centered fibre, and F annihilates constants. Spectral calculus gives F^2 >=(1-rho)F. Since A_i^2=A_i, A_j^2=A_j, subtract F to obtain

    A_i A_j + A_j A_i >= -rho (A_i+A_j).

Integration over the frozen coordinates proves the operator form inequality globally. This derivation does not assume pairwise independence or commutation for neighbors.

## 3. Uniform tensorization

Set L_hb=sum_i A_i. It is a bounded nonnegative self-adjoint operator for every finite graph. Expanding its square and using the adjacent-pair inequality and nonnegative nonadjacent contributions,

    L_hb^2 >= (1-D rho) L_hb.

Assume D(exp(3b)-1)<1 (if D=0 the result holds without a restriction). The kernel consists of constants: each A_i annihilating f implies that f is a function of all coordinates except i. Since mu is equivalent with bounded density to the finite product nu, this measurability and square-integrability also hold under the product. The commuting product conditional expectations onto the complements compose to the constant expectation, so f is constant. By spectral calculus the spectrum of L_hb off constants lies in [1-D rho,infinity), because t^2 >=(1-D rho)t forces every positive spectral value t to be at least that constant. Thus

    [1-D(exp(3b)-1)] Var_mu(f)
        <= sum_i integral Var_mu(.|X_except_i)(f) dmu.

This is a variance approximate tensorization estimate with no block-count loss. The proof does not claim optimal constants. It is an elementary alternative application of classical high-temperature Gibbs theory; it is not a novel general Dobrushin theorem.

## 4. Local gradient comparison and parent gap

For each conditional one-block probability nu_i, the tilt from nu has log oscillation <=Db. Write its density r_i relative to nu and m_i=inf r_i, M_i=sup r_i, so M_i/m_i<=exp(Db). By the variational formula for variance as an infimum over constants and the local gradient inequality,

    Var_nu_i(f) <= M_i Var_nu(f)
       <= (M_i/(m_i delta0)) integral |grad_i f|^2 dnu_i.

The factor is exp(Db), not exp(2Db); it uses the ratio rather than separate normalized density bounds. Integrating and inserting section 3 proves

    gap(H) >= delta0 exp(-Db) [1-D(exp(3b)-1)].

H is nonnegative with simple ground state; the estimate is on all states orthogonal to Phi, hence also on the declared global color singlet subspace. By scaling the physical auxiliary gap is at least g_B^(2/3)/(2 ell) times the displayed bound. For a cubic graph D=6 the sufficient interval is b<log(7/6)/3=0.05138356... . At b=0.02 the retained factor exceeds 0.55 (numerically 0.5578558555). The proof applies uniformly over finite block sets of arbitrary size with the same degree bound. It also gives a Poincare inequality for local smooth cylinder functions in any infinite-volume weak local limit for which their bounded function and gradient expectations converge: pass the finite inequalities to the limit. No construction of an infinite-volume quantum vacuum representation is needed or claimed.

## 5. What would be needed from actual Wilson theory

The bound has the required absence of 1/L suppression with total box size L if ell and g_B stay fixed. However it assumes a local vacuum-weight representation with bounded pair log interactions and a uniform local conditional gradient gap. None of these properties has been derived for the actual Wilson transfer. In particular compact plaquette variables and local gauge constraints are not identified with independently coordinatized R^9 blocks; a weak bare coupling does not imply small renormalized inter-block log oscillation, and a bare g_B tending to zero would make even this bound degenerate. The parent potential contains vacuum-dependent derivative terms and is not the physical magnetic energy. One cannot infer gap stability for an arbitrary sum of bounded or positive multiplication interactions by comparing absolute eigenvalue lower bounds, since the ground energy also moves extensively.

A usable next acceptance target is to obtain a conditional variance factorization on the actual ground-state-transformed Wilson transfer at a fixed physical time tau>0. Specifically, if Omega is its positive vacuum and K_tau its Markov kernel in Omega^2 Haar measure, one would need a uniform comparison <f,(I-K_tau)f> >= c times a sum of local conditional variances, plus a uniform conditional tensorization bound for that actual vacuum measure. These are separate missing estimates, not consequences of the auxiliary result. At tau fixed no artificial 1/a factor should be inserted. The QM-39/40 good-domain reduction can be used, but the ground-state measure and transition kernel still need control. No BP, IR, SSC or historical continuum gate closure.

## 6. Prior art and controls

Liming Wu, Poincare and transportation inequalities for Gibbs measures under the Dobrushin uniqueness condition, Ann. Probab. 34 (2006), 1960-1989, DOI 10.1214/009117906000000368, https://arxiv.org/abs/math/0611635 (indexed introduction and theorem 2.1 excerpt inspected), treats dimension-free Glauber and gradient Poincare estimates under Dobrushin uniqueness. Ground-state transforms, conditional variance, bounded perturbation comparisons and projection-angle methods are standard. The explicit estimate here is a benchmark application to the specified QM-42 matrix block vacuum and correlated parent Hamiltonian, not an asserted new general theorem or new Wilson mass mechanism. No exhaustive novelty audit or independent review.

Executed 22208 deterministic JS checks in an isolated runtime: 18200 finite binary two-site density/correlation/projection tests, 4000 finite chain and cycle form comparisons, 8 parameter arithmetic controls. They check algebra in finite-state models, not the continuous Hamiltonian, analytic proof, actual Wilson ensemble or continuum. Companion qm43-test.mjs reproduces them. Full repository suite not run.
