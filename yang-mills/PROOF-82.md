# Stage 82 — dual vacancies, full homology at weak coupling, and flat twisted saddles

Scope: actual pure SU(2) full unfixed finite four-dimensional Wilson torus, temporal electric twists of Stage81, and for the probabilistic estimates beta>=8 and ALL extents divisible by four as required by Stage53. The result gives a lower bound on the unsigned winding witness in the weak-coupling scaling regime, not an upper bound on the signed sector trace. It explains an obstruction to the proposed unsigned surface argument. No uniform physical mass gap or continuum construction. Independent review required.

## 1. Exact sampling representation and what a vacancy means

Write Z(t) for the actual twisted trace (not the Fourier-projected sector trace) of Stage81, t in F2^3, and Z(0) for the untwisted trace. In its even auxiliary ensemble, first choose t with probability Z(t)/sum_u Z(u). Sample the actual twisted Wilson configuration V, i.e. weight exp(beta sum_p s_p^t(V)) where s_p^t=(-1)^(t dot eta(p)) s_p(V). Conditional on these links choose occupied faces independently: a face with s_p^t>0 is occupied with probability 1-exp(-2 beta s_p^t); if s_p^t<=0 its occupation probability is zero. This is EXACTLY the marginal (t,F) of Stage81's sign-augmented construction: before averaging over the independent link signs, an occupied constraint is satisfied iff the corrected trace is positive, and the conditional Bernoulli weight is v/(1+v); then absorb the link signs into V by Haar invariance. The distribution of continuous fields changes to the actual twisted law but the face set and t are unchanged. This does not claim independent occupation after integrating V.

Put G=F^c, the set of vacant plaquettes. Conditional vacancy probability is exp[-2 beta (s_p^t)_+]. In this stage use Stage53's orthant estimate ONLY under t=0, where it is proved. In particular no reflection-positivity inequality for arbitrary twisted ensembles is assumed.

## 2. Dual obstruction to supporting every electric homology class

Use the F2 coboundary d on link signs and the three twist cocycles eta_i from Stage81. The annihilator of H(F), defined there by the pairings of closed 2-chains supported in F, consists exactly of t such that eta_t restricted to F belongs to im d_F. This is finite-dimensional linear algebra: the annihilator of ker d_F^T is im d_F. Consequently H(F) != F2^3 iff there exists nonzero t and a link cochain s with eta_t+d s supported entirely on G. Here eta_t=sum_i t_i eta_i. The cochain c=eta_t+d s is closed because the eta_i are closed (each elementary cube has even incidence with them) and d^2=0. It is not exact: a coordinate time-space torus in any direction i with t_i=1 has pairing one with eta_t. Pairing an exact cochain with this closed coordinate 2-chain gives zero.

On the periodic dual cubical lattice the support of a closed primal 2-cochain is a closed dual mod-2 2-chain. This follows by identifying each primal face with its transverse dual face; the coboundary incidence at each primal cube equals the boundary incidence at its dual edge. Split the support into components connected by shared dual edges. Each is separately closed. Since the total pairing with the coordinate torus is odd for some i, at least one component has odd pairing. The A_i=product_(j spatial,j!=i) L_j coordinate time-space tori, one for each transverse coordinate, are homologous and have disjoint face supports. Thus this component must meet every one of them as a primal cochain, and has at least A_i faces. Set A_min=min_i A_i. Therefore a necessary condition for H(F) not full is a dual-edge-connected vacant component of at least A_min faces. This is a geometric lower on the *dual* transverse area, not Stage81's primal winding area N L_i. A cocycle eta_i itself has precisely A_i faces and realizes the bound for loss of the ith class. No claim that all large vacant components produce this obstruction.

## 3. Actual weak-coupling vacancy orthant and unsigned lower

Under the untwisted Wilson law write e_p=1-s_p. For distinct faces B, partition according to which have e_p>=1/2. If e_p<1/2 the conditional vacancy probability is at most exp(-beta). For any subset S of bad faces, Stage53 gives Pr(all p in S have e_p>=1/2)<=exp(-R |S|), where
    R=(7 beta/64-24 B_ent)_+,
    B_ent=1+(6+2/V4) log 2+(1/4) sum_mu L_mu^-1 log(beta/8),
    V4=product of the four extents.
This is the actual Stage53 mixed orthant bound with threshold 1/2; no independence of plaquettes. Conditional occupation trials are independent given links. Summing over the possible bad subsets (dropping the good-event constraints in each term) yields
    Pr_untwisted(B subset G) <= (exp(-beta)+exp(-R))^|B|
                              <= min(1,2 exp(-R))^|B|.
R<=beta, so the second inequality holds also if R=0. It is only an upper orthant, not stochastic domination of arbitrary increasing events; we use it just for a union bound on prescribed connected sets. The code uses outward B_ent and k=floor(R/log2_upper), p=min(1,2*2^-k), with a conservative cap for huge k.

Each dual face shares an edge with at most 20 other dual faces, exactly the same geometry as Stage81. The count of connected size-j sets through a root is <=80^(j-1). There are 6 V4 possible roots. With p any certified upper orthant base and 80p<1, section2 gives
    Pr_untwisted(H(F) != F2^3)
       <= delta=min(1,6 V4 p (80p)^(A_min-1)/(1-80p)).
The count also follows by taking a connected subset of exactly A_min faces; the displayed infinite sum is a conservative upper. For 80p>=1 use the trivial delta=1. This bound is actual for the specified finite Wilson tori. For large area the calculator can use (80p)^n<=exp[-(1-80p)n]<=2^-floor((1-80p)n) and outward rounding.

Since Z(t)=Tr(T^N C_t) with T positive and C_t unitary commuting, 0<Z(t)<=Z(0). Thus in the even auxiliary twist mixture the weight of the untwisted law is at least 1/8. It follows
    Pr_even(H(F)=F2^3) >= (1-delta)/8.
In particular for EVERY chi the unsigned upper witness Pr_even(chi in H(F)) of Stage81 is at least (1-delta)/8. This does NOT imply a lower on the signed expectation R_chi. On full H the posterior twist is uniquely determined by the signed constraints, and opposite characters may cancel after averaging the continuous fields. Even a twist law exactly uniform on the eight twists has zero nontrivial Fourier coefficients. The new lower shows why unsigned surface scarcity is not a plausible general explanation of weak-coupling flux suppression in this scaling regime.

Along conditional H_UV of Stage17, let the four extents grow as fixed positive physical lengths divided by a, rounded to multiples of four, beta->infinity. Then B_ent remains bounded, R grows linearly in beta, log V4=O(beta), A_min grows as a^-2, and delta tends to zero. This is a conditional simultaneous cutoff/volume/time statement on finite physical boxes. It is NOT the fixed-spatial-lattice N->infinity limit used to extract an odd energy: the prefactor grows with N and the finite-area estimate eventually becomes trivial at fixed spatial volume. We do not infer a lower on the asymptotic decay rate of the unsigned event or claim that the actual odd gap vanishes.

## 4. Exact zero-action twisted configurations: no mandatory plaquette defect

Take I, and quaternion units A=i, B=j with AB=-BA. Assign positive spatial links on wrap seams in each direction i with t_i=1 the value A, and all other spatial links I. Assign all positive temporal wrap links B, and other temporal links I. On any spatial plaquette all link values commute and cancel; the same holds for any time-space plaquette not meeting both wrap seams of a twisted direction. At each seam intersection its plaquette holonomy is the commutator ABA^-1B^-1=-I (or its inverse, also -I). Hence for every face p,
    (-1)^(t dot eta(p)) U_p=I.
The twisted Wilson action sum_p (1-s_p^t) is exactly zero for ALL eight electric twists. The construction respects distinct periodic links, even at extent two. In the zero twist the temporal wrap holonomy B is allowed and all plaquettes are I. This is an exact classical construction, not a positive-measure event or a statement that the partition functions coincide. It proves that any argument requiring an unavoidable positive *local action defect* for a twisted sector is false. The twist may be carried by global noncommuting holonomies with flat corrected curvature. This extends Stage62's flat-moduli warning to actual twisted four-tori. It does not show that the fluctuation free energies in the sectors are equal, or that signed trace ratios are large or small.

## 5. Remaining proof obligation

We have a precise obstruction to the unsigned route at weak coupling and an exact topology/flat-field construction. The quantitative missing estimate is a bound on the signed Fourier coefficient of the true twist weights, or another independent collective estimate; neither small corrected plaquette defects nor high homology occupancy supplies that bound. The present stage does not control the even centered spectrum. Nonperturbative physical scale, continuum existence/nontriviality and extension beyond SU(2) remain open. No novelty or formal verification claim.

dual-vacancy-obstruction.mjs implements the rational Stage53 orthant budget, dual area and connected-set bound, F2 annihilator checks, periodic cocycle and dual minimal-sheet geometry, exact quaternion flat twists and twist mixture arithmetic. Tests are exact finite algebra/geometry checks, not numerical Wilson partition functions or a proof assistant verification.
Internal references: PROOF-17.md, PROOF-53.md, PROOF-59.md–PROOF-62.md, PROOF-81.md.
