# BSD — central-scale cross-twist decorrelation by three composite-modulus A-processes

Follow-up to theory-constructive-genus-three-rare-set-transfer.md at 3c9998b4 and theory-constructive-genus-three-gaussian-differencing.md at 795cf06e. We prove a genuine growing-range mean-square cancellation statement for the averaged rational quadratic character of a Gaussian norm, using the factor sizes of TWO distinct members of the prime-tuple family. This is a new cross-twist estimate, not the signed central derivative average. Its exponent is insufficient for the required error bound, and it does not prove analytic rank two infinitely often.

## 1. Family and counting exceptional pairs

Retain the rectangular prime-tuple family F_X:
    a=47 mod 840, n=11 mod 840, m=210*a,
    sqrt(X)/4 <= m <= sqrt(X)/3,
    sqrt(X)/16 <= n <= sqrt(X)/12.
Require the seven candidates a,n,m-n,m+n,3m-n,3m+n,Q=3m^2+n^2 to be distinct positive primes outside {2,3,5,7}. Then D=210*a*n*(m-n)*(m+n)*(3m-n)*(3m+n)*Q is squarefree and comparable to X^4. Six variable linear prime factors are comparable to sqrt(X); the norm prime is comparable to X. Let N_X=|F_X|, counting tuples rather than necessarily distinct D. Every member has the previously proved algebraic rank two, trivial 2-primary Sha, positive root number, and analytic rank an even integer >=2.

For any fixed finite local prescription as in the rare-set transfer note, let F_X' be that subfamily, or any subset of F_X, with N=|F_X'|>0. We will first give bounds in terms of N alone. The fixed-modulus Achenjang–Woo asymptotic and its authors' stated convex-region extension give N comparable to X/(log X)^7 for any fixed admissible prescription with positive limiting mass, including F_X itself. This is the same external input as before, not independently established here.

Call an ordered pair of tuples exceptional if the corresponding D,D' share any variable prime. For each fixed first tuple and each of its seven variable primes p, the second tuple must have one of its seven candidates equal to p. A linear candidate equality gives an affine line in (m,n), containing O(sqrt(X)) possible integer pairs in the rectangle, since at least one coefficient is nonzero and the other coordinate determines at most one value. A norm candidate equality 3m^2+n^2=p has at most one positive n for each m, again O(sqrt(X)). There are only seven candidate types. Hence the number of ordered exceptional pairs is O(N sqrt(X)), independently of the selected subset. In particular duplicates D=D' and the diagonal are included. Under the stated prime-count input for a fixed prescription the exceptional proportion is O_prescription(X^(-1/2)*(log X)^7). No distribution of individual mutual Legendre symbols is needed.

## 2. Cross-twist norm character

For nonnegative Gaussian norm t=a0^2+b0^2, define chi_D(t) to be the quadratic twist character (Kronecker D/t for positive t), with value zero at t=0 and at nonunits of D. At odd norm t we have t=1 mod 4, and reciprocity gives
    chi_D(t)=(2/t)*(t/(D/2)).
Thus for a nonexceptional ordered pair D,D', their product on all Gaussian integers is
    chi_D(t)*chi_D'(t)
       = P(a0,b0)*product_(p in U) g_p(a0,b0),
    g_p(a0,b0)=( (a0^2+b0^2)/p ),
where U is the union of the fourteen variable primes and
    P(a0,b0)=1_(a0+b0 odd)*product_(p=3,5,7) g_p(a0,b0)^2.
This remains valid at nonunits and at the origin (both sides zero). The bounded P is periodic in both variables modulo 210. This identity concerns the quadratic sign, not the primary Gaussian weight or the coefficient c(t). There are twelve primes in U of size comparable to sqrt(X) and two of size comparable to X.

Partition nine of the twelve linear primes into three groups of three. Let q1,q2,q3 be their products and let Q be the product of the five remaining primes (three linear, two norm). Then
    q1,q2,q3 comparable to X^(3/2), Q comparable to X^(7/2).
All four moduli are pairwise coprime and coprime to 210. We remove the q_i in three successive differencing steps. The fixed factor P is removed in the first step by including its period in the shifts. Constants throughout are independent of the particular nonexceptional pair.

## 3. Smooth repeated differencing lemma

Let H comparable to X^2. Let W be a fixed smooth compactly supported function on R^2, real or complex. We estimate the cross-twist sum
    S=sum_(z in Z^2) W(z/H)*P(z)*g_(q1)(z)*g_(q2)(z)*g_(q3)(z)*g_Q(z),
where g_q is the product of the local norm characters. Put step_i=210*q_i and choose J_i=floor(H/(100*step_i)); for sufficiently large X, J_i comparable to sqrt(X) and >=2. Shifts are along the first coordinate by step_i*j for 1<=j<=J_i. Their total size over the three steps is bounded by H, and all translated weights and their products have uniform bounded scaled derivatives and support in a fixed bounded set.

Here are explicit details of the A-process to justify the iteration. At stage i, starting with i=1, the character factors not yet removed have the form
    prod_(v in V_(i-1)) g_q(z+(v,0)),
where V_(i-1) is the indexed list of 2^(i-1) subset sums of the previous shift differences d_j=step_j*(j_j-k_j), and initially V_0 contains only 0. The bounded factor for q_i in this product is invariant under all translations by step_i. At i=1 the fixed P is invariant as well. If the current smooth sum is S_prev, reindexing after a shift writes J_i*S_prev as a sum over z of that common bounded factor times the sum over shifts of the other factors and shifted weight. Cauchy–Schwarz over the O(H^2) points in the union of the supports eliminates the invariant factor. Expanding the shift square, reindexing by the k_i shift, and using reality of the quadratic characters gives
    (|S_prev|/H^2)^2
       << 1/J_i + E_(j_i,k_i) |S_next|/H^2.
The expectation is over independent uniform indices in {1,...,J_i}. Off the diagonal, the new character list is the union as indexed lists of V_(i-1) and V_(i-1)+d_i, and the new smooth weight is a product of the previous weight and a conjugate translate. The diagonal terms have normalized size O(1), so can be omitted from the expectation and accounted for by 1/J_i. Alternatively define arbitrary bounded dummy next sums there and retain the full expectation for an upper bound. Repeated shifts can yield repeated entries in the indexed lists; no distinctness is assumed at this stage.

Iterating the inequality three times, using Jensen's inequality for the averages and the bound (u+v)^k<=2^(k-1)(u^k+v^k) for u,v>=0, gives
    (|S|/H^2)^8
       << J_1^(-4)+J_2^(-2)+J_3^(-1)
                      + E_(all six indices) |S_3|/H^2.
At any diagonal in earlier stages use the dummy convention, or bound all such events by O(sum 1/J_i). Either way this inequality with the extra weaker error O(sum 1/J_i) is valid. S_3 is a smooth sum for g_Q alone with eight shifted factors, its weight a product of at most eight translates of W and their conjugates. All constants are uniform in the shifts. This is the usual van der Corput A-process for a factored modulus, here proved directly on Z^2 with one-coordinate shifts. For background on the composite-modulus A/B method see D. R. Heath-Brown, The divisor function at consecutive integers / related A-process discussion in his paper on bounds for the Hurwitz zeta-function, Mathnet PDF https://www.mathnet.ru/links/a07f05b8612195bbbc9b4d50035d5980/znsl3821.pdf (search excerpt from the repeated A-process; we do not invoke its numbered estimates). Our application and exponent follow from the elementary inequality just given, not that paper's conclusion.

## 4. Control of exceptional shift collisions

The eight subset sums in S_3 may collide modulo a prime p|Q. We bound the proportion of shift choices for which any such collision occurs. For a fixed pair of distinct subsets, their difference is
    sum_(i=1)^3 epsilon_i*step_i*(j_i-k_i), epsilon_i in {-1,0,1},
with some epsilon_i nonzero. Since p is coprime to each step_i, condition on the other four indices and on k_i. The remaining j_i is required to lie in a single residue class mod p, whose probability is at most 1/p+1/J_i. This holds even when J_i>p, and is not an assumption of independent residues mod p. Union bound over the 28 pairs of subsets and the five primes in Q shows the collision probability is
    O(X^(-1/2)),
because every p|Q is >=c sqrt(X) and all J_i are comparable to sqrt(X). In particular all diagonal shift choices are included in this exceptional set. On exceptional choices the trivial bound for S_3 is O(H^2), since the weights are uniformly bounded. We do not apply a squarefree-polynomial character-sum theorem to such choices.

## 5. Final complete correlations and Poisson summation

On the complementary choices, for each p|Q the eight residues v in V_3 are distinct modulo p. Define F_p(U)=prod_(v in V_3)(U+v); this is squarefree of degree eight. For split primes p=1 mod 4 choose i0^2=-1, and change coordinates to U=a0+i0*b0, V=a0-i0*b0. Then the product of the eight norm characters is
    (F_p(U)/p)*(F_p(V)/p).
An arbitrary additive character in the two original coordinates separates into two linear additive characters in U,V. The standard mixed Weil bound gives O(sqrt(p)) for each of the one-dimensional sums, uniformly in the additive frequencies (including zero), since F_p is squarefree and has simple roots. Thus every two-dimensional complete Fourier coefficient is O(p). For inert p=3 mod 4 use z=a0+b0*i0 in F_(p^2). The rational norm character equals the nontrivial quadratic character of F_(p^2), so the eight-factor product is that character applied to F_p(z). The additive factor is a linear trace-pairing character of F_(p^2). The same mixed Weil bound over F_(p^2) gives O(p). The squarefree property over F_p remains true over its extension. The constants depend only on the fixed degree eight. This is finite-field RH, not GRH for number-field L-functions. We use the same mixed Weil theorem as the previous Gaussian differencing note (Moritz Winger, A proof of Weil's bound on general character sums, theorem 1.1); the composite-modulus squarefree polynomial use is also discussed in Short character sums for composite moduli, https://math.ucr.edu/~mcc/paper/Char060113.pdf (web search excerpt). No PDF analysis or new proof of the standard mixed Weil theorem is asserted.

CRT now bounds every unnormalized complete Fourier coefficient of the product modulo Q by O(Q); there are only five prime factors, so the implied constant is absolute. Two-dimensional Poisson summation for the smooth scaled weight gives
    |S_3| << (H^2/Q)*sum_(k in Z^2) (1+H|k|/Q)^(-A)
            << Q+H^2/Q
for fixed A>2. After dividing by H^2 this is O(X^(-1/2)) at the central scale H comparable to X^2. Together with the bad-shift probability bound, section 3 gives
    |S|/H^2 << X^(-1/16).
This establishes the stated uniform cross-twist decorrelation for every pair with disjoint variable prime supports. It uses no averaging over shifted moduli and no uniform prime-value theorem for growing congruences. The result is not claimed to be an optimal exponent.

## 6. An actual growing-scale mean-square estimate

Define the empirical averaged character on the Gaussian lattice by
    M_X(z)=1/N * sum_(D in F_X') chi_D(N(z)).
The inner sum counts the tuples, and N(z) is Gaussian norm, distinct from the notation N for family size. Take W nonnegative smooth compactly supported and H comparable to X^2. Expanding its square and applying sections 1 and 5 gives
    (1/H^2) sum_(z in Z^2) W(z/H)*|M_X(z)|^2
       <<_W X^(-1/16) + sqrt(X)/N.
Indeed the exceptional pairs contribute O(1) each after normalizing the lattice sum, while all other pairs have the uniform bound. This is a pointwise-in-X result for any nonempty subset of actual prime tuples. If N comparable to X/(log X)^7 by the stated prime asymptotic, the bound is O_prescription,W(X^(-1/16)), since the exceptional term is smaller. It also holds with the same exponent for every fixed local sign prescription of positive limiting mass; no uniformity across growing prescriptions is claimed. On any compact scaled region where W>=1, Markov gives, for example,
    # {z in that region: |M_X(z)| > X^(-1/64)}
          << H^2*X^(-1/32).
This is a genuine average of the actual family on a growing Gaussian norm range of size comparable to X^4, not the iterated fixed-prime limits or an arbitrary enlarged lattice family. It controls the average quadratic sign in mean square over Gaussian lattice points. The proof does not assert independent factor values within a tuple.

## 7. Why this is not yet a signed derivative estimate

On a central annulus H comparable to X^2, the derivative identity has an amplitude of order 1/H per Gaussian point, with a bounded smooth scaled weight depending on Y_D comparable to H^2. If the scale is fixed for all tuples, Cauchy–Schwarz and the estimate above give at best the bound O(H*X^(-1/32)) for that signed annulus. One can also insert smooth dependence on Y_D by separation into a Fourier integral in the log-scale variable, or by repeating the pairwise proof for products of tuple-dependent weights with uniformly bounded seminorms (the cross-pair proof is uniform in such weights). More explicitly, on the annulus put W_D(z/H) equal to the primary-independent smooth scaled derivative amplitude, with uniformly bounded derivatives because H^2/Y_D is bounded above and below. Cauchy over z of the average of chi_D*W_D gives the same estimate: use a fixed smooth majorant of the union of supports and apply section 5 to W_D*conj(W_D') times that majorant. Primary restrictions are a bounded fixed-period factor (its square in the cross term), absorbed into the first shift step. The derivative annulus is thus bounded by O(X^(2-1/32)), not o(1). This is in fact weaker for the derivative than the previously established pointwise bound O(X^(3/2)*(log X)^C); its value is the new actual cross-family decorrelation, not an improved derivative upper bound. It gives no lower bound for the signed mean and no uniform integrability of conditional errors. The model subtraction has not been estimated at the necessary absolute scale. Neither the Goldfeld mean-rank claim for all squarefree twists nor nonvanishing estimates for a much denser family can simply be restricted to the thin set here.

Literature audit: Francesco Naccarato, On elliptic curves with prescribed analytic rank at least 2, arXiv:2611.21447, abstract https://arxiv.org/abs/2611.21447 (16 Nov 2026), states a GRH-conditional rank 2 or 4 result for the whole twist family, not rank 2 in our prescribed prime family. The recent preprint The mean analytic rank of quadratic twists of elliptic curves (6 Oct 2026), abstract in the openai/math public repository, claims mean rank 1/2 in the full signed squarefree counting convention; even assuming that result, a density-one assertion gives no conclusion about this thin family. These are abstract-level checks, not independent reviews of the papers' proofs. No applicable theorem closing our missing moment estimate was identified in this targeted search.

## 8. Handoff and verification

- New symbolic results: elementary exceptional-pair count; three-stage factored-modulus decorrelation at H comparable to X^2; actual averaged Gaussian-norm character mean-square power saving for the full prime progression and every fixed admissible positive-mass local prescription (using the previous prime-count input for the size of those sets).
- Independent exact finite checks: 140625 triples of shift differences (enumerated as ordered index pairs at three stages) at nine primes, including 43424 collision-free triples; 6188 single-variable residue multiplicity bounds; 6321 character product and split-coordinate identities. PASS. Standalone script bsd/genus-three-cross-twist-check.mjs included. These checks cover combinatorial and local algebra identities only; the symbolic differencing and standard Weil theorem give the estimates, not the finite tests.
- No repository-wide test suite or formal proof checker was run. No new analytic rank certificate, signed central mean, uniform-integrability estimate, GRH result, full leading-term BSD or general BSD proof.
- Research decision: the long series of local reductions, model identities and pointwise bounds has not reached the necessary absolute-scale signed mean. The new cross-twist estimate is a real cancellation theorem but does not close that gap; it would be misleading to present it as a numerical percentage of a proof. Further work needs a substantially stronger signed correlation, new central nonvanishing machinery, or a reconsideration of the analytic approach. No mathematical priority claim.
