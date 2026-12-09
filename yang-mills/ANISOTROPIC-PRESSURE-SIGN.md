# Anisotropic pressure investigation — a genuine Wilson obstruction to monotone spatial continuation

Baseline a8e464a9587a125199eead918d1c4037ef171371, 2026-12-09.
We attempted to propagate the known strong-coupling bound by varying temporal and spatial Wilson couplings separately. We obtain a sign-changing second-order response of the true normalized thermal pressure at zero spatial coupling. This is a negative result for a monotone continuation strategy in the actual SU(2) gauge theory, not a gap estimate in the isotropic weak-coupling regime. No new numbered milestone or closed gate.

## 1. Exact anisotropic pressure derivative

Fix a periodic spatial torus with all extents N_i>=5, finite, and temporal Wilson coupling t>0. Let s be the spatial Wilson coupling, in the same normalized fundamental trace convention for both. Let M=3 N_1 N_2 N_3 be the number of positive spatial plaquettes, and put V(U)=sum_p Re U_p. Divide out the one-link temporal normalizing factors, which do not affect a vacuum-normalized trace or eigenvalue ratio. On the full gauge-invariant physical L2 space with product-Haar orbit reference, the exact transfer is

    T_s = exp(s V/2) C_t exp(s V/2),

where C_t is the product of the normalized one-link central temporal convolution kernels, restricted to invariant functions (equivalently with the orthogonal Haar gauge projection). It is positive, compact and trace class. Its top eigenvalue lambda_0(s)>0 is simple, with positive normalized eigenvector psi_s, by the strictly positive physical kernel. All this is at fixed finite volume. Let

    Z_B(s)=Tr T_s^B,  X_B(s)=log Z_B(s)-B log lambda_0(s), B>=2.

Because V is a bounded real multiplication operator at fixed volume, analytic perturbation and cyclicity of trace give

    T'_s=(V T_s+T_s V)/2,
    d X_B/ds = B[Tr(V T_s^B)/Tr T_s^B - <psi_s,V psi_s>].    (1)

The first average is the actual periodic Wilson spatial plaquette sum in one time slice at circumference B. The second is the actual vacuum slice average at the same couplings and spatial size. Equation (1) is exact, with no free-energy density approximation. Both log Z_B and log lambda_0 are convex in s: the first is a log positive Wilson integral with linear coupling, and the second is its large-B limit divided by B at fixed volume. Their difference need not be monotone or convex. The crucial sign of (1) at weak isotropic coupling remains unknown.

## 2. First nonvacuum band of the original temporal transfer

At s=0 the physical transfer is C_t. The normalized one-link convolution in Peter-Weyl label n=0,1,... has eigenvalue

    r_n(t)=I_(n+1)(t)/I_1(t),  r_0=1.

Here n is twice the spin and I is the modified Bessel function. These are the standard normalized SU(2) central Wilson coefficients (also Stages04,24,103). For t>0 they are positive and strictly decreasing in n: the consecutive Bessel ratio I_(n+1)/I_n for n>=1 is the mean of x in the tilted scalar density proportional to exp(t x)(1-x^2)^(n-1/2), -1<x<1, by the Bessel integral and one integration by parts. The mean is strictly between zero and one. Consequently r_n<r_1 for n>=2. Write r=r_1, u=r_2, k=r^4.

The physical spin-network decomposition follows by independent link Peter-Weyl decompositions and the vertex Haar projection. A nontrivial active edge (nonzero representation label) cannot be the only active edge at a vertex: a single nontrivial irreducible representation has no invariant vector. A nonempty finite active graph without leaves therefore contains a cycle. The spatial torus with all extents >=5 has no cycles of length below four, and any four-edge cycle is an original spatial elementary plaquette. If exactly four edges are active they constitute that cycle, with equal irreducible labels at its degree-two vertices by Schur's lemma. The largest possible product eigenvalue on a nonconstant physical state is therefore k. It is attained exactly on the fundamental elementary plaquette loop functions

    phi_p(U)=chi_1(U_p)=2 Re U_p.

These functions are orthonormal: their individual Haar norm is one by character orthogonality, and different plaquettes have a different link-center parity, so their pairing vanishes under the independent link Haar law. The degree-two vertices each have a one-dimensional invariant contraction, so they span the entire k eigenspace. The constant function Omega spans the vacuum. Every remaining physical eigenvalue is at most max(r^5,r^3 u)<k: either at least five active edges, or a label >=2 on a four-edge cycle. In particular this first excited cluster is isolated at each t>0 and fixed N_i.

Since V=(1/2)sum_p phi_p, V Omega is entirely in the k cluster and its squared norm is M/4. The diagonal block of V on the k cluster vanishes, as does its vacuum mean. In fact C_t commutes with the independent sign flip of each individual link, and multiplication by phi_p changes exactly the parities of the four links in p. The integral of phi_p phi_q phi_l is zero: any distinct elementary plaquettes share at most one edge, so no sum modulo two of one or three plaquette boundaries can vanish (repetitions reduce to a single nonzero boundary). This proves the claimed vanishing of the first-order block without restricting the center sector artificially.

## 3. Second derivative including degeneracy and the vacuum shift

Use bounded analytic perturbation of the compact selfadjoint T_s at fixed t and volume. For an isolated positive eigenvalue k of C_t with spectral projection Q, if Q V Q=0, then Q T'_0 Q=0. The second-order effective derivative matrix on this cluster is

    D_2=Q T''_0 Q+2 Q T'_0 (k-C_t)^(-1)_(Q^perp) T'_0 Q,

where the reduced resolvent is zero on Q. This follows by solving the first-order eigenvector equation on Q^perp and substituting it into the second-order projected equation (or by differentiating the finite Riesz-projected block). Its eigenvalues are the second derivatives of the analytic eigenvalue branches at zero. In an orthonormal spectral basis e_j with C_t eigenvalues k_j, using

    T'_0=(V C_t+C_t V)/2,
    T''_0=(V^2 C_t+2 V C_t V+C_t V^2)/4,

the diagonal in phi_p is

    <phi_p,D_2 phi_p>/k
       = sum_(j outside Q) |<e_j,V phi_p>|^2 (k+k_j)/(k-k_j).     (2)

The algebra uses (k+k_j)/2+(k+k_j)^2/[2(k-k_j)]
=k(k+k_j)/(k-k_j). The same formula for the simple vacuum at eigenvalue one gives

    lambda''_0(0) = (M/4) (1+k)/(1-k),                 (3)

and lambda'_0(0)=0. Thus the relevant second derivative of the normalized eigenvalue cluster is D_2-k lambda''_0(0) I_Q. The vacuum subtraction is essential; the unnormalized eigenvalue response is not a gap estimate.

## 4. Evaluate the original SU(2) matrix elements exactly

Fix one elementary spatial plaquette p. Products phi_q phi_p for distinct q have distinct individual-link parity vectors, because the boundaries of distinct q differ. They are therefore orthogonal even after applying any spectral function of C_t. No cross terms between distinct q occur in (2). There are three cases.

(a) q=p. SU(2) character multiplication gives phi_p^2=1+chi_2(U_p). The two terms have norm one; their eigenvalues are 1 and u^4. Each contributes with squared weight 1/4 to (2), because V has coefficient 1/2.

(b) q shares one edge with p. Orient the two loops oppositely along the common edge (characters are unchanged by reversal). Haar integration of the common fundamental representation against its dual gives

    int chi_1(A U) chi_1(U^(-1) B) dU = chi_1(AB)/2.

This is the orthogonal projection of their product onto representation label zero on the shared edge, with the remaining links fixed. The resulting six-edge loop has Haar norm one before the factor 1/2. All six other edges have label one and the shared edge has label zero, giving eigenvalue r^6. The original product has squared Haar norm one: condition on the common edge, and use independence and Haar invariance of the unshared edges of the two loops. Its other orthogonal component has label two on the shared edge, by the SU(2) tensor product of two fundamentals, and squared norm 3/4. Its eigenvalue is r^6 u. These contributions therefore have squared weights 1/16 and 3/16 in (2). There are exactly twelve q of this type for each p, three other incident spatial plaquettes per edge of p; no distinct plaquette shares two edges under the extents assumption.

(c) Every other q shares no edge with p, even if they share vertices. Its product has norm one by independence of disjoint link sets and has eight fundamental edges, eigenvalue k^2. The contribution with weight 1/4 is exactly (1+k)/(4(1-k)), which cancels the vacuum shift per such plaquette in (3).

Define A=(1+k)/(1-k). Combining all cases, each diagonal of the normalized second derivative matrix divided by k is the same scalar

    L(t) = (1/4)[(k+u^4)/(k-u^4)-2 A]
           +3[(1/4)(k+r^6)/(k-r^6)
                   +(3/4)(k+r^6 u)/(k-r^6 u)-A].       (4)

Only the plaquette itself and its twelve edge-neighbors survive the exact subtraction of the extensive vacuum contribution. All denominators in (4) are nonzero and positive except the already explicitly treated vacuum denominator. Equation (4) is at fixed temporal coupling, not a perturbation in the actual isotropic beta. Off-diagonal second-order matrix elements can split the cluster, but do not alter its trace. The trace of the normalized cluster's second derivative is M k L(t). We do not assert that every eigenvalue branch has this same second derivative.

## 5. The sign really changes in this actual lattice gauge theory

As t decreases to zero the Bessel series gives r=t/4+O(t^3) and u=t^2/24+O(t^4). In (4) all three ratios with the smaller eigenvalues tend to one, and A tends to one. Hence

    L(t) -> -1/4 as t->0.                              (5)

At t tending to infinity the elementary tilted-sphere asymptotic from Stage260 gives r=1-3/(2t)+O(t^-2). For label two, the normalized character is (4 x^2-1)/3, so its expectation against the same tilted scalar density gives u=1-4/t+O(t^-2), using E(1-x)^2=O(t^-2) from the cap tail. In particular

    k=1-6/t+O(t^-2),
    r^6=1-9/t+O(t^-2),
    r^6 u=1-13/t+O(t^-2),
    u^4=1-16/t+O(t^-2).

Substitution in (4) yields the signed asymptote

    lim_(t->infinity) L(t)/t
      = (1/4)(1/5-2/3)
        +3[(1/4)(2/3)+(3/4)(2/7)-1/3]
      = 11/420 > 0.                                   (6)

For sufficiently large finite t, the largest normalized eigenvalue in the cluster thus has a strictly positive second derivative (at least its mean k L(t)), so for sufficiently small positive spatial coupling s the first excited normalized eigenvalue is strictly LARGER than at s=0. The vacuum remains simple and the cluster stays separated from the other excited eigenvalues for sufficiently small s at fixed geometry and t. Hence the actual dimensionless transfer gap decreases in that perturbative interval. This is not a failure of positivity of the gap itself. The size of the interval is not shown to be uniform in volume or t.

We can also establish the sign change for the *full* normalized pressure, not just for a single trial state. At fixed t, analytically separate the vacuum, first cluster and all remaining eigenvalues in a sufficiently small complex s neighborhood using Riesz projections of T_s/lambda_0(s). The isolated vacuum eigenvalue is identically one after this normalization. The remainder is analytic trace class and has operator norm bounded by some xi<k in a smaller neighborhood: at s=0 its norm is strictly below k, and continuity preserves this bound. Its trace norm is locally bounded. Thus its Bth-power trace is bounded uniformly in that neighborhood by C xi^(B-1), and Cauchy estimates bound its first and second s derivatives at zero by the same exponential order. For the finite first cluster use an analytic identification with the fixed Q space. Its value at zero is k I, its first derivative zero, and its second derivative trace M k L(t). Differentiating the Bth power, then the logarithm of the full trace, gives

    lim_(B->infinity) X''_B(0)/(B k^B) = M L(t).        (7)

This uses a large integer B limit at FIXED temporal coupling and spatial torus, not a physical continuum-time limit. In particular for each sufficiently large fixed t, there is a sufficiently large B with X''_B(0)>0. Also X'_B(0)=0 exactly, by parity in the trace and vacuum derivative. Hence X_B(s)>X_B(0) for small positive s. For sufficiently small fixed t and sufficiently large B the curvature instead is negative. The two signs are realized by the original positive gauge-projected Wilson transfers, not merely by arbitrary positive matrices. No finite-temperature or weak-coupling monotone continuation in s can be deduced as a general property of this family.

## 6. Consequence for the attempted mass-gap proof

The strong-anisotropic estimate cannot be propagated just by claiming that adding positive spatial Wilson coupling improves the physical gap or decreases the vacuum-normalized pressure. Equations (4)-(7) disprove those unconditional monotonicity assertions. They do NOT exclude a tuned comparison changing t, s, cutoff and blocking time together, a nonmonotone estimate on the actual isotropic family, or a new infrared mechanism. In particular no upper bound on the actual pressure at isotropic beta tending to infinity has been established. The limits in (5)-(7) may not be interchanged with the thermodynamic or continuum limits.

Related literature: Strong coupling expansions for the mass gap in lattice gauge theories (1981), DOI https://doi.org/10.1016/0550-3213(81)90570-8; Irving, Preece and Hamer, Cluster expansion approach to non-abelian lattice gauge theory in (3+1)D (I). SU(2) (1986), DOI https://doi.org/10.1016/0550-3213(86)90567-5. The abstracts explicitly discuss perturbative mass-gap expansions. They were checked on 2026-12-09; we have not compared all coefficients or established priority for (4). The Bessel identities, SU(2) recoupling and perturbation formulas are standard. The latest version 4 (8 December 2026) of Proof of the Yang–Mills Mass Gap from a Finite-Volume Bound, https://www.preprints.org/manuscript/202611.1282, states in its abstract that the needed inequality beyond its strong-coupling interval remains open. Its exact continuation assumptions are not identified with a claim of monotonicity in s here.

Decision: stop the attempted universal monotone spatial continuation. The actual strict IR-slab inequality, uniform tuned pressure bound, and cube estimate remain open. No new numbered stage, original-proof certification, or closed fundamental gate. No numerical evaluation of a Wilson transfer, test suite, formal verification or independent proof review performed.
