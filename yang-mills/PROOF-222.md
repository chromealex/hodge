# Stage 222 — finite-time physical sector trace comparison and anisotropic matching-root divergence

Baseline: 14a058f9c57591b4e8ef28ef41b448521d2fac1e. Actual SU(2) Wilson law on a spatial periodic L_1 x L_2 x L_3 lattice, each L_i>=3, temporal circumference N>=3, isotropic coupling beta>=0 (geometry need not be isotropic). This stage gives an all-beta finite-circumference inequality and a divergent twist-matching sequence in a degenerating aspect ratio. It does NOT prove divergence on fixed-shape physical boxes or a mass gap. Independent review required.

## 1. Pointwise projected physical kernels, not just spectral norms

Use the raw transfer K(U,V)=w(U)w(V) exp(beta sum_e U_e dot V_e), with positive spatial half-weights w, and the gauge-averaged physical quotient kernel of Stage27. Let F_(i,j) flip the direction-i links based in spatial plane x_i=j. By Stage59 each plane flip preserves w, the planes partition raw links, and on physical gauge-invariant functions all L_i flips in direction i represent the SAME center involution. They commute with the gauge action.

For chi in F2^3 average K(U,V) over independent plane flips on V with character (-1)^(sum_(i,j) chi_i s_(i,j)). This is the kernel of the raw transfer times the corresponding plane-character projector. With X_(i,j)=beta sum_(e in plane) U_e dot V_e, the average is exactly
    w(U)w(V) prod_(i,j:chi_i=0) cosh X_(i,j)
              prod_(i,j:chi_i=1) sinh X_(i,j).
There is no extra factor, since the averaging of exp(+X) and exp(-X) includes 1/2. For chi=0 it is strictly positive. Set A_i=prod_(k!=i) L_k and
    c_chi=prod_(i:chi_i=1) tanh(beta A_i)^L_i,
with empty product one. The absolute value of this raw projected kernel is bounded pointwise by c_chi times its all-even counterpart. This is Stage59's raw comparison, with no change of constants.

Now average the kernels over the vertex gauge group acting on V, exactly as Stage27. The plane-character projector restricts on the physical space to Pi_chi, since each factor in direction i is the same projector (I+(-1)^chi_i C_i)/2, whose repeated product is itself. The averages descend to separately invariant quotient kernels K_chi on Y=X/G; their operators are T_phys Pi_chi. Positivity of gauge Haar averaging and of the even raw kernel yields the actual quotient-kernel bound
    |K_chi(y,z)| <= c_chi K_0(y,z).                            (1)
The all-even kernel is strictly positive. The odd kernels are not asserted pointwise nonnegative. They are kernels of positive selfadjoint operators because T_phys commutes with the orthogonal sector projectors.

## 2. Finite-time trace bound without vacuum-normalization prefactor

All the kernels in (1) are continuous bounded on the compact quotient and the corresponding operators are trace class by Stage27. For N>=3 the trace of the Nth power is the integral of the cyclic product of N kernels over Y^N, by Hilbert-Schmidt kernel composition and the trace pairing. In particular
    0 <= Z_chi^proj(N) = Tr((T_phys Pi_chi)^N)
       <= c_chi^N int prod_(j=1)^N K_0(y_j,y_(j+1)) dm^N
       = c_chi^N Z_0^proj(N).                              (2)
Here y_(N+1)=y_1. Positivity of the trace follows from the positive operator; the upper follows by replacing every signed kernel by its absolute value before integration. This is a finite-N statement on the actual physical cyclic Wilson law, not an inference from the sector norm alone (which would have introduced a spectral multiplicity prefactor).

Writing q_i=tanh(beta A_i)^(N L_i), we have the simultaneous ratios
    0 <= R_chi(N) <= prod_(i:chi_i=1) q_i.
In particular sum_(chi!=0) R_chi <= prod_i(1+q_i)-1. In a long-time limit at fixed spatial lattice, (2) recovers Stage59's odd spectral threshold. It supplies no all-even excited bound.

For an arbitrary nonzero electric twist t, Stage81 gives the actual partition ratio
    eta_t=Z_t/Z_untwisted=(1+V-U)/(1+V+U),
where U=sum_(chi dot t=1) R_chi and V=sum_(chi!=0,chi dot t=0) R_chi. Thus
    eta_t >= max(0,(1-U_max)/(1+U_max)),
    U_max = [prod_i(1+q_i)-prod_i(1+(-1)^t_i q_i)]/2.        (3)
For a single twist bit i this simplifies to
    U_max=q_i prod_(j!=i)(1+q_j)<=4 q_i.                     (4)
No factor exponential in the spatial volume from a vacuum-normalization estimate appears. At beta=0 all nonzero ratios are zero, as also follows directly from Haar.

## 3. Necessary root condition at any shape

Fix a target eta in (0,1), and put d=(1-eta)/(1+eta)>0 and C_eta=log(4/d)>0. At any positive root eta_i=eta, the exact identity U=d(1+V)>=d and (4) imply
    d/4 <= tanh(beta A_i)^(N L_i).
For x>0, -log tanh x=log[(1+exp(-2x))/(1-exp(-2x))]>=2 exp(-2x).
Hence
    2 N L_i exp(-2 beta A_i) <= C_eta,
and every matching root satisfies
    beta >= max(0, log(2 N L_i/C_eta)/(2 A_i)).             (5)
This uses no conjectural running coupling and does not assume monotonicity or uniqueness of the matching function. Existence for each fixed finite rectangle follows from eta_i(0)=1 and eta_i(beta)->0 as beta->infinity (Stage84 fixed rectangular four-torus comparison), with its inherited proof obligations; the argument at fixed geometry is not a uniform endpoint estimate.

Equivalently, on any bounded coupling interval 0<=beta<=beta_max the finite-volume ratios satisfy
    U <=4 exp[-2 N L_i exp(-2 beta_max A_i)].
If N L_i exp(-2 beta_max A_i)->infinity, (3) implies eta_i->1 uniformly on that interval. This is an actual sufficient confinement-like twist suppression statement in that geometric limit only, without an assertion of area law at fixed shape.

## 4. A genuinely divergent matching branch, but not a physical fixed-shape continuum

Set L_1=L_2=L_3=L>=3 and N_L=ceil(exp(L^3)), for example (any integer sequence with log N_L/L^2 -> infinity works). Then (5) gives, for every selection of matching roots,
    beta_L >= L/2 + log(2L/C_eta)/(2 L^2) -> infinity.
More generally bounded transverse area and N L_i->infinity imply logarithmic divergence in N L_i. These statements are on the actual Wilson partition ratios, conditional only on the inherited fixed-volume endpoint for existence. They show that a twist matching scheme CAN force beta->infinity nonperturbatively when the aspect ratio degenerates sufficiently fast. No gap theorem is used.

But at an isotropic physical spatial spacing a=R/L with R fixed, N_L a->infinity for the example; the observable is measured at unbounded physical Euclidean time. Conversely choosing a=R/N_L keeps the temporal size fixed while the spatial box shrinks to zero. A single isotropic lattice spacing cannot make both spatial and temporal sizes finite and nonzero. Even for N comparable to L, the lower in (5) is only of order log(L)/L^2 and vanishes, and at bounded beta>0 the upper on U from (4) becomes trivial. The derived inequality therefore does not exclude bounded-coupling roots at fixed aspect ratio. It must not be used as evidence for the Stage17 logarithmic running law on physical cubes.

## 5. Handoff and decision

Actual new result: pointwise gauge-projected comparison yields the prefactor-free simultaneous finite-time sector traces (2), a matching-root constraint (5), and divergence for explicitly specified elongated geometries. This strengthens the finite-circumference use of Stage59; its norm estimate and Stage81's winding-surface approach are not replaced. It is not a proof of the required isotropic physical scale. Neither the global neutral sector nor any of the six continuum gates is closed.

For the next meaningful step, avoid further local bounds on the same exponentially area-suppressed plane comparison. The required scale theorem needs a joint large-spatial-size estimate at N comparable to L, or a different independently justified scale prescription. One concrete alternative to audit is a finite-volume renormalized coupling defined by gauge-invariant smeared curvature at a fixed fraction of the box size; establish its nonperturbative existence and nondegenerate matching, not merely its perturbative normalization. Stage218's spectral observation and Stage219's Haar obstruction remain separate. No numeric Wilson integration, full test run, independent proof verification, or novelty claim.
