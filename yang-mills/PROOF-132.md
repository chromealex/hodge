# Stage 132 — all-defect resonant coercivity and a local first-order normal form

Scope: actual finite periodic spatial continuous-time SU(2) Hamiltonian of Stages43–45, extents >=5. Single odd center direction i of length L. Write K(t)=A+t V1, A=-sum raw-link round Laplacians, V1=-2 M, M=sum spatial plaquette half traces, t=kappa lambda>=0. We prove an all-free-level excess-relative bound for the resonant part of V1 and construct an actual local unitary normal form. Its error is O(spatial volume times t^2); thus the full interacting gap comparison is NOT uniform at fixed t in growing volume. Independent analytic review required.

## 1. Excess counting for arbitrary labels

Let N_v denote spatial vertex count and A_perp=N_v/L. Work in the entire physical center sector odd in direction i ONLY. Stage59 implies that a tensor Peter-Weyl label pattern in this sector has an odd count of odd labels in each of the L planes of positive i-links, and an even count of odd labels in each transverse plane. The planes partition all raw links. At each longitudinal plane choose deterministically one odd-labeled edge (for example the first in coordinate order). For a label pattern n, call every nonzero label on another edge flagged, and also flag a chosen edge if its label exceeds one. The choice need not be translation invariant. Write
    C(n)=sum_e n_e(n_e+2),    E(n)=C(n)-3L >=0.
Every flagged edge outside the chosen set costs at least three. Every flagged chosen edge has odd label >=3, hence excess above its already allocated cost three at least twelve. Thus, for the number b(n) of flagged edges,
    3 b(n)<=E(n).
This counts every possible high spin, extra loop or transverse excitation, not just simple monotone paths.

A face with no flagged edge has either all labels zero or exactly one fundamental label and three zeros. Indeed it can contain chosen edges only of direction i, and its two i-edges are on the same longitudinal plane, in which only one edge was chosen. Multiplication by a fundamental plaquette half trace changes each of its four labels by +1 or -1 (only +1 at zero), by SU(2) fundamental fusion, and leaves other labels unchanged. From all-zero labels the total Casimir increment is twelve; from one fundamental and three zeros it is six or fourteen. None is zero. This conclusion does not depend on the intertwiner multiplicity in the input block.

## 2. Resonant operator on the full physical odd sector

All Casimirs of A are integers. Denote by E_C the spectral projection onto free eigenvalue C within the physical sector and define the bounded selfadjoint resonant part
    V_res = sum_C E_C V1 E_C
          = (1/(2 pi)) int_0^(2 pi) exp(isA) V1 exp(-isA) ds.
The integral is a bounded strong operator integral; the equality follows on the finite Fourier sums by integrating the integer frequencies. It is not the first-order expansion of an assumed effective string Hamiltonian.

For one face p let V_p=-2 s_p and let B_p be the diagonal label projection onto patterns having a flagged edge in p, restricted to this sector. It commutes with A and preserves the physical space, since it is a scalar on each representation-label block. The preceding fusion calculation gives
    E_C V_p E_C = B_p E_C V_p E_C B_p.
The second factor B_p on the left follows by selfadjointness. Since ||V_p||<=2, its absolute quadratic form on the C eigenspace is bounded by 2 ||B_p f||^2. Every raw link belongs to four spatial faces. Consequently for every label pattern the number of faces selected by B_p is at most 4 b(n). Sum over faces, then over free blocks. In the full odd sector, as quadratic forms,
    -(8/3)(A-3L) <= V_res <= (8/3)(A-3L).                 (1)
The result is uniform in L and all spatial extents. It uses no cancellation of absolute sums across a volume, and includes all vertex singlet channels. The free winding band P0 at 3L is annihilated by V_res. The other free energies are at least 3L+6 (Stage124), so at 0<=t<3/8
    K_res=A+t V_res >= 3L+(1-8t/3)(A-3L).
On P0 it is exactly 3L; on its complement it is at least 3L+6-16t. This is a positive excess-energy lower for the ENTIRE resonant reference, at fixed t even as L grows. K_res is selfadjoint and has compact resolvent at fixed volume because V_res is bounded. It commutes with A. It is not asserted that the true K(t) is this reference.

## 3. Actual local unitary removal of first-order nonresonant transitions

For each original face p put A_p=sum of the four link kinetic operators and
    V0_p=(1/(2 pi)) int_0^(2 pi) exp(isA_p) V_p exp(-isA_p) ds,
    S_p= -i/(2 pi) int_0^(2 pi) (s-pi) exp(isA_p) V_p exp(-isA_p) ds.
These are operators on the original raw-link Hilbert space, tensored with identity outside p. Each is local to the same four links, even though its representation-label action need not be multiplication by a function. They commute with all vertex gauge transformations and spatial center seams, because both the round kinetic and the plaquette multiplier do. S_p is skew-adjoint, with ||S_p||<= (pi/2)||V_p||<=pi<4. Also ||V0_p||<=2. Let S=sum_p S_p. Since all other link Laplacians commute with V_p, the use of A_p equals that of the full A inside the conjugation. The Casimir matrix element at difference d=C-C' nonzero has (S_p)_{CC'}=-(V_p)_{CC'}/d, using int (s-pi) exp(ids) ds/(2pi)=1/(id). Its diagonal is zero. Thus
    [A,S_p]=-(V_p-V0_p),  ||[A,S_p]||<=4,
    [A,S]=-(V1-V_res).
The commutator identity holds first on finite Fourier sums. At fixed finite volume multiplication by a smooth plaquette trace preserves the Sobolev domain D(A), and exp(isA) is isometric for its graph norm, so the strong integrals preserve D(A). The bounded commutator extends the identity by closure to D(A). Exponentiation of the bounded S preserves D(A) by graph-norm convergence of its series (S is graph-norm bounded). The unitary U=exp(t S) for real t therefore preserves the full physical sector and this domain.

On the periodic spatial graph each face has at most thirteen faces including itself that share any raw link with it: one plus four times three. Disjoint supports commute as operators on tensor products. In particular with F=3 N_v faces,
    ||[V1,S]|| <= F*13*2*2*4 =208 F,
    ||[[A,S],S]|| <= F*13*2*4*4 =416 F.
These bounds use the local support of [A,S_p], not the extensive norm product of the full sums. The commutators are bounded even though A is unbounded. Applying the Duhamel identity on D(A) and the bounded remainder extensions gives the exact normal form
    U* K(t) U = A+t V_res+R(t),
    ||R(t)|| <= (416 F/2 +208 F)t^2 =416 F t^2=1248 N_v t^2.    (2)
Indeed for A the remainder after its linear commutator is the integral from 0 to t of (t-s) exp(-sS)[[A,S],S] exp(sS); for tV1 the remainder after tV1 is t times the integral of the conjugate of [V1,S]. Conjugation by a real-time unitary preserves norm. No convergence of an infinite commutator expansion in a volume-independent norm is needed. Equation (2) is exact for real t, but its bound is extensive; it does not assert that the transformed complement is fast at fixed nonzero t.

## 4. A genuine interacting band separation in a new sufficient regime

Let the ordered eigenvalues of K(t) restricted to this odd sector be lambda_1<=lambda_2<=..., with multiplicities. These are RAW dimensionless energies, not vacuum-subtracted. Let A_perp be the complete straight band rank of Stage123 and Rmax=1248 N_v t^2. By (1), (2) and the selfadjoint min-max principle, for 0<=t<3/8,
    3L-Rmax <= lambda_1 <= lambda_(A_perp) <=3L+Rmax,
    lambda_(A_perp+1) >=3L+6-16t-Rmax.
Thus the actual separation satisfies
    lambda_(A_perp+1)-lambda_(A_perp)
       >= max(0,6-16t-2496 N_v t^2).                    (3)
In physical units divide by 2 kappa. Subtracting the exact common physical vacuum energy cancels in this difference, so (3) is also a separation of actual excitation energies. We have not approximated that vacuum or asserted its value to be zero. In particular the sufficient conditions t<=1/16 and 1248 N_v t^2<=1 imply separation at least three and an isolated lowest cluster of exactly A_perp eigenvalues. The actual compact elliptic Hamiltonian has discrete spectrum at finite lattice; the min-max count does not rely on an analytic eigenvalue branch or on treating the Stage127 trial span as the spectral subspace.

At fixed transverse area A_perp and L growing, the sufficient real interval is of order L^-1/2 instead of the L^-1 disk used by Stage124/131. For arbitrarily large transverse area the new criterion can instead be worse; the earlier volume-uniform disk remains available. This is a real spectral separation criterion, NOT a complex analytic disk of convergence. At fixed nonzero t and increasing volume (3) becomes trivial. The reference lower (1) is the new length/volume-uniform ingredient, but the normal-form remainder must be controlled relative to excess after subtracting both the true vacuum and the dressed winding energy density. A scalar subtraction from the existing norm bound (2) cannot do this. No claim that a second-order normal form already accomplishes that cancellation.

## 5. Exact many-kink ribbon compression as an additional diagnostic

There is a simple complete many-kink subspace on one fixed unordered nearest transverse bond. Choose its two lines x,y. For each of the 2^L binary cyclic strings sigma, take one longitudinal edge at each layer on the line selected by sigma_l and insert the single transverse connector at a layer if the binary value changes across it. Each path is a simple oriented winding loop, and distinct strings have distinct edge supports. Their normalized fundamental traces form an orthonormal Haar set. Let P_rib be the projection onto their span. Its free Casimir is exactly 3L+3 k(sigma), k the number of cyclic changes, necessarily even.

A plaquette matrix element between distinct strings can occur only if their support difference is one face. Comparing longitudinal edges proves that the strings must differ in exactly one bit, and the face is that ribbon face at the changed layer. Conversely every one-bit change toggles precisely this face, sharing one, two or three consecutive edges with the input path. As in Stage123/131, integrate the shared path product, which is Haar, to obtain normalized trace amplitude 1/4 for M. The diagonal is zero by individual-link parity. Therefore the exact Haar compression of the original dimensionless K, as a finite matrix, is
    P_rib K P_rib = (3L+3L/2) I
                   -(3/2) sum_l Z_l Z_(l+1)
                   -(t/2) sum_l X_l,
where Z has eigenvalues +/-1 denoting the string bit and X flips that bit. This is the periodic transverse-field Ising matrix on binary strings, with no approximated coefficient. It is a compression, NOT an invariant subspace of K or a true vacuum-relative effective Hamiltonian. For example multiplying a ribbon loop by a plaquette away from the ribbon creates additional electric labels, which are omitted. No claim about its gap transferring to the physical spectrum is made.

In the resonant part of this ribbon compression only flips preserving k remain. Such a flip must move a kink by one step, and at most two sites can be moved per kink. The absolute row sum is thus <= k for the first-order matrix (-1/2 per move); for k=2 this recovers the first-order graph of Stage131. This auxiliary representation includes arbitrary many bends and illustrates why kink-preserving terms admit defect-relative bounds. The all-sector theorem (1), however, is not restricted to these binary strings or to a fixed number of kinks.

## 6. Next obligation and implementation

The substantive advance is an actual first-order excess-relative estimate for all free excitations together with a local unitary transform, and a real isolated band criterion improving the longitudinal scaling at fixed transverse area. The remaining extensive R(t) is the precise obstruction to using this as a fixed-coupling full comparison. A second-order and ultimately linked local normal form would need to separate vacuum and winding-background scalar energies from true excess-energy terms, with a bound on the residual in the actual interacting sector. This is not a weak-spatial-coupling mass gap, continuum construction, running-scale proof or equivalence of the spatial continuum with the isotropic Wilson transfer. Independent analytic review required; no novelty or formal verification claim.

winding-resonant-normal-form.mjs implements rational budgets, label flag counting, elementary fusion changes, finite periodic incidence, binary ribbon flips and the finite skew-generator commutator identity. Tests verify arithmetic and combinatorics only, not actual Wilson eigenvalues or independent proof verification.
