# QM-24 — strict low-band energy fraction for Wilson star defects

Baseline b4f4ebb0fbaf4f5a840a5ddffaa18b111cd38e49, 2026-12-10. Follow QM-23, section 4. We obtain the previously missing uniform strict relative energy margin for its specific star family, on an actual Wilson single-link heat-bath spectral band. This does not concern the physical transfer Hamiltonian, all bad exteriors, or the physical-size block energy in QM-8.

## 1. Statement

On a periodic four-dimensional lattice of side N>=7 let h_t=I-E_t be the single-link heat-bath projections in the original finite Wilson measure and H=sum_t h_t. Use the six witness corners W_t, events J_t, p=(1+exp(2 beta))^-1, C_6(p), and D_star=sum_t 1_{J_t}h_t of QM-23. For f in L2, put h=<f,Hf>, J=sum_t sum_{e in W_t}||h_e h_t f||^2, d=6h-J. Then
    <f,H^2 f> >= 19h-36d.                                      (1)
For any f in spectral band [0,L] of H, with 0<=L<19, this yields
    J <= [6-(19-L)/36]h,
    <f,D_star f> <= [p^3+sqrt(C_6(p)[6-(19-L)/36])]^2 h.       (2)
In particular L=1 and beta>=3 imply D_star <= 0.94 H as a quadratic-form comparison on the band. The coefficient from (2) tends to 11/12 for L=1 as beta tends to infinity, uniformly in volume. All statements restrict to the gauge-invariant space; no translation-invariance of f is assumed.

## 2. Local excitation alignment and its propagation

Let g_t=h_t f. Then sum_t||g_t||^2=h. For each orientation nu identify the remaining three axes with E_1,E_2,E_3. The witness displacements V consist of the six ordered roots E_i-E_j (i!=j). Let V_r be the integer triples with coordinate sum zero and max absolute coordinate r, embedded in those transverse axes. The graph distance from zero in V is exactly max absolute coordinate: a step transfers one unit from a negative to a positive coordinate, and the total positive mass equals the max absolute coordinate for a triple of sum zero. Thus every v in V_r has a word of length r in V. There are exactly 6r such triples for r>=1: the integer boundary of the hexagon, or the difference of the counts 1+3r(r+1) and 1+3(r-1)r. For r=1,2,3 all 36 displacements are distinct mod N, nonzero, and none is a transverse nearest-neighbour displacement, because they have coordinate sum zero mod N. Hence t and t+v share no plaquette, and their projections commute. These claims hold for N>=7.

For commuting projections, Re<g_t,g_e>=||h_e h_t f||^2>=0. Since the witness graph is symmetric and 6-regular,
    sum_t sum_{v in V} ||g_t-g_{t+v}||^2 = 12h-2J=2d.           (3)
Each sum over t includes all orientations with the appropriate embedded displacement.

For a fixed orientation and displacement v in V_r choose a path of r steps a_1,...,a_r in V. Telescoping and Cauchy-Schwarz, then summing over all central links of this orientation and translating the summation index at each intermediate step, give
    sum_t ||g_t-g_{t+v}||^2 <= r sum_{j=1}^r sum_t ||g_t-g_{t+a_j}||^2.
Choose a path for every v in V_r. Average the path family over all six permutations of the three transverse coordinates: each permuted family still covers V_r exactly, and the permutation group acts transitively on the six ordered root steps. Thus the average multiplicity of each root step is |V_r| r/6=r^2. The preceding inequality summed over v has the same left hand side for every permuted family. This averaging acts only on the list of paths, not on f or on the Wilson configuration. Sum also over orientations and use (3):
    sum_t sum_{v in V_r} ||g_t-g_{t+v}||^2 <= 2 r^3 d.
Summing r=1,2,3 bounds the total by 72d. The identity
    2 Re<g_t,g_{t+v}>=||g_t||^2+||g_{t+v}||^2-||g_t-g_{t+v}||^2
and translation of the index yield
    sum_t sum_{v in V_1 union V_2 union V_3} Re<g_t,g_{t+v}>
       >=36h-36d.                                             (4)

## 3. Spectral budget

Expand ||H f||^2=h+sum_{t!=e} Re<g_t,g_e>, with ordered pairs. A link belongs to six plaquettes and has at most 18 other links sharing a plaquette. For each such exceptional ordered pair use Re<g_t,g_e>>=-(||g_t||^2+||g_e||^2)/2. Their total is >=-18h by the symmetric degree bound. Every other pair commutes and contributes nonnegatively. The retained 36 directed displacements per link in (4) are nonexceptional and distinct. Dropping only the remaining nonnegative terms gives (1). No spatial covariance of the projection family, weak-field condition, or pre-existing spectral gap has been used.

The spectral theorem gives ||H f||^2<=L h for f in [0,L]. Therefore d>=(19-L)h/36, which proves the first part of (2). The case h=0 is harmless since D_star<=H. Apply QM-23 (B) to obtain the second part. At L=1, J<=11h/2. For beta>=3, p<1/400 (exp(6)>399). C_6 is a polynomial with positive coefficients, and its value at 1/400 is less than 0.17 by direct rational arithmetic. Hence the coefficient is at most ((1/400)^3+sqrt(5.5*0.17))^2<0.94. Direct evaluation with the full polynomial at 1/400 gives 0.933296177637651. At p=0, C_6(0)=1/6 and the upper coefficient is 11/12. For a fixed sufficiently small L one can retain the sharper (2). This is an upper coefficient, not a claim that the actual defect energy ratio attains it.

## 4. Significance and limits

QM-23's requirement of J<6h by a uniform relative amount is now proved. For the explicit J_t family and the unscaled microscopic heat bath, a definite fraction of the energy of every low-band state is outside the indicated defects, independently of volume and beta>=3. Unlike a probability estimate or a norm-localization estimate, this is a genuine relative quadratic-form estimate of the type asked for in QM-23 section 4.

It is not the QM-8 bound for the full weighted physical-size block D_bad: the current h_t are single-link projections and J_t cover only the explicitly constructed negative-corner star family, not all poorly conditioned fibres. Also 0.94 may be far too large for the finite-size threshold gamma(1-delta)^2>tau_n even if analogous block estimates were available. The mechanism behind (1) is bounded noncommutation degree and propagation of alignment on a triangular root lattice, independent of the gauge group. It supplies no intrinsically non-Abelian gap mechanism; it also applies to suitable Abelian controls. No good-fibre gap, scale-uniform BP, physical transfer bridge, IR, SSC or historical continuum gate is closed. Next target: a geometric classification of other obstructing exteriors and a defect-energy argument at the physical block scale, with a threshold-compatible margin, rather than equating microscopic heat-bath energy with physical mass.

## 5. Prior art and diagnostics

Projection anticommutator estimates, finite-size gap methods and bounded-degree locality are established. Related literature inspected in this turn: Lemm and Mozgunov, Spectral gaps of frustration-free spin systems with boundary, J. Math. Phys. 60 (2019), DOI 10.1063/1.5089773 (introduction excerpt); Anshu, Arad and Vidick, Simple proof of the detectability lemma and spectral gap amplification, Phys. Rev. B 93, 205142 (2016), DOI 10.1103/PhysRevB.93.205142 (publisher abstract). QM-7/8 already use projection anticommutator bookkeeping. The candidate technical increment is the alignment-propagation budget (1) for the precise six-corner witness graph and its application (2) to the QM-23 Wilson defect energy. No originality claim or independent proof verification; specialist prior-art audit remains open.

Actually executed deterministic JS diagnostics (seed 20261210): 576 geometry checks for 36 retained offsets across four orientations and four lattice sizes; 240 root-ring vector path comparison checks for random and smooth vector fields; 200 finite two-dimensional projection family checks of (1) with at most one noncommuting adjacent pair and additional commuting identity/zero terms; one explicit constant check. 1017 total PASS. Worst observed vector-bound violation 0; evaluated coefficient 0.933296177637651. These are geometry and model controls, not Wilson Monte Carlo or independent proof certification. Full repository suite not run. Companion qm24-test.mjs reproduces the controls.
