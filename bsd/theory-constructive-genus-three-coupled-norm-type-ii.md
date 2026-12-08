# BSD — uniform torus spectrum and coupled short linear divisors in norm Type II blocks

Follow-up to theory-constructive-genus-three-eisenstein-type-ii.md at faf5780f. We prove a uniform torus spectral bound, then include actual joint linear-divisibility constraints, primitivity, the original affine progression and smooth product weights in the norm bilinear estimate. This controls a restricted mixed Type I/II block, not all seven prime weights. We explicitly check the remaining range and show that the sixfold symmetry itself cannot cancel the relevant L-function coefficients. No conductor-scale average or BSD proof is claimed.

## 1. Uniform spectral bound at split and nonsplit primes

Use s=sqrt(-3), O=Z[(-1+s)/2], z=n+m*s, Q=N(z), and the homogeneous degree-eight form
    D=mn(m-n)(m+n)(3m-n)(3m+n)Q.
For p>=11 let T_p=(F_p[s]/(s^2+3))^*/F_p^*, of order t=p-(-3/p). Put g(z)=(D/p) on T_p and mu=(sum_T g)/t, G=g-mu. The preceding note established the split-prime bound for every multiplicative Fourier coefficient of g by Jacobi sums. We give one uniform argument that also applies to the nonsplit torus.

View the algebraic torus over F_p as P^1 minus the two geometric norm-zero directions. Remove the six rational linear branch directions as well, obtaining a smooth geometrically connected open curve U with eight geometric punctures. In the affine slope coordinate x=m/n, g is the trace function of the quadratic Kummer sheaf attached to
    F(x)=x(x^2-1)(9x^2-1)(3x^2+1).
This function is nonzero on U; its divisor has odd multiplicity at all eight removed points, including infinity (pole of order seven). Its rank-one sheaf has finite monodromy of order two, is pure of weight zero and is tamely ramified.

For any character rho of T_p, use the rank-one Lang character sheaf on the algebraic torus, choosing the inverse character if the Frobenius convention requires it, so that its trace function is rho. The Lang torsor is finite etale with kernel T_p; over an algebraic closure, after identifying the one-dimensional torus with G_m, its map is x->x^(p-1) or x->x^(-p-1). Its degree is prime to p. Thus the sheaf is tame at the two boundary points and lisse everywhere on the torus, in particular at all six linear branch directions. Its Frobenius eigenvalues have finite order, hence weight zero. Tensor it on U with the quadratic Kummer sheaf. The resulting sheaf is geometrically nontrivial because its inertia character at a linear branch direction remains nontrivial quadratic, where the torus character sheaf is unramified. It is rank one, tame at all eight punctures, and pure of weight zero.

The compactly supported H^0 vanishes on the nonproper connected curve, and H^2 vanishes by duality and geometric nontriviality. Grothendieck–Ogg–Shafarevich gives Euler characteristic 2-8=-6, so dim H_c^1=6. The trace formula and Deligne's weight bound give
    |sum_(z in T_p) rho(z) g(z)| <= 6 sqrt(p).
The six removed rational points have g=0, so no additional endpoint term appears; the norm-zero directions were never in T_p. This uses the Riemann hypothesis over finite fields, not GRH for number-field L-functions.

References checked in web search text: B. C. Ngo, Perverse sheaves and fundamental lemmas, section 1.2, https://www.math.uchicago.edu/~ngo/PCMI.pdf#page=4 (Lang trace construction); convolution-equidistribution notes, section on the Lang torsor, https://people.math.ethz.ch/~kowalski/convolution-equidistribution.pdf#page=32 (general tori); P. Michel, AWS notes, Theorem 4.2, https://swc-math.github.io/aws/2016/2016MichelNotes.pdf#page=10 (GOS and Kummer sheaves); C. Ji, Deligne's equidistribution theorem, section 3.2, https://www.math.columbia.edu/~calebji/Deligne-equidistribution.pdf#page=4 (trace and weight theorems). These are standard external theorems; no new proof of them is claimed.

Subtracting mu kills the trivial Fourier coefficient and leaves every other coefficient unchanged. Plancherel on the finite cyclic group therefore proves, for arbitrary complex separated coefficients,
    |sum_(u,v in T_p) A(u)B(v)G(uv)| <= 6 sqrt(p) ||A||_2 ||B||_2
for EVERY p>=11, including inert p. This replaces the weaker inert-prime estimate of the preceding note.

## 2. Why sixfold orbit cancellation cannot help the first-prime term

The previous algebraic identity D((3+s)z)=-12^4 D(z) gives g(hz)=(-1/p)g(z) for the generator h of the six-element branch subgroup. The trace a(p) of E_1:y^2=x^3-x vanishes for p=3 mod 4 by CM (also directly by pairing x with -x in the point count). Hence
    a(p) g(hz)=a(p)g(z)
at every p>=11. Averaging the relevant coefficient over the six-element subgroup does nothing, even with arbitrary coupled weights. At primes where the orbit sign alternates, the L-function coefficient was already zero. Over Q multiplication by 3+s changes the parameter by a negative square, and E_D=E_(-D); thus its rational transformation also cannot create opposite L-function coefficients. This is a precise obstruction to the suggested symmetry cancellation, not to all uses of symmetry in spectral estimates.

## 3. Joint divisibility constraints become low-cost characters

Retain the original progression a=47 mod 840, m=210a, n=11 mod 840 and the scaled rectangle m in [sqrt(X)/4,sqrt(X)/3], n in [sqrt(X)/16,sqrt(X)/12]. For primitive integer pairs (m,n), the previous norm-switching argument identifies a divisor of Q with a unique ideal divisor of (z); take its canonical generator z1 in a fixed half-open unit sector and z2=z/z1. Each factor is primitive in O (its two integral coordinates have gcd one). Take a dyadic block U<=N(z1)<2U, V<=N(z2)<2V, UV comparable to X. Let separated weights A(z1),B(z2) be bounded by X^epsilon. They may include the norm-divisor Mobius weight, the canonical sector, or the logarithm of the complementary norm, absorbing a fixed log into epsilon or retaining it separately.

For fixed squarefree d1,...,d6 impose
    d1|m/210, d2|n, d3|m-n, d4|m+n, d5|3m-n, d6|3m+n.
On the original progression all six candidates are units at 2,3,5,7. Thus only q=lcm(d1,...,d6) coprime to 840 contributes. At a prime r|q distinct linear forms vanish on distinct projective lines. For a primitive product no two can vanish simultaneously, and the norm-zero lines are disjoint from these six lines. Therefore the d_i must be pairwise coprime for a nonempty sum and N(z1),N(z2) must be units mod q. These unit conditions can be imposed separately. Conversely with norm units, the constraint at r is exactly
    [z1][z2]=h_r in T_r,
where h_r is the direction corresponding to the specified linear form. The product of constraints is a point indicator on the product torus T_q=product_(r|q) T_r. Finite-group orthogonality writes it exactly as
    1_([z1][z2]=h_q) = (1/|T_q|) sum_(rho in dual T_q) conj(rho(h_q)) rho([z1])rho([z2]).
The coefficient l1 norm is exactly one, independent of q, with every factor of rho separated between the two variables. This is the reason no extra q factor is lost in estimating a fixed divisor tuple. For q=1 use the trivial group. If p|q the uncentered character g_p on these pairs is identically zero; for a centered spectral estimate below restrict p not dividing q. The primitive-product hypothesis is essential in the equivalence with the six simultaneous divisibility conditions.

The original affine progression can also be handled exactly with bounded cost. In the integral basis (1,omega), omega=(-1+s)/2, write z=c+b omega, so m=b/2 and n=c-b/2. The congruences are precisely
    b=2*210*47 mod 352800, 2c-b=22 mod 1680.
They imply m,n are integers and all original affine conditions. These are conditions on z modulo the fixed ideal 352800 O. Every admissible residue is a unit in the quotient ring because n is a unit and m is zero modulo each of 2,3,5,7. Restrict both factors to units at this modulus, then expand the indicator of the allowed subset on its finite abelian unit group into multiplicative characters of the product. Its normalized Fourier coefficient l1 norm is a constant depending only on the fixed modulus (no X, q or p dependence). It is not asserted to be a small constant. Combining this expansion and the torus indicator gives separated bounded twists of A and B. These are exact finite identities, not a prime-distribution assumption.

## 4. Primitivity and smooth coupled weights can be included

For factors individually primitive in O and of norm prime to 6, their product is primitive iff their principal ideals (z1) and (bar z2) are coprime. Indeed inert rational primes would already violate individual primitivity; ramified primes are excluded by the norm-unit assumption. At a split rational prime each primitive factor is divisible by at most one of the conjugate prime ideals. Their product is divisible by the rational prime iff the two factors choose opposite ideals, precisely the obstruction detected by the stated ideal gcd. For a product with the fixed congruences, rational primitivity of its integer pair (m,n) agrees with primitivity in the basis (1,omega): at odd primes the change of basis is invertible, and the norm is odd at 2. Hence impose the condition by the exact ideal Mobius identity
    1_((z1),(bar z2) coprime)=sum_(d | (z1), d | (bar z2)) mu_O(d).
All divisibility restrictions here are on separate factors, namely z1 in d and z2 in bar d. This also permits imposing primitivity before expanding the q conditions: the point indicator agrees with the original constraints on the primitive set, and the Mobius sum cancels every nonprimitive pair. Norm units at q can be imposed in both expressions since they are necessary on the primitive set.

Let W(z/sqrt(X)) be a fixed smooth nonnegative compactly supported weight in the original rectangle, viewed as a smooth function on C^*. Include the product of six logarithms log(F_i(z)/d_i), where F_1=m/210 and the other five linear forms are as above. On the compact support all six forms are positive and comparable to sqrt(X). For d_i<=X^delta with fixed delta<1/2, in log-polar coordinates of z/sqrt(X) the weight and all its fixed-order derivatives are O((log(2X))^6). Extend by zero off the support, with smoothness ensured by the compact interior support. By Fourier series in the angle and Fourier inversion in log-radius it has the absolutely convergent expansion
    w(z1*z2)=sum_(k in Z) int_R c_k(t) (z1/|z1|)^k (z2/|z2|)^k
                  (|z1|/X^(1/4))^(it) (|z2|/X^(1/4))^(it) dt,
    sum_k int |c_k(t)|dt <<_W (log(2X))^6.
The coefficient estimate follows by integration by parts twice in both coordinates, giving an integrable/summable majorant (1+k^2)^(-1)(1+t^2)^(-1). The factors of the expansion have modulus one. Thus this archimedean coupling has only logarithmic cost, as opposed to a general coupled von Mangoldt product, which is not smooth.

## 5. Mixed Type I/II block bound

Assume p>=11, p not dividing q, and p>4 max(U,V), with UV comparable to X. For the centered G_p on the product, consider the bilinear sum with the separated norm weights, primitive factors and primitive product, all original progression and fixed d_i constraints, and the smooth six-log weight just described. Then
    |B_d(p)| <<_(W,epsilon) X^(2epsilon) sqrt(p UV) (log(2X))^7.
Proof: expand the ideal Mobius sum, finite group characters and smooth Fourier-Mellin integral in sections 3–4. For a fixed ideal d of norm D0 contributing to the Mobius sum, D0<=2 min(U,V). The principal ideal lattice d is a rotation and dilation by sqrt(D0) of O. Thus the number of elements in the first block is O(U/D0+1)=O(U/D0), and similarly O(V/D0) in the second, by elementary planar lattice counting. For p>4 max(U,V), each projective residue has at most two primitive elements per block: equality of projective residues makes the coordinate determinant in the integral basis divisible by p, whereas the norm bound makes its absolute value at most 4U/sqrt(3)<p (or the analogous V bound). The determinant is therefore zero, and two collinear primitive integer vectors differ only by sign. Consequently the l2 norms of the aggregated weights on T_p are at most constants times X^epsilon sqrt(U/D0) and X^epsilon sqrt(V/D0), even after all the separated unit, character, sector and ideal restrictions. The uniform spectral bound of section 1 bounds the contribution by O(X^(2epsilon) sqrt(p UV)/D0). Since the number of ideals of norm <=Y is O(Y) (all principal, use lattice count and six generators), partial summation gives sum_(D0<=2 min(U,V)) 1/D0=O(log(2X)). Combine this with the fixed-modulus constant, unit l1 torus expansion and six-log Fourier-Mellin bound. No averaging over independent prime candidates occurs.

In particular this bound applies with A(z1)=mu(N(z1)) and B(z2)=log N(z2), inserting the latter log explicitly or in X^epsilon, as one norm-divisor block of the exact von Mangoldt convolution. This is not a bound for untruncated von Mangoldt weights of the six linear forms.

Sum over six squarefree divisor tuples with q<=Q0<=X^delta. The nonempty primitive tuples have pairwise coprime divisors, so there are at most 6^omega(q) assignments at each squarefree q. By the elementary sixfold divisor count their total is O(Q0 (1+log Q0)^5). Triangle inequality yields the centered block bound
    O_(W,epsilon)(Q0 X^(2epsilon) sqrt(pX) (log(2X))^12)
for the terms with p not dividing q. For Q0=X^delta, balanced U,V comparable to sqrt(X), there is pointwise power saving relative to X on
    4 max(U,V)<p<=X^(1-2delta-eta)
for fixed eta>0 and sufficiently small epsilon. This is a nonempty growing range when delta<1/4 and eta is small enough. The saving is relative to the ambient scale X, not a lower bound for the signed weight mass. The centered mean is the torus mean mu; additional mass corrections are still required for the conditional prime-tuple mean.

Crucially this does NOT yet give the desired weighted first-prime average even on that interval. Multiplying the absolute block error by |a(p)| log(p)/p, summing to Z and dividing by X gives only O(Q0 X^(2epsilon) Z/sqrt(X) times log powers), since |a(p)|<=2sqrt(p). At balanced-block primes p>>sqrt(X) this is not a vanishing bound. A cancellation between prime frequencies, long linear-divisor analysis, and mass corrections would still be needed. We do not extrapolate a pointwise Type II estimate to the normalized prime sum. The previous explicit-formula requirement through X^(16/3+epsilon) remains far beyond this block estimate.

## 6. Handoff and verification

- New symbolic results: all-prime torus spectral estimate; exact failure of orbit-sign cancellation for nonzero CM coefficients; joint six-linear-divisor torus-character expansion of l1 norm one; fixed affine progression, primitive-product Mobius expansion and smooth multiplicative coupling in a single Type II estimate.
- Verification: exact Eisenstein Euclidean gcd and primitivity equivalence for 79,524 pairs of primitive bounded-coordinate integers of norm coprime to 6; 138,744 projective product pairs across 27 primes from 11 to 127, checking all six linear-direction identities. An initial diagnostic had the labels of the first two projective directions interchanged; corrected to slope 0 for m=0 and infinity for n=0 before the successful run. Also checked 1,704 spectral coefficients using ordinary floating-point DFT as a diagnostic only (maximum observed normalized magnitude 5.469826 rounded up, below 6). The spectral bound itself is proved by the sheaf argument, not the numerical DFT. Reproducible script included.
- No repository-wide test suite or formal proof checker was run. No bound for full long linear-divisor weights, no conductor-scale prime discrepancy, no proof of GRH, no new analytic rank certificate or infinite analytic rank equality. These are analytic tools and precisely limited estimates, not a proof of BSD. No originality claim.
- Next: a separate prime-frequency cancellation mechanism would be necessary even for these restricted blocks; repeating pointwise completions is insufficient for the current one-level criterion. Consider an independent central nonvanishing approach instead of presenting further small-range estimates as a solution.
