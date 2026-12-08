# Stage 68 — exact Schur tower and conditional-angle budgets

Scope: abstract relative spectral statements for bounded positive physical deficit I-P, where P is the normalized positive reversible transfer at finite cutoff; actual Wilson one-fiber application from Stage 34; and a conditional-angle estimate in the actual fixed-endpoint Wilson path of Stage 35. The spectral tower is an exact variational construction, not a Markovization of reduced variables. No actual scale-uniform coarse spectral gap or continuum construction is proved. All arguments require independent review.

## 1. Vacuum-subtracted variational elimination, no multiplicative memory penalty

Let L=I-P on the full stationary physical L2 space H, 0<=L<=I, with constant vacuum 1. Let Pi be an orthogonal projection fixing 1, Q=I-Pi. Suppose the actual relative energy satisfies L>=c Q, c>0. Write the blocks of L as A,B*,B,F on Pi H and Q H. F>=c I. Define the exact effective form on Pi H by
    s(u)=inf_(v in Q H) <u+v,L(u+v)>.
The minimizer is v=-F^-1 B u. The effective operator S=A-B* F^-1 B is nonnegative, bounded, and annihilates the retained vacuum. Completing the square gives the exact energy identity. S is the zero-deficit Schur complement of L, including all memory terms, not I-Pi P Pi. It is not asserted to generate a Markov process. In particular S<=A<=I.
If S has a centered deficit lower g>0, then for every centered f=u+v the two simultaneous bounds are
    q_L(f)>=s(u)>=g||u||^2,
    q_L(f)>=c||v||^2.
Thus ||f||^2 <= (g^-1+c^-1) q_L(f), and gap(L)>=gc/(g+c).
Conversely gap(L)<=gap(S) when the retained centered subspace is nonzero: the minimizer over v is centered, its norm is >=||u||, so s(u)>=gap(L)||u||^2. The harmonic-mean comparison avoids multiplying a separate small fiber scale by a small relative-memory margin as in Stage 34. This is possible because g is the gap of the exact Schur form itself, NOT the gap of the simple transfer compression. Proving g is still the central unsolved part. No absolute extensive ground-energy error appears.

## 2. Nested exact elimination and full spectral levels

Take nested closed retained subspaces H_0=H superset H_1 superset ... superset H_k, each containing the vacuum, with orthogonal projections Pi_j. Let L_0=L. At each step on H_(j-1) define L_j by minimizing the form of L_(j-1) over H_(j-1) intersect H_j^perp. Suppose for that EXACT preceding form
    L_(j-1) >= c_j (I_(H_(j-1))-Pi_j|H_(j-1)), c_j>0.
Then the minimizer exists by coercivity on that fiber. Induction and the orthogonal direct sum of all deleted spaces prove the associative identity q_j(u)=inf_(Pi_j f=u) q_0(f).
No independent conditional distributions or commutation with physical time evolution are assumed. In particular q_j(Pi_j f)<=q_0(f). Let D_j=Pi_(j-1)-Pi_j. Nested orthogonal projections make the D_j mutually orthogonal projections even though unrelated coordinate conditional expectations need not commute. For every original f,
    c_j ||D_j f||^2 <= q_(j-1)(Pi_(j-1) f)<=q_0(f).
Summing these bounds on orthogonal components yields
    ||(I-Pi_k) f||^2 <= C q_0(f), C=sum_j c_j^-1.
If final retained centered gap is at least g>0, then q_0(f)>=g||Pi_k f||^2 for centered f. Therefore gap(L_0)>=g/(1+g C).
This is an additive inverse-energy budget, not the product of successive relative errors. It can equivalently be obtained by iterating the harmonic-mean bound. The upper comparison gap(L_0)<=gap(L_k) follows by the same minimization argument. If H_k has no centered part, the residual estimate alone gives gap(L_0)>=1/C (C>0); the calculator uses finite positive g and nonempty centered reference. For a normalized physical band vector of H_phys=-log(P)/a with energy <=E, q_0(f)<=1-exp(-aE)<=aE. Hence residual squared <=min(1,aE C). This proves injection of the band into H_k if aE C<1.

More generally let g_j be a lower bound for the j-th min-max level of L_k (vacuum counted at index zero), assuming the corresponding retained min-max characterization. Choose a codimension at most j subspace of H_0 by imposing on Pi_k f orthogonality to j low reference modes (or use an arbitrarily accurate min-max test subspace). On it q_0(f)>=g_j||Pi_k f||^2. Combine with the omitted bound to get
    lambda_j(L_0)>=g_j/(1+C g_j).
This includes possible essential spectral levels via min-max, not just individual eigenvectors. Conversely the exact extension of retained test vectors gives lambda_j(L_0)<=lambda_j(L_k) whenever those levels exist: the minimizing extension is linear, injective, has norm at least the retained norm and preserves the minimized nonnegative energy. No comparison to an unrelated small Hilbert space is made.

## 3. Actual one-link physical scale consequence

Stage 34 proves for conditional projection onto all but m specified raw spatial links, on the actual physical stationary Hilbert space, L>= (1/2) sech^2(beta m) Q >= (1/2) exp(-2 beta m) Q. Gauge equivariance of the retained sigma algebra ensures the physical restriction. Thus section 1 applies with this c, at every finite beta and volume. For one link, conditional on H_UV of Stage 17, a/c <=2 a exp(2 beta) tends to zero since 3 pi^2/11>2. If the exact Schur effective gap g has a positive physical lower bound g/a>=G, then the actual fine physical gap satisfies
    Delta >= gap(L)/a >= G/(1+G a/c).
Here monotonicity lets one use a lower bound G without needing an upper on g. In particular the asymptotic loss tends to zero for fixed G. If the exact effective deficit divided by a converges to a finite number, the upper/lower comparisons squeeze the full deficit divided by a to the same number. If it diverges while c/a diverges, so does the full deficit divided by a. For finite limiting physical energy the logarithmic conversion -log(1-d)/a differs from d/a by a term tending to zero. This is an actual relative spectral reduction for one specified fiber with a conditional scaling consequence; it does not prove a gap for the Schur form. For successive eliminations the one-link estimate must be re-established for each exact preceding form, or another valid c_j supplied. Reapplying Stage 34 to a Schur form as if it were the original Wilson transfer is not justified. The numerical certificate keeps the coefficient symbolic if too small to materialize.

## 4. Conditional angle for two disjoint deleted groups

Let A,B be disjoint coordinate groups of a common probability space, Z the common retained exterior. Pi_A=E[.|B,Z], Pi_B=E[.|A,Z], Pi_AB=E[.|Z]. On the complement of Pi_AB their ranges are the conditional centered B and A functions. If the conditional maximal correlation between A,B given Z is <=rho<1 almost everywhere, then the norm of the cross map between these two ranges is <=rho by disintegration and Cauchy-Schwarz. For positive weights w_A,w_B, the norm of w_A Pi_A+w_B Pi_B on this centered complement is bounded by the largest eigenvalue of the two-by-two matrix with diagonal w_A,w_B and off-diagonal rho sqrt(w_A w_B). Indeed use the sum map from the direct sum of the two ranges and bound its squared norm by this scalar matrix. Consequently
    w_A||(I-Pi_A) f||^2+w_B||(I-Pi_B) f||^2
       >= d ||(I-Pi_AB) f||^2,
    d=(w_A+w_B-sqrt((w_A-w_B)^2+4 rho^2 w_A w_B))/2.
This remains valid for complex f and for arbitrary fixed exterior. Suppose a common nonnegative energy q controls the two individual residuals with coefficients c_A,c_B. Put a0=1/c_A, b0=1/c_B. Taking w_A=w_B=1 yields C_simple=(a0+b0)/(1-rho) as a joint squared residual upper coefficient multiplying q. A sharper sufficient coefficient follows by choosing
    w_A=(1+rho sqrt(b0/a0))/(1-rho^2),
    w_B=(1+rho sqrt(a0/b0))/(1-rho^2).
These weights are >=1 and satisfy (w_A-1)(w_B-1)=rho^2 w_A w_B, so d=1. Therefore
    ||(I-Pi_AB) f||^2 <= C_AB q(f),
    C_AB=(a0+b0+2rho sqrt(a0 b0))/(1-rho^2).
The calculator takes the minimum of the two valid upper coefficients, using outward sqrt for the second. At rho=0 the inverse coefficients ADD, not max: commuting projections can remove orthogonal residuals. For equal coefficients the formula reduces to 2/(c_A(1-rho)). The centered normalized X+Y for a correlated binary pair in Stage 35 has individual squared residuals (1-rho)/2 and joint residual 1, saturating the equal-budget inequality on this vector. An erroneous preliminary optimization formula was rejected before commit; the corrected tests enforce the independent and binary saturation cases. No angle control follows merely from individual low-band residuals.

## 5. Actual fixed-endpoint conditional path angle

Use the stationary restored finite Wilson window [-n,1+n] (Stage 35), retaining ALL spatial endpoint fields and all temporal links, as well as spatial links outside A union B at every interior time. Take each of A,B separately plaquette-independent. Conditional on the common retained data the eliminated union components of the original spatial plaquette conflict graph factor independently by Stage 37. Inside each component the A and B variables consist of their entire 2n interior time columns. Temporal bonds involve a single spatial column, so the only mixed A/B factors are spatial plaquettes containing at least one of each group. Since each group is independent, a mixed face contains exactly one from each. Let b_mix be the maximum number of these distinct mixed spatial plaquettes per component per slice. The log cross odds of the conditional joint A/B density in any component is bounded by 4 beta * 2n b_mix, since each mixed trace is in [-1,1] and all pure factors cancel. Stage 34's maximal correlation lemma yields rho<=tanh(2n beta b_mix). Tensorization over independent components gives the maximum, not the sum over components. If no mixed faces occur the conditional angle is zero. This is a genuine bound for the actual conditional path, with the endpoint fields fixed; it is not an angle bound after integrating out those endpoints.
For each separate color Stage 35 section 2 yields residual squared <=q_0(f)/(1-tanh beta) for the embedded slice vector f_0, with its own outside retained and all endpoints. Combine with the simple two-projection inequality above to get
    ||f_0-E[f_0|common retained]||^2 <= 2 q_0(f)/[(1-tanh beta)(1-rho)].
This is valid for both colors together without pretending their conditional projections commute. It is not a UV improvement: for b_mix>0 the bound can deteriorate exponentially in the time window, and retaining all endpoint fields may itself preserve information about the omitted variables. Removing them requires a separate estimate. The direct Stage 37 cumulative-component method may be better. No claim that these sufficient bounds enable extensive spatial decimation at weak coupling.

## 6. Status and implementation
The Schur tower's inverse-energy budget isolates the needed relative quantities without subtracting an extensive vacuum energy, and applies to full min-max levels and low-band residuals. The actual one-fiber bound gives asymptotically lossless gap comparison under the stated conditional UV trajectory, IF the exact Schur form's spectrum is controlled. The fixed-endpoint angle gives an explicit actual multi-color estimate but does not close the UV budget. Need improved angle or relative-energy estimates after elimination, actual final Schur gap and controlled physical scale, continuum reconstruction and extension beyond SU(2). Tests check exact rational finite matrix/geometry and scalar inequalities, not actual Wilson spectral data or formal verification.
Internal references: PROOF-17.md, PROOF-34.md–PROOF-38.md, PROOF-42.md, PROOF-67.md.
