# QM-44 — actual Wilson vacuum conditional variance and physical low-band local invariance

Baseline 0409ea549f5f01f0017c4fa93fc9e1c7b8153756, 2026-12-10. Follow QM-43. This returns to the actual finite-volume isotropic SU(2) Wilson transfer, not a declared parent Hamiltonian. A volume-independent one-link (and finite-subset) comparison with physical energy is proved for the exact unknown vacuum. It does not establish a collective physical-block comparison or a positive physical mass gap.

## 1. Exact two-slice vacuum measure

At fixed finite periodic spatial lattice let L be the set of positive spatial links, X=SU(2)^L, Haar measure dU normalized. In temporal gauge write the unprojected Wilson transfer as T0=M C M with spatial half weight M(U)=exp(-beta E_sp(U)/2) and product convolution kernel C(U,V)=product_l exp[-beta(1-Re(U_l V_l^-1))]. T0 is positive self-adjoint compact with strictly positive continuous integral kernel (QM-39). Its unique normalized positive top eigenfunction Omega is continuous and strictly positive on compact X, by the eigenfunction equation. T0 commutes with simultaneous site gauge transformations; uniqueness and positivity imply Omega is gauge invariant. Thus its top eigenvalue lambda0 is also the physical top eigenvalue and T0 agrees with the gauge-averaged physical transfer on invariant functions. No temporal-gauge choice for a noninvariant physical observable is made.

Let nu(dU)=Omega(U)^2 dU, A(U)=M(U) Omega(U). The probability law

    pi(dU,dV)=lambda0^-1 A(U) A(V) C(U,V) dU dV

is symmetric and has both marginals nu by the eigenfunction equation. The associated Markov operator K f(V)=E_pi[f(U)|V] is unitarily equivalent under f->Omega f to P0=T0/lambda0. Its restriction to invariant functions is unitarily equivalent to P=exp(-a H_a). Therefore for every invariant f and psi=Omega f,

    E_pi Var(f(U)|V) = ||f||_nu^2-||K f||_nu^2
                      = <psi,(I-P^2)psi>.

Variances use squared complex modulus if necessary. There is no assumption on a factorization, locality, or small interaction strength of Omega. For S subset L, E_S is expectation in nu conditional on U outside S; it is an orthogonal projection commuting with site gauge transformations, because the gauge action preserves each coordinate set and nu. Thus the conditional variance form also makes sense on the physical Hilbert space.

## 2. Arbitrary-tilt conditional angle with sharp exponent

Fix U outside a nonempty S of cardinality m. The resulting joint conditional law of U_S and all of V is of the form

    Z^-1 alpha(dx) gamma(dy) k(x,y),
    k(x,y)=product_(l in S) exp[beta Re(x_l y_l^-1)],

where alpha is proportional to A(U) on the unfrozen coordinates, gamma absorbs A(V) and all temporal factors from frozen U, and constants cancel. Both factors are strictly positive continuous densities on compact spaces for every exterior. In particular gamma need not be a product measure. For all x,x',y,y', log cross-ratio of k is bounded in absolute value by 4 m beta; this is immediate since each real trace is in [-1,1]. It is exact as a supremum over unrestricted inputs (antipodal choices). Multiplying by the tilted factors cancels from the cross-ratio.

For completeness a self-contained version of the conditional angle bound used earlier in QM-26/27 follows. For two normalized conditional rows, the density ratio r has essential range [l,u], E r=1 and u/l<=R=exp(4m beta). The convex chord bound on (r-1)_+ yields TV<= (u-1)(1-l)/(u-l). Maximizing over 0<l<=1<=u with u/l<=R gives (sqrt(R)-1)/(sqrt(R)+1) (set u=R l and optimize at l=1/sqrt(R); the constant row case is immediate). Both conditional expectation channels (x to y and y to x) thus contract real oscillation by at most theta=tanh(m beta). Their composition on x is a reversible positive Markov operator in the x marginal, with oscillation contraction at most theta^2. The composition is compact (continuous bounded conditional kernels on compact spaces with positive marginal densities), and any nonzero-eigenvalue L^2 eigenfunction has a bounded continuous version by the integral equation. Every nonconstant eigenfunction with positive eigenvalue has oscillation >0, so its eigenvalue is <=theta^2. On the centered subspace the spectral theorem then bounds the norm of the composition by theta^2, including any zero spectrum. Equivalently the squared maximal correlation is <=theta^2. Real estimates extend to complex functions by splitting real and imaginary parts.

It follows on each fixed exterior fibre that

    E Var(f(U)|U_outside_S,V) >= sech^2(m beta) Var(f(U)|U_outside_S).

The expectation on the left is over the conditional future V. No restriction on the unknown vacuum tilt is used. This is the standard two-projection/Birkhoff-Dobrushin angle argument applied to the exact temporal kernel. Its use here is not a new general maximal correlation theorem.

## 3. Physical energy comparison

Integrate the fibre result over the actual outside marginal. The law of total variance gives E Var(f(U)|V) >= E Var(f(U)|U_outside_S,V), because adding conditioning reduces expected variance. Combining sections 1 and 2,

    sech^2(m beta) ||(I-E_S)f||_nu^2 <= <psi,(I-exp(-2a H_a))psi>
                                            <= 2a <psi,H_a psi>.

The last inequality is the usual spectral calculus form bound. In particular for every single link l, irrespective of total number of spatial links,

    ||(I-E_l)f||_nu^2 <= 2a cosh^2(beta) <psi,H_a psi>.

On the spectral band E_Lambda=1_[0,Lambda](H_a) with Lambda>=0, for every psi in that band we get

    ||(I-E_l)(psi/Omega)||_nu^2
       <= cosh^2(beta) [1-exp(-2a Lambda)] ||psi||^2.

These are uniform all-state form and operator norm estimates at finite cutoff for the actual Wilson vacuum, not auxiliary Gibbs dynamics or an approximation to Omega. For beta=(kappa+o(1))log(1/a), kappa=11/(3 pi^2), the coefficient 2a cosh^2(beta) is a^(1-2kappa+o(1)), with 1-2kappa=0.2569779866...>0. Thus the supremum of single-link conditional variances on any fixed physical low band goes to zero, uniformly in volume. This applies also to sequences of vanishing-energy states. The algebraic conclusion is conditional on the specified inherited trajectory, not a derivation of the nonperturbative running coupling. For m fixed, the direct m-link estimate instead has exponent 1-2m kappa, which is already negative for m=2; the raw joint cross-ratio does not give a useful physical-size block bound.

For an arbitrary list l_1,...,l_k, the product of conditional projections also obeys

    ||f-E_(l_k)...E_(l_1) f||_nu <= k cosh(beta) sqrt(1-exp(-2a Lambda)) ||f||_nu

on the physical low band, by telescoping the product on f and using the contraction property of every E_l. The projections need not commute. Hence any sequence of k=a^(-sigma) updates with fixed sigma<(1-2kappa)/2 leaves low-band states asymptotically invariant in L^2. This does not cover the a^-3 links of a physical-size three-dimensional block. Nor is a sequential product identical to joint conditional resampling; no such equality is claimed.

## 4. Sharp arbitrary-tilt local constant and collective obstruction

The one-link conditional squared angle tanh^2(beta) is attained for the two-point antipodal kernel on +/-I with equal product reference weights: its joint law is proportional to exp(beta x y), and the maximal correlation of the signs is tanh(beta). These point masses are not the actual Wilson vacuum; strictly positive continuous SU(2) tilts concentrating near the two antipodes can approximate this value by continuity of bounded sign-test correlations. Consequently one cannot improve the coefficient in the general arbitrary-tilt angle lemma merely by the product form of the temporal factor. An improvement for actual Wilson vacuum tilts may be possible and would need additional information.

Summing the one-link estimate directly yields only

    <psi,(I-P^2)psi> >= sech^2(beta)/|L| * sum_l ||(I-E_l)f||_nu^2,

and therefore loses the volume factor. Even an independent finite binary product illustrates why a volume-independent additive comparison on ALL states is too strong: take product Markov transfer with one-coordinate nontrivial eigenvalue r in (0,1), and the product of all m centered unit signs f. Its sum of conditional variances equals m, but <f,(I-K^2)f>=1-r^(2m)<=1. At a fixed physical time the same bounded-form obstruction persists. This is not a counterexample to Wilson's gap or to a low-band or spectrally truncated comparison; it is an obstruction to the overly strong all-state target as stated at QM-43. A correct collective target must use a bounded form (e.g. spectral truncation of the conditional heat bath), a low-band restriction, or a suitably renormalized block operator.

A state may have small individual conditional variations while being orthogonal to the vacuum: on a product probability space the normalized sum of m independent centered unit signs has individual conditional variances 1/m, total variance 1. Thus the proved local invariance does not itself exclude collective excitations. The remaining target is a volume-uniform low-band collective comparison, with a genuine vacuum factorization or another mechanism. In particular no BP, IR, SSC or continuum gate is closed.

## 5. Prior art and controls

The conditional angle technique is established in the repository QM-15, QM-26 and QM-27 and is classical Birkhoff/Dobrushin contraction theory. Preliminary external search inspected the abstract of S. Gaubert and Z. Qu, Dobrushin's ergodicity coefficient for Markov operators on cones, Integral Equations and Operator Theory (2015), DOI 10.1007/s00020-015-2265-8 (repository abstract https://hub.hku.hk/handle/10722/219773), and the displayed theorem 2.1 of Hilbert's projective metric for functions of bounded growth and exponential convergence of Sinkhorn's algorithm, https://link.springer.com/article/10.1007/s00440-025-01366-9 . The proof above is supplied independently and does not rely on new external gap results. Candidate technical increment is the exact two-slice vacuum conditional reduction, physical low-band exponent and collective all-state target correction in the stated Wilson setting. No originality or priority claim; no exhaustive literature audit or independent review.

Executed 4198 deterministic JS controls in an isolated runtime: 4160 finite binary arbitrary nonproduct tilt conditional-form comparisons over subsets of up to four coordinates, 8 sharp antipodal identities, 6 exponent and scaling checks, 24 parity-obstruction checks. These test algebra only, not the interacting SU(2) vacuum, continuum theory or analytic proof. Companion qm44-test.mjs reproduces them. Full repository suite not run.
