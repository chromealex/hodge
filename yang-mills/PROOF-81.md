# Stage 81 — space-time winding surfaces and center-sector trace ratios

Scope: actual pure SU(2) finite periodic spatial lattice, extents >=2, full unfixed four-dimensional Wilson cyclic measure with time circumference N>=3, beta>0. Exact signed occupied-plaquette representation of twisted partition functions and center-sector trace ratios; geometric lower on winding surface area; conservative strong-coupling and finite-volume sector bounds. This is not a full mass-gap or confinement proof, nor a uniform weak-coupling estimate. Independent review required.

## 1. Physical twists and positive sector traces

Use the positive trace-class physical transfer T of Stage27 and the three commuting center seam involutions C_t, t in F2^3, of Stage59. Let Pi_chi=2^-3 sum_t (-1)^(chi dot t) C_t, chi in F2^3. Write Z_t(N)=Tr(T^N C_t), with any common field-independent transfer normalization retained consistently. Integration of temporal links as in Stage27 gives the full Wilson cyclic integral with a twist in the wrapping time bond: one spatial endpoint is transformed by C_t. The spatial half-action weights are unchanged. In the unfixed measure this is the usual insertion of a minus sign into the temporal-spatial plaquette factors that straddle BOTH the chosen time seam and the chosen spatial seam in directions where t_i=1. In detail the temporal gauge integral is separately invariant under vertex gauges; on the last bond insert the center-flipped spatial link at time zero. Only its corresponding time-space plaquette trace changes sign. There are A_i=V/L_i such plaquettes in direction i at the intersection. No temporal-gauge trace without physical projection is substituted.

Define the F2-valued 2-cochain eta_i(p)=1 on those (i,time) plaquettes and 0 otherwise. Then Z_t is the integral of exp[beta sum_p (-1)^(t dot eta(p)) s_p(U)]. The three-component eta(p) lists the eta_i. All Z_t>0 as integrals of positive real weights. Their character Fourier coefficients
    Z_chi^proj(N)=2^-3 sum_t (-1)^(chi dot t) Z_t(N)=Tr(Pi_chi T^N)
are nonnegative because T is positive and commutes with the projections. The even sector contains the unique strictly positive vacuum, so its top eigenvalue lambda0 is the full top eigenvalue. For the normalized physical P of Stage27,
    R_chi(N)=Z_chi^proj(N)/Z_0^proj(N)
            =Tr(Pi_chi P^N)/Tr(Pi_0 P^N).
At fixed spatial lattice, r_chi=||P restricted to chi|| satisfies lim_(N->infty) R_chi(N)^(1/N)=r_chi. Indeed the even trace tends to one by trace class and the simple vacuum, while the numerator is between r_chi^N and r_chi^(N-1) Tr(Pi_chi P) for r_chi>0 (the zero sector norm case is immediate). Thus -lim log R_chi(N)/(Na) is the lowest physical energy in sector chi, with infinity allowed at zero norm. The limits are at FIXED spatial lattice and coupling. This does not identify an odd-sector threshold with the full mass gap.

## 2. Exact signed occupied-plaquette expansion

For each raw link e insert an independent sign s_e in F2 in the integral by Haar invariance U_e -> (-1)^s_e U_e; use unmodified continuous variables U as the reference. For each face p write J_p=beta s_p(U) (here s_p is the half fundamental trace), b_p=0 if J_p>=0 and 1 otherwise, v_p=exp(2|J_p|)-1. With d the cellular coboundary from link 1-cochains to face 2-cochains, the plaquette factor becomes
    exp[J_p (-1)^((d s)(p)+t dot eta(p))]
      =exp(-|J_p|)[1+v_p 1_((d s)(p)+t dot eta(p)=b_p)].
Expand over occupied face sets F. Conditional on the continuous fields, their weights in the even trace average are the nonnegative product exp(-sum |J_p|) product_(p in F) v_p times the number of compatible (s,t) divided by 2^(#links+3). The weights can be zero due to incompatible signs. The continuous link integrals are unchanged. This defines an exact positive auxiliary probability for (U,F) after normalization by the even trace, not an independent plaquette model.

To sum signs, write d_F for the rows of d on F, eta_F for the corresponding twist columns. For a fixed t a solution of d_F s=b_F-eta_F t exists iff for every z in the left nullspace of d_F,
    t dot h(z)=z dot b_F,    h(z)=sum_(p in F) z_p eta(p).
Here z is a closed mod-2 2-chain supported on F, since d_F^T z=0 is precisely its cellular boundary condition. Define H(F)={h(z):d_F^T z=0}, a linear subspace of F2^3. If compatible, the allowed twists are one affine coset t0+H(F)^perp, and each has 2^(#links-rank d_F) solutions for s. The character average is therefore zero if chi not in H(F), and (-1)^(chi dot t0) otherwise. Incompatible F has zero even weight. Hence the exact identity
    R_chi(N)=E_even sigma_chi(U,F),
    sigma_chi=0 if chi not in H(F), otherwise (-1)^(chi dot t0).
In particular
    0<=R_chi(N)<=Pr_even(chi in H(F)).
Only the FULL integral is known nonnegative for a nonzero character; signed contributions must not be identified with the unsigned surface probability. This is a genuine four-dimensional surface representation of the temporal trace, distinct from Stage60's one-step occupied spatial graph. Neither expansion assumes absence of frustration or positivity of an individual odd projected weight.

## 3. Necessary winding area and independent domination

For a fixed spatial direction i with chi_i=1, if chi in H(F) there is a closed mod-2 face chain z supported in F with pairing eta_i equal to one. Split its support into connected components by shared edges. At every edge all incident selected faces are in the same component, so each component separately has zero mod-2 boundary. At least one component Sigma has odd eta_i pairing.

Translate the time seam and the i-direction spatial seam independently. All N L_i translated eta_i cochains are cohomologous. To verify this directly, shifting the time seam one step changes eta_i by the coboundary of the 1-cochain supported on i-direction links crossing the fixed spatial seam in the intervening time layer. Shifting the spatial seam similarly uses time-direction links crossing the fixed temporal seam in the intervening spatial layer. Each has exactly the two relevant sets of mixed faces in its coboundary; the other plaquettes have zero parity. This works also for extent two with distinct positively oriented links and faces. A closed mod-2 2-chain pairs identically with cohomologous cochains by the boundary identity. The translated seam supports are pairwise disjoint sets of (i,time) plaquettes, each of size A_i. Thus Sigma must meet ALL of them, so |Sigma|>=N L_i. A flat coordinate (i,time) torus at fixed transverse coordinates attains the area, has zero boundary and winding exactly the ith bit. This is a necessary geometric statement, not an assertion that typical surfaces are flat.

For fixed U the occupied-set weight ratio upon adding face p is v_p times the ratio of compatible assignment counts, at most v_p. Conditional occupation probability given other faces is therefore <=v_p/(1+v_p)<=p_*:=1-exp(-2 beta); sequential conditioning preserves this upper by averaging. Couple the sequential choices to independent Bernoulli thresholds p_* at fixed U, and then mix over U. The event chi in H(F) is increasing in F, so its probability is bounded by the independent Bernoulli probability. No spatial-volume prefactor from vacuum weights enters this comparison.

Each plaquette shares its four links with at most 5 other plaquettes per link in four dimensions, hence face conflict degree <=20. The number of connected size-k face sets through a specified face is <=80^(k-1): choose a canonical rooted spanning tree of the set, order its children by fixed neighbor order, encode its rooted plane tree shape by a balanced depth-first word (at most 4^(k-1) shapes), and each tree edge by a neighbor index (at most 20 choices). This overcounts closed surfaces. An odd component must meet the specified seam of A_i faces. For 80 p_*<1 the union bound gives
    Pr_even(chi in H(F)) <= A_i p_* (80 p_*)^(N L_i-1)/(1-80 p_*).
Take the Nth root at fixed spatial lattice using section1 to get
    r_chi <= (80 p_*)^L_i,
    Delta_chi >= L_i[-log(80 p_*)]/a.
Use the best direction with chi_i=1. This is a conservative strong-coupling sector estimate, not an improvement to known general strong-coupling results or Stage60's small-beta criterion. In code one may use p_*<=2 beta, or a smaller certified dyadic upper, and -log x>=1-x. No claim of external novelty.

For every beta an additional cut bound is available: the winding event requires at least one occupied plaquette in each of the N L_i disjoint translated seam sets of size A_i. In the independent dominating graph its probability is <=[1-(1-p_*)^A_i]^(N L_i). Thus
    Delta_chi >= -(L_i/a) log[1-exp(-2 beta A_i)] >= (L_i/a) exp(-2 beta A_i).
This bound is weaker than Stage59's direct plane estimate; it verifies the temporal winding representation's finite-volume mechanism rather than improving that result. The calculator uses k=ceil(2 beta/log2_lower), so exp(-2 beta A_i)>=2^(-k A_i); enormous exponents remain symbolic.

## 4. Actual remaining target and limits

A genuinely independent long-distance route for the nonzero center sectors would be a bound Pr_even(chi in H(F))<=C_N exp(-tau N L_i), with log C_N=o(N) at fixed spatial lattice and tau scaling so that tau L_i/a has a nonzero uniform physical lower; or a direct estimate of the SIGNED expectation that exploits cancellations when the winding probability is not small. No such estimate at weak coupling is proved here. The independent occupation upper tends to one as beta->infinity, and the cut bound degenerates with growing transverse area. The occupied-plaquette measure is an auxiliary probability, not a physical observable's probability without qualification. This derivation gives no control at all of the first centered excitation in the all-even sector. Even uniform odd-sector bounds would not solve the full problem. The continuum limit, nonperturbative physical scale and extension beyond SU(2) remain open.

Implementation: winding-surface-sectors.mjs uses exact F2 elimination of edge-sign constraints, affine twist character counts, periodic lattice geometry and translated-seam coboundary checks, rational sector budgets and exact finite signed expansion diagnostics. The diagnostic uses a two-dimensional torus with arbitrary rational fixed face couplings, deliberately frustrated so the signed sum is negative before any continuous Wilson integration. Tests verify identities and inequalities, not actual Wilson spectral data or formal proofs.
Internal references: PROOF-27.md, PROOF-58.md–PROOF-60.md, PROOF-80.md.
