# BSD — eliminate the square sector and analytically sum short squarefree kernels

Follow-up to theory-constructive-genus-three-central-model-transfer.md at 30c8c90a. We split the exact central discrepancy into squarefree kernels, eliminate the entire square-index discrepancy uniformly, and evaluate the square-multiplier sum for a growing range of squarefree kernels using a fixed symmetric-square L-function. This is a genuine unconditional reduction of the transfer problem for each available prime tuple. It is not a bound for the remaining character correlations, nor a proof of central nonvanishing or BSD.

## 1. Setting and precise coefficient decomposition

Use the prime-tuple family F_X and rectangle of the previous notes:
    a=47 mod 840, n=11 mod 840, m=210*a,
    sqrt(X)/4 <= m <= sqrt(X)/3,
    sqrt(X)/16 <= n <= sqrt(X)/12.
The seven distinct primes a,n,m-n,m+n,3m-n,3m+n,Q=3m^2+n^2 avoid S={2,3,5,7}. Then D=210*a*n*(m-n)*(m+n)*(3m-n)*(3m+n)*Q is squarefree; all its seven variable prime factors are >=c sqrt(X) for a fixed c>0 once X is large. Its conductor C_D=16D^2 and Y_D=sqrt(C_D)/(2*pi) are as in the preceding note, with Y_D comparable to X^4. All members have algebraic rank two and analytic rank an even integer >=2.

Let c(k) be the arithmetic-normalized coefficient of E_1:y^2=x^3-x with the four fixed primes S deleted, so c(k)=0 when gcd(k,210)>1. Write chi_D(k) for the quadratic twist character on integers coprime to S, extended by zero at primes dividing D. At good primes the twist multiplies the two local roots by the sign chi_D(p). All primes dividing D have additive reduction, so their positive prime-power coefficients vanish. Thus
    a_D(k)=c(k)*chi_D(k)
for k prime to S, and both sides can be set to zero on all other k.

Write k=d*r^2 uniquely with d positive squarefree and r>=1. For squarefree d prime to S put
    m(d)=product_(p|d) m_p, m(1)=1,
    m_p=-(2*a(p)+b(p))/(p-6-(-3/p)),
where a(p),b(p) are the traces of the two fixed CM elliptic curves from the previous notes. The local model has |m_p|<=1. Its coefficients A(k) satisfy A(d*r^2)=c(d*r^2)*m(d), including when d,r share primes. This is the exact prime-power parity rule of the earlier mean Euler-product theorem, not an independence assumption for growing d.

For d prime to S, multiplicativity of the quadratic character gives the exact difference
    a_D(d*r^2)-A(d*r^2)
      = c(d*r^2) * [chi_D(d)-m(d)]
        - c(d*r^2)*chi_D(d)*1_(gcd(r,D)>1).
There is no need to require gcd(d,r)=1. In particular for d=1 the first term vanishes identically; all discrepancy on pure square indices comes from missing Euler factors at the seven variable bad primes. At a prime p=3 mod 4 the CM coefficient a(p)=0 and the odd-indexed prime-power coefficients vanish by the recurrence. Therefore c(d*r^2)=0 whenever d has a prime factor p=3 mod 4. We may restrict d to products of primes p=1 mod 4 outside S, with the empty product permitted. This restriction does not bound the largest remaining d by a smaller power of X.

The exact smoothing error of the preceding note is
    Delta_X=mean_X sum_(k>=1) (a_D(k)-A(k))/k * V(k/Y_D),
    V(y)=(1/2)*integral_y^infty exp(-u)*log^2(u/y) du.
Every sum here is absolutely convergent at finite Y_D by exponential decay. As before the model interpretation as limiting coefficients uses the external Achenjang–Woo fixed-modulus theorem and its stated region extension. Our coefficient identities and pointwise bounds need only the explicit model and existence of a tuple, not that analytic input or GRH.

## 2. Uniform removal of bad square multipliers

We prove an elementary uniform bound stronger than the pure-square claim. For every d and Y>=2 use the Hasse recurrence and divisor bounds
    |c(d*r^2)| <= tau(d*r^2)*sqrt(d)*r
                <= tau(d)*tau_3(r)*sqrt(d)*r,
where tau_3 counts ordered triples with product r. Indeed tau is submultiplicative and tau(r^2)<=tau_3(r), since 2e+1 <= (e+1)(e+2)/2 at each prime power. Also
    V(d*r^2/Y) << (1+log^2 Y) * exp(-r^2/(2Y)).
For d*r^2/Y<=1 use the integral bound V(y)<<1+log^2(1/y), and log(1/y)<=log Y because d,r>=1. The exponential on the right is bounded below by exp(-1/2) in this case. For y>=1 use V(y)<=exp(-y)/y^2 from the preceding note, and d>=1. Hence the displayed estimate is uniform in d,r.

For any prime p and r divisible by p write r=p*t. Then tau_3(p*t)<=3*tau_3(t), and dropping p^2 in the exponential gives
    sum_(p|r) tau_3(r)/r * exp(-r^2/(2Y))
      <= (3/p)*sum_(t>=1) tau_3(t)/t * exp(-t^2/(2Y))
      << (log(2Y))^3/p.
For the last bound, sum first to sqrt(Y) using sum_(t<=T) tau_3(t)/t <= (1+log T)^3, obtained by three separate harmonic sums. Divide the remainder into dyadic intervals starting at sqrt(Y); the exponential decay dominates the resulting logarithmic factors. Combining these bounds and summing over the seven variable primes dividing D yields
    sum_(r>=1, gcd(r,D)>1) |c(d*r^2)|/(d*r^2) * V(d*r^2/Y_D)
      << tau(d)/sqrt(d) * X^(-1/2) * (log(2X))^5.
The terms involving fixed primes in S are zero, so they contribute nothing to this estimate.

For d=1, section 1 now gives the absolute bound for the actual square-index discrepancy of EVERY tuple:
    |sum_(r>=1) (a_D(r^2)-A(r^2))/r^2 * V(r^2/Y_D)|
       << X^(-1/2)*(log(2X))^5 = o(1).
This is independent of any average or fixed-prime convergence rate. Summing the stronger bound for d<=Z and using sum_(d<=Z) tau(d)/sqrt(d) << sqrt(Z)*log(2Z) by the elementary divisor summatory bound and partial summation, we obtain
    total error for d<=Z << X^(-1/2)*sqrt(Z)*(log(2X))^5*log(2Z).
Thus for any fixed epsilon>0 the bad-square-multiplier error is o(1) over the whole growing range d<=X^(1-epsilon). No estimate of this size is established for all kernels through the conductor length X^4.

## 3. Exact summation of square multipliers by a fixed symmetric square

Let f denote the unitary-normalized weight-two form of E_1, and use the incomplete symmetric-square L-function T(s)=L^(S)(s,Sym^2 f), equivalently R_ff(s)/zeta^(S)(s) as in the earlier notes. Put
    E_sq(s)=sum_(r>=1) c(r^2)*r^(-2s)
           = T(2s-1)/zeta^(S)(4s-2).
Here and below Euler identities first hold in Re(s)>1. The identity follows from the local recurrence, or H. Iwaniec and P. Michel, The second moment of the symmetric square L-functions, equations (2.20)-(2.21), printed p.5 (PDF index 4 visually inspected), https://www.epfl.ch/labs/tan/wp-content/uploads/2018/10/sym.pdf. In this application use the good-prime identity only; the fixed form has CM and its level is not squarefree.

For clarity, at p outside S, set x=p^(-s), y=p*x^2, a=a(p). The even-power local generating function and the odd-power one are
    E_p(x)=sum_(j>=0) a_E(p^(2j))*x^(2j)
          =(1+y)/((1+y)^2-a^2*x^2),
    O_p(x)=sum_(j>=0) a_E(p^(2j+1))*x^(2j+1)
          =a*x/((1+y)^2-a^2*x^2).
These follow by adding/subtracting the local factor with x replaced by -x. Their ratio is a*x/(1+y). The first expression also equals the symmetric-square local factor at 2s-1 multiplied by 1-y^2, since its denominator is (1-alpha_p^2*x^2)(1-beta_p^2*x^2) in arithmetic normalization. For squarefree d prime to S it follows exactly that
    sum_(r>=1) c(d*r^2)/(d*r^2)^s
      = c(d)*d^(-s)*E_sq(s)*product_(p|d)(1+p^(1-2s))^(-1).
This includes the case c(d)=0: some odd local coefficient series is then identically zero. No gcd restriction between d and r was used.

We require only standard analytic continuation and polynomial vertical-strip bounds for T. For the CM form these follow directly from the decomposition of Sym^2 of an induced two-dimensional Hecke character into a quadratic Dirichlet character and the automorphic induction of its square (with unitary normalization). The squared character is nontrivial since its infinity type is nonzero. Its Hecke L-function and the quadratic Dirichlet L-function are entire with functional equations and polynomial strip bounds. See the CM symmetric-square factorization in On a non-critical symmetric square L-value, arXiv:1902.10372, Theorem 3.1 (search excerpt checked, example E_2 with the same CM field), https://arxiv.org/abs/1902.10372. Alternatively use the standard entire symmetric-square lift and its functional equation of Gelbart–Jacquet. Removing the fixed primes multiplies by finitely many local polynomials, with no issue for polynomial strip growth. This is fixed-curve theory, not a result about varying twists.

Thus E_sq(s) is holomorphic with polynomial vertical-strip growth in each closed strip within Re(s)>3/4: the denominator zeta^(S)(4s-2) and its inverse are absolutely convergent and nonzero there. At s=1,
    E_sq(1)=T(1)/zeta^(S)(2)>0
by the earlier Rankin–Selberg residue argument. No zero-free region near Re(s)=1 for varying twists is needed here.

## 4. Uniform residue polynomial for short squarefree kernels

For squarefree d prime to S define
    b_d(z)=Gamma(1+z)*E_sq(1+z)*product_(p|d)(1+p^(-1-2z))^(-1).
It is holomorphic for Re(z)>-1/4 (in particular Gamma has no poles there). Put
    P_d(L)=(b_d(0)/2)*L^2+b_d'(0)*L+b_d''(0)/2.
These constants are real, and b_d(0)>0. Their definition is independent of D and of X, except for the choice of d. For any fixed 0<eta<1/4 and epsilon1>0, Mellin inversion and a contour shift give the uniform estimate
    W_d(Y):=sum_(r>=1) c(d*r^2)/(d*r^2)*V(d*r^2/Y)
       = (c(d)/d)*P_d(log(Y/d))
          + O_(eta,epsilon1)( (|c(d)|/d)*(d/Y)^eta*d^epsilon1).
Proof: start on Re(z)=c>0 using the exact Mellin transform of V from the preceding note, where the square-multiplier series converges absolutely. By section 3 the integrand becomes
    (c(d)/d) * (Y/d)^z * b_d(z)/z^3.
Move the contour to Re(z)=-eta. Only the pole at z=0 is crossed and its residue is precisely the displayed polynomial. There are no poles from the finite product since |p^(-1-2z)|<1 on this closed strip. On the new line the product is uniformly bounded in absolute value by
    product_(p|d)(1-p^(-1+2eta))^(-1) <<_(eta,epsilon1) d^epsilon1.
Indeed for all sufficiently large p each factor is at most p^epsilon1, and absorb the finitely many small primes into a constant. The fixed symmetric-square growth bound and exponential Gamma decay give a convergent integral, as do the original contour and horizontal limits. This proves the claimed remainder. If c(d)=0 the entire identity is zero.

Take eta=1/5, epsilon1=1/20. For Y comparable to X^4 and Z<=X,
    sum_(d<=Z) (|c(d)|/d)*(d/Y)^eta*d^epsilon1
       << X^(-4/5)*Z^(3/4)*log(2Z)
       << X^(-1/20)*log(2X)=o(1),
by |c(d)|<=tau(d)*sqrt(d). Thus the residue approximation has a total error o(1) even for all d<=X. The bad-square-multiplier estimate of section 2 further limits the combined statement to d<=X^(1-epsilon) with fixed 0<epsilon<1.

Let Delta_X(<=Z) denote the part of the central discrepancy whose squarefree kernel is at most Z. Combine sections 1, 2 and 4, with Z=X^(1-epsilon). For every nonempty F_X this gives
    Delta_X(<=Z)
       = mean_X sum_(2<=d<=Z, d squarefree, all p|d are 1 mod 4 outside S)
            (c(d)/d)*(chi_D(d)-m(d))*P_d(log(Y_D/d)) + o(1).
The error is uniform over the available tuples and over such a range of d. The d=1 term cancels, and the factor |chi_D(d)-m(d)|<=2 causes no loss. The fixed-prime interpretation of m(d) does not justify replacing chi_D(d) by m(d) in this growing sum.

For comparison, the square-only contribution to the smoothed MODEL itself is
    W_1(Y)= E_sq(1)*log^2(Y)/2 + b_1'(0)*log(Y) + b_1''(0)/2 + O(Y^(-1/5)).
It diverges positively like log^2 Y. The previous note proved that the full model smoothing, without the factor 4, tends to K>0. Therefore the sum of all nontrivial squarefree kernels cancels the leading positive log^2 Y contribution of the squares. This is an exact consequence of the two model theorems, not a statement that the off-square part is negligible. It explains why simply discarding all nontrivial characters or proving positivity of the square sector cannot establish central nonvanishing.

## 5. Remaining transfer problem

The earlier sufficient criterion without GRH remains liminf Delta_X > -K, where K>0 is the coefficient of the model double zero. The new results remove the entire d=1 discrepancy and reduce the short-kernel portion to weighted character correlations on squarefree d made solely of split primes. The d>X^(1-epsilon) discrepancy, including bad square multipliers, has not been estimated. The effective polynomial conductor length is still X^4; this step does not create a shorter complete approximate functional equation. Even at fixed d>1 the weights P_d(log(Y_D/d)) grow at most quadratically in log Y_D, so plain coefficientwise convergence without a quantitative rate cannot be used to drop these terms. No one-sided estimate for the weighted short-kernel correlations is proved.

This leaves two separate requirements: control the displayed short-kernel sum with sufficient quantitative character cancellation, and control the longer kernels (or bypass them by another argument). The model evaluation and the square-sector reduction are exact, but they do not prove any new central nonvanishing result.

## 6. Handoff and verification

- New results: exact squarefree-kernel difference formula; uniform o(1) bound for pure-square discrepancy; uniform removal of bad square multipliers through d<=X^(1-epsilon); fixed symmetric-square factorization for every squarefree kernel; residue polynomial with uniform summed error in the growing short range; exact leading square-sector cancellation in the smoothed model.
- Executed independent finite exact checks over 74 primes 11..397: 1554 even-power recurrence identities, 1554 odd/even ratio coefficient identities, and 798 inert odd-power vanishing identities. Also checked 30000 global coefficients with a synthetic choice of excluded primes and quadratic signs, including 173 square indices and 9999 kernels congruent to 3 mod 4. All PASS. The synthetic pattern tests the coefficient identities, not an actual member of the prime progression. The latter two subsets are included in the global count, not additional tests. The standalone script is included.
- Sources checked: Iwaniec–Michel good-prime symmetric-square identity, printed p.5 visually checked; CM factorization search excerpt; earlier fixed-curve Rankin–Selberg positivity input. No new proof of these standard analytic theorems is claimed.
- No repository-wide test suite or proof assistant was run. No analytic-rank-two infinitude, odd-primary Sha, full leading-term BSD or general BSD proof. No priority claim.
