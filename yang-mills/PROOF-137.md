# Stage 137 — exact first-order frustration of the conditional winding low spaces

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, all spatial extents >=5, single odd center direction i of length L. Study the actual conditional spectral projections of Stage136. Prove the free compatibility gap, then compute the exact leading positive eigenvalue of the sum of conditional defect projections. The latter is a fixed-finite-lattice perturbation theorem with a coefficient proportional to L, NOT a uniform finite-t asymptotic or a gap of the physical Hamiltonian. Independent analytic review required.

## 1. Free compatibility and the actual family of projections

Use Stage136's disjoint raw layers B_l, containing all three orientations with source i-coordinate l. Let A_l be the sum of the round raw-link kinetic operators in that layer. In the physical odd sector every layer is odd under its i-plane center flip. The free conditional lowest projection P_l^0 retains precisely label one on one i-edge of B_l and zero on all other links of B_l; each conditional raw low block has dimension 4 A_perp, where A_perp=V/L. Its complement Q_l^0=I-P_l^0 is understood on the plane-odd space. On the full physical odd sector the global fiberwise free projections are diagonal in Peter-Weyl labels and commute.

The intersection of their low spaces has exactly one fundamental i-link in each plane and no other nonzero link. Gauge invariance forces these edges to form one straight closed line, and its degree-two invariant contraction is unique (Stage123). Thus the intersection is the complete straight winding space P0, with rank A_perp and orthonormal traces f_x=2s(W_x). The sum
    S0=sum_l Q_l^0
counts the layers failing the raw free minimum, and consequently S0>=I-P0. Its first positive eigenvalue is exactly one: multiply a straight winding trace by a disjoint transverse elementary plaquette trace at one fixed longitudinal layer, which exists on extents >=5. The product is physical in the same center sector and only that layer violates its minimum. This is a defect-count gap, not the free Casimir gap of six in Stage124.

For real t sufficiently small, use the actual conditional odd low projections P_l(t) of Stage136 in L2(mu_l), with Q_l(t)=I-P_l(t). Assemble them fiberwise on the actual global vacuum Hilbert space L2(mu_t). They preserve the physical single-odd sector: the conditional operators and projections are equivariant under vertex gauge transformations and plane flips, including the induced transformation of the fixed exterior. Thus S_mu(t)=sum Q_l(t) is a bounded nonnegative selfadjoint operator on that sector.

For FIXED finite lattice these projections can be differentiated in operator norm after identifying the Hilbert spaces. Write mu_t=e^(2F(t)) Haar/Z(t). Multiplication by e^F/sqrt(Z) is unitary to Haar for real t and commutes with the gauge/center actions. The conditional diffusion H_l=A_l-2 grad_l F dot grad_l is transformed to
    A_l+Delta_l F+|grad_l F|²
on the raw block, with arbitrary fixed exterior. The potential is a bounded multiplication operator analytic near zero at fixed lattice, uniformly over its compact exterior space, by the Stage45 absolute C² vacuum expansion (extend the square bilinearly for complex t). At t=0 the raw odd band at 3 is separated from the other free levels >=6. A fixed small circle around 3 gives its Riesz projection by a norm-convergent resolvent perturbation for sufficiently small |t| at this fixed lattice. The finite-volume supremum over exterior of the potential bound may grow with volume. This suffices for the bounded analytic global fiberwise projection family, not a length/area-uniform analytic radius. The external normalization factor commutes with a fiber operator. For real t small these are exactly Stage136's low projections by its separation theorem. In the original unweighted coordinates the same projections are bounded analytic similarities at fixed lattice; their derivative need not be Haar-selfadjoint.

## 2. The exact incompatible local first-order requests

Fix a normalized straight trace f_x. For a face p incident to its line edge e in layer l, write the fundamental fusion decomposition of M_p f_x=s_p f_x into u_(x,p,0) and u_(x,p,2), according to label zero or two on the shared line edge. The other three edges of p become fundamental; all unaffected line links remain fundamental. Stage123 gives squared Haar norms 1/16 and 3/16, respectively, and Stage125 gives
    D1_p f_x = -u_(x,p,0)+(1/3)u_(x,p,2)
for the first-order full vacuum drift. Different (x,p) images have different individual-link parities except possibly for coincident input lines and faces; distinct input lines cannot have a two-face boundary between them by Stage123's plane-wise selection n>=L d and L>=5. Within one pair the two channels lie in different label blocks. All the displayed output components are therefore mutually orthogonal over different (x,p,label). There are exactly 4L incident faces per line.

For the conditional first-order drift D_(l,1) of Stage136, the contribution from p on f_x is the same as D1_p f_x: only the derivative at the unique shared line edge acts nontrivially. Its entire contribution is assigned to layer l. The face has two longitudinal and one transverse edge in B_l, and its other transverse edge in B_(l+1), with cyclic indexing. The free layer kinetic increments of the two channels are therefore:
    channel label zero:  source layer +3, target layer +3;
    channel label two:   source layer +11, target layer +3.
For label zero the old line edge disappears (cost -3), while the other i-edge and one transverse edge add six in the source. For label two it changes from Casimir 3 to 8, adding five instead. The extra transverse edge in the target adds three. In all other layers the free minimum remains unchanged. Thus BOTH channels fail precisely two free low projections, Q_l^0 and Q_(l+1)^0.

Differentiate the spectral projection in the original coordinates at t=0. For any f in ran P_l^0, the identities P_l(t)^2=P_l(t) and [H_l(t),P_l(t)]=0 give
    P_l'(0) f = -(A_l-3)^(-1) Q_l^0 D_(l,1) f.
The inverse acts only on the free conditional complement. To derive it, differentiation of idempotence gives P_l^0 P_l' P_l^0=0, and differentiation of H_l P_l=P_l H_l gives (A_l-3) P_l' f=-Q_l^0 D_(l,1) f. This algebra is justified by the fixed-volume conditional resolvent construction and its domain mapping. In particular P_l' f_x is a sum over faces incident to the line edge of layer l. For a given (x,p), its demanded dressing in the source layer is
    k_(x,p)=(1/3)u_(x,p,0)-(1/33)u_(x,p,2).
But the target layer demands ZERO of that same component in its own first-order low-space correction. The target drift differentiates its own original line edge, never the source edge e, and its incident faces have distinct parity patterns. All other layer derivatives likewise have no component of this pair. This incompatibility arises from the actual conditional operators, not a presumed classical distribution of defects.

For a proposed physical analytic vector f(t)=f+t v+O(t²) with f=sum_x c_x f_x in P0, the leading defect in layer l is
    Q_l(t) f(t)=t (Q_l^0 v-P_l'(0) f)+O(t²).
Norms at the leading order can be taken in Haar, because mu_t tends to Haar with fixed-volume bounded density. For each of the orthogonal (x,p,label) blocks, the contribution to sum_l ||Q_l(t) f(t)||² / t² at t=0 is at least the squared norm sum of v_block-k in the source and v_block in the target. Here k is c_x times the corresponding component of k_(x,p). The same statement holds if the label block has more intertwiner dimensions: use the full orthogonal projection onto it, then minimize over its whole vector space. The elementary identity
    ||v-k||²+||v||² =2||v-k/2||²+||k||²/2
gives the exact minimum at v=k/2. All other label-block terms are nonnegative and may be set to zero; components of v in P0 do not matter. The selected components are themselves physical and belong to the same center sector, so the minimizing v is admissible. Therefore for every f in P0, exactly
    inf_v sum_l ||Q_l^0 v-P_l'(0) f||²
      = 4L * (1/2) * [ (1/16)(1/3)^2 + (3/16)(1/33)^2 ] ||f||²
      = (31 L/2178) ||f||².                           (1)
The minimum is over all physical v, not just simple-loop dressings or a local ansatz. This is a positive quadratic incompatibility coefficient. The extensive factor L is genuine at first order in the vector dressing, not a volume-dependent upper-bound artifact.

For comparison the actual first-order global Hamiltonian lift from Stage125 has coefficients 1/6 and -1/42 on the same components. The label-zero coefficient is precisely the least-squares optimum of the conditional defect sum, while the label-two optimum is -1/66, different from -1/42. Thus even the first-order minimization of this conditional projection sum is not exactly the actual Hamiltonian eigenvector construction. The diagnostic records the resulting larger quadratic coefficient for the global Hamiltonian lift.

## 3. Actual lowest defect-projection eigenvalues at fixed lattice

For clarity convert S_mu(t) by the unitary multiplication of section1 to a bounded selfadjoint family S(t) on the physical Haar space. Let T(t) send a vector to the direct sum of its L transformed Q_l(t) images, so S(t)=T(t)*T(t) for real t. This family is real analytic in operator norm near zero at each fixed lattice. T0=T(0) has kernel P0 and T0* T0>=I on the complement. In particular its range there is closed. Let P=P0 and Q=I-P. The bounded S(0) has an isolated zero eigenspace of rank A_perp and other spectrum >=1. Norm continuity and a Riesz contour give the same finite rank isolated group near zero for sufficiently small real t. This argument does NOT require S(t) itself to have compact resolvent; it is a bounded sum of projections.

Write T(t)=T0+t T1+O_lattice(t²). The Schur complement of S(t)-z on Q is well-defined for z near zero. Its expansion on P for z=O_lattice(t²) is
    -z P + t² P T1* [I-T0 Q (Q S0 Q)^(-1) Q T0*] T1 P
       + O_lattice(t³).
Indeed S_PP=t² P T1* T1 P+O(t³), S_QP=t Q T0* T1 P+O(t²), and the Q inverse differs from (Q S0 Q)^(-1) by O_lattice(t) when z=O(t²). The bracket is the orthogonal projection onto the complement of the range of T0 restricted to Q. Equivalently its quadratic form on T1 f is inf_v ||T0 v+T1 f||². All low eigenvalues satisfy z=O_lattice(t²) by nonnegativity and the finite-dimensional trial P in the min-max principle, since T(t)P=O_lattice(t).

The derivative in the Haar-unitary coordinates differs from the original-coordinate derivative by the common first-order multiplication F1 (minus its normalization constant). For f in P0, the extra derivative is exactly a term in the range of T0: conjugating Q_l by multiplication gives a commutator whose evaluation on f equals minus Q_l^0 applied to that common multiplication of f. It can therefore be absorbed into the unrestricted variable v in the infimum. The quadratic coefficient computed by (1) is precisely the coefficient in the above Schur complement. By polarization it is (31 L/2178) P. The finite group of A_perp actual eigenvalues of S_mu(t) thus satisfies
    lambda_j(S_mu(t)) = (31 L/2178)t² + O_lattice(t³),
    j=1,...,A_perp.                                    (2)
In particular these are its lowest eigenvalues, all strictly positive for sufficiently small nonzero real t at each fixed finite lattice; the remaining spectrum stays bounded away from zero there by norm continuity. There is NO common kernel of the actual conditional Q_l(t) in the physical odd sector on that fixed-lattice small interval. The error constants and the interval in this proof may depend on all extents. We do not infer a uniform finite-t extensive minimum, or a gap of S_mu(t) after subtracting its exact bottom as L grows.

## 4. Consequence for the physical gap approach

Stage136 gave the physical form lower q(f)>=L(3-w)||f||²+2 sum_l ||Q_l(t) f||². At t=0 the sum has a genuine uniform gap above the straight band. But already at quadratic order its bottom is not zero once the interaction is present. A frustration-free argument that assumes a common kernel with a locally dressed basis is therefore not valid, even before taking the large-volume limit. A viable comparison would need to subtract the nonzero collective ground energy of this defect-projection sum, and prove a gap above its actual bottom or use a different local decomposition whose compatibility is proven. It would also need to match the extensive scalar threshold L(3-w) to the true physical winding density. Neither task is solved by (2). The projection-sum eigenvalues are NOT eigenvalues of the physical Hamiltonian. This is an exact diagnostic of why a natural conditional route cannot be closed just by proving local gaps. No weak-coupling mass gap, continuum construction, running scale, or isotropic-to-Hamiltonian continuum equivalence. No novelty or formal verification claim.

## 5. Implementation

winding-layer-frustration.mjs computes the exact two-channel least-squares coefficient, actual first-order global-lift comparison, periodic face/layer output label patterns, and the free one-defective-layer witness. Tests check rational arithmetic and finite geometry and the elementary least-squares identity, not independent review of the analytic proof or numerical Wilson spectra.
