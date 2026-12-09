# BSD — uniform positive-kernel obstruction for rank-neutral multiquadratic base change

Continuation of theory-rank-two-neutral-multiquadratic-defect.md at 1b92eaa4. We test the proposed strategy of making a fixed hypothetical rank defect disappear by applying an analytic upper bound over fields of increasing degree. We prove an optimal lower bound on the central-axis mass of strip-positive holomorphic test functions, a stronger zero-sum obstruction for tests positive on a fixed wider strip, and an exact positivity obstruction to combinations of intermediate-field estimates. These statements do not prove BSD. They exclude particular attempts to obtain a better unconditional analytic-rank bound by neutral base change.

## 1. Setup and references

Fix E=E_D with D positive squarefree and positive root number, and take the rank-neutral multiquadratic tower F_n of the preceding note. Put m=2^n, d_J=product_(j in J) d_j, with d_empty=1, and L_J(s)=L(E_(D d_J),s). The supports of the d_j are disjoint, prime to 2D and each other; d_j=1 mod 8. The previous existence result supplies L_J(1)!=0 for nonempty J, and the base order r_an and every primary Selmer corank remain unchanged. The proof below needs only this exact analytic factorization and rank neutrality, not any rank-two comparison. Let N be the conductor of E_D. The standard congruent-number conductor formula gives N_J=N*d_J^2, since the twisting scalar is squarefree, prime to 2D, and locally a square at 2. Thus the product completed L-function in weight-two normalization has degree 2m and conductor
    C_n=prod_J N_J = N^m * prod_(j=1)^n d_j^m,
    log(C_n)/m=log N+sum_(j=1)^n log d_j -> infinity.
The product formula follows by counting the m/2 subsets containing any fixed j. Equivalently C_n=N^m disc(F_n)^2. We use completed functions, whose zeros are counted with multiplicity; each factor is entire and has nontrivial zeros in |Re(s-1)|<=1/2. All assertions below refer to the product of those completed functions, so no ambiguity about a field gamma factor or omitted bad Euler factor occurs.

Sources actually consulted in this turn:
- S. Omar, On small zeros of automorphic L-functions, C. R. Acad. Sci. Paris Ser. I 352 (2014), 551–556, DOI 10.1016/j.crma.2014.06.004, https://www.numdam.org/item/10.1016/j.crma.2014.06.004.pdf, Lemma 1 and Theorem 2.1 (PDF zero-based page 2 visually inspected). The explicit formula is unconditional for its stated tests; the subsequent small-zero conclusions assume GRH and are NOT imported here. We use the ordinary conductor term of the formula.
- H. Iwaniec and E. Kowalski, Analytic Number Theory (AMS, 2004), Theorem 5.8 and the holomorphic specialization Theorem 5.38. The theorem statements were checked in retrieved text at https://www.scribd.com/document/807332382/Colloquium-Publications-53-Henryk-Iwaniec-Emmanuel-Kowalski-Analytic-Number-Theory-American-Mathematical-Society-2004 and the uniform-error description in J. Lagarias, Li Coefficients for Automorphic L-Functions, section 2 (retrieved text). We use the classical uniform zero-count estimate with fixed weight two and degree two, not a result on low-lying zeros on the critical line. No full independent proof audit of these sources.
- The strip-harmonic estimate below is proved directly from the disk Poisson formula. No originality or priority claim.

## 2. Exact mass lower bound for a strip-positive kernel

Let a>0, S_a={z in C: |Re z|<a}, and let H be holomorphic on S_a with H(0)=1 and u(z)=Re H(z)>=0 there. Positivity at 0 and the harmonic minimum principle imply u>0. We prove
    integral_R u(it) dt >= 2a.
The integral is allowed to be infinite. In particular for the centered critical strip of an elliptic L-function, a=1/2, its mass is at least 1.

First, the simpler Harnack bound comes from the conformal map
    w=tan(pi*z/(4a)): S_a -> unit disk.
It maps 0 to 0 and it to i*tanh(pi*t/(4a)). The disk Harnack inequality gives
    u(it) >= (1-|w|)/(1+|w|) = exp(-pi*|t|/(2a)).
Integrating gives 4a/pi (in particular 2/pi at a=1/2). This already forbids concentrating arbitrary strip-positive tests into intervals of arbitrarily small integral mass.

For the sharp estimate use the positive harmonic function v(w)=u(z(w)) on the disk, with v(0)=1. There is a probability measure mu on the unit circle with
    v(w)=integral P(w,theta) dmu(theta),
    P(w,theta)=(1-|w|^2)/|exp(i theta)-w|^2.
For completeness, apply the disk Poisson formula to v on circles of radius R<1; the boundary measures v(R exp(i theta)) dtheta/(2pi) have mass 1 by the mean-value property. A weakly convergent subsequence as R->1 gives mu; for fixed w the Poisson kernels with w/R converge uniformly to the displayed kernel. This proves the required representation.

On the central axis put r=tanh(pi*t/(4a)), so dt=(4a/pi) dr/(1-r^2). Tonelli applies to the nonnegative Poisson kernel. For a fixed theta its axis integral is
    (4a/pi) integral_(-1)^1 dr/(1-2r*sin(theta)+r^2).
Pair r and -r in the integral. The mean of their integrands is
    (1+r^2)/((1+r^2)^2-4r^2*sin(theta)^2) >= 1/(1+r^2).
Thus the integral is at least (4a/pi)*(pi/2)=2a, independently of theta, including theta for which it diverges. Integrating with the probability measure proves the claim.

The bound is attained in this class by
    H_a(z)=sec(pi*z/(2a)).
It is holomorphic on the open strip, has H_a(0)=1, and Re H_a(z)>0 there: cos(pi*z/(2a)) has positive real part for |Re z|<a, and the reciprocal preserves this property. On the imaginary axis it is sech(pi*t/(2a)), whose integral is 2a (also follows from the preceding formula with boundary measure supported at theta=0 and pi). This establishes sharpness, not merely a bound on a particular rational kernel. At a=1/2 the extremizer has poles on the boundary and need not be an admissible explicit-formula test. For a>1/2 it is analytic past the closed critical strip and decays exponentially on vertical lines inside it. In particular a->1/2 from above makes its mass tend to 1. We do not assume every holomorphic positive kernel automatically meets all technical explicit-formula hypotheses.

For tests satisfying the usual Weil explicit-formula hypotheses and Fourier/Laplace convention
    H(z)=integral_R f(x) exp(z*x) dx,
Fourier inversion yields Re f(0)=(1/(2pi)) integral_R Re H(it) dt. The conductor contribution to the real zero sum is Re f(0)*log(C_n); hence for any admissible strip-positive H with H(0)=1 it is at least
    (a/pi)*log(C_n).
This applies even when H is selected separately for every level n. The result is a bound on the conductor term, NOT by itself a lower bound on the full explicit formula: the prime and gamma terms can have signs and can cancel the conductor term. A claim that the full formula diverges must use additional input, as in the next section.

## 3. Uniform zero-sum obstruction for fixed wider-strip positivity

Fix a>1/2 once and for all, and allow H_n to be an arbitrary level-dependent holomorphic function on S_a satisfying H_n(0)=1, Re H_n>=0 there. Assume its sum over zeros is finite if it is to be used as an upper bound (if the nonnegative sum diverges, it is no useful upper bound). Let
    B_n(H_n)=sum_{J} sum_{rho zero of completed L_J} Re H_n(rho-1),
counted with multiplicities. This is nonnegative, and contains the central order r_an with weight 1. The preceding rank-neutral factorization makes the other central contributions zero. We prove that the *actual upper-bound expression*, rather than just its conductor term, grows without bound uniformly over all such H_n:
    B_n(H_n) >= c_a log(C_n)   for all sufficiently large n,
with c_a>0 independent of n and H_n. In particular B_n(H_n)/m tends to infinity uniformly.

Use the uniform Riemann–von Mangoldt estimate for primitive weight-two cusp forms (Iwaniec–Kowalski 5.8, 5.38 in unitary normalization), with the shift s->s-1/2 back to the elliptic normalization. For T>=2 it gives
    Z_J(T) = (T/pi) log(N_J*(T/(2*pi*e))^2) + O(log(N_J*(T+3)^2)),
where Z_J(T) counts nontrivial zeros with |Im rho|<T, and the implied constant can be chosen uniformly for these fixed-weight degree-two forms. We only need the coefficient T/pi of log N_J and the O(log N_J) uniform error at a fixed T. Including or excluding the boundary heights changes the error by O(log(N_J*(T+3)^2)); choose the strict inequality as in the cited theorem. Summing this formula over the m factors gives, for fixed T,
    sum_J Z_J(T) >= (T/pi-C)*log(C_n)-C_T*m
for some absolute C and a constant C_T depending only on T. Choose a sufficiently large FIXED T so T/pi-C>0. Since log(C_n)/m->infinity, for all sufficiently large n the right-hand side is at least c_T*log(C_n) with c_T>0. No GRH or zero-density result on the critical line is used; all counted zeros are inside the closed critical strip.

The compact rectangle |Re z|<=1/2, |Im z|<=T lies strictly inside S_a because a>1/2. The conformal map w=tan(pi*z/(4a)) has max modulus r_(a,T)<1 on it. By Harnack, for EVERY kernel H_n and EVERY z in that rectangle,
    Re H_n(z) >= (1-r_(a,T))/(1+r_(a,T)) = h_(a,T)>0.
Every zero counted above therefore has weight at least h_(a,T). All other zero contributions are nonnegative. This proves B_n(H_n)>=h_(a,T)*c_T log(C_n), as claimed. Constants may become very small as a approaches 1/2 or T grows, but they are fixed and strictly positive in this theorem.

The distinction between the conclusions in Sections 2 and 3 is deliberate. Section 2 applies to the open critical strip itself and to shrinking positivity margins. Section 3 requires a fixed a>1/2: without it, zeros approaching the strip edges need not have a uniform Harnack lower bound. We have NOT proved an analogous full zero-sum obstruction for arbitrary sequences of shrinking margins, tests positive only at actual zeros, non-harmonic test weights, or GRH-based narrow kernels. Nor do we claim that the fixed-wide-strip obstruction by itself disproves every explicit-formula approach to BSD. It rigorously excludes the suggested strategy within this class, even when the kernel is optimized anew on each field.

## 4. Positive combinations of intermediate-field bounds cannot improve the base bound

This is a separate elementary obstruction that does not require the growth estimate. For a finite level F_n with G=Gal(F_n/Q) and any subgroup H<=G, write F_n^H for its fixed field. Artin factorization of the completed functions gives
    Z(H,K)=sum_{chi in Ghat, chi|_H=1} Z_chi(K),
where K is any *single common* strip-positive kernel for which the sums converge, and Z_chi(K) is the corresponding real weighted zero sum for the completed twisted L-function. The conductor and gamma factors match under completed Artin factorization (or define the left by the completed product). In this neutral tower the central orders of every nontrivial twist are zero.

Allow any finite real linear combination of intermediate-field expressions with coefficients a_H. Collecting characters gives
    sum_H a_H Z(H,K)=sum_chi b_chi Z_chi(K),
    b_chi=sum_{H: chi|_H=1} a_H.
If b_triv=1 and every b_chi>=0, then the combined expression is at least Z_triv(K), the same kernel bound for the original curve. This remains true even if some a_H are negative; it is positivity on the character factors that matters. Thus no such positive combination can improve the direct bound for that common kernel. Taking an infimum over a class of common kernels also cannot give a better optimal bound than the infimum of the base expressions over the same class. If each field is assigned a different kernel, this particular comparison no longer follows, and we do not claim it.

One can exactly eliminate every companion contribution by taking b_triv=1, all other b_chi=0 (for example just take the base field; or subtract all companion completed factors from the full product). But that gives the original L-function and its original zeros, not a new order-sensitive estimate. Negative residual weights can reduce the expression but then nonnegativity of the uncounted zero contributions no longer follows by the same reasoning. New information about actual companion zeros or signed prime cancellation is necessary. Formal central-order neutrality is not that information.

## 5. Research decision and handoff

The preceding stage constructed fields where the hypothetical defect remains constant. This stage proves that increasing the field degree does not reduce a rank upper bound obtained from any strip-positive holomorphic kernel on a fixed wider strip; the upper-bound expression grows at least proportionally to log C_n even after arbitrary level-by-level optimization in that class. The sharp mass bound also quantifies the unavoidable conductor coefficient for the entire strip-positive class. These are restrictions on analytic proof methods, not a rank-defect equality, a proof of complex rank two, or a no-go theorem for all analytic methods.

- Derived the Harnack estimate, optimal mass bound with extremizer, uniform weighted zero-count obstruction and the positive intermediate-field combination identity.
- Consulted the actual explicit-formula PDF page and the zero-count theorem statements cited above. No new numerical experiments, no construction of individual auxiliary fields, no evaluation of their L-functions, no full repository suite, CAS or formal proof audit.
- Remaining: proving a rank-sensitive comparison at the base, or an independent analytic upper bound using arithmetic input, remains open. Signed cancellations, genuinely shrinking positivity margins with suitable zero control, and other methods are not excluded by our theorem. Do not equate ruling out this base-change strategy with solving BSD. No originality claim.
