# BSD-STRING-42 — differential rigidity and the finite algebraic height barrier

Base 3f37428c5e69318551441e9e2f47d2d06471c16c. This stage audits the positive height approximants of STRING-41. It gives an explicit coefficient recurrence, exact error valuation for the order-two polynomial, and a quantitative obstruction to replacing the formal correction by a fixed rational or algebraic function. No new global modular-symbol/height identity, no new Sha closure. We deliberately stop the approximation-only route after this structural result.

## 1. Differential equation in the homogeneous coordinate

Let E:y²=x³+A x, A=-1156, omega=dx/(2y), D=d/omega. Use the ordinary CM sigma function of STRING-26/41 with E2=0, so D² log sigma=-x. Here derivatives of logarithms are formal logarithmic derivatives even for a Laurent series with nonzero order; no choice of branch matters. Write t=-x/y, q=1/x², and G_r=(1+Aq)^(2r)(sigma/t)^(-4r) for positive integer r. Its constant term is 1. The curve identity gives t²=1/(x(1+Aq)), so exactly
    x^(2r) G_r(q)=sigma^(-4r).
Direct calculation using Dx=2y, Dy=3x²+A gives
    Dq=-4y/x³,
    (Dq)²=16 x^(-3)(1+Aq),
    D²q=12/x+20A/x³,
    D² log x=2x-2A/x.
Consequently if L=log G_r and primes denote q-derivatives, then
    16q(1+Aq)L''+(12+20Aq)L'=4rA.
In particular the exact formal correction is uniquely determined by the equation and G_r(0)=1, over Q. Put z=-Aq and write ell_r(z)=log G_r(z/(-A)), B_r(z)=ell_r'(z). Then
    16z(1-z)B_r'+(12-20z)B_r=-4r.
For B_r=sum b_n z^n the recurrence is
    b_0=-r/3, b_n=(4n+1)/(4n+3)*b_(n-1), n>=1.
For G_r(z/(-A))=sum a_n z^n, a_0=1 and
    n*a_n=sum_(j=0)^(n-1) b_j*a_(n-1-j).
These identities yield every rational Taylor coefficient, not just the first contact term. Integrality at good ordinary primes is inherited from the canonical sigma theorem and change of variable in STRING-41; it does not follow from treating each recurrence denominator as a unit.

A second interpretation is exact: -3 B_r/r is the moment generating series of the probability density proportional to t^(1/4)*(1-t)^(-1/2) on [0,1], since its n-th moment is (5/4)_n/(7/4)_n, by the beta integral and integration by parts. Thus
    -3 B_r(z)/r = integral_0^1 (1-zt)^(-1) dmu(t)
for |z|<1 over C. Every finite Hankel matrix of the moments is positive definite, by integrating the square of a nonzero real polynomial against the positive density. In particular B_r is not rational: rational generating series have eventually constant-coefficient recurrences and their infinite Hankel matrices have bounded rank (the finite initial irregularity only adds finite rank). This is an elementary alternative proof of nonrationality of the logarithmic derivative. The beta representation is not a representation of L(E,1) or its derivatives; no positivity of an analytic modular-symbol kernel follows from it.

## 2. Stronger nonalgebraicity by the divisor method

In fact G_r is transcendental over the rational function field in q, over any characteristic-zero constant field containing the coefficients. To prove this one can extend constants to an algebraically closed field K and take the function field K(E) embedded in the Laurent field at O. Suppose G_r is algebraic; then f=x^(2r)G_r is a nonzero element of a finite extension L of K(E). Its differential identity is D(Df/f)=4r x. Derivations extend uniquely in characteristic zero and commute with field embeddings over K(E). For N=Norm_(L/K(E))(f) in K(E)^*, logarithmic differentiation of the product of conjugates gives
    D(DN/N)=[L:K(E)]*4r*x.
There is no nonconstant rational function N with this property. Indeed if N has a zero or pole of order e!=0 at a point S!=O, in a local parameter v its logarithmic derivative has leading term e D(v)/v. The invariant derivation never vanishes since omega is nowhere zero. Differentiating gives a pole of order two with leading coefficient -e D(v)(S)^2, whereas x is regular at S. Hence the divisor of N would be supported entirely at O. Its degree is zero, so it is zero; N is constant on the proper curve and cannot satisfy the displayed equation. Contradiction. The same proof applies to a nonzero power of sigma for any equation D² log sigma=-(x+c0) with constant c0; the right hand side still has no poles away from O and is nonconstant.

This is a statement about a fixed algebraic function or finite algebraic cover representing the formal correction, not about arbitrary height functions, point-dependent identities, limits, motivic or derived regulators. It cannot rule out a genuinely new reciprocity law comparing modular symbols with rational points. Classical complex quasi-periodicity already explains why the sigma function is not elliptic; the divisor/norm proof avoids comparing real and p-adic topologies and works formally in characteristic zero. We make no priority claim for the transcendence of classical elliptic functions.

## 3. Quantitative contact obstruction

Use z=-Aq for convenience. Let R=P/Q be a rational approximation with P(0)=Q(0)!=0, deg P=d1, deg Q=d2, and let k be the order of its difference from the exact formal G_r(z/(-A)). The transcendence result ensures k is finite. Put s=d1+d2. Then
    k <= 2s+1.
Indeed b=R'/R=(P'Q-PQ')/(PQ). Form its ODE residual
    W=16z(1-z)b'+(12-20z)b+4r.
Over denominator (PQ)^2 its numerator is a polynomial of degree at most 2s, using the degrees of the logarithmic derivative numerator and its derivative. It is not zero: the linear ODE uniquely determines a formal b with the given constant, and a normalized unit with that logarithmic derivative is exactly G_r, already proved nonrational. If R-G_r starts with a nonzero coefficient a*z^k, then b-B_r starts with k*a*z^(k-1), and W starts with 4k(4k-1)*a*z^(k-1). This coefficient is nonzero in characteristic zero. Since the denominator is a unit at zero, ord W=k-1<=2s. This is a uniform finite-degree bound; it is not asserted sharp. It gives a quantitative reason why a fixed degree cannot give unlimited contact even if its coefficients are allowed to vary. It concerns formal contact, not accidental numerical congruences at a specific point.

## 4. Exact error for the STRING-41 polynomial

The recurrence gives at r=2
    G_2(z/(-A)) = 1-(2/3)z-(1/63)z²-(128/6237)z³+...
The positive polynomial correction of STRING-41 is 1-(2/3)z+z². Its ratio to G_2 is 1+(64/63)z²+O(z³). In the q-coordinate this coefficient is 64 A²/63, a p-adic unit at EVERY good split ordinary p>=5 for E34: 2,17 are excluded, 3 is excluded, 7 is inert. All higher coefficients are integral at these primes by the inherited sigma integrality. Thus for an actual formal point with nonzero q, its Iwasawa logarithm has exact valuation 2v_p(q)=8v_p(t). In the notation of STRING-41 this upgrades the inequality to
    v_p(log_p Z_m/(4m²)-h_Sch(R))=8v_p(t([m]R))-2v_p(m)
whenever 12*N_p divides m and R is nontorsion rational. In particular the error in H0 has valuation one less. If the point has primitive formal log after multiplication by N_p, v_p(t([m]R))=1+v_p(m), and the previous bound 6v_p(m)+8 is attained exactly. This is a statement for infinitely many eligible primes and multiples, not a finite residue extrapolation. It does not show primitivity of every point at every prime.

## 5. Executed tests, literature and handoff

The new standalone JS checker uses exact rational fractions, produces 40 coefficients for six r choices, checks both ODE identities, verifies 102 polynomial/rational contact residuals for degrees through eight, checks positivity of the first ten Hankel determinants, and checks the error coefficient is a unit at all 146 split good primes through 2000. All executed successfully in the connector JS runtime. The finite computations are not proofs of the general contact bound or positivity: those are established in sections 1–3. No new actual point height or modular-symbol calculation; no full repository suite or external referee review.

Sources actually retrieved: Mazur–Stein–Tate, Computation of p-adic heights and log convergence, Documenta Math. extra volume (2006), 585–622, Theorem 1.3 and Algorithm 3.1 indexed text (https://wstein.org/papers/works/works.pdf#page=810 and https://bpb-us-e1.wpmucdn.com/sites/harvard.edu/dist/a/189/files/2023/01/Computation-of-p-Adic-Heights-and-Log-Convergence.pdf#page=12); NIST DLMF §23.2, https://dlmf.nist.gov/23.2, for classical Weierstrass functions and periodicity; Waldschmidt, Elliptic functions and transcendence, 2006 survey indexed excerpt (https://webusers.imj-prg.fr/~michel.waldschmidt/articles/pdf/SurveyTrdceEllipt2006.pdf#page=13). No full PDF opened as a document. The formal norm/divisor argument, explicit recurrence and contact bound are deductions; specialization priority unverified, not an exhaustive novelty audit.

Reproduce node bsd/string-sigma-contact-check.mjs. No proof of q_p=q_infty, rationality of the real BSD quotient, or general BSD. The next genuinely distinct research target is an independent global arithmetic theorem (for example a verified rank-two reciprocity identity), not another finite-degree approximation or a further finite precision match. The classical sigma construction and common rational sequences cannot alone supply it.
