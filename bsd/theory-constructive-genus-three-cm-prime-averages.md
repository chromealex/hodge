# BSD — explicit third CM factor and iterated prime averages in the exact-rank-two family

Follow-up to theory-constructive-genus-three-analytic-rank.md at a8e7a199. This stage computes an exact elliptic quotient, local character distributions, and an iterated asymptotic for truncated logarithmic derivatives. It does NOT prove central second-derivative nonvanishing, even infinitely often. The family averages use the Achenjang–Woo preprint's prime-value theorem and its stated convex-region extension as in the previous exact-rank note; neither is independently established here.

## 1. The third quotient, explicitly

Let F(t)=t(t^2-1)(9t^2-1)(3t^2+1), C:y^2=F(t), and E:y^2=x^3-x. Retain the two independent elliptic maps pi1 and pi2 in theory-constructive-genus-three-one-quadratic.md. The order-three automorphism r has base map -(t+1)/(3t-1), with square (t-1)/(3t+1), and sends y to 16y/(3t-1)^4.

Set
    u=t+r(t)+r^2(t)=9t(t^2-1)/(9t^2-1),
    v=y/(3t^2+1)^2.
Both are r-invariant: for v use 3r(t)^2+1=4(3t^2+1)/(3t-1)^2. Direct multiplication gives
    u^2+3=3(3t^2+1)^3/(9t^2-1)^2,
    v^2=u/(3(u^2+3)).
Therefore
    X=3u, Y=9v(u^2+3)
satisfy Y^2=X^3+27X. This defines a map pi3 to E':Y^2=X^3+27X, extending by properness. The rational function u has degree three, so the extension Q(C)/Q(u) has degree six, and Q(u,v)/Q(u) has degree two. Hence pi3 is the degree-three quotient by <r>.

The pullbacks of the invariant elliptic differentials are respectively
    (3t^2-1)dt/y,
    -(3t^2-6t-1)dt/(2y),
    (3t^2+1)dt/(2y).
For the last formula differentiate u, obtaining u'=9(3t^2+1)^2/(9t^2-1)^2 and substitute Y=27y(3t^2+1)/(9t^2-1)^2. These three differentials are independent over Q, as the first and third span the even polynomials of degree <=2 and the second has nonzero t coefficient. Thus the product homomorphism of Jacobians is an isogeny over Q:
    Jac(C) ~ E x E x E'.
Both elliptic curves have CM by Z[i] geometrically; they are not Q-isogenous, since their good reduction traces at 5 are respectively -2 and 4. In particular at every p>=5, all curves have good reduction (the branch factors are distinct mod p, including infinity), and
    A_C(p)=2a(p)+b(p),
where A_C(p)=p+1-#C(F_p), a(p)=p+1-#E(F_p), b(p)=p+1-#E'(F_p). This is an exact trace identity by rational isogeny invariance, not a statistical claim.

The usual CM Hecke character of E over Q(i) takes each ideal prime to 2 to its unique primary Gaussian generator, congruent to 1 mod (1+i)^3. For p=1 mod 4, write p=A^2+B^2 with A odd, B even, A+B=1 mod 4; then a(p)=2A. For p=3 mod 4, a(p)=0. These statements follow from CM Frobenius (the choice of unit is fixed by rational (1+i)^3-torsion over Q(i), consisting of E[2] and the four halves of (0,0) at x=+/-i, y=+/-(1-/+i)). For E_D with D positive squarefree, at p not dividing 2D the trace is (D/p)*a(p) by quadratic twisting; its Hecke character is correspondingly twisted by the quadratic norm character. References for CM character conventions: Cohen et al., Computing with Hecke Grössencharacters, section 4.1, https://www.numdam.org/item/PMB_2011____119_0.pdf ; Rubin–Silverberg, Point counting on CM elliptic curves, Proposition 4.1, https://www.math.uci.edu/~asilverb/bibliography/RSCM.pdf (retrieved source snippets, not a new verification of their proofs). No new CM theory is assumed.

## 2. Local character distribution on admissible prime tuples

Use a=47 mod 840, n=11 mod 840, m=210a>n>0, with the seven distinct prime candidates of the exact-rank note. Write D=mn(m-n)(m+n)(3m-n)(3m+n)(3m^2+n^2), Q=3m^2+n^2. For the averaging statement take a fixed compact scaled rectangle with m in [sqrt(X)/4,sqrt(X)/3], n in [sqrt(X)/16,sqrt(X)/12]. It lies in 0<n<m, Q<=X, has area a positive constant times X, and all linear candidates have size comparable to sqrt(X) and Q to X. Only tuples with the seven required distinct primes are retained; all have exact algebraic rank two by the earlier note. Average over tuples, not over distinct D, since no multiplicity-one assertion is made.

For any prime p>=11 the substitution (a,n)->(m,n) is invertible mod p, and the prescribed original progression is also invertible mod p. The seven forms must be nonzero at p except for tuples in which a candidate equals p; for fixed p these disappear in the chosen scaled rectangle for large X. Let
    r_p=7+(-3/p),  d_p=p+1-r_p.
There are exactly r_p forbidden projective directions: six rational branch lines and zero or two roots of the norm form. They are distinct in characteristic p>=11. Each of the remaining d_p directions has p-1 nonzero vectors. The value (D/p) is constant on each such direction because D is homogeneous of degree eight, and every such direction has n!=0. At its affine slope t=m/n,
    (D/p)=(F(t)/p).
Since the missing point at infinity is a branch point with symbol zero, the character sum over P^1 is
    sum_t (F(t)/p) = -A_C(p).
Consequently the exact numbers of allowed directions with symbols +/-1 are
    d_p^+=(d_p-A_C(p))/2, d_p^-=(d_p+A_C(p))/2.

Under the prime-value asymptotic these directions give the limiting frequencies among prime tuples, not merely among all lattice points. Indeed impose a fixed residue pair mod p at which all candidates are units, by substituting the two separate affine progressions into the variables of the theorem. The six linear directions remain pairwise independent, and the norm still has the required two separate affine inputs. For q!=p the substitution is bijective modulo q, leaving the normalized local factors unchanged. At p the seven forms are constant units, so the singular factor becomes (1-1/p)^(-7) rather than ((p-1)d_p/p^2)(1-1/p)^(-7). The area scales by 1/p^2. Thus each allowed residue pair receives 1/((p-1)d_p) of the original main term. For a finite set of primes the same argument with their product gives the product of these frequencies by CRT. The proper-prime-power and coincidence deletions are lower-order by the preceding note. On the compact rectangle the six von Mangoldt weights are uniformly ((1/2)log X)^6*(1+O(1/log X)) at prime tuples; hence weighted and unweighted limiting proportions agree.

Analytic input: Achenjang–Woo, arXiv:2611.16062v1, https://arxiv.org/html/2611.16062v1, Theorem A equations (1.4)–(1.6), stated convex-region generalization around (9.16)–(9.18) and the concluding paragraph in section 13.2, checked directly in HTML. As previously disclosed, the displayed Theorem A is for a full ellipse; the region extension is stated by the authors and used in their applications. The present average uses its corresponding asymptotic on the rectangle and fixed congruences. No uniformity for a modulus increasing with X is asserted. The exact finite-field identities in this section do not require the prime-value theorem.

It follows for every fixed p>=11 that the limiting expected trace of E_D is
    lim_(X->infty) mean a_D(p)
      = -a(p)*(2a(p)+b(p))/(p+1-r_p).
For every finite set the twist character signs have independent limiting distributions (their means may be nonzero). For instance p=13 has d_p=6, A_C(p)=6, so the character is always -1 on allowed tuples; p=29 has d_p=24, A_C(p)=-24, so it is always +1. At all p>=53, d_p>=p-7>6sqrt(p)>=|A_C(p)| by the Weil bound for genus three (the strict inequality holds at 53 and increases thereafter). Thus both signs are locally available at every such prime. The fixed-modulus theorem then also gives infinitely many actual tuples with any prescribed finite pattern of signs at primes >=53, not an assertion about growing patterns. Each fixed D has only finitely many tuples. This is a genuine consequence for the exact-rank progression, subject to the same analytic input.

## 3. Iterated prime mean and prime-square correction

Write lambda(p)=a(p)/sqrt(p), mu(p)=b(p)/sqrt(p). Since E and E' correspond to distinct weight-two primitive modular forms, the classical Rankin–Selberg prime number theorem gives
    sum_(p<=Z) lambda(p)^2 log p = Z+o(Z),
    sum_(p<=Z) lambda(p) mu(p) log p = o(Z).
These are the diagonal and off-diagonal cases, respectively; the prime-power terms can be removed using the weight-two Ramanujan bound. See the prime coefficient estimates (13)–(14) in Selberg's orthonormality conjecture and joint universality of L-functions, https://link.springer.com/article/10.1007/s00209-016-1754-2 (retrieved text), or Liu–Ye on Rankin–Selberg prime number theorems. Partial summation yields the corresponding sums weighted by log(p)/p equal to log Z+o(log Z) and o(log Z). No uniformity over E_D is used here, because both E,E' are fixed.

Apply section 2 at finitely many primes first. Since d_p=p+O(1), the Hasse bounds make the difference between 1/d_p and 1/p contribute an absolutely convergent O(1). Therefore
    lim_(X->infty) mean_X sum_(11<=p<=Z) a_D(p) log(p)/p
       = -sum_(11<=p<=Z) (2lambda(p)^2+lambda(p)mu(p))*log(p)/d_p
       = -2 log Z+o(log Z) as Z->infty.
The coefficient 2 is a consequence of the two E factors of the Jacobian, not an assumption of BSD.

A second exact iterated asymptotic includes prime squares. At good p write alpha_D(p),beta_D(p) for the unnormalized local roots of X^2-a_D(p)X+p. Define the finite truncated logarithmic derivative
    T_D(Z)=-sum_(11<=p, p^k<=Z) (alpha_D(p)^k+beta_D(p)^k) log(p)/p^k,
with summands zero at additive bad primes. At fixed p the eventual prime tuples have good reduction. Their even powers equal the base even powers because quadratic twisting multiplies both roots by a sign. In particular
    alpha_D(p)^2+beta_D(p)^2 = a(p)^2-2p.
The k=2 part of the mean is consequently
    -sum_(11<=p<=sqrt(Z)) (lambda(p)^2-2)*log(p)/p
      = (1/2)log Z+o(log Z)
by the diagonal estimate and the prime number theorem. The absolute contribution of all k>=3 is uniformly bounded in D,Z, since |alpha_D|=|beta_D|=sqrt(p) and sum_p log(p)*p^(-3/2)/(1-p^(-1/2)) converges. Thus
    lim_(Z->infty) [lim_(X->infty) mean_X T_D(Z)]/log Z = 5/2.
This is a theorem for the iterated limits of a finite Euler sum, subject to the same prime-value asymptotic. The additional 1/2 is a prime-square term, not a fractional analytic rank.

## 4. Why this does not prove analytic rank two

The logarithmic derivative of the unnormalized L-function has its absolutely convergent Euler expansion only for Re(s)>3/2. At s=1 the finite Euler sums above are not an identity for L'/L(1). At rank >=2 the latter is singular. Furthermore the order of the limits was essential: the family theorem was invoked only with each modulus fixed before X tends to infinity. In the chosen rectangle D is comparable to X^4 and its conductor to X^8. An approximate functional equation or central zero-count estimate involves primes or coefficients growing with the conductor, not a fixed finite set. No estimate controlling that regime has been obtained.

In particular it would be incorrect to subtract 1/2 from the iterated limit and claim analytic rank 2. To prove infinitely many analytic-rank-two members, one possible sufficient result would be a conductor-scale averaged nonvanishing of the completed second derivative, or a zero-count bound forcing some analytic ranks below four. Neither follows from the present fixed-prime limits. The Nov 16 2026 Naccarato preprint https://arxiv.org/abs/2611.21447 gives, under GRH, infinitely many twists with analytic rank 2 or 4, not the prescribed exact rank-two family. The literature search found no result closing the gap here; this is not a comprehensive nonexistence claim.

## 5. Handoff and verification

- Explicit degree-three quotient E':y^2=x^3+27x and independent differential proof of the complete CM decomposition.
- Exact local sign distribution and limiting fixed-prime mean in the prime progression (external prime-value input as specified), arbitrary finite sign prescriptions at primes >=53, iterated normalized truncated logarithmic derivative limit 5/2.
- Finite arithmetic sanity check over all 166 primes from 5 through 1000: verified the quotient coordinate identity at 75,630 nonpole arguments, all trace identities and branch-direction counts, and both signs at all 153 tested primes >=53. PASS. Standalone script included. These checks do not prove any prime-value asymptotic or central nonvanishing.
- No repository-wide test suite or formal proof checker was run. No new analytic rank certificate, no proof of analytic rank two for the eleven-prime progression, no full BSD proof. The essential next requirement is genuine conductor-scale uniform estimates or a different independent central nonvanishing mechanism. No mathematical priority is asserted.
