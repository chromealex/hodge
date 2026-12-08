# Stage 195 — all-field ribbon repair and state-weighted bad-run tails

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>=0 for the conditional ribbon estimate, and Stage191 two-sided latent spatial posterior. Extend the conditional ribbon gap of Stage194 to EVERY external field, without good-site restrictions, with an explicit exponential-in-beta cost independent of ribbon length and number of ribbons. Obtain an actual state-weighted tail for a prescribed bad-marker set and a rooted long bad run, with additive physical energy error independent of run length. Neither result is a gap of the complete spatial posterior or of the physical transfer. Independent analytic review required.

## 1. Exact arbitrary-field ribbon law

Use Stage194's partition into at most nine ribbon families F (six for even spatial periods). Conditional on Z=(L,R,U outside F), the raw free variables on each ribbon are unit quaternions on a nearest-neighbor cycle, with exact weight
    exp[sum_i A_i dot q_i + sum_i beta_i q_i dot O_i q_(i+1)],
where O_i are fixed orthogonal transformations, 0<=beta_i<=beta and all A_i are arbitrary finite vectors. In the actual full ribbon beta_i=beta; deleting vertices and freezing them leaves paths, which can equivalently be treated as cycles with one zero bond. Isolated vertices have a product tilt. The actual conditional measure factors across ribbon components. The potentially unbounded external fields and frozen staple contributions are included exactly in A_i. No assumption of the good-site marker is used in this section.

We prove the following elementary inhomogeneous one-dimensional bound. It will be applied at each fixed Z (and also after revealing the good subset or any other predetermined subset with the appropriate exterior held fixed). Constants do not depend on the fields A_i or the number of vertices. This allows complete conditional repair of the omitted bad links, but at a weak-coupling cost that is not yet suitable for the physical continuum.

## 2. A skeleton with bounded conditional whole-block energy

Write K_i(q,v)=exp(beta_i q dot O_i v). It lies between exp(-beta) and exp(beta). For any positive reference weight on the second variable, its normalized rows share a common minorant with mass exp(-2beta), relative to the normalized reference. Hence their TV diameter is at most theta=1-exp(-2beta). This remains true for the transpose kernel. Applying the positive-function interpolation proof of Stage177 to these inhomogeneous bonds and arbitrary site weights, the effective bond between two retained endpoints separated by l original bonds has log cross-odds diameter <=4beta theta^(l-1). The initial diameter follows from the raw bounds exp(+-beta), and every subsequent integration contracts the oscillation of a log ratio by theta. Site weights may be highly concentrated; they only enter as common positive references and do not worsen the estimate.

Choose an integer B with 4beta theta^(B-1)<=1/4; e.g.
    B=1+ceil(exp(2beta)[1+log_+(16beta)])
where log_+(0)=0. For a cycle with n>=3B choose k=floor(n/B)>=3 skeleton vertices at 0,B,...,(k-1)B, so gaps lie in [B,2B-1]. Conditional on the skeleton the intervening open bridges are independent. The exact skeleton marginal is a nearest-neighbor cyclic law with the effective bonds just bounded and arbitrary site weights. Changing one of the two neighboring skeleton variables changes the conditional log potential by a function of oscillation <=1/4. Interpolate the normalized expectation of a bounded indicator to bound the TV change by 1/4 (a conservative bound), so the row sum of the two influences is <=1/2. The random-scan maximal-coupling and spectral argument of Stage177 then gives
    Var(g) <=2 sum_s E Var(g|skeleton outside s)
for every skeleton L2 function. This argument works for arbitrary site weights and either orientation of the effective bond, without any symmetry of O_i.

For a full ribbon function f, set g=E[f|skeleton]. Conditional product tensorization bounds the residual variance by the sum of open-bridge refresh deficits. For a skeleton site s, let its star be the open segment between its previous and next skeleton sites, containing s and its two adjacent bridges, but not its endpoint skeleton sites. At fixed other skeleton values the star is independent of every remaining bridge. By Jensen and conditional variance minimization, exactly as in Stage177,
    E Var(g|skeleton outside s) <= E Var(f|outside star_s).
The variance decomposition therefore gives
    Var(f) <= sum_bridges E Var(f|outside bridge)
                       +2 sum_stars E Var(f|outside star).          (1)
This is a genuine all-field whole-block inequality with constants 1 and 2, and block lengths <4B, at fixed beta independent of ribbon length. Each vertex is in at most one bridge and at most two stars. No gap for single-site updates has been assumed.

## 3. Hybrid comparison with no external-field cost

Consider a proper contiguous interval of m free vertices with arbitrary exterior fixed, or an entire cycle of length m. Order vertices along the interval or around the cycle. Let X,Y be independent samples of its exact conditional law pi. Swap their prefix coordinates to form W=(Y_prefix,X_suffix), W'=(X_prefix,Y_suffix). This pair map is a product-Haar preserving involution. EVERY site weight, including all unbounded A_i and fixed-boundary factors that depend on just one free variable, cancels in comparing pi(X)pi(Y) to pi(W)pi(W'). Only edges crossing the prefix cut can change the product density ratio. There is at most one such edge for a proper interval, at most two for a cycle. Each pair log-weight change is bounded by 4beta. Thus the hybrid joint law is dominated by exp(8beta) pi tensor pi, using the cycle bound for both cases.

Telescopically replace each coordinate of X by the corresponding coordinate of Y. At the prefix preceding site i the current configuration is W and the replacement is W'_i. Under pi tensor pi on W,W' this replacement has the one-coordinate marginal independently of W. For any two fixed exteriors of site i the normalized single-site densities have ratio at most exp(8beta): changing its at most two neighbors changes the unnormalized log potential by at most 4beta, and normalization adds at most the same magnitude. The site's arbitrary fixed A_i cancels. The same upper holds for the marginal relative to any conditional by integrating over exterior values. Therefore independent marginal replacement can be compared from above to a true conditional refresh given W outside i with likelihood factor <=exp(8beta).

Cauchy-Schwarz for the telescopic sum of m increments and the exact identity Var_pi(f)=E|f(X)-f(Y)|²/2 give
    Var_pi(f) <= m exp(16beta) sum_i E_pi Var_pi(f|outside i).       (2)
In fact for a proper interval the exponent can be reduced to 12beta, but use the common conservative bound. This proof includes all L2 functions by truncation, complex functions by squared moduli, and arbitrary fixed exterior. No comparison to product Haar with the total site-field weight is made. A zero bond, an isolated vertex or additional frozen sites only decreases the number of crossing terms.

For cycles with n<3B use (2) directly. For n>=3B apply (2) inside every block of (1). Its constant is at most 4B exp(16beta); each vertex is in at most one bridge and two stars with star weight two. Integrating the exact original single-site variances gives for every cycle or path
    Var(f) <=20 B exp(16beta) sum_i E Var(f|outside i).            (3)
At fixed Z the full family is a product over ribbons, so variance tensorization extends (3) to the entire family with the SAME constant, not a sum over components. The same argument applies to the induced bad components after the good sites have been fixed (the remaining graph is a union of paths and cycles). Thus the actual full-sphere conditional rate-one heatbath sum has a positive all-field lower
    gamma_ribbon >= [20 B exp(16beta)]^-1.
No marker or cap condition remains for this ribbon estimate. It is independent of the number of links, the transverse volume, and even the size of the external field. The exponential dependence on beta is the decisive limitation; this does not supply a useful physical-scale lower along Stage17's hypothetical trajectory. The lower is conservative, not a claim about the true optimal asymptotics. On a given good ribbon retain the much stronger Stage194 lower 9/41. For a bad run of length m at fixed exterior (2) also gives the explicit size-dependent comparison, without first passing to a skeleton.

## 4. Actual bad-marker run tail with a single additive energy error

Now impose the separate probability assumptions of Stages192 and61: beta>=8 and spatial periods divisible by four. Use exactly Stage194's good marker: |H_e|>=3beta and the two frozen reference plaquette chords <=1/4 after substituting c_e=H_e/|H_e|. For a deterministic set S of m distinct members of ONE ribbon family, every frozen face incident to S contains precisely one link in that family. The 2m frozen faces are therefore distinct. On the actual augmented path define four nonnegative sums
    T_-=sum_(e in S) (1-U_-,e dot U_e),
    T_+=sum_(e in S) (1-U_e dot U_+,e),
    X=sum_(p frozen incident S) (1-Re U_p),
    N=beta^-1 sum_(e in S)|G_-,e+G_+,e|².
If a marker e is bad, Stage194's deterministic implication with s=1/4 shows that at least one of its two temporal defects is >=1/288, its noise norm is >=sqrt(beta)/12 (hence normalized squared norm >=1/144), or one of its two frozen spatial faces has defect >=1/128. In particular every bad e contributes at least 1/288 to the sum of these four nonnegative quantities. Distinctness of the frozen faces is essential. Thus the event that ALL markers in S are bad implies
    T_-+T_++X+N >=m/288.
At least one of the four sums is >=m/1152. This replaces a union over all possible per-link witnesses, which would unnecessarily amplify the energy error.

Take any normalized physical band state H_phys<=E and q=<f,(I-P)f><=min(1,aE). For each temporal sum use the actual Stage192 three-copy estimate with u=1/1152:
    p_t=min(1,4^m exp(-beta m/9216)),
    E[1_(T_±>=m/1152)|f(U)|²] <=2p_t+2q.
The two estimates are applied separately to the corresponding actual one-bond marginal, not as independent events. For the noise, conditional on the original entire path the sum of squares is exactly the squared norm of a 4m-dimensional N(0,2I) vector. Its exponential moment at parameter 1/8 is 4^m, giving
    p_g=min(1,4^m exp(-beta m/9216))
as an upper for its event even under the original endpoint weight. For the spatial sum use Stage61's actual physical-band exponential moment for 2m distinct spatial faces with unit weights. With B_ent=1+6 log2+(1/4) sum_i L_i^-1 log(beta/8), C_ent=12 B_ent+1 and alpha=7beta/64, it gives
    p_s=min(1,exp(aE+2m C_ent-alpha m/1152)).
This is a previously derived spectral-band estimate, not a uniform arbitrary-boundary probability. Independent review of the inherited result is required. Any certified upper on B_ent is sufficient.

Union over the four SUMS gives the actual endpoint-weighted bound
    E[1_(all S bad)|f(U)|²] <= min(1,4p_t+4q+p_g+p_s).              (4)
The event is exterior-measurable in Z, so the same bound holds under |E[f(U)|Z]|² by conditional Jensen. The q error in (4) has no factor m, unlike separately applying the single-marker bound of Stage194. No independence of markers, Wilson defects, or the two temporal sums is assumed.

For a specified root on a single ribbon cycle and integer m no greater than its length, the event that the root lies in a connected bad component of size at least m implies that in at least one of the two directions the next s=ceil(m/2) consecutive markers INCLUDING the root are bad. For a proper connected component this follows by counting the left and right distances within its run; for an entirely bad cycle either direction works. Apply (4) to these two prescribed sets to get a rooted tail at most
    min(1,2[4p_t(s)+p_g(s)+p_s(s)]+8q).                            (5)
For paths use the same implication and omit unavailable directional witnesses. At fixed beta large enough compared with the stated entropy bound the exponential terms decrease with run length; the additive energy floor is independent of m. This is a genuine state-weighted run estimate, not an actual all-state probability conditional on the frozen fields. In particular an anywhere union over many roots still costs their number, including the additive q term; (5) does not give a uniform bound on the largest bad run on the full growing lattice. The estimate is for the ribbon graph and not arbitrary three-dimensional connected bad clusters.

## 5. Relation to collective variance and research status

Equations (1)-(3) allow all links of a selected ribbon family, including arbitrarily bad markers, to be refreshed without the cap restrictions or an assumption of uniformly favorable fields. For the actual observation Z=(L,R,U outside F), the exact conditional variance D_F=E Var(f(U)|Z) is bounded by the right side of Stage191's relative inequality (I-P)/(I+P), and by (3) it is at most 20 B exp(16beta) times the integrated true conditional site energies of the family. The result also applies to the conditional repair of bad runs with the other ribbon variables revealed. Equations (4)-(5) add actual statistical control of the size of those runs, with an additive energy error independent of length. These are independent improvements over Stage194's restriction to good sites.

They do NOT control the missing collective variance after all ribbon families are assembled. Conditional factorization across a given family does not factorize the overlapping exterior data or the actual two-sided latent field. Even a hypothetical constant all-ribbon gap would not alone imply a lower on the sum of their pulled-back deficits in terms of physical variance. The exceptional-state run mass is not a small relative bound on the exceptional heatbath energy of arbitrary functions. Moreover the all-field constant in (3) has at least the displayed exponential cost in beta, and cannot be inserted into a continuum criterion as a beta-independent lower. No improvement of the true physical finite-volume gap is claimed. Next seek an actual comparison of joint retained spatial and latent information; a repetition of conditional ribbon estimates cannot establish it by itself. No volume-uniform weak-coupling physical gap, independent scale relation, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 gates remain open. Independent analytic review required.

## 6. Implementation

continuum-ribbon-all-field-repair.mjs gives rational outward budgets. With g=ceil(4beta), h=ceil(log2(max(1,ceil(16beta)))), the integer B=1+(h+1)2^g satisfies the cross-odds condition by theta<=1-2^-g and exp(-x)<=2^-floor(x). Then B<=2^[g+ceil(log2(h+2))], and a safe dyadic lower for (3)'s gap has exponent 5+g+ceil(log2(h+2))+ceil(32beta). Large exponents are kept symbolic, never truncated in a lower-bound direction. Tail budgets use exp(-x)<=2^-floor(x) and a supplied entropy upper. Finite tests check hybrid site-weight cancellation, cyclic bridge/star multiplicity, rooted run geometry and exact rational budgets. They are arithmetic and combinatorial diagnostics, not Wilson integration, actual spectral computation, or independent analytic proof verification.
