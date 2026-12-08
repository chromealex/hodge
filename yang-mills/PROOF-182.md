# Stage 182 — continuous temporal domain improvement and a flat-twist obstruction to local optimization

Scope: actual finite periodic spatial SU(2) Wilson theory, spatial periods >=4, beta>=0, stationary restored Euclidean path with complete spatial fields fixed as in Stage181. Extend the conditional improvement estimates to arbitrary continuous temporal-link domains, not only independent sites or center-sign cuts. Give a rooted connected-domain tail and a relative physical increment bound. Exhibit exact flat spatial endpoints for which all single-site temporal deficiencies vanish and all center-sign cuts are nonimproving, yet a coherent continuous transformation lowers the temporal action by order transverse area. This is not a collective mixing or physical mass-gap theorem. Independent analytic review required.

## 1. Conditional continuous temporal domain deficiency

On one temporal bond, condition on every spatial field and on all temporal links outside a nonempty specified spatial vertex set N, m=|N|. The free variables are T(x) in SU(2), x in N. The exact conditional law is proportional to exp(beta W_N(T)) against product normalized Haar, where W_N is the sum of all temporal half traces involving at least one free link. Each original face is counted only once. The true vacuum endpoint weights and other action factors are fixed. Let M_N be the maximum of W_N over the free product of spheres, and Delta_N=M_N-W_N>=0. The maximum exists by compactness, and depends continuously on the fixed data by uniform continuity of the finite product integrand. Delta_N is gauge invariant and invariant under reversing the bond (with inversion of the free temporal links), since the trace sums and the set of allowable replacements transform accordingly. It is the true maximum possible local action improvement, not an assertion that the maximizing configuration has high actual probability.

There is an all-field bound on the second derivative along a product of round geodesics with speeds v_x:
    |W_N''| <=12 sum_(x in N) |v_x|².
Indeed each temporal plaquette has at most two temporal variables, each occurs linearly or with quaternion inversion, and differentiating twice bounds its scalar trace derivative by the square of the sum of their speeds. This is <=2 times the sum of squared speeds, and each temporal link belongs to exactly six faces. At a maximizer all first derivatives vanish on the product of spheres. Along the product of minimizing geodesics to any configuration with individual geodesic distance <=r, Taylor integration therefore gives M_N-W_N<=6mr². This step is essential for a quadratic rather than linear cap scale; it does not assert global concavity.

Put r=(1+12 beta)^(-1/2)<=1. A round geodesic cap of radius r contains a chord cap of radius r/2, by the chord-to-angle relation. Stage18's Haar cap lower hence gives mass >=r³/64 per site. The conditional partition function, after dividing by exp(beta M_N), is at least (r³/64)^m exp(-m/2). On the event Delta_N>=delta m with delta>0 the numerator in this normalization is <=exp(-beta delta m). Thus uniformly over ALL fixed data,
    Pr(Delta_N>=delta m | outside N)
      <= min(1,[128 (1+12 beta)^(3/2) exp(-beta delta)]^m).       (1)
We used 64 exp(1/2)<128. The statement includes nonconflict-independent sets and arbitrary frozen spatial endpoints. Its entropy factor depends on the number of free links, not on surrounding volume. When fixing just the spatial fields it remains true by the tower property. For disjoint domains whose union has no plaquette meeting two different domains, the conditional laws factor given their common exterior and the product of the bounds (1) holds for prescribed simultaneous events. For domains sharing faces, independence is not asserted.

## 2. A rooted connected-domain tail

Use nearest-neighbor adjacency of spatial vertices on the given bond, maximum degree six. There are at most 36^(s-1) connected sets of size s containing a specified root x: encode each set by a deterministic rooted spanning-tree depth-first walk of length 2(s-1), with at most six choices per step. This argument counts sets on the periodic graph as well. Define D_(x,m) to be the event that there exists such a connected domain of size s>=m with Delta_N>=delta s. The uniform bound (1) and a union bound, conditional on ALL complete spatial fields, give
    Pr(D_(x,m) | spatial fields)
      <= min(1, R^m/(1-R)),
    R=36*128 (1+12 beta)^(3/2) exp(-beta delta),                 (2)
when R<1; otherwise use one. The harmless factor 36 rather than 36^(s-1) in this geometric upper avoids a special case. For any specified number M of root/bond pairs in a finite restored window, the same bound on their union is multiplied by M and capped at one. This is not an independence statement on overlapping events.

In particular for fixed delta>0 and sufficiently large beta, log R= -beta delta+O(log beta). If log M=O(beta), a sufficiently large FIXED m makes the sufficient union bound tend to zero; for a single root no factor M is needed. This is a conditional scaling example, not a derivation of the physical cutoff trajectory. The threshold is proportional to the domain's VOLUME. Improvements proportional only to its boundary or area are not necessarily ruled out. For an unrestricted anywhere union at fixed m and beta one cannot remove M by this argument.

## 3. Exact relative physical form for the original transfer

Let P be the actual normalized positive reversible physical transfer and X_t the full spatial slices in the restored stationary path. For any nonnegative integrable function A of the complete spatial fields of the window, (1) and (2) give
    E[1_D A] <= p E[A],
where D is the corresponding specified block event or rooted/finite union and p its certified upper. This is uniform in the actual endpoint fields and in A. Applying it to |f(X_(t+l))-f(X_t)|²/2 gives, for every physical L² f,
    E[1_D |f(X_(t+l))-f(X_t)|²]/2 <= p <f,(I-P^l)f>.           (3)
No physical spectral-band assumption or lower gap enters. For a reflection-invariant selection of roots and bonds across the time interval, the censored transition formed by dropping D and adding the removed mass as holding probabilities is reversible Markov, with energy between (1-p) and 1 times the original deficit form. Positivity as a selfadjoint transfer is not asserted, nor is a centered gap for the reference. In particular removing these rare improvements is a controlled comparison, not a mechanism that supplies the missing collective lower by itself.

## 4. A coherent twist: zero site deficiency and zero center-cut improvements do not mean optimality

Consider one bond between spatial fields U,V on a periodic rectangular spatial torus, with longitudinal x length L>=4 and transverse area A. U has all spatial links I. V has exactly the positive x wrapping links at x=L-1 equal to -I, and all others I. Both are exactly flat spatial fields. Their fundamental x winding traces differ by a center sign, so these endpoints are not gauge equivalent. Fix them and take T(x,y,z)=I at every temporal vertex. The temporal face traces are one except at the x seam, where they are minus one. The total temporal defect is S0=2A. At each vertex at most one incident spatial edge has negative sign, so the exact unscaled temporal staple is 4I or 6I. Every Stage181 single-site deficiency is exactly ZERO: T=I maximizes each conditional site trace sum when the other temporal links are fixed. This is not an assumption that all-site optimization is equivalent to global optimization.

Every center-sign cut of Stage120 is also nonimproving here. For any assignment of central signs to T, the product of the temporal trace signs around each longitudinal winding line is -1, because the single seam factor remains and vertex signs telescope. Hence each line has at least one negative temporal face, giving total longitudinal defect >=2A. All transverse defects are nonnegative. The original T=I realizes this minimum among ALL central sign assignments, not just individual cuts.

Yet a continuous collective replacement improves it. For a fixed unit imaginary quaternion J choose
    T'(x,y,z)=exp(J pi x/L), x=0,...,L-1.
This is a legitimate periodic assignment of vertex link variables (use the specified representative of x; it need not be a periodic smooth function of x). The temporal half trace on a positive spatial link (u,v) is Re[U(u,v) T'(v) V(u,v)^-1 T'(u)^-1]. Each longitudinal nonwrap has trace cos(pi/L). At the wrapping edge the extra -I multiplies exp(-J pi (L-1)/L), giving the same trace cos(pi/L). All transverse faces have trace one. Therefore
    S_trial=A L (1-cos(pi/L)) <= (pi²/2) A/L < 8 A/L <= 2 A.
For L>=8 the improvement S0-S_trial is at least A. Thus the deficiency of the complete temporal layer is at least 2A-8A/L (strictly greater for finite L), even though all individual deficiencies vanish and no sign cut improves the configuration. Since S>=0 everywhere, its full-layer improvement per vertex is at most 2/L. In particular at growing L this example is not excluded by a fixed positive volume-density threshold applied to the full layer in (2). We make no assertion about which proper subdomains satisfy such a threshold.

The example is in a prescribed conditional endpoint environment, not a probability estimate for drawing those flat endpoints from the quantum measure. It is also a winding (center-sensitive) example, not an independent neutral-sector mass counterexample. It does show a precise limitation of trying to prove collective temporal optimality by a collection of local deficiency bounds or by discrete center cuts alone. Nonlocal continuous changes can matter even for exactly flat spatial configurations. Their role in actual physical correlations remains unestimated.

## 5. A sharper single-site tail (optional local improvement)

For the Stage181 single-site deficiency Delta=H(1-q_0), with H=|H_e|>0 after rotation, its conditional density on [0,2H] is proportional to exp(-beta d) sqrt(d(2H-d)). Constants independent of d cancel. If I(b)=integral_0^(2H) exp(-b d) sqrt(d(2H-d)) dd, substitution d=2u gives I(beta/2)<=2^(3/2) I(beta), because sqrt(2H-2u)<=sqrt(2H-u) on [0,H]. Hence the actual conditional exponential moment E exp(beta Delta/2)<=2^(3/2), uniformly in H and beta, and
    Pr(Delta>=delta | outside e)<=min(1,2^(3/2) exp(-beta delta/2)).
If H=0 the deficiency is identically zero. This removes the beta-dependent prefactor at the expense of halving the exponent. It is not necessary for (1) and cannot be substituted for an arbitrary block improvement, as section4 shows.

## 6. Status and next question

Equations (1)-(3) are actual conditional probability and relative physical-energy estimates for collective continuous domains. They generalize Stage181 and complement the center-cut result of Stage120; they do not prove the collective coercivity of the censored reference, the retained heatbath gamma of Stage176, or the independent retained-window contraction of Stage169. Section4 gives a real obstruction to equating local temporal optimality with collective optimality, but not a proof that every domain-based approach fails. A useful next step must bound the actual low-frequency continuous spatial propagation (including a vacuum-relative estimate on the neutral sector), rather than infer a physical gap from suppression of optimizing excesses. All six Stage153 continuum gates remain open. No independent scale law, continuum construction, all-group extension, novelty claim or formal proof verification. Independent analytic review required.

## 7. Implementation

continuum-temporal-domain-deficiency.mjs computes exact rational/dyadic budgets for (1)-(3) using h=ceil(1+12 beta), prefactor <=2^[7+2 ceil(log2 h)] and exp(-beta delta)<=2^-floor(beta delta). For rooted sets charge 36<=2^6 and the geometric denominator <=2 if the net exponent is at least one. Upper bounds are capped at one and materialization of very large exponents at 4096 only weakens them. Finite diagnostics check the periodic staple geometry, enumerate central sign assignments on short winding lines, and check rational action and scaling budgets. These are arithmetic/combinatorial tests, not Wilson integration, actual spectral computations or independent analytic proof verification.
