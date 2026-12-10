# QM-78 — Positive physical memory and finite-lag coarse spectral certificate

Baseline 974530367d4ba845c52c4554817f874e3438070e (QM-77).
Goal: use the actual stationary physical Wilson transfer rather than the artificial posterior-refresh dynamics. Establish a precise criterion involving retained magnetic correlations and the complementary dynamics; identify why finite-lag coarse correlation alone is insufficient. No interacting contraction or mass-gap theorem.

## 1. Physical transfer and noisy magnetic observation

At fixed finite spatial lattice and finite coupling, let K be the vacuum-normalized positive self-adjoint Wilson transfer Markov operator on the stationary gauge-invariant slice Hilbert space L2(pi), as in the earlier transfer stages. Take a positive integer power k of the one-step operator, denoted K here, with physical duration ell=k a. Thus K1=1 and 0<=K<=I. All discussion is on the centered space. The stationary vacuum law, not a finite-periodic return-arc joint law, is meant. Use an arbitrary gauge-invariant observation F of the spatial slice (for example spatially smoothed contractible magnetic loop probes), and a probability channel q(dy|x), e.g. the Gaussian channel of QM-77. No time-mixing smoothing of slice observables is implicitly assumed.

On the joint probability pi(dx)q(dy|x), define Jf(x,y)=f(x). J is an isometry, J* is conditional expectation given x, and T=J K J* is a positive self-adjoint Markov contraction. It is the actual sampled physical time evolution with fresh observation noise, not the QM-77 posterior update. For m>=1, T^m=J K^m J*. Its nonzero spectrum on the centered space agrees with K's nonzero spectrum, since J*J=I and the complement of range J is killed. Restrict to the chosen gauge-invariant physical Hilbert space; this lift introduces no extra nonzero eigenvalues.

Let P be conditional expectation onto functions of y, restricted to the centered space, and Q=I-P. Both are orthogonal projections. Write the blocks of T as

    A=PTP, B=QTP, C=QTQ, T=[[A,B*],[B,C]].

Domains are the two orthogonal subspaces; A and C are positive contractions. Write G_m=PT^mP restricted to range P, with G_0=I. These are the normalized observed correlation operators: for centered functions h,g of the noisy observation, <h,G_m g> is the stationary two-time covariance at duration m ell. For m>=1 the independent observation noise is integrated at the two endpoints. In particular G_0 is the equal-time observation Gram, not the independent-noise two-copy Gram. They are defined on L2 of the actual observation law; no renormalized continuum convergence is assumed.

## 2. Positive memory and exact recovery from multi-time correlations

Set M_j=B* C^j B for integers j>=0. These operators are positive, and if C<=cI then 0<=M_(j+1)<=c M_j. The block equations for T^m imply

    G_1=A,
    G_(m+1)=A G_m + sum_(j=0)^(m-1) M_j G_(m-1-j), m>=1.   (1)

Proof: the lower block H_m=QT^mP satisfies H_0=0 and H_(m+1)=B G_m+C H_m; substitute its iterated expression into G_(m+1)=A G_m+B*H_m. No commutation of A, C or the observed operators is assumed. The order of factors in (1) matters. Thus

    M_0=G_2-G_1^2,
    M_j=G_(j+2)-A G_(j+1)-sum_(i=0)^(j-1) M_i G_(j-i).     (2)

The RHS is self-adjoint and positive because of its exact representation on the hidden space, even though its separate products need not be self-adjoint. This provides a concrete consistency test for exact observed data; a numerical truncation or estimate must account for operator-norm errors. A nonzero M_0 is already evidence that replacing the compressed dynamics by powers of A is not exact.

## 3. Finite-lag spectral certificate with controlled hidden complement

Suppose, as an independent hypothesis, C<=c I with c<z<1. The Schur complement of zI-T gives

    T<=z I iff A+B*(zI-C)^(-1)B<=z I.                       (3)

Indeed zI-C is strictly positive and the quadratic form can be completed in the hidden component. By norm-convergent Neumann series, the second term is sum_(j>=0) z^(-j-1) M_j. For integer L>=0 set S_L(z)=sum_(j=0)^(L-1) z^(-j-1) M_j (zero if L=0). The geometric monotonicity of M_j gives the two-sided operator bounds

    S_L(z) <= B*(zI-C)^(-1)B
       <= S_L(z)+ M_L/[z^L(z-c)].                           (4)

Consequently the finite-lag certificate

    A+S_L(z)+M_L/[z^L(z-c)] <= z I                         (5)

suffices for a full centered physical transfer norm <=z. Conversely if A+S_L(z) is not <=zI then that spectral bound fails. All needed observed moments through G_(L+2) give M_0,...,M_L by (2). The bound on C is additional, not inferred from those moments. The estimates are uniform in dimension. If the certificate held with z<1 independent of lattice spacing and spatial volume at physical duration ell, the finite-cutoff physical energy gap would be >=-log(z)/ell. Passing that to the required continuum theory still needs the relevant convergence/reconstruction interfaces; none is assumed proved by this criterion.

One may instead assume a bound on C only on the closed cyclic hidden subspace generated by C^j B range P. The same Neumann estimate controls the observed cyclic dynamics, but the orthogonal hidden complement may then have additional slow or dark modes. It must not be called a full physical gap. The stronger C<=cI hypothesis in (3)-(5) covers the entire hidden subspace.

This is a finite-memory reduction to an interacting missing estimate, not its solution. Even (5) with L=0 requires both a hidden contraction and a cross-coupling budget. C<=cI itself is a nontrivial inequality for all hidden centered states, not the QM-77 variance capture of an artificial reconstruction. One-step compression A<=a I alone cannot be substituted.

## 4. Explicit finite-lag false-positive filter

Take two independent stationary fair spins X,Z in {-1,1}. Their independent reversible positive transition eigenvalues on the centered single-spin functions are r=1/4 and s=1-epsilon, 0<epsilon<=0.1. The full product Markov transfer is strictly positive as a transition matrix, with centered eigenvalues r,s,rs; its gap is epsilon. Observe one noisy binary Y with conditional probability P(Y=y|X,Z)=[1+y(u X+v Z)]/2, u=1/2, v=epsilon. This is valid since u+v<=1. Y is marginally fair, and fresh noises are used at each distinct time. Its entire centered observation Hilbert space is one dimensional, with norm-one basis Y. Thus

    G_0=1,
    G_m=u^2 r^m+v^2 s^m, m>=1.

For every fixed lag and indeed uniformly in all integer m>=1, the absolute discrepancy from the fast-only channel u^2 r^m is <=epsilon^2. The one-step coarse norm is <=1/16+0.01. But for each fixed epsilon>0 the asymptotic decay rate is -log s, since the nonzero slow term eventually dominates; the crossover occurs at order log(1/epsilon). As epsilon->0 the full gap and the asymptotic observed rate tend to zero despite uniformly tiny absolute errors in the whole correlation sequence. The example is a finite Markov control, NOT a Wilson realization or a counterexample to its physical mass gap. It refutes inference of a common exponential rate from finite-lag contraction or additive uniform accuracy alone.

The massless Gaussian color-singlet control of previous stages also remains gapless under the exact observation lift J K J*: the lift has the same nonzero physical spectrum. If observations ignore a soft mode it can be entirely hidden; if they retain it with any nonzero spectral weight, their true long-time rate cannot exceed its energy. Thus smoothing and observation by themselves do not establish the needed strict interacting estimate.

## 5. Decision, prior art, handoff

The actual target has been reduced to (5): control hidden physical modes at a fixed physical duration and bound the positive return memory of retained renormalized magnetic probes. This identifies the precise additional estimate missing from the posterior reconstruction approach. Do not iterate finite-lag compression identities as if they were progress on the mass scale. In particular, proving a strictly interacting C bound or a complete observed cyclic spectral exclusion is still open; no BP, IR, SSC or continuum gate is closed.

Prior art: Hilbert-space block elimination, Schur complements, Neumann expansions and projection memory (Mori-Zwanzig) are standard. Related reversible-chain decomposition: Madras and Randall, Markov Chain Decomposition for Convergence Rate Analysis, Ann. Appl. Probab. 12 (2002), 581-606, https://randall.math.gatech.edu/r-factor.pdf (indexed abstract inspected). Candidate technical application is the exact noisy physical transfer lift, positive operator-memory recovery from observed correlations and explicit finite-lag upper/lower Schur certificate with hidden-complement hypothesis, together with the small-residue slow-spin filter. No claim that these general operator identities are original; no exhaustive prior-art audit or independent correctness review.

Tests: qm78-test.mjs, 78896 deterministic auxiliary checks PASS in isolated JS runtime, including 2000 random positive contraction matrices, memory positivity, renewal recovery, geometric resolvent truncation, Schur determinant arithmetic and the binary observation control. Maximum scaled numerical residual 1.44e-16 (rounded upward). The matrix tests use one-dimensional observed subspaces, so noncommutative operator ordering is established by the analytic derivation rather than independently tested. These do not simulate the interacting Wilson vacuum, estimate the actual hidden complement, or independently certify the proofs. Full suite not run.

Changed files: this proof/handoff, qm78-test.mjs, README.md roadmap, ORIGINAL-PROOFS.md append. Reproduce: node yang-mills/qm78-test.mjs.
