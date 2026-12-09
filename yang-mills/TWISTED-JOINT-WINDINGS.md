# Joint magnetic winding data at physical transverse width

Baseline 8f4ee4df152fde8b8d1d711005849d999fbb343b. Date 2026-12-09.
We attempted to repair the thin-holonomy observation using a physically wide joint collection of winding products in both compact directions. Stage104 already proves the one-direction parallel-family result and Stage208 the disjoint coarse-path result; those are not new here. The specific additional step below is a simultaneous private-edge selection for both intersecting compact directions, and its consequence for all nonlinear post-aggregation of their bare winding products, even at nonzero physical transverse width. It does not cover smoothing the underlying link field before forming products. The hoped-for positive effective-action estimate has not been obtained. No new numbered milestone or closed fundamental gate.

## 1. Original twisted law and joint geometry

Use the original finite Wilson ensemble on an open rectangular base in directions 1,2 times two compact periodic directions 3,4 of N sites, N>=9. Fixed central plaquette signs encode the magnetic twist; the density is proportional to exp(beta sum_p b_p Re U_p) relative to normalized product Haar, with b_p=+/-1 and beta>=0. We do not make a weak-field approximation.

For each compact direction i=3,4, take all the distinct straight coordinate winding paths in that direction at the desired transverse lattice positions, with one prescribed starting vertex per line (for instance coordinate i=0). Let k be the total number of selected paths. Paths of the same direction are disjoint in edges, and paths of different directions can intersect in vertices but share no edges. The following selection works even if every available line in both compact directions is used.

Define p_N(x)=x mod 6 for 0<=x<=N-2. At x=N-1 choose its residue arbitrarily subject to being distinct from p_N(N-2) and p_N(0). For all non-seam adjacent pairs except the last pair N-2,N-1, their residues differ by 1 modulo 6. For open coordinates use p(x)=x mod 6. Set C(x)=sum_j p_j(x_j) modulo 6, using p_N in both compact coordinates. Along a selected direction i require the longitudinal base x_i<=N-3, so its endpoint has C increased by exactly one modulo 6. For direction 3 select when C=0; for direction 4 select when C=3. This is the final selection rule; no transverse coordinate is omitted. Along any straight line the sum of transverse residues is fixed, and the longitudinal coordinate 0,...,N-3 runs through N-2 consecutive ordinary residues. Thus every path has at least m=floor((N-2)/6) selected edges.

Here is the complete plaquette-incidence check. Each selected direction-3 edge has endpoint colors {0,1}; each selected direction-4 edge has endpoint colors {3,4}. They therefore cannot share a vertex, and perpendicular edges of one elementary face always share a vertex. For two parallel selected edges to occur in an elementary face their longitudinal bases must coincide and their transverse sites must be adjacent in exactly one coordinate. Properness of p_j means the C colors of their bases are different modulo 6. The chosen common color for their orientation then prohibits selecting both. This argument includes transverse periodic seams because p_N(N-1) differs from both its neighbors. The longitudinal seam edge was excluded. Consequently no original plaquette contains two distinct reservoir edges. Every selected edge is private to its own path, used there exactly once. This proves the geometry for every selected line without assuming transverse spacing or a bipartite torus.

## 2. Joint conditional law and all-observable comparison

Let Z reveal all original links outside the union of the selected edges. The original signed Wilson density factors conditionally over those edges, each a tilted Haar variable with ambient field magnitude at most 6 beta. Signs only reverse some staples. Conditional on Z the full vector W=(W_1,...,W_k) of winding products has independent components; the unchanged parts of each path are fixed and every selected variable is private.

Use the conditional character bound of Stages103-104, derived from the exact central tilted-Haar law after translating its mode. If sigma is normalized SU(2) Haar and rho_Z the joint density of W relative to sigma^k, then
    u=exp[-m/(4 beta+2)],
    s(u)=(1+u)/(1-u)^3-1,
    A=(1-s(u))^k,
    X=(1+s(u^2))^k-1,
    rho_Z>=A,    int |rho_Z-1|^2 d sigma^k <= X.          (1)
Here assume s(u)<1; at beta=0 use u=0, A=1 and X=0. The lower follows from multiplying the individual uniform density lower bounds. The squared L2 estimate follows from character orthogonality (translations preserve Fourier Hilbert-Schmidt norms) and the product identity for squared densities. No independence of the actual exterior is used. If 32 k u<=1/2, the inherited elementary bounds s(u)<=32u for u<=1/2 and the product inequality give A>=1/2 and X<=64 k u^2. In particular define
    v=X/A <=128 k u^2.                                 (2)
This applies to both compact directions at once, not just their separate marginals.

For any square-integrable function F(W), centered in the actual probability, let F_H denote its mean in sigma^k. Conditional variance minimization over constants gives
    ||F||_mu^2 >= A ||F-F_H||_(sigma^k)^2.
Cauchy-Schwarz against rho_Z-1 and centering the resulting conditional expectation gives
    ||E[F|Z]||^2 <= X ||F-F_H||_(sigma^k)^2 <= v ||F||^2. (3)
This is a norm bound on the ENTIRE centered observable space of the joint winding variables. It is not limited to polynomials, bounded-degree functions, averages or functions with a uniform sup norm. Deterministic rescaling of an observable by an arbitrarily large cutoff-dependent factor leaves its relative bound unchanged. Equivalently, by adjoint duality the conditional expectation from centered exterior functions to the winding observation also has squared norm at most v.

For arbitrary additional data Y measurable in Z, the same statement applies to the innovation over Y. More precisely, if G(Y,W) is square integrable and E[G|Y]=0, then
    ||E[G|Z]||^2 <= v ||G||^2.                          (4)
To verify it subtract the conditional product-Haar mean at fixed Y. Its square norm under the product reference integrated against the Y law is <=||G||^2/A by the conditional density lower (which survives averaging over Z at fixed Y) and conditional variance minimization. At fixed Z use the joint chi-square bound X; subtracting the conditional Y mean from the resulting function reduces its norm. This is the inherited Stage104 conditional innovation argument, with the new simultaneous geometry. It permits shared gauge frames or dressing data that are functions only of the revealed variables. It does not permit treating a connector that reuses a selected link as if it were fixed.

## 3. Spatial physical transfer and finite physical transverse width

For the stationary physical statement use a spatial three-torus with the two magnetic compact directions, and the original restored three-slice Euclidean path with the full neighboring spatial slices and temporal links included in Z. The twist signs only modify the positive spatial weights, so the exact positive physical transfer and restored path construction of Stage35 apply. In the geometry of section 1 the remaining spatial transverse coordinate is colored using a proper periodic six-color function of the same form (or the open rule if using an admissible open spatial direction); the Euclidean time coordinate is constant for all selected edges. The same plaquette-incidence check works for the spatial faces. No temporal plaquette has two selected central-slice spatial edges, since its opposite spatial edge is on a different slice. The exterior vacuum factors are fixed. Thus (1)-(4) remain true in the original stationary path, not just in the finite cyclic probability.

Require that the functions tested in (3) or (4) are gauge invariant and depend only on the central spatial slice. The neighboring full physical orbit X_1 is measurable in Z. For the actual positive normalized Markov transfer P, reversibility and the tower property give
    ||P F||^2 <= v ||F||^2,
    ||P G||^2 <= v ||G||^2.                            (5)
For its actual spectral projector E_r=1_[r,1](P), 0<r<=1, this gives
    ||E_r F||^2 <= min(1,v/r^2) ||F||^2,
    ||E_r G||^2 <= min(1,v/r^2) ||G||^2.               (6)
The result holds for the full joint invariant subspace of the selected winding products, and for additional central-slice exterior data as in (4), including center-neutral innovations. All bounds apply also to arbitrary nonlinear aggregation performed AFTER the individual complete winding products have been formed. A measurable map of the joint products cannot enlarge their observable subspace.

In a finite spatial physical region of bounded size and fixed positive compact length, the number k of distinct straight lines in both directions grows at most polynomially in N as the spacing decreases. With beta=O(log N), m is of order N, and therefore k u and k u^2 tend to zero. At bounded physical energy E, r=exp(-a E) tends to one. The bound (6) thus tends to zero even if the collection includes all thin windings in a region with FIXED NONZERO physical transverse width. This is different from the previous TWISTED-THICK-TRANSPORT estimate, where transverse averaging is performed separately at each longitudinal cut BEFORE multiplication; its proven range beta K=o(N) does not cover fixed nonzero physical width. There is no contradiction: the two classes of observations are different.

The statement is about relative spectral weight, not the existence of a light state. It rules out a particular information-preserving interpretation of post-aggregation, not every use of winding correlations. In particular thin loops can still detect the global center symmetries; the actual low-band may or may not contain nonvacuum states. If observables depend on all individual link variables along the paths, rather than only the products, or use a physical-time gradient flow that mixes those variables before multiplication, then (6) has not been established for them.

## 4. Outcome of the attempt and limitations

We investigated smoothing at fixed physical width. The result above rules out using arbitrary nonlinear post-processing of the full two-direction collection of bare winding products as a substitute for a genuinely renormalized observation retaining low-energy information. The alternate pre-product smoothing of the previous note remains open at physical width. In particular existing Stage162 continuous spatial-flow estimates work for a restricted growing lattice flow time, not the physical diffusion time of order a^-2. We did not prove the stability, conditional law or spectral retention needed there, or a collective contraction of the remaining relative variables. No positive infrared estimate was obtained.

The inspected abstract of T. Misumi, Glueball bound state and mass gap at weak coupling in SU(2) lattice gauge theory on R^2 x T^2 with 't Hooft flux, arXiv:2612.00849v1, submitted 1 December 2026, https://arxiv.org/abs/2612.00849, explicitly states fixed N. It does not supply the needed uniform refinement or subsequent decompactification theorem. We have not independently reproduced that paper. The present simultaneous two-direction private-edge construction extends the earlier one-direction Stage104 observation; the Fourier and conditional projection estimates themselves are inherited and standard. No exhaustive prior-art audit, independent proof review, formal verification or numerical tests have been performed. No new numbered stage, original-proof certification or closed gate is claimed. The next actual goal is still an independent collective estimate for the actual renormalized fields or their interacting effective measure, rather than further private-edge estimates.
