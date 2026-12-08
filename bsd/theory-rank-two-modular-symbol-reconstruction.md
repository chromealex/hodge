# BSD — recovering the complex modular form from finite cyclotomic measure residues

Continuation of theory-rank-two-rubin-primitive.md at 8045e68c. Rather than postulate a real realization of a p-adic vector, we ask how much of the complex function is recoverable from the same ordinary cyclotomic measure that supplies the second p-adic coefficient. We give an explicit modular-symbol Fourier reconstruction, including the trivial Teichmueller component and finite precision for rational symbols. This is a reconstruction of the entire function, NOT a proof of equality of its central order with the p-adic order.

## 1. Prior theorem and scope

Luo–Ramakrishnan, Determination of modular forms by twists of critical L-values, Invent. Math. 130 (1997), 371–398, Theorem D, already establishes determination of a normalized modular form by its one-variable p-adic L-function up to a nonzero algebraic scalar. The introduction pp.2–3 was visually checked in the author's PDF https://www.its.caltech.edu/~dinakar/papers/det.pdf (PDF indices 1–2). Its proof uses twisted averages and Kloosterman sums. We make no priority claim for determination, and give the following concrete weight-two modular-symbol implementation of this idea, suited to our finite symbol data. For the Weil estimate use Iwaniec–Kowalski, Analytic Number Theory, Corollary 11.12, https://people.math.ethz.ch/~kowalski/ik-ant-exp-sums.pdf (the displayed bound in the retrieved text). The November 2026 Calonge Fabregat preprint, arXiv:2611.09192, abstract and section 9.3(1), still asks for the specific archimedean formula for Rubin's class. Recovery of a whole modular form is not that formula.

## 2. Additive Fourier reconstruction

Let f=sum_(n>=1) a_n exp(2*pi*i*n*z) be the normalized weight-two newform of E/Q, real coefficients, level N, and let p be an odd good ordinary prime. Put F(z)=sum a_n/n exp(2*pi*i*n*z), B(r)=Re F(r)/Omega for rational r, with the boundary value defined by the convergent cusp integral and Omega the positive full real period. These are rational modular symbols. Write m=p^k, h=m/p, e_m(x)=exp(2*pi*i*x/m).

For a unit a modulo m, choose c with a*N*c=-1 mod m and A=(1+a*N*c)/m. Then eta=[[A,a],[N*c,m]] belongs to Gamma_0(N). At z=a/m+i*y, applying W_N^(-1)*eta^(-1) gives z'=c/m+i/(N*m^2*y). If epsilon_N is the Fricke eigenvalue of f, invariance of the weight-two differential gives the exact identity
    F(a/m)=F(a/m+i*y)-epsilon_N*F(c/m+i/(N*m^2*y)).
Indeed the difference F(z)-epsilon_N*F(W_N^(-1)*eta^(-1)z) is constant, and taking z to the cusp yields the stated value since the transformed cusp is infinity. Both terms on the right are absolutely convergent at positive heights. This avoids an unsupported exchange of the Fourier series with boundary evaluation.

Take y=m^(-3/2), so y'=1/(N*sqrt(m)). For a fixed integer n>=1 define
    A_m(n)=1/phi(m) * sum_(a unit mod m) B(a/m)*e_m(-n*a).
It is real because B(-a/m)=B(a/m). The first term of the identity gives
    1/(2*Omega*phi(m)) * sum_(t>=1) (a_t/t) exp(-2*pi*t*y)
           * (c_m(t-n)+c_m(-t-n)),
where c_m is the Ramanujan sum. For the prime power m its normalized value is 1 on multiples of m, -1/(p-1) on multiples of h but not m, zero otherwise. For h>2n the term t=n contributes a_n/(2*n*Omega)*exp(-2*pi*n*y).

All remaining terms satisfy t=+/-n mod h, so t is at least a constant times m times a positive integer j indexing the progression. Deligne/Hasse and multiplicativity give |a_t/t|<=d(t)/sqrt(t)<<_epsilon t^(-1/2+epsilon), for any fixed epsilon>0. Thus the remainder is bounded by a constant times
    m^(-1/2+epsilon) sum_(j>=1) j^(-1/2+epsilon)*exp(-C*j/sqrt(m))
    << m^(-1/4+3*epsilon/2).
Constants depend on p,n,N,Omega and epsilon, not k. This bound uses a comparison of the sum with the corresponding elementary exponential integral; no cancellation among a_t is assumed.

For the second, Fricke-transformed term, the inner sums are Kloosterman sums S(-n,+/-t*N^(-1);m). Weil's bound gives their absolute values at most d(m)*sqrt(m)*sqrt(gcd(n,t,m)); the gcd is <=n. After dividing by phi(m), the entire contribution is bounded by
    << d(m)*m^(-1/2) sum_(t>=1) t^(-1/2+epsilon)*exp(-2*pi*t/(N*sqrt(m)))
    << (k+1)*m^(-1/4+epsilon/2).
Consequently
    lim_(k->infty) A_(p^k)(n)=a_n/(2*n*Omega).
For every positive epsilon, the error is O_(f,p,n,epsilon)(m^(-1/4+epsilon)) after decreasing the epsilon in the divisor bound to absorb the logarithm. This proof works regardless of central vanishing or analytic rank, and uses no GRH. We do not calculate numerical constants for this asymptotic error.

## 3. Reconstruction from the trivial Teichmueller component alone

Let U_m be the group of the p-1 roots of X^(p-1)=1 modulo m, compatible under reduction, and define the orbit sum S_k(a)=sum_(u in U_m) B((u*a mod m)/m). The important point is that this is a SUM, not an average. Consider
    C_m(n)=1/phi(m) sum_(a unit) S_k(a)*cos(2*pi*n*a/m).
Changing a by each u shows that C_m(n) equals sum_(u in U_m) A_m(n*u^(-1)), with the frequencies interpreted modulo m. The two frequencies for u=+/-1 each contribute the limit a_n/(2*n*Omega). For all other u the corresponding terms tend to zero; the fixed-frequency bound of Section 2 alone would NOT justify this because these frequencies change with k. Here is the uniform argument.

The primal Ramanujan-sum support is t congruent to +/-n*u^(-1) modulo h. Hence t^(p-1)=n^(p-1) mod h. For sufficiently large k the fixed t=n is impossible for u other than +/-1: it would force u=+/-1 mod p after allowing the fixed valuation of n, and the lift of each Teichmueller residue is unique. Any other positive integer t in those progressions satisfies |t^(p-1)-n^(p-1)|>=h. For large h this gives t >> h^(1/(p-1)). Separate the smallest positive representative of each of the two progressions. Its contribution tends to zero, bounded by O(m^((-1/2+epsilon)/(p-1))). All subsequent representatives are bounded below by h*j and give the same O(m^(-1/4+3*epsilon/2)) estimate as before. In the dual Kloosterman estimate gcd(n*u^(-1),t,m)<=gcd(n,m)<=n uniformly, so the earlier dual bound applies unchanged. This proves
    lim_(k->infty) C_(p^k)(n)=a_n/(n*Omega).
For fixed p and any positive epsilon the error is O_(f,p,n,epsilon)(m^(-delta+epsilon)), delta=min(1/4,1/(2*(p-1))). If p=3 there are no other Teichmueller roots and the stronger fixed-frequency error applies. The weaker exponent stated still holds.

In particular the normalized f is recovered by ratios a_n = n*lim C_m(n)/lim C_m(1), since a_1=1. If Omega is already known, no ratio is needed. With N known, the completed Mellin transform then gives the full complex L-function and its derivatives, by the usual exponentially convergent integral with the functional equation. This is an explicit reconstruction from the entire trivial cyclotomic measure, consistent with the earlier determination theorem, not an identity expressing the complex second derivative in terms of just c_2.

## 4. Finite precision on the actual integral symbols

Let Braw be the integer-valued scale used at c7990147, so Braw=16*B for positive even squarefree E_D. Write Sraw for its orbit sums. Let alpha be the ordinary unit root. The full ordinary measure satisfies
    mu(a+p^k Z_p)=alpha^(-k) Braw(a/p^k)
                       -alpha^(-k-1) Braw(a/p^(k-1)).
Projecting to the trivial Teichmueller component adds over U_m. If mu_triv,k denotes the mass of the orbit of a, linearity and compatibility of roots under reduction yield
    Sraw_k(a)=alpha^k*mu_triv,k(a)+alpha^(-1)*Sraw_(k-1)(a mod p^(k-1)).
At k=1 the preceding symbol sum is (p-1)*Braw(0), known from the trivial interpolation value or earlier exact central computation. This recursion needs the whole finite pushforward, not merely its first three moments. All terms are in the same fixed integral normalization. Although the measure values may be p-adic algebraic scalars, the output Sraw_k is an ordinary rational integer, so its real interpretation is canonical.

Moreover exact integers can be recovered from finite precision, not only from infinitely precise p-adic values. For the actual level-32 twist algorithm, each Manin symbol entry in the earlier integral vector has absolute value <=2. The continued fraction path for a reduced rational with denominator <=4D*p^k has at most 2*ceil(log2(4D*p^k))+2 unimodular edges (the Euclidean denominators at least double every two steps). Each primitive character sum has phi(4D) terms, and each orbit has p-1 terms. Thus
    |Sraw_k(a)| <= B_k
      = 2*(p-1)*phi(4D)*(2*ceil(log2(4D*p^k))+2).
If p^r>2*B_k, knowledge of the mass and alpha modulo p^r, and of the previous symbol sum, recovers Sraw_k exactly as the unique signed integer in the interval. The unit-root inverse is a unit, so there is no precision loss. One can choose the same r for every level up to k. This is a rigorous bound on the number of p-adic digits needed for the symbols, not a claim that the number of orbit masses is small; that number grows exponentially with k. The bound is specific to the fixed base symbol normalization and the explicit twist calculation, rather than a universal conductor-independent bound on modular symbols.

## 5. Executed tests and interpretation

Two companion JS checks were executed:
- rank-two-modular-symbol-reconstruction-check.mjs uses the earlier exact level-32 kernel vector and continued fractions for E_34 at p=5, levels k=1..5. It checks 624 exact Hecke trace relations and 3905 simple residue-support bookkeeping identities. The printed cosine averages are floating-point diagnostics, not interval certificates. This test takes the vector from the earlier nullspace proof rather than recomputing it.
- rank-two-projected-symbol-recovery-check.mjs computes the actual orbit sums for the same curve and levels, and constructs finite ordinary masses in the scaled form alpha^(k+1)*mu_triv,k from those symbols. It verifies all 3124 unit-residue signed reconstructions at precision 5^7, including the compatible unit root and Teichmueller orbits. This is a round-trip test of the exact lifting algorithm, NOT an independent acquisition of p-adic L-function values. At k=5 there are 625 orbits, bound B_5=20480, observed maximum |Sraw_5|=240. The printed cosine averages at small k do not prove convergence or nonvanishing; the proof in Sections 2–3 supplies convergence independently.

The main research conclusion is the distinction between an informational bridge and a rank-sensitive theorem. The entire cyclotomic measure retains the normalized complex modular form. The valuation of its second coefficient or its characteristic ideal does not furnish all those finite masses. Our reconstruction has no proof that an order-two p-adic zero forces a complex order-two zero. Even with this method the complex Mellin integral remains a signed expression, and proving its strict nonvanishing for all rank-two curves requires a new argument. There is no new real realization of Rubin's class or common rational determinant in this note.

Handoff: mathematical reconstruction and precision bounds, two executed arithmetic replays, and source scope audit. No full repository suite, no independent CAS, no explicit numerical asymptotic constants, no new complex derivative or p-adic height calculated. No proof of q_p=q_infty, general rank-two converse, or BSD. Next: seek a rank-sensitive bound on the reconstructed complex signed integral, not additional determination results or mere finite tests. 
