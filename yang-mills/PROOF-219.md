# Stage 219 — surviving exact Wilson interactions obstruct raw-skeleton small-norm entrance

Scope: actual finite periodic isotropic SU(2) Wilson measure and the nested stepped skeleton of Stage218, even base b>=4, coarse B a multiple of b, spatial extents multiples of B with at least two coarse cubes per axis, even base x-block count, compatible time period at least two B periods. Show an exact obstruction to the Stage16/154 product-Haar small-interaction and raw-coordinate Dobrushin routes for the SAME retained skeleton whose physical path observability was proved in Stage217--218. The obstruction holds for arbitrary B and is independent of total volume. It is not a no-gap theorem, not an obstruction to all forms of collective mixing, and not an estimate of the actual centered physical correlation norm. Independent analytic review required.

## 1. Untouched microscopic Wilson star at every coarse-grid vertex

Use the original closed base cells and their merged labels from Stage218. A retained edge is an edge belonging to two or more different merged groups. Every edge contained in a spatial supercube interface and tangent to that interface is retained, independently of the short/long time labels: the incident base cells on the two sides belong to distinct spatial supercubes, hence have different group labels. This also applies to temporal edges at vertices on any spatial supergrid plane.

Fix a spatial vertex x whose three coordinates are multiples of B, and any temporal link e=(x,t)->(x,t+1). For each spatial direction i and sign, the time-space plaquette containing e and its opposite parallel temporal edge at x+/-e_i lies entirely on each of the two transverse spatial supergrid planes. All four edges of each of these six faces are retained. The six opposite temporal edges are distinct since the spatial periods are at least 2B>=8. All six faces are original fine unit plaquettes, irrespective of how large B is. No deleted-cell partition factor depends on e: only the six original faces containing e could have introduced such dependence, and all are wholly retained. This is an exact consequence of the original factorization, not a derivative approximation or assumed effective action.

Write R for all retained links except e. In the actual retained probability, with respect to normalized Haar in e, its conditional density is therefore exactly
    p(q|R) = exp(beta H(R) dot q)/int exp(beta H(R) dot v) dHaar(v),
    |H(R)|<=6,
where H is the sum of the six unit quaternion staples (with the inverse convention absorbed into each coefficient). The normalization is independent of q. With all retained exterior links I, H=6I. The same identity is local in a stationary finite restored window with e in its interior, because the true vacuum endpoint factors do not contain this temporal edge. For the finite periodic measure all densities are strictly positive continuous, so this is a version defined at every exterior. Any essential-supremum statement about the conditional law has the same lower by continuity and positive support.

There is one such temporal link per coarse spatial-grid vertex at every fine time, with density B^-3 among temporal links. The density tends to zero as B grows, but the maximum-local-norm or worst-case influence criteria use a supremum, not a spatial average. One witness is sufficient.

## 2. A lower on every admissible Stage16 interaction norm of the raw retained law

Suppose the exact retained density relative to product Haar on the retained raw graph is represented by real continuous interactions Phi_S with declared nonempty edge supports S, individually invariant under the full vertex gauge action, as required in Stage16:
    log rho = constant + sum_S Phi_S,
    rho_4 = max_j sum_(S contains j) 4^|S| ||Phi_S||_infinity.
There is no assumption of locality or uniqueness of the decomposition. A function of the links in a forest which is invariant under arbitrary vertex gauges is constant, since one can successively gauge-fix every edge of the forest to I. Such terms contribute no conditional log oscillation. Every nonconstant support therefore contains a cycle. The retained graph is a subgraph of the original periodic lattice; under the stated extents there are no loops, parallel edges or triangles, hence every such support contains at least four distinct links.

At the exact exterior R=I, section1 gives
    osc_q log p(q|I)=12 beta.
On the other hand all interaction terms not containing e are constant as q changes, as are the forest terms. For all remaining terms,
    osc_q log p(q|I) <=2 sum_(S contains e, nonconstant) ||Phi_S||_infinity
                     <= 2 rho_4/4^4.
Thus every admissible representation obeys
    rho_4 >=1536 beta.                                 (1)
Even without individual gauge invariance of the decomposition, the same argument using |S|>=1 gives rho_4>=24 beta. Constants in interactions and regrouping the support terms cannot evade the oscillation argument. The exact Stage16 small ball rho_4<=1/32 is therefore impossible for this RAW retained graph whenever beta>1/49152 (and in particular at weak coupling beta->infinity), at ANY B. This is an actual all-beta obstruction to the specified product-Haar RG entrance, not just a failure of a previous upper-bound calculation.

The norm here is defined on retained raw fine edges. A transformed variable system, a different reference measure that already absorbs the untouched microscopic interactions, or additional integration may have a different norm and is not covered by (1).

## 3. Direct obstruction to a raw single-site influence proof

For clarity also consider the actual single-coordinate conditional total-variation influence C_ej on this retained graph, defined as a supremum over all pairs of exteriors differing only at j. In the six faces of section1, if all spatial links are I the staple contribution of each opposite temporal edge is its quaternion, in the convention of the dot product. Indeed a time-space trace with spatial links I is the half trace of a product of the two temporal link values with one inverted, so it equals their ambient dot product. Each of the six opposite temporal links controls exactly one of these six staples. Other parts of the density cancel from the conditional distribution of e.

Fix one opposite edge j. Set the other five opposite temporal links to the following unit quaternions with sum zero:
    I, -I, I, (-1+J+K+L)/2, (-1-J-K-L)/2,
where J,K,L are orthogonal unit imaginary quaternions. This is an allowed full retained exterior with all spatial links I. Changing only j between I and -I produces the two conditional laws exp(+beta q0)/z_plus and exp(-beta q0)/z_plus. Their normalizers agree by Haar symmetry. For the plus law the probability q0<=0 is at most 8 exp(-beta/2): the numerator over that hemisphere is <=1, whereas the denominator is >=exp(beta/2)/8 by restricting to the chord-one cap about I (Stage18). The minus law is its image under q->-q. Testing the hemisphere q0>0 in the total-variation distance gives
    C_ej >= max(0,1-16 exp(-beta/2)).
The same construction works for each of the six distinct j, using different exterior pairs as allowed by the influence definition. Therefore
    sum_(j!=e) C_ej >=6 max(0,1-16 exp(-beta/2)).          (2)
In particular this lower exceeds one for beta>=8 (the elementary lower e^4>34 suffices). The actual row-sum Dobrushin criterion of Stage154 cannot be verified on raw retained single-link coordinates at weak coupling merely by improving a majorant: the true worst-case influence row itself already violates it. The calculator uses a weaker dyadic exponential upper and may report a trivial lower for some finite beta where the analytic inequality is informative.

This is a worst-exterior statement. The exteriors above are not claimed typical. It does NOT prove that block updates, physical gauge-invariant functions, averaged influence conditions or a reference adapted to local Wilson fluctuations cannot mix. In particular large raw gauge-dependent influence is not an upper bound on the physical mass gap. We have not proved that every conceivable retained-coordinate system fails.

## 4. Stage219 feasibility decision

Stage218 supplies actual path relative observability:
    0<=I-J_B J_B*<=6(I-P^b),
and all-level reflected-window spectral error <=6/(1+k B/b). Keep this result. The new result (1) shows that the SAME raw retained measure cannot enter the small-interaction class of Stage16 through enlargement B alone, and (2) also excludes the direct raw single-site Dobrushin row criterion. Thus the intended combination of the established Stage218 observation with the existing Stage16/154 small-Haar-norm contraction does not work. The microscopic interactions on the retained boundary are not weakened by integrating the cell interiors. No independently justified upper below one for the actual collective retained-window norm T_(B,k) was found in this stage. All six global continuum gates remain open.

The Stage217 roadmap calls for a reassessment here. Pause this specific raw-skeleton small-norm route, rather than automatically claiming the RG entrance task or adding local stiffness refinements. A viable continuation needs a genuinely different input: either integrate or renormalize the boundary fluctuations in a way that proves a SECOND relative observation estimate and a uniform collective bound for the resulting law, or use a reference which absorbs the surviving strong interactions and prove its collective contraction independently. Neither has been established. Changing reference alone is not a proof of contraction. Replacing the entire skeleton by bare straight paths loses the Stage218 observability guarantee (Stage208). The independent nonperturbative physical-scale problem remains a separate possible work package, without assuming the mass being sought.

No claim of a physical weak-coupling gap, nonexistence of a gap, continuum construction, all-group extension, novelty or formal proof verification is made. Independent review required, including inherited cap and exact conditional geometry results.

## 5. Implementation

continuum-rg-retained-stiffness.mjs checks actual merged-cell membership on finite periodic grids for all witness faces, the rational unit-quaternion cancellation construction, exact interaction-norm arithmetic and conservative influence bounds. The diagnostic flags distinguish failure of the raw-coordinate criterion from a physical gap result. The tests do not compute Wilson partition integrals, actual physical spectral values, or independently verify the analytic argument.
