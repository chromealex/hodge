# Stage 139 — smoothly weighted conditional energy defects and quadratic boundary suppression

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, all spatial extents >=5, single odd direction i of length L. Replace the unweighted window projection count of Stage138 by a sum of positive conditional ENERGY defects with smoothly allocated kinetic weights. Compute the exact leading coefficient at each fixed lattice and prove optimal order r^-2 in the window length for that coefficient. This is not a fixed-coupling bound as r or L grows, nor a physical complementary gap. Independent analytic review required.

## 1. Weighted windows and their actual energy defects

Use the raw layers B_l of Stage136. Choose a proper window length 1<=r<L and positive weights w_j, j=0,...,r-1, with sum w_j=1; extend them by zero elsewhere on the cyclic longitudinal index. For start a assign weight w_(l-a) to every link of B_l. Let H_a(t) be the actual conditional weighted diffusion on its positive-weight links, with the same weights on kinetic gradients and vacuum drift, restricted to functions odd under each of its r longitudinal plane flips. All exterior links are fixed. On the full physical odd sector, integration of these conditional forms gives exactly sum_a H_a(t)=H(t) as a form, where H(t) is the dimensionless actual vacuum-subtracted Hamiltonian A+D in L2(mu_t). This follows because every layer has total weight one over all starts. No product assumption on mu_t is needed.

At t=0 the raw conditional minimum is 3 sum_j w_j=3. The complete free low group has rank (4 A_perp)^r at each exterior; the other free levels start at least 3+3 min w_j. Write P_a(t) for the corresponding actual conditional spectral group continued from 3 and Q_a(t)=I-P_a(t). For each fixed finite lattice and choice of strictly positive weights these are well-defined and analytic near t=0 after the unitary density identification of Stage137. The weighted Schrödinger potential after multiplication by the conditional square root of the actual vacuum density is a bounded real multiplication at real t, analytic near zero, since the finite-volume vacuum F has an analytic C^2 expansion. Its bound is uniform over the compact exterior at fixed lattice; it need not be uniform in the extents or the weights. A contour inside the free conditional separation gives the continued projections. Their covariance under gauge transformations and plane flips preserves the physical single-odd sector as in Stage137.

Define the conditional energy defect
    E_a(t)=Q_a(t)(H_a(t)-3)Q_a(t)
          = H_a(t)-3-P_a(t)(H_a(t)-3)P_a(t).
For sufficiently small real t at this fixed lattice and weights it is nonnegative, because the complementary conditional energies remain strictly above 3. It need not vanish on a physical winding state. Let T_w(t)=sum_a E_a(t) on the physical odd sector. The equality
    T_w(t)= H(t)-3L - sum_a P_a(t)(H_a(t)-3)P_a(t)
shows that this is a selfadjoint operator of compact resolvent at each fixed lattice, after unitary identification with Haar: the last sum is bounded, since each conditional retained band is uniformly bounded over exteriors on that fixed lattice. The free value is EXACTLY
    T_w(0)=A-3L=N,
because each retained free group has energy 3 and the kinetic allocations sum to A. By Stage124 its kernel is the full straight band P0 of rank A_perp=V/L and its complement is >=6. This is a stronger free separation than the gap-one projection count of Stage138, in different energy units. The positive conditional defects are auxiliary operators, not the physical Hamiltonian itself.

## 2. First-order channel requests with energy weights

Fix a normalized bare straight loop trace f_x. As in Stages123/125/137, each of its 4L incident faces p at longitudinal source l has two orthogonal fusion components u_(x,p,0) and u_(x,p,2) of s_p f_x, of squared norms 1/16 and 3/16 respectively. The full first-order drift coefficients are d0=-1 and d2=1/3. Their respective source and target layer free increments are (d_s,d_t)=(3,3) and (11,3). All other layers retain the free minimum. Distinct faces, input lines and channels are orthogonal by the individual-link parity argument of Stage137 and Stage123's two-face exclusion for different straight lines.

For one window start write p_w=w_(l-a), q_w=w_(l+1-a). The free EXCESS in that window on the channel is e_a=d_s p_w+d_t q_w. If e_a>0, the first-order derivative of the conditional low projector on the bare trace demands the coefficient
    k_a=-d p_w/e_a
on the fusion component. Indeed only the source original longitudinal link contributes to the drift of that face on the bare trace, with coefficient d p_w; differentiating the low spectral projector gives its negative divided by the conditional excess, exactly as in Stage137. If both weights vanish, the component remains in the free low space and contributes no defect. These statements also hold for source-only and target-only windows. The denominator is positive whenever at least one weight is nonzero. No additional first-order terms occur: every drift term differentiates an original line edge, and every such face contains at least one transverse inside link for every window containing its source, so retained drift vanishes by sign parity.

For a proposed physical first-order correction v on this normalized channel, the leading defect-energy contribution is sum_a e_a |v-k_a|^2, rather than the unweighted sum of Stage138. Because sum_a p_w=sum_a q_w=1,
    sum_a e_a=d_s+d_t,  sum_a e_a k_a=-d.
The exact minimizer is therefore
    b=-d/(d_s+d_t),
which is precisely the first-order global Hamiltonian lift (1/6 and -1/42) of Stage125 for BOTH channels and EVERY normalized window shape. This is a new cancellation from the energy weighting. It does not assert equality of the higher-order eigenfunctions.

Substituting b gives the exact remaining minimum per normalized channel:
    d^2 d_t^2/(d_s+d_t)^2
      * sum_a (p_w-q_w)^2/(d_s p_w+d_t q_w).           (1)
Terms with p_w=q_w=0 are omitted. This follows directly by subtracting k_a from b. Components orthogonal to the fusion vector have zero requests and cannot reduce this minimum. All selected minimizing vectors are physical, so the infimum over arbitrary physical first-order corrections is attained (up to components in P0) by the actual global first-order lift. Summing over the orthogonal (line,face,channel) blocks gives the quadratic coefficient L c(w) times the squared norm of any bare straight superposition, where
    c(w)=4 sum_(channels) weight * d^2 d_t^2/(d_s+d_t)^2
                   * sum_j (w_j-w_(j+1))^2/(d_s w_j+d_t w_(j+1)).
The cyclic sum includes both boundary pairs and zero-zero pairs are omitted. It is independent of transverse area. The orientation of the source and target determines the denominator; our symmetric example below is not needed for this identity.

## 3. Actual lowest eigenvalue expansion at fixed lattice

For real t identify all global Hilbert spaces with Haar by multiplication by the actual normalized vacuum. The assembled weighted conditional low projections have bounded analytic extensions near zero at fixed lattice, as in section1, and map to the conditional operator domain in their integrated variables. In these coordinates the total T_w(t) equals the actual global Schrödinger K(t)-e0(t)-3L minus the bounded sum of the retained conditional energy corrections. It is thus A-3L plus a bounded analytic perturbation at this fixed lattice. For the bounded retained terms, use the same local conditional Riesz resolvent integral with the extra factor z-3 to obtain their bounded analytic extension uniformly in fixed exterior. The global unbounded part has common domain D(A); e0(t) is analytic from Stage45. At small real t the family is nonnegative, and the isolated group at zero has exactly A_perp eigenvalues by bounded perturbation and continuity.

For a vector f in P0 and a smooth physical correction v, each positive defect form has expansion
    <f+t v,E_a(t)(f+t v)> =
      t^2 || (A_a-3)^(1/2)(Q_a^0 v-P_a'(0) f)||^2 + O_lattice,w(t^3)
in the original vacuum coordinates, because the leading high component of Q_a(t)(f+t v) is of order t. This expression uses the actual conditional gradient form and graph-domain differentiability for smooth f,v at fixed lattice. Multiplication by the vacuum in the Haar-unitary coordinates adds a common first-order image Q_a^0(F1 f) (normalization constant is irrelevant); this is absorbed in the unrestricted correction v, just as in Stage137.

For completeness the standard isolated eigenvalue coefficient can be seen by the Schur complement on P0 and its orthogonal complement. Nonnegativity and the bare trial form above give low eigenvalues O_lattice,w(t^2) and zero first-order retained coefficient. The complement of T_w(0) is N>=6 there, so its resolvent near zero is norm bounded and maps into D(A) at fixed lattice. Taylor expansion of the exact Schur complement shows that its order-two quadratic form on f is the infimum over v in the form domain of the second-order coefficient of <f+t v,T_w(t)(f+t v)>; completing the square with N on the complement gives this identity and the minimizing v=-N_Q^-1 Q T_w'(0) f in Haar coordinates. Equivalently minimize the sum of the displayed conditional energy norms. The explicit fusion vectors of section2 lie in D(A); hence they attain the infimum on the original-coordinate side, after the common smooth multiplication correction on the unitary side. By polarization the resulting coefficient is L c(w) I on P0. Consequently each actual lowest eigenvalue satisfies
    lambda_j(T_w(t))=L c(w)t^2+O_lattice,w(t^3),
    j=1,...,A_perp.
This is a fixed-finite-lattice perturbation theorem about the auxiliary energy defect sum. All remainder constants and sufficient intervals may depend on the weights and extents. It is NOT a uniform finite-t asymptotic or a lower on the true physical band separation.

## 4. Smooth weights suppress the coefficient quadratically in r

Let J(w)=sum_j (w_j-w_(j+1))^2/(w_j+w_(j+1)), omitting zero pairs. The label-zero contribution alone is J(w)/48, because its squared Haar weight is 1/16, the number of incident faces per L is four, and d^2 d_t^2/(d_s+d_t)^2 divided by three is 1/12. For label two use d_s=11>=3 and d_t=3, giving
    J(w)/48 <= c(w) <= (1/48+1/784) J(w).
The label-two bound uses 4*(3/16)*(1/9)*(9/196)/3=1/784. For any positive weights on r consecutive layers extended by zero, max w>=1/r, and the cyclic total variation sum |w_j-w_(j+1)| is at least 2/r since there is at least one zero. The sum of w_j+w_(j+1) is two. Cauchy-Schwarz therefore gives J(w)>=2/r^2. Consequently
    c(w)>=1/(24 r^2).
Thus even with arbitrary strictly positive proper-window weights in this class the leading incompatibility cannot vanish. But the optimal order is much better than the flat choice: for flat weights w=1/r inside, only the two boundary pairs contribute, so c_flat(r)=c_flat(1)/r, where c_flat(1)=1/24+1/616.

For a constructive smooth allocation set h_j=min(j+1,r-j), j=0,...,r-1, h=0 outside, Z=sum_j h_j^2, w_j=h_j^2/Z. Then
    (p-q)^2/(p+q) <= 2(sqrt(p)-sqrt(q))^2
for any nonnegative p,q, by (sqrt p+sqrt q)^2<=2(p+q). Since the successive differences of the tent heights have absolute value <=1 and there are r+1 relevant adjacent pairs,
    J(w)<=2(r+1)/Z.
The sum of squares formula gives Z>=r^3/12 (for r even use Z=r(r+1)(r+2)/12; for r odd use Z=2 sum_(j=1)^((r-1)/2) j^2+((r+1)/2)^2). Hence J<=48/r^2 for all r>=1. We get the explicit two-sided estimate
    1/(24 r^2) <= c_tent(r) <=2/r^2.
This improves the *order of the leading coefficient* relative to flat weighted windows, and also relative to Stage138's projection-count coefficient (different operator normalization). The zero-weight exterior must remain nonempty. If r=L, the conditional problem changes and the boundary lower no longer holds.

## 5. Remaining obstruction

The free conditional separation for the tent allocation is only 3/Z, of order r^-3, even though the free GLOBAL energy-defect operator equals N and has gap six. The fixed-lattice analytic projection proof above supplies no uniform control in r or transverse area. In particular neither the r^-2 coefficient nor the exact matching of the first-order lift justifies taking r to infinity at fixed coupling. The actual physical form equals T_w(t)+3L plus the sum of the retained conditional energy corrections. Control of that last sum relative to the true winding energy, and of the spectrum of the centered T_w(t), remains necessary for a physical gap lower. A more promising next step is a construction using smooth energy cutoffs or local dressed comparisons that avoids inversion at the smallest individual window weight, or a method avoiding these auxiliary defects entirely.

No weak-coupling mass gap, continuum existence, running scale or equivalence to the isotropic Wilson continuum has been established. Independent analytic review required; no novelty or formal verification claim.

## 6. Implementation

winding-tapered-energy-defect.mjs computes exact rational window weights, the weighted least-squares coefficient, its universal lower and tent upper, and checks periodic kinetic coverage and the exact completing-square identity. The calculator limits r to 4096 for materialization. The analytic result is not restricted by that implementation limit. Tests check arithmetic and geometry, not numerical Wilson eigenvalues or independent verification of the perturbation argument.
