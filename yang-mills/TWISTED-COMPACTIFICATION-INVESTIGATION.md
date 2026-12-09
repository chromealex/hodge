# Magnetic-twist investigation — a quantitative obstruction to a uniform bare-holonomy weak-field chart

Baseline 777fb0c1abf283a985e3187113683822fa268dea, 2026-12-09.
This is a new attempt to use the non-Abelian magnetic twist rather than assume monotonicity of the anisotropic pressure. It establishes an actual Wilson-measure obstruction to extending a particular fixed-compact-size weak-field chart directly along a logarithmically tuned refinement. It does NOT disprove the compactified mass-gap theorem, establish the mass gap on R^4, or prove that a renormalized compactification route is impossible. No new numbered milestone or closed fundamental gate.

## 1. New relevant result, with its precise limit order

Tatsuhiro Misumi, Glueball bound state and mass gap at weak coupling in SU(2) lattice gauge theory on R^2 x T^2 with 't Hooft flux, arXiv:2612.00849v1, submitted 1 December 2026:
https://arxiv.org/abs/2612.00849
https://arxiv.org/html/2612.00849v1

We inspected the original HTML, sections II.1, II.3, III.3, IV and V.1/V.2. The preprint claims a positive gap, physical torelons and a neutral bound state on the lattice with two compact directions having a FIXED integer number N of sites. Weak bare coupling is sufficiently small depending on N; the noncompact base-volume estimates are uniform at that fixed N. The flux removes the free compact adjoint zero modes. Its full gap approaches
    omega_0(N)=2 asinh(sin(pi/(2N)))
in lattice units in the fixed-N weak-coupling limit. In section III.3 the author explicitly distinguishes this theorem from the continuum limit with N increasing and a fixed physical compact length, and proposes a constructive RG as a possible next step. We have not independently verified all of the preprint's constructive expansion or its bound-state analysis, and do not claim its results as ours.

We ask a specific quantitative question: can its bare compact-holonomy gauge coordinates be small-field coordinates with high probability along a candidate continuum scaling beta=O(log N)? The answer is negative in the original interacting measure, uniformly in the surrounding base rectangle. This is stronger than merely noting that the constants of the proof were not stated uniformly.

## 2. Original twisted Wilson law and independent reservoirs

Use the preprint's plaquette-sign formulation on Lambda_2 x (Z/NZ)^2, with a finite open rectangular base Lambda_2 in directions 1,2 and N>=4 periodic sites in directions 3,4. The Wilson probability is
    dmu proportional to product Haar(U_e) exp[-beta sum_p (1-b_p Re U_p)],
where b_p=-1 on the prescribed compact corner plaquette in each fiber and b_p=1 otherwise; beta=4/g_0^2. The bounds below also hold with any fixed plaquette signs. The original periodic link variables are the integration coordinates, not adjoint-gauge perturbations. Normalized Haar is used throughout. We first prove the estimates in this finite rectangle; any infinite-base local weak limit at fixed N,beta inherits them. The estimates involve no claim of existence or uniqueness of that limit.

At a base vertex x choose root compact vertex (0,0). Let W_3(x) and W_4(x) be the actual two fundamental winding products from this root along the coordinate cycles. They have only the common root vertex and no common links. In each cycle choose the N-2 positively oriented links with longitudinal bases 1,...,N-2. They omit the first and closing links, so none of their endpoints is the common root. Select a finite collection J of base vertices with no two nearest neighbors (for example one parity class of the base grid).

No two selected links over these two winding paths and all x in J belong to a common elementary plaquette. Parallel selected links in the same compact fiber and on the same straight coordinate path cannot be opposite edges of a face. Selected perpendicular edges of a face would have to meet at a vertex, whereas the two paths meet only at their excluded root. For different base fibers a shared face would require the base vertices to be nearest neighbors, since the free edges are compact links; the choice of J excludes this. Each selected variable is private to one winding product and occurs once. The periodic seams do not change these checks for N>=4.

Reveal every other original link, writing Z for that exterior. The exact conditional law of the selected variables is a product of tilted Haar single-link laws
    k_(h_e)(q) proportional to exp(h_e dot q), |h_e|<=6 beta.
Every affected original face is linear in exactly one selected quaternion. The fixed signs b_p only change the signs of its unit-quaternion staples. They do not change the uniform bound on the magnitude of the field, and at the base boundary the number of incident original faces can only decrease.

For completeness, write q=a_e X for the mode a_e=h_e/|h_e| when the field is nonzero (choose any a_e otherwise). Then X has central density proportional to exp(H Re X), H=|h_e|. Central densities commute under convolution with fixed group translations; fixed portions of a winding path and the mode factors can therefore be absorbed into a translate of the product convolution. For SU(2) its scalar Fourier coefficient in representation n is
    r_n(H)=I_(n+1)(H)/I_1(H),  r_0=1.
Use the inherited elementary bound of Stages24 and 103:
    r_n(H)<= exp[-n(n+2)/(2H+2n+1)] <= exp[-n/(4 beta+2)]
for n>=1 and H<=6 beta. The last inequality follows by multiplication of denominators, since (n+2)(4 beta+2)-(12 beta+2n+1)=4 beta(n-1)+3>=0. The coefficient is zero at H=0. Combining N-2 independent variables and using |chi_n|<=n+1 gives the exact uniform conditional estimate
    ||rho-1||_infinity <= eps,
    u=exp[-(N-2)/(4 beta+2)],
    eps=(1+u)/(1-u)^3-1.                            (1)
At beta=0 we may set u=eps=0 by exact Haar independence. This is the existing one-link convolution method, applied here to the specific magnetic twist and compact fiber geometry. Absolute convergence of the character series follows from the same geometric series bound.

Conditional on Z, the 2|J| winding products are independent with the respective one-product densities in (1). We make NO assertion that they are unconditionally independent. At any one selected base vertex their joint density with respect to the product of two normalized Haar laws is between (1-eps)^2 and (1+eps)^2 when eps<1, with the upper valid also without that restriction. In particular for fixed finite J the joint law tends to the corresponding Haar product, uniformly in the surrounding base volume, when N/beta tends to infinity and N tends to infinity. The conditional statement is more useful than just convergence for fixed J.

## 3. Quantitative obstruction in the actual invariant compact angles

The bare compact fiber frame used in the preprint is determined by the two winding holonomies. In quaternion coordinates write
    W_3=cos alpha_3 + sin alpha_3 n_3,
    W_4=cos alpha_4 + sin alpha_4 n_4,
where alpha_i in [0,pi], n_i are unit imaginary vectors whenever defined, and theta in [0,pi] is their angle. The exceptional cases of undefined directions have measure zero in the conditional laws above. These three angles are invariant under the common gauge conjugation at the root. The flat twist-eater pair has all three angles equal to pi/2. This is exactly the angular part of the compact chart used in section IV of the cited preprint, including its nonperturbative definition away from the flat configuration.

For two independent Haar SU(2) quaternions, their scalar angles have independent densities (2/pi) sin^2 alpha, and their vector directions are independent and uniform on the sphere. The relative angle has density sin(theta)/2, independent of the scalar angles. Therefore, for 0<delta<=pi/2, the Haar probability of the event
    A_delta={|alpha_3-pi/2|<=delta,
             |alpha_4-pi/2|<=delta,
             |theta-pi/2|<=delta}
is exactly
    p_H(delta)=[(2 delta+sin(2 delta))/pi]^2 sin(delta)
               <=16 delta^3/pi^2.                   (2)
In fact integrate sin^2 alpha over the symmetric interval and sin(theta)/2 over its symmetric interval. The event is also unchanged by independent center signs of either winding product, since these reflect one scalar angle and the relative angle about pi/2. It is not a gauge-fixing artifact.

By (1)-(2), for every choice of original exterior,
    Pr_mu(A_delta at x | Z) <= p=(1+eps)^2 p_H(delta).   (3)
In the regime p<1 and a nearest-neighbor-separated set J of M base vertices, conditional independence gives for every subset I of J
    Pr_mu(A_delta holds at all x in I) <= p^|I|.
In particular for 0<eta<=1,
    Pr_mu(number of A_delta fibers in J >= eta M)
        <= min(1, 2^M p^ceil(eta M)).                 (4)
All bounds are uniform in finite base volume and valid in any limit of the original finite laws for fixed N,beta. They rely neither on a typical staple assumption nor on a presumed infinite-volume mass gap.

A bare small-field fiber in the preprint has a rescaled chart vector phi_x=sqrt(beta) q_x with |phi_x|<=r_beta. The unrescaled q_x contains precisely alpha_3-pi/2, alpha_4-pi/2 and theta-pi/2 among its coordinates, by section IV. Consequently it necessarily belongs to A_delta for delta=r_beta/sqrt(beta), even if the remaining non-tree link coordinates are discarded from the test. On a candidate sequence with beta tending to infinity, beta=O(log N), and r_beta^2=O(log beta) with a uniform constant, (1) gives eps->0 and (3) implies
    Pr_mu(|phi_x|<=r_beta)
        <= O((log beta/beta)^(3/2)) -> 0.             (5)
More generally any bare angular cutoff delta_N->0 fails to have high probability when N/beta->infinity, irrespective of how the remaining chart coordinates or cutoff are chosen. On separated base sets (4) gives an exponential upper on a positive fraction of such small fibers for sufficiently small p. The large-field indicator of this bare chart therefore has probability tending to ONE, not zero, on the indicated refinement scaling.

There is also a simple necessary coupling order for raw concentration in any fixed angular neighborhood of width 1/4. When u<=1/64, the elementary rational evaluation in (1) gives eps<1/8, and (2)-(3) give p<1/2. Thus achieving probability at least 1/2 in that neighborhood requires u>1/64 and therefore
    beta > (N-2)/(4 log 64) - 1/2.                   (6)
In particular beta=O(log N) cannot meet this concentration requirement. Equation (6) is a necessary bound for this specific raw angular concentration, NOT a lower bound on beta for positivity of the actual compactified mass gap or for every possible proof of the preprint's theorem.

As an additional invariant diagnostic, put A=|W_3 W_4+W_4 W_3|^2, using the unit-quaternion norm. It vanishes on an exactly anticommuting pair, and 0<=A<=4. With two independent Haar quaternions a+v and b+w,
    A=4-4 |v cross w|^2,
    E_H |v cross w|^2=9/16-3/16=3/8.
Here the second moments of the four ambient coordinates are each 1/4. Therefore E_H A=5/2. The joint density comparison from (1) bounds the difference of the actual and Haar expectations by 4(2 eps+eps^2). Thus in the regime N/beta->infinity the actual expectation tends to 5/2, uniformly in the base volume and exterior. Magnetic twist does not force the two UNRENORMALIZED winding products to approach an anticommuting pair in probability at this tuning. This does not deny the classical flat twist-eater minimum or say that the average local plaquette defect fails to vanish.

## 4. Consequence for the attempted continuum route

The preprint's fixed-N theorem is compatible with every bound here: at fixed N, beta->infinity makes the estimate (1) uninformative. We have proved an obstruction specifically in the reverse uniformity regime N growing much faster than beta. The physical compact length is L=aN. For fixed L>0 and a conventional logarithmic bare trajectory beta=O(log(1/a)), one has beta=O(log N). On precisely that type of scaling the direct bare-coordinate weak-field concentration required for a uniform version of the cited chart is false. No assumption that the actual compactified trajectory has been constructed is made; the conclusion holds for any original ensembles with the stated scaling.

Increasing the chart cutoff enough to include the common Haar-like bare angles would not establish a uniform small-coordinate Taylor remainder. Renormalized or smeared winding observables, or a coarse effective action at a fixed physical matching scale, can behave differently; we do not rule them out. This is consistent with the separate RG and transported-observable problem identified by the preprint in section III.3.

There is a second, independent issue for the desired R^4 theory. Even a gap controlled by a constant times 1/L at every fixed compact L is insufficient when L tends to infinity. The free value N omega_0(N) tends to pi, by the elementary small-argument limits of sin and asinh; its positive scale is kinematical and would vanish on decompactification. The interacting neutral bound state of the fixed-N preprint is an additional dynamical result, not a proof of a positive lower bound independent of large physical L. Neither its mass asymptote at fixed N nor the bare-holonomy estimate here determines the interacting R^4 gap.

The missing estimates are therefore genuinely nonperturbative: an effective twisted action and physical-state observation with uniform control along refinement, and a lower spectral edge that survives increasing physical L and removing compactification. We have not proved these. We do not infer gaplessness of Yang-Mills from either obstruction. The direct compactification theorem cannot be counted as closing the old independent weak-gap gate.

## 5. Status and provenance

The original contribution of this investigation is the explicit application of the inherited private-link convolution method to both twisted winding paths and many separated fibers, with the angular concentration obstruction (2)-(6) on the actual original Wilson law. It is an extension of earlier Stage103/104/208 arguments, not a claim of scientific priority. The relevant preprint's fixed-N results are externally reported, not independently reproduced. We did not prove the uniform refinement, decompactification, tuned pressure, or original fine cube inequalities. The 8 December 2026 version 4 of Proof of the Yang–Mills Mass Gap from a Finite-Volume Bound also still reports its weak-coupling bound open (https://www.preprints.org/manuscript/202611.1282). No new numbered stage, original-proof certification, independent review, formal verification or numerical tests are claimed. All six old independent gates remain open.

Decision: do not attempt to close the continuum gap by substituting the fixed-N magnetic-twist result for a uniform RG theorem, or by declaring the bare compact holonomies near the flat twist-eater pair along logarithmic tuning. A useful further attempt must work with genuinely controlled effective or renormalized observables, or establish an independent interacting infrared estimate. Further refinements of the Haar-angle bound alone will not count as progress toward the gap.
