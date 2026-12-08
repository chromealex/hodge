# Stage 74 — collective parallel gap from a space-time heat-bath gap

Scope: actual finite periodic SU(2) spatial lattice, positive beta (beta=0 algebraic limit allowed), auxiliary temporal-gauge cyclic Wilson ensembles with even temporal circumference N>=4 as in Stages 42–43, and their fixed-spatial-volume stationary limit. Proves a volume-independent bridge from a uniform-in-time-circumference gap of the unnormalized space-time heat-bath sum to the bounded physical parallel reference of Stage 73 and to the physical transfer. The bridge is conditional at weak coupling. It is not a new unconditional weak-coupling mass gap, continuum construction or novelty claim. Independent mathematical review required.

## 1. Ordered local projections and a bounded sweep

On a finite probability space of raw link configurations with strictly positive density on a product of compact spaces, let E_i be conditional expectation given all variables except i, Q_i=I-E_i, and H_hb=sum_i Q_i. These are orthogonal projections and a bounded nonnegative sum at each finite volume. In the Wilson ensemble E_i,E_j commute if no interaction term contains both variables: condition on every other variable, the two conditional variables are independent, and either order of the two projections integrates their joint conditional product. Let d>=1 bound the number of possible noncommuting neighbors of each projection (overcounts allowed). Suppose H_hb>=gamma(I-P_const), gamma>0, where P_const is the stationary projection onto constants.

Order all individual E_i once, grouped into k_all independent colors if desired. Set f_0=f, f_i=E_i f_(i-1), Wf=f_M. The exact squared norm loss is
    loss=||f||^2-||Wf||^2=sum_i ||Q_i f_(i-1)||^2.
Immediately after applying E_i, Q_i f_i=0. For a later E_j commuting with Q_i, ||Q_i f_j||<=||Q_i f_(j-1)||. For a noncommuting later E_j, use f_j=f_(j-1)-Q_j f_(j-1) and contraction of Q_i to get an additional cost at most ||Q_j f_(j-1)||. Therefore
    ||Q_i Wf||<=sum_(j>i, j conflicts i) ||Q_j f_(j-1)||.
Cauchy-Schwarz, with at most d terms per row and at most d rows charging each j, gives
    <Wf,H_hb Wf><=d^2 loss.
Every E_i preserves the mean. For centered f the assumed gap therefore gives gamma ||Wf||^2<=d^2 loss, hence
    loss>=ell ||f||^2, ell=gamma/(d^2+gamma).
This is a direct proof of an ordered-projection (detectability-type) comparison. It does not assume that neighboring conditional expectations commute.

Group commuting E_i of each color into its product R_c, the orthogonal projection integrating that entire conditional product color at once; W is the product of the R_c in the chosen order. Let g_c be the intermediate vector immediately before R_c is applied, q_c=I-R_c, and D(f)=sum_c ||q_c f||^2 with all residuals evaluated on the ORIGINAL vector. Then loss=sum_c||q_c g_c||^2. The telescoping identity f-Wf=sum_c q_c g_c gives
    Re<f,f-Wf>=sum_c Re<q_c f,q_c g_c><=sqrt(D(f) loss).
But 2 Re<f,f-Wf>=loss+||f-Wf||^2>=loss. Thus loss<=4 D(f), including loss=0. This elementary union-type estimate gives
    sum_c <f,(I-R_c) f> >= ell/4 Var(f).
No factor equal to the number of individual links appears. The use of a bounded color energy rather than the unnormalized local sum is necessary in light of Stage73's saturation obstruction.

## 2. Actual auxiliary Wilson geometry and central slice reference

Use the auxiliary temporal-gauge cyclic density proportional to
    exp[beta sum_(t,p spatial) s(U_(t,p)) + beta sum_(t,e) U_(t,e) dot U_(t+1,e)].
All variables are spatial link quaternions on each slice. At time circumference N even, N>=4, each variable has at most 12 spatial plaquette conflict incidences and two temporal bond incidences. Thus d=14 works, including spatial extent two. Choose a fixed coloring of the spatial conflict graph into k<=13 colors as in Stage73, then split each spatial color by parity of t, giving 2k independent colors of the cyclic ensemble. Conditional on the exterior of a color, all its variables are independent tilted Haar; all conditional projections within that color commute. The above proof applies in every finite cyclic ensemble.

Assume that for the chosen beta and spatial volume a common positive gamma lower bounds H_hb on centered functions for all sufficiently large even N. To make a spatial-volume-uniform conclusion this lower must also be uniform over the chosen spatial volumes. Stage42 proves such a gamma>=1-14beta/sqrt(12)>0 in the strong-coupling interval; no such useful gamma is established at weak coupling.

For a bounded continuous invariant spatial observable f, consider the central-slice function f(U_0). The color energies of variables away from slice zero vanish unless their color also contains some central variables. Given the outside of an independent color, its central hidden variables have the same conditional law if all the noncentral variables of that color are additionally revealed: this follows from conditional product factorization, not from independence of the full ensemble. Thus the sum of all 2k color energies equals the sum over the k spatial colors of the central conditional variances given full neighboring slices and other central links. In the stationary limit N->infinity at fixed spatial lattice, each term becomes exactly <f,B_F f> of Stage73. To see the identification with restored variables V_t and temporal links, condition also on the independent slice gauges used in Stage35. The raw central conditional tilted product is rotated by g_0, with its fields determined solely by restored neighbors, temporal links and central exterior. Its resulting conditional law therefore does not depend on these additional gauges. For invariant f the conditional variance agrees with the raw auxiliary one. The stationary cyclic trace limit at each fixed volume (Stages 01, 27, 42) applies to these bounded functions of three slices: central conditional variance of a bounded continuous f is continuous in the neighboring/environment fields by the positive finite normalized integrals. The path limit may also be obtained from the positive continuous kernel's fixed-volume minorization. Density extends the resulting bounded form inequality to all invariant L2(mu) functions.

For the UNIFORMLY averaged reference B=k^-1 sum_F B_F, this proves
    B>=b0(I-P_const), b0=gamma/[4k(196+gamma)].
Stage73 then gives the direct linear physical lower Delta>=b0/(2a). For finite-trial reference Bhat the corresponding lower is (1-epsilon)b0 by Stage73. These bounds are actual at strong coupling through Stage42's gamma and conditional elsewhere. No extrapolation from large local rejection acceptance to collective coercivity is made.

## 3. Stronger transfer bound through time susceptibility

A stronger conclusion uses the same cyclic inequality on a sum of f over M consecutive slices, F_M=sum_(t=0)^(M-1) f(U_t), with M fixed before N->infinity, N>M+2. For each independent space-time color, conditional on its full exterior, the variables of that color at different times are independent. Each summand f(U_t) depends only on the subset of hidden variables at its OWN time, with all other arguments fixed. Thus the conditional variance of F_M is the sum of the individual slice conditional variances. There is no cross term: this is conditional product independence. As in section 2, revealing other hidden coordinates of the color does not change the slice conditional law. Summing over all 2k colors and using stationarity gives exactly M times the sum over spatial color energies after passing to the fixed-M stationary limit. The sweep comparison implies
    Var(sum_(t=0)^(M-1) f(U_t))/M <= <f,B f>/b0.
The estimate holds for every centered physical f by bounded continuous approximation in L2 and the fixed finite number of times.

For a centered unit eigenfunction f of P with eigenvalue r in [0,1), stationary reversibility gives
    Var(F_M)/M=1+2 sum_(l=1)^(M-1) (1-l/M) r^l -> (1+r)/(1-r).
The finite-volume physical transfer is positive compact and its vacuum simple; if the largest excited eigenvalue is zero the physical bound is immediate. More generally the spectral theorem and monotone convergence give the operator form B>=b0 (I+P)(I-P)^-1 on the centered space, understood first on bounded spectral subspaces or via the monotone finite-time quadratic forms. Since B<=I-P^2 by Stage73,
    b0 (1+r)/(1-r) <=1-r^2,
    (1-r)^2>=b0.
Therefore the actual physical gap satisfies
    Delta>=-log(1-sqrt(b0))/a>=sqrt(b0)/a.
This is stronger than using only B's centered lower. It uses no estimate of the full cyclic trace uniformly in spatial volume; the order of limits is fixed M, fixed spatial lattice, N->infinity, then M->infinity. If gamma is provided uniformly over spatial volumes the final result is uniform there. For each finite spacing the exact gap is not computed. The strong-coupling application is generally weaker than Stage43's direct physical bound and is included to verify the new reference mechanism, not to improve the previously known threshold.

## 4. Physical-scale criterion and remaining obstruction

To certify Delta>=E>0 by this route at spacing a, it suffices to have gamma>=196 x/(1-x) with x=4k(aE)^2<1. This follows by solving b0>=(aE)^2. In particular a uniform-in-time-circumference space-time local heatbath gap lower proportional to a^2, uniformly over the desired spatial volumes, would suffice with a positive physical constant. This is the scale of the SUFFICIENT criterion; we have not proved such a heatbath gap, nor claimed that its actual value has that scaling. It is not the physical transfer itself. Long wavelength modes can slow heatbath dynamics, and applying a full raw-space gap criterion may be stronger than needed for physical invariant functions. The bound also does not determine the nonperturbative running of a. A conditional lower for the central slice at fixed neighbors alone is insufficient to provide the required uniform space-time gamma. Conversely the susceptibility inequality makes clear why merely bounding individual local updates or sampling each link efficiently does not establish a gap.

The code supplies exact rational sweep/physical budgets with outward square-root enclosures, strong-coupling input, target gamma inversion, a three-bit Gibbs projection diagnostic with noncommuting neighbors and commuting nonneighbors, and a binary stationary bridge/susceptibility diagnostic. These check arithmetic and finite toy identities, not an actual Wilson spectral computation or a formal proof. Need an actual weak-coupling space-time gap or another sufficiently strong reference lower, full continuum existence and nontriviality, physical scale, and extension beyond SU(2). Independent review remains open.
Internal references: PROOF.md, PROOF-26.md, PROOF-35.md, PROOF-42.md, PROOF-43.md, PROOF-73.md.
