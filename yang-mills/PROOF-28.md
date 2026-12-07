# Stage 28 — tree-reduced physical kernels and exact temporal renormalization

Scope: pure SU(2) Wilson theory on a finite periodic spatial 3-torus with extents >=2, using the full orbit-valued transfer of Stage 27. This stage improves an actual all-beta finite-volume spectral bound and gives sufficient bounds on exact time-decimated physical conditional laws. It does NOT give uniform weak-coupling mixing across spatial volumes or a continuum theorem. The product-chain example below identifies a reason not to demand uniform global cross-odds in the thermodynamic limit. No novelty or formal verification claim.

## 1. Exact tree integration in the physical transfer

Use Stage 01 and Stage 27 conventions. The ordinary temporal-gauge kernel is
    K(U,V)=w(U)w(V) exp[beta sum_e s(U_e V_e^-1)],
where w is the positive gauge-invariant spatial half-action weight. Its separately invariant physical kernel is Kbar(U,V)=integral_G K(U,g.V) dg. Here the vertex gauge group G has normalized product Haar, and s is half the real fundamental trace. Set
    b(U,V)=Kbar(U,V)/(w(U)w(V)).
The integration of temporal links in the full Wilson theory gives exactly this physical kernel up to a constant; no temporal gauge is used to approximate the quotient. The quotient operator acts on the pushforward m of spatial product Haar and preserves the full physical Hilbert space.

Choose a fixed spanning tree T of the connected spatial graph, with root. Every field has a tree-gauge representative, obtained by root-to-vertex ordered path products (Stages 18 and 23). Because b is separately gauge invariant, choose representatives with U_e=V_e=1 on every tree edge. The integrand for such an edge e=(x,y) is exp[beta s(g_y g_x^-1)]. These factors do not involve either remaining field. Set z(beta)=integral_SU(2) exp(beta s(q)) dq. The integral of the product of JUST these tree factors equals z(beta)^(V-1): successively integrate a leaf gauge variable, each time using normalized Haar and the left/right translation invariance (and inversion if needed), then integrate the final root with factor one. This statement remains true for a periodic multigraph with parallel edges, since the spanning tree has no parallel-edge cycle. No integration of a non-tree factor is being performed independently of the others.

Let M be the number of positive links, V the number of vertices, and D=M-V+1 the number of non-tree links. Every non-tree factor lies between exp(-beta) and exp(beta). Therefore sandwiching the remaining factors BEFORE tree integration gives
    exp(-beta D) <= b0(U,V) <= exp(beta D),
    b0=b/z(beta)^(V-1).
This is an actual pointwise physical-kernel bound, using an exact tree integral and a crude bound on the remaining factors. In three spatial dimensions M=3V, D=2V+1. The factor z^(V-1) is independent of configurations. It cancels in the ground-state normalization. In particular it is not an approximation by independent non-tree link variables or an omission of residual simultaneous conjugation.

Let h be the positive physical ground state and let Pbar be the ground-state Markov kernel on Y of Stage 27, with stationary measure mu=h^2 m. Since Pbar(y,dy') is proportional in y' to b0(y,y') w(y')h(y') m(dy'), all of its rows minorize the same probability nu proportional to w h m:
    Pbar(y,dy') >= exp(-2 beta D) nu(dy').
The ground-state transform is positive selfadjoint on L2(mu), with simple vacuum. For every bounded nonconstant eigenfunction f with excited eigenvalue r, the minorization implies osc(Pbar f)<= (1-exp(-2 beta D)) osc(f). Such eigenfunctions are bounded at fixed volume by continuity of Kbar and strict positivity of h. Thus
    r <= 1-exp(-2 beta D),
    a Delta >= -log(1-exp(-2 beta D)) >= exp(-2 beta D).
This improves Stage 01's finite-volume exponent, which involved M instead of D. The proof is at every positive beta, but it does not yield a bound uniform in V. It does not improve the previously proven strong-coupling uniform region. The code uses g=ceil(4 beta D), so exp(-2 beta D)>=2^-g since log 2>=1/2.

There is also a local cross-odds bound. Fix the same tree gauge for two input fields, and suppose their non-tree assignments differ on at most k specified links, 0<=k<=D. This is a statement about representatives in that fixed tree gauge, not a metric on all orbits. For any output field and fixed vertex gauge integrand, the change in the log weight is at most 2 beta k; integration preserves this multiplicative comparison. Therefore the oscillation in the output of log b0(U,V)/b0(U',V) is at most 4 beta k. The w and h factors of the normalized Markov density cancel from this oscillation. Taking k=D covers arbitrary input orbits. The local initial bound depends only on k, but the contraction estimate in the next section still depends on D.

## 2. A self-contained projective contraction for exact time powers

Let p(y,z) be the strictly positive continuous density of Pbar(y,dz) relative to mu. It is symmetric by reversibility. The normalized ground-state formula gives p(y,z)=c(y)c(z)b0(y,z) times a positive constant, with c=w/h. For positive continuous f,g define their projective distance
    d(f,g)=osc_z log(f(z)/g(z)).
For any positive weight F(z) and each y, define a tilted kernel proportional to p(y,z)F(z) mu(dz). The bound on b0 implies a common minorant of mass epsilon=exp(-2 beta D) relative to the probability proportional to c(z)F(z) mu(dz), independent of y. Thus the TV distance (sup over events) between any two such tilted rows with the same F is <=theta=1-epsilon.

To prove contraction without assuming any mixing theorem, put F_t=g exp[t log(f/g)] on the compact quotient. Differentiate log(Pbar F_t)(y); the derivative is the expectation of log(f/g) under the tilted row. Between two choices of y the difference of these expectations is at most theta osc log(f/g), by the common-minorant TV estimate. Integrate t in [0,1] and take the supremum over y pairs:
    d(Pbar f,Pbar g) <= theta d(f,g).
All functions are strictly positive continuous on a finite-volume compact quotient, so the differentiations are justified and there are no zero denominators. The argument is a direct projective-metric contraction proof.

For integer B>=1 denote by p_B the density of Pbar^B relative to mu. By reversibility the rows of p_{B+1} are obtained by applying Pbar to the corresponding rows of p_B as functions of the second variable. Thus for inputs differing on at most k non-tree holonomies,
    osc_z log[p_B(y,z)/p_B(y',z)] <= 4 beta k theta^(B-1).
For arbitrary input pairs the global log cross-odds diameter delta_B is bounded by 4 beta D theta^(B-1). This is an exact time power on the ENTIRE physical orbit space. No spatial truncation, change of vacuum, or identification of a compressed power with a power of a compression occurs.

For a rational upper use theta<=1-2^-g, g as in section 1. Then
    theta^(B-1) <= exp[-(B-1)2^-g] <= 2^-floor((B-1)/2^g).
All exponents can be kept symbolic. If h0=ceil(log2(max(1,4 beta D))), choosing
    B=1+(h0+j)2^g
for integer j>=1 suffices for delta_B<=2^-j (B=1 already suffices when 4 beta D<=2^-j). This is a sufficient finite-volume time power, not a bound on the minimal true mixing time. It can be astronomically large and does not ensure the physical time B a stays bounded. The code computes floor((B-1)/2^g) by a guarded integer shift; for a materialized B it uses the sharper rational 4 beta k times the dyadic factor when feasible. For large exponents it rounds the upper outward to a representable dyadic value or retains the initial upper. All reported bounds remain valid at the chosen precision.

## 3. From coarse kernel odds to physical slice factorization

Use the stationary B-step physical path of Stage 27. Conditional on the two neighboring orbit values x,z, its middle orbit has density proportional to p_B(x,y)p_B(y,z) relative to mu. Changing just one neighbor changes the log conditional potential by a function of y of oscillation <=delta_B, by reversibility for the right neighbor. As in Stage 01, the interpolated event derivative satisfies |d p_t(A)/dt| <= osc(delta)/4, so the probability TV change is <=delta_B/4. Thus the total two-neighbor Dobrushin row is <=alpha=delta_B/2. When alpha<1, the physical slice conditional-variance factorization holds with
    C_slice <= 1/(1-alpha).
Here the claim is for the full physical quotient, not for unprojected auxiliary fields.

For clarity, work first with a cyclic finite chain on the orbit space with density proportional to the product of p_B over N>=3 neighbors relative to mu^N. Its resampling conditional is exactly the above bridge. Couple two such conditional updates by their common density and residuals. Changing both neighbors can be bounded by telescoping the two conditional TV changes. With the same uniformly random slice update in both chains, the maximal mismatch probabilities contract by 1-(1-alpha)/N. Iteration bounds the oscillation of the k-fold random-scan operator on bounded functions by that factor to power k times the sum of slice oscillations. This operator is a positive selfadjoint average of conditional-expectation projections. As in Stage 27, apply the spectral theorem to bounded centered functions and then density in L2; its centered spectrum is bounded above by 1-(1-alpha)/N. Its Dirichlet form is (1/N) times the sum of expected slice conditional variances, yielding the stated factorization. The argument uses no dimension of the orbit space and is valid for each finite spatial volume.

The cyclic path converges on every finite window as N tends to infinity at fixed spatial volume, by the positive trace-class physical transfer and its simple ground state (Stage 27). Its resampling bridge formula is the same in the stationary infinite chain. The expected conditional variances of a bounded cylinder function depend only on a finite window including neighbors, so they pass to the limit by the finite-window density convergence of Stage 27. The inequality extends to L2 cylinder functions by bounded approximation and continuity of conditional expectation. We have not taken a spatial thermodynamic limit in this argument.

Apply Stage 27's two-neighbor predictor and temporal susceptibility criterion at physical time step L=B a. It yields the full physical excited ratio of the B-step skeleton bounded by
    R_B <= alpha/(1+sqrt(1-alpha^2)),
    Delta >= (1-R_B)/(B a).
The code uses an outward lower square-root enclosure, giving an upper on R_B. This is a legitimate finite-volume consequence of the actual physical kernel comparison, not an assumed variance constant. The same gap was already positive by section 1; the point here is an explicit realization of the Stage 27 physical mixing condition after exact time renormalization. The estimated required time step remains exponentially volume-dependent. In particular even the better cycle-rank exponent is insufficient for the weak-coupling continuum bridge.

## 4. Why a global cross-odds hypothesis is unnecessarily strong

A precise elementary example clarifies the failure of the global approach. Take m independent stationary symmetric binary chains with one-step transition (1+r x y)/2, 0<=r<1, x,y in {-1,1}. Their B-step kernel is the product of the same transitions with s=r^B. On the full product state space the eigenvalues are s^j, 0<=j<=m, by tensor products of the constant and sign eigenfunctions; its excited ratio is exactly s, independent of m. Its global maximal cross ratio of transition densities is
    [(1+s)/(1-s)]^(2m).
Indeed each component cross ratio is at most ((1+s)/(1-s))^2, attained by opposite input and output choices, and take those choices in every component. At fixed s>0 this diverges exponentially in m although the transfer gap is uniform.

More strongly, the exact stationary-path slice variance factorization constant of this product example is (1+s^2)/(1-s)^2, also independent of m. To see the upper, each binary bridge has conditional mean s(x+z)/(1+s^2), so its probability TV change when one neighbor bit flips is s/(1+s^2). At a whole-slice update the conditional law factors over components; couple each bit separately, giving the same per-bit mismatch bound and total two-neighbor row alpha=2s/(1+s^2), independent of m. The cyclic random-scan spectral proof of section 3 applies with the mismatch vector indexed by time and component, and then passes to the stationary path. It gives C_slice<=1/(1-alpha). The additive test using any single component in Stage 27 gives the matching lower (at s=0 the constant one is attained by a nonconstant one-slice function). This proves the claimed exact constant without incorrectly bounding the TV distance between entire product slices by a dimension-independent number.

The example is not Wilson gauge theory. It rigorously shows that global cross-odds smallness is not necessary even for uniform physical-type slice factorization. A proof for the interacting model may instead need localized conditional couplings of physical orbit observables, with volume-independent rows, or a different norm on the physical spectrum. The initial local estimate in section 1 is not enough: its time contraction still uses D, and there is no justified tensor-product independence for the actual orbit bridge.

## 5. Implementation and limits

The calculator uses exact BigInt geometry, rationals, guarded shifts, outward square-root bounds, and symbolic dyadic powers. It reports separately the Stage 01 exponent and the improved actual finite-volume one, local and global odds bounds, the resulting physical-slice factorization when alpha<1, and the required sufficient time power. The independent binary product example illustrates why a global odds bound cannot be required. The exact finite Z2 toy tests the algebraic tree integration and local cross-odds mechanism for finite sign gauges; it is not an SU(2) integration or a numerical verification of the full analytic theorem. The mathematical SU(2) tree integral is proved directly in section 1. No Monte Carlo estimates are used for any certificate.

Remaining: obtain a localized or collective physical conditional estimate uniform in spatial volume at a bounded physical time step, particularly at beta tending to infinity. The present explicit sufficient power and finite-volume gap do not give that estimate. Stages 09 and 27 remain the volume-uniform strong-coupling results; no extension of their beta range, weak-coupling infrared entrance, continuum existence/nontriviality or Clay solution is claimed. Independent mathematical review and formal verification remain open.

References: PROOF.md (ground-state transform, Haar normalization and finite-volume gap); PROOF-18.md (tree gauge); PROOF-23.md (physical orbit observables); PROOF-27.md (quotient kernel, stationary path and variance-to-spectrum criterion). The projective contraction and tree reduction are proved here; no unverified external RG theorem is assumed.
