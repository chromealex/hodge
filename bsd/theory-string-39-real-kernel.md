# BSD-STRING-39 — direct archimedean kernel and improved Teichmueller separation

Base 8cb809393c89ad8bf405f0e85bd5689a234f27dd. This stage strengthens theory-rank-two-modular-symbol-reconstruction.md, rather than repeating determination of a newform from its entire p-adic L-function. It gives a direct one-limit formula for the real second Taylor coefficient from the trivial Teichmueller symbol sums, and improves the decay exponent using the degree of the actual cyclotomic polynomial. The implied constants are not numerically evaluated; the finite real diagnostics below are NOT interval certificates. No identity with the real or p-adic Mordell-Weil regulator is proved.

## 1. Improved separation lemma

Let p>=5 be a fixed good ordinary prime, m=p^k, h=m/p, U_m the p-1 Teichmueller roots. Write D=phi(p-1). For u in U_m other than +/-1 and either sign, v=+/-u^(-1) has order d>2 dividing p-1, even after reduction modulo p. If t,n positive integers satisfy t=v*n mod h, then

    h divides Phi_d^hom(t,n), where Phi_d^hom(X,Y)=Y^phi(d) Phi_d(X/Y).

Indeed v is a root of Phi_d modulo h: the factors of X^(p-1)-1 are pairwise coprime modulo p and the unique Hensel lift of the root of the given order is in this factor. Homogenization gives the congruence without dividing by n, also when p divides n. Every complex primitive d-th root has modulus one and is nonreal for d>2, so the positive integer Phi_d^hom(t,n) is nonzero (pair conjugate roots). Its absolute value is at most (t+n)^phi(d) by the root product. Since phi(d)<=phi(p-1) for d|p-1, we obtain

    t+n >= h^(1/D).

In particular for 1<=n<=h^(1/D)/2, every positive t on the exceptional progression is at least h^(1/D)/2. This replaces the earlier bound using t^(p-1)-n^(p-1). D=2,4,16 at p=5,13,61, respectively, instead of 4,12,60. This improvement holds uniformly over the frequencies in the indicated growing range. It is an elementary cyclotomic observation, not a new general theorem on modular forms.

## 2. Uniform Fourier estimate

Keep the notation and exact cusp/Fricke identity of theory-rank-two-modular-symbol-reconstruction.md. Namely f(z)=sum a_t exp(2*pi*i*t*z) is the weight-two rational newform of E, conductor N, F(z)=sum (a_t/t) exp(2*pi*i*t*z), B(r)=Re F(r)/Omega for rational r with the cusp-integral boundary convention and full Neron real period Omega. Write

    S_m(a)=sum_{u in U_m} B(ua/m),
    C_m(n)=1/phi(m) sum_{a units} S_m(a) cos(2*pi*n*a/m).

The exact cusp identity there with y=m^(-3/2), y'=1/(N*sqrt(m)) is used BEFORE applying the Fourier expansions. In the first half, normalized Ramanujan sums are supported on t=+/-n*u^(-1) mod h. For u=+/-1 and n<=h^(1/D)/2, h>2n for all sufficiently large m, so the two main contributions together are (a_n/(n Omega))*exp(-2*pi*n*y). All other positive representatives of these two progressions are bounded below by h/2. For every other u, the smallest positive representative of either progression is bounded below by h^(1/D)/2 by section 1. All subsequent representatives are at least h*j for j>=1. These assertions are uniform for n<=h^(1/D)/2, including n divisible by p.

For any fixed small eta>0 use the standard Hasse/Deligne bound |a_t/t|<=tau(t)t^(-1/2)<=C_eta t^(-1/2+eta). Dropping damping on the exceptional smallest terms bounds their contribution by O(m^((-1/2+eta)/D)). On subsequent representatives, exponential damping bounds the sum by
    O(m^(-1/2+eta) sum_{j>=1} j^(-1/2+eta) exp(-C j/sqrt(m)))
    = O(m^(-1/4+3 eta/2)).
The last estimate follows from the elementary integral of a decreasing exponential-weighted power (take eta<1/2). The Fricke half uses the full Weil bound |S(A,B;m)|<=tau(m)*sqrt(m)*sqrt(gcd(A,B,m)); here A=-n*u^(-1), B=+/-t*N^(-1). The gcd is at most n uniformly. After dividing by phi(m) and summing t with damping exp(-2*pi*t/(N*sqrt(m))), its error is O((k+1)*sqrt(n)*m^(-1/4+eta/2)). The main term damping error is O(n^(1/2+eta)*m^(-3/2)) by 1-exp(-x)<=x. All constants here depend on f,p,eta, not n in the specified range. Therefore for any epsilon>0, decreasing eta if necessary and absorbing k+1 into m^epsilon gives

    C_m(n)=a_n/(n Omega)+O_{f,p,epsilon}((1+n) m^(-delta+epsilon)),
    delta=min(1/4,1/(2 phi(p-1))),

uniformly for 1<=n<=floor(h^(1/D)/2). This yields exponents delta=1/4,1/8,1/32 at 5,13,61. Previous fixed-mode estimate used 1/(2(p-1)). No numerical implied constant or practical precision guarantee is claimed.

Prior art actually consulted: Luo–Ramakrishnan, Determination of modular forms by twists of critical L-values, Invent. Math. 130 (1997) 371–398, Theorem D, HTML transcription https://www.academia.edu/48261352/Determination_of_modular_forms_by_twists_of_critical_L_values (Theorem D and Proposition 5.3 statements retrieved). The theorem already establishes determination by one p-adic branch. For the full Kloosterman estimate see Knightly–Li, Traces of Hecke operators, equation (9.6), indexed excerpt https://umaine.edu/mathematics/wp-content/uploads/sites/70/2018/08/MemoirsKnightlyLi_KTF.pdf#page=117, citing Iwaniec–Kowalski Corollary 11.12. We use the standard bound, not a new exponential sum estimate. No PDF was opened as a document. The cusp identity is inherited from the earlier repository note; the improved separation and uniform cutoff estimates are derived here.

## 3. Direct complex leading coefficient without successive limits

Assume root number +1 and L(E,1)=0, as already established for E34. Put c=2*pi/sqrt(N) and theta(t)=sum a_n exp(-c*n*t). The usual completed Mellin transform Lambda(s)=c^(-s) Gamma(s) L(E,s) and the functional equation give Lambda''(1)=2 integral_1^infty theta(t) (log t)^2 dt. Also L'(1)=0 by the sign and central vanishing, so L''(1)=c Lambda''(1). Define the nonnegative universal weight

    w_n=c*n*integral_1^infty exp(-c*n*t) (log t)^2 dt
       =exp(-c*n) integral_0^infty exp(-x) log(1+x/(c*n))^2 dx.

The bound log(1+x)<=x gives w_n<=2 exp(-c*n)/(c^2*n^2). Absolute convergence justifies termwise integration. It follows that

    L''(E,1)/(2 Omega)=sum_{n>=1} w_n*a_n/(n Omega).

Take H_m=floor((m/p)^(1/D)/2). The uniform estimate in section 2 and sum w_n(1+n)<infty show

    L''(E,1)/(2 Omega)
       = 1/phi(m) sum_{a units} S_m(a) sum_{n=1}^{H_m} w_n cos(2*pi*n*a/m)
         + O_{f,p,epsilon}(m^(-delta+epsilon)).

Indeed the omitted true coefficient tail is exponentially small in H_m by the divisor bound. This is a direct single-limit formula for the actual complex Taylor coefficient, not a formula for the first nonzero coefficient at an arbitrary analytic rank. In the known rank-two case it is the leading coefficient divided by Omega. Only the trivial Teichmueller sums are needed; section 4 of the earlier reconstruction note explains how to recover their exact integers from compatible p-adic measure residues with sufficient precision. For E34 use the raw sums divided by 16 and c=pi/68. The real BSD quotient is the displayed limit divided by the positive real regulator. The p-adic quotient is the trace limit of STRING-38 divided by its own Euler/height factors. These are two explicit functionals of the same symbol system, but the weights are different, and no arithmetic identity identifies their normalized limits.

## 4. Replay and scope

The exact JS support checker constructs Phi_d by exact monic polynomial division, lifts roots via Hensel, and verifies positivity, divisibility, root-product bound and the separation threshold for p=5,13,61, exponents 3,5,8,12,20 and n=1..20. Executed 7000 support checks, including 2950 checks within the cutoff. It also recomputes the integer modular symbols at p=5 for k=2..6 from the inherited exact 48-entry Manin vector, computes the direct kernel sums with a floating Simpson quadrature, and prints approximations 5.33655, 0.11764, 6.51323, 8.48444, 6.79544. These fluctuate substantially; no interval precision, nonvanishing certificate or useful finite-level numerical bound is asserted. The exact support tests are not proof of the analytic estimate; sections 1–3 give the proof. No independent rederivation of the modular symbol vector, no full suite or expert review. Novelty of the specialized cutoff/estimate unverified; determination by twists and Mellin inversion are established. Reproduce node bsd/string-real-kernel-check.mjs. No new Sha closure, no rationality or q_p=q_infty theorem, no BSD proof. The remaining substantive problem is a rank-sensitive comparison with the actual height regulator; another recovery of L itself is not that comparison.
