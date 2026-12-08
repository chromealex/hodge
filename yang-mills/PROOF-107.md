# Stage 107 — full-space innovation elimination at physical spectral resolution

Scope: actual finite periodic spatial SU(2) Wilson theory, positive normalized physical transfer P in stationary L2(mu), physical time step a>0. Uses the actual innovation estimate from Stages104–105. We remove the controlled holonomy innovation space from the FULL Hilbert space, retaining every other internal mode. Obtain shifted relative Schur bounds and low-spectrum counting/energy comparison without a gap hypothesis on those internal modes. No lower on the remaining collective physical spectrum, no scale law or continuum construction. Independent analytic review required.

## 1. Full-space blocks and available input

Let H be the full physical stationary Hilbert space. As in Stage106 let U be the physical retained-data space, K the retained-plus-products space and J=K intersect U^perp. Both U,K contain the vacuum. Set O=K^perp and W=J^perp=U direct-sum O. In contrast to Stage106 we now retain ALL of O; no compression to K is made before the elimination. Let Pi_J,Pi_W be the actual orthogonal projections, and L=I-P. The block matrices on W direct-sum J are

    P = [[C,D*],[D,R]],      L = [[A,-D*],[-D,F]],
    A=I_W-C, F=I_J-R, D=Pi_J P Pi_W.

The Stage104–105 conditional prediction estimate implies ||P Pi_J||^2<=v, with v=min(1,Xerr/A_density). In grouped notation a valid v is min(1,T/[(1-T)(1-S)]) for S,T<1, and v=1 otherwise. By selfadjointness ||Pi_J P||=||P Pi_J||. Hence D*D<=v I_W, 0<=R<=sqrt(v) I_J, and F>=eta I_J with eta=1-sqrt(v). All are actual full-space block bounds, including the coupling to O. In particular P fixes the retained vacuum and D1=0. We do NOT assume D*D<=2v A on W: Stage106 established that stronger relative inequality only on U, whose central value is measurable in the conditioning environment.

## 2. A relative shifted full-space Schur comparison

For z>0 define the exact variational shifted energy on W,

    s_z(w)=inf_(j in J) [<w+j,L(w+j)>+z||w+j||^2].

Since F+z I is strictly positive even if eta=0, the minimizer is j=(F+z I)^-1 D w. Completing the square gives the bounded selfadjoint Schur operator

    S_z=A+z I_W-D*(F+z I)^-1 D.

It is positive and indeed >=z I_W, by the variational definition. For eta+z>0,

    0<=D*(F+z I)^-1 D<= [v/(eta+z)] I_W.

As A+z I>=z I, put e_z=v/[z(eta+z)] and obtain

    max(0,1-e_z) (A+z I)<=S_z<=A+z I.                (1)

This is a relative comparison of the full shifted deficit, independent of the number of segments, dimension of O and any unknown positive gap of A. The shift is scalar and cancels no extensive vacuum energy. On the vacuum both operators equal z I; the unshifted deficits annihilate it. Equation (1) is not a relative comparison of the unshifted energy for arbitrary w as z tends to zero at fixed v.

More generally if U' is any closed retained subspace of W containing the vacuum, let s_full,z(u)=inf_(w in W intersect U'^perp,j in J) q_(L+z)(u+w+j). Define s_comp,z(u)=inf_(w in W intersect U'^perp) q_(A+z)(u+w). Both minima exist by z-coercivity. Taking the infimum of (1) over w gives

    max(0,1-e_z) s_comp,z(u)<=s_full,z(u)<=s_comp,z(u). (2)

In particular U'=U incorporates the ENTIRE internal O complement by exact further minimization, without applying the original Wilson formula to a previously eliminated operator. This compares two actual shifted Schur forms; it does not lower-bound s_comp,z by a nontrivial excitation gap. It is an exact consequence of nested variational elimination, not a Markovization.

For the physical shift z=a z_phys with fixed z_phys>0, if v=o(a) and a->0, then eta->1 and e_z->0. Thus the loss caused by removing J is small in relative shifted energy even with arbitrary O dynamics. Resolvent comparison follows as well by inverting (1) when e_z<1: the compression Pi_W (L+z)^-1 Pi_W equals S_z^-1, and lies between (A+z)^-1 and (1-e_z)^-1 (A+z)^-1. Further retained compression preserves the inequalities. No independent scale law is used.

## 3. Low spectral levels of the FULL physical transfer

Work on the centered space (vacuum orthogonal complement), which respects the block decomposition. Assume v<1. For 0<=d<eta the quadratic form of L-d I has the exact completion

    <w+j,(L-d)(w+j)>
      = <w,[A-d I-D*(F-d I)^-1 D]w>
        + ||(F-d I)^(1/2)(j-(F-d I)^-1 D w)||^2.

Put delta_d=v/(eta-d). Then the first block lies between A-(d+delta_d)I and A-d I. The bounded invertible triangular change of variables in this identity preserves the maximal dimension of strictly negative subspaces. The spectral theorem identifies that dimension with the rank of the strictly negative spectral projection. Thus, writing N_B(t)=dim ran 1_[0,t)(B) on centered spaces for B=L or A,

    N_A(d)<=N_L(d)<=N_A(d+delta_d).                  (3)

Strict endpoints avoid an assumption of no eigenvalue exactly at the threshold. This applies also to possibly infinite ranks. At fixed finite spatial lattice the actual P is compact on physical L2, being unitarily equivalent to its continuous-kernel transfer normalized by the vacuum eigenvalue; its compression is compact too. Therefore ranks below any deficit threshold strictly less than one are finite. In a sufficiently small window the comparison is a count of the actual positive eigenvalues, with multiplicity; L and A have only the constant as zero mode by the simple physical vacuum and positivity.

Let lambda_j and alpha_j be the increasing centered min-max deficit levels of L and A respectively, counting from j=1. The ordinary variational restriction yields lambda_j<=alpha_j when the retained level exists. For lambda_j<eta, take d down to lambda_j from above in (3). Whenever lambda_j+delta_(lambda_j)<1, the rank comparison ensures the retained level exists below one and

    lambda_j <= alpha_j <= lambda_j + v/(eta-lambda_j).        (4)

For the upper, first use any d>lambda_j sufficiently close with d+delta_d<1, and then continuity of delta_d. This statement requires no low eigenvalue gap or nondegeneracy and does not infer a lower on lambda_j from an upper on alpha_j alone. Conversely (3) allows a certified retained counting upper to exclude full modes in the corresponding lower window.

The physical energy of a deficit x<1 is E(x)=-log(1-x)/a. Fix a physical band upper E_*>0, and a certified d>=1-exp(-a E_*) with d<eta and d+delta_d<1. For every centered full eigenvalue in the band, (4) gives

    0<= [alpha_j-lambda_j]/a <= delta_d/a,
    0<= E(alpha_j)-E(lambda_j)
             <= delta_d/[a(1-d-delta_d)].

The last estimate is the mean value bound for -log(1-x) on the indicated interval. The compressed physical energy here is a spectral convention for A, not a claim that C^n reproduces the retained path. If d=O(a) and v=o(a) as a->0, the error tends to zero. This compares ALL low full levels to the compression on W=U direct-sum O; no internal low state has been thrown away inadvertently. It does NOT prove that W's low spectrum is bounded below away from zero.

For a normalized full eigenvector f=w+j with lambda<eta, the block equation gives j=(F-lambda I)^-1 D w and hence ||j||<=sqrt(v)/(eta-lambda) ||w||. Also ||j||<=sqrt(v)/(1-lambda) directly from Pi_J P f=(1-lambda)j. The retained component obeys ||(A-lambda I)w||<=v/(eta-lambda)||w||. These are additional individual mode estimates; the counting theorem is stronger for multiplicities.

## 4. Actual sufficient scale/length budget

Use the Stage105 geometry with K total products and at least m>=1 private unrevealed links in each. For beta>0 let x=m/(4 beta+2), q=exp(-x). For q<=1/2, s(q)<=32q. Thus S<=32K q and T<=32K q^2. If these upper numbers are <=1/2,

    v<=4T<=128 K exp(-2x).

For the present full-space physical elimination it suffices to have BOTH

    x-log K -> +infinity,     2x-log(K/a) -> +infinity.         (5)

The first ensures the density smallness, the second ensures v/a->0. They are stronger together than the Stage105 vanishing-overlap condition alone. Logs refer to a in a fixed chosen unit; changing that unit adds a fixed constant. At beta=0 the buffer product is exactly Haar and v=0.

For example, at fixed nonzero physical side and segment lengths with a->0, a uniform positive unrevealed fraction, K=O(a^-2), m bounded below by a positive constant times a^-1, both conditions hold if a(1+beta) log(1/a)->0. This includes the UNPROVED Stage17 UV trajectory as a conditional example. No claim for arbitrary unbounded transverse volume or microscopic segment lengths. The result remains valid at any supplied finite lattice, a and beta with certified v; physical interpretation of sequences still requires independent scale setting.

## 5. Why the shift and full retained space matter

The abstract Stage106 example with R=D=t, A=t^2(1+t)/(1-t), 0<t<=1/4, positive centered transfer block and separate vacuum, has ||P Pi_J||^2=2t^2. Unshifted M/A=1/(1+t)->1, so a uniform unshifted relative memory estimate on W does not follow from the small innovation norm. With z=t the shifted loss fraction instead is M_z/(A+z)=t^2/(A+t)->0. This is an abstract finite contraction, not a Wilson spectrum calculation. It illustrates the distinct physical-resolution hypothesis (v/z small), not an argument for a uniform unshifted relative bound.

The present step closes the *spectral comparison cost of eliminating J* at physical resolution under (5), even when J couples to O. It does not eliminate O itself. A separate lower on the spectrum of A on U direct-sum O, or an actual comparison controlling O, remains essential. One cannot use Stage106's restricted K gap to lower-bound this A. No assumption of density of bare loop observables is made. Neither confinement, continuum existence/nontriviality, nonperturbative running nor a positive physical mass gap has been proved.

## 6. Implementation

full-innovation-elimination.mjs implements rational outward square-root bounds, shifted memory and relative budgets, strict low-level/physical log-error guards, a symbolic-length grouped sufficient buffer certificate, the Stage106 unshifted obstruction with a shift, and an exact rational three-centered-mode audit retaining a nontrivial internal O and checking nested Schur comparisons. The CLI accepts certified v or computes a conservative v from a supplied certified minimum buffer/count; it does not infer geometry from arbitrary numbers. Dyadic q uses 2^-floor(x), capped downward in exponent at 4096 for materialization; analytic estimates have no cap. Tests verify arithmetic and finite matrix algebra, not Wilson spectrum integration or independent analytic proof. No novelty or formal verification claim.
