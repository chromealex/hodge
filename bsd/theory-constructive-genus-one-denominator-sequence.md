# BSD — exact elliptic denominator sequence for the variable square class

Follow-up to theory-constructive-genus-one-prime-index.md at d6a792cc. We identify the variable square class with the denominator sequence of a fixed rational point on a 2-isogenous elliptic curve. This supplies exact valuation propagation for composite indices and proves unbounded numbers of new prime factors in the squarefree twists, even with fixed local prescriptions. We also obtain two distinct primitive denominator primes for all sufficiently large prime indices in a compact real region, without asserting that both have odd valuation. None of these conclusions proves exact rank two infinitely often, analytic rank, or BSD. No originality claim is made.

## 1. Input and notation

Retain d=187, the auxiliary elliptic curve
    H: Y^2=X(X+2d)(X+8d),
and P=(9d,3d^2) of infinite order, proved in theory-constructive-genus-one-parameter.md. For every odd positive k, the 2-Kummer calculation of the preceding note writes
    X(kP)=d*t_k^2,   t_k>0 rational,
    t_k^2+2=11*u_k^2,   t_k^2+8=17*v_k^2.
Write t_k=m_k/n_k in lowest terms with positive integers m_k,n_k. We call an index admissible here when t_k>2, t_k is a 2-adic unit, t_k belongs to 3 Z_3, and (t_k^2-4)/5 is a square in Q_5. Further fixed finite local-square prescriptions can be imposed as in the previous note. For admissible indices
    b_k=sf((t_k^2-4)/5),   rank E_(5610*b_k)(Q)>=2,
where sf denotes the unique positive squarefree integer in a positive rational square class. The proof of the rank bound and fixed-prime avoidance is in the preceding notes. In particular b_k is coprime to 5610.

The preceding prime-index argument gives infinitely many admissible primes l=1 mod M, for a suitable positive even M, with any of the fixed finite local prescriptions. We can shrink the real arc around P to have t_k in a fixed bounded interval [2+epsilon,C] with epsilon>0. The proof uses Vinogradov's qualitative equidistribution for prime multiples of an irrational angle in a fixed reduced progression. Only this earlier result is used below.

## 2. A fixed 2-isogenous curve and one point

For an equation y^2=x(x^2+a*x+b), quotienting by the point (0,0) gives the standard degree-two isogeny to y'^2=x'(x'^2-2*a*x'+a^2-4*b), with
    x'=x+a+b/x,   y'=y*(1-b/x^2).
These formulas can also be verified by substitution; the morphism extends over the omitted points and sends the origin to the origin, hence is a group homomorphism.

Here a=10d and b=16d^2. The target is
    G: y'^2=x'(x'-2d)(x'-18d).
Let phi be the isogeny, T=(18d,0), and R=phi(P)+T. Direct calculation gives
    R=(3042*d/25,-11232*d^2/125).
This point is nontorsion because phi(P) is nontorsion and T has order two. Its coordinates were verified exactly in the integral model G in this session.

If k is odd, kR=phi(kP)+T. Translation by a rational 2-torsion point (e,0) on a monic cubic with roots e,f,g changes the x-coordinate to e+(e-f)(e-g)/(x-e). In our case
    x(phi(kP))-18d = d*(t_k^2-4)^2/t_k^2,
and therefore
    x(kR)=18d+288d*t_k^2/(t_k^2-4)^2
          =18d*((t_k^2+4)/(t_k^2-4))^2.              (1)
Neither t_k=0 nor t_k=2 occurs: the first would give kP of order two and the second would give phi(kP)=T, contradicting nontorsion. The formula is exact for every odd k.

## 3. Exact denominator, not only its square class

Define the positive integer D_k by writing x(kR)=A_k/D_k^2 with coprime integers A_k,D_k. This is the ordinary elliptic denominator sequence in the integral model G.

For admissible k, m_k,n_k are odd. Their coprimality implies
    gcd(m_k^2+4*n_k^2,m_k^2-4*n_k^2)=1,
because any common prime divides 8 and both expressions are odd. Moreover m_k^2-4*n_k^2 is coprime to 3*11*17. At 3 this follows from t_k in 3 Z_3. At 11 a negative valuation of t_k would give an even valuation of t_k^2+2, contradicting 11*u_k^2; hence t_k is integral there and t_k^2=-2 mod 11 (the right side has positive odd valuation). Thus t_k^2-4 is a unit at 11. At 17 the same argument with t_k^2+8 gives t_k^2=-8 mod 17 and a unit t_k^2-4. Consequently there is no cancellation with the constant 18d in (1). As t_k>2, we obtain the exact positive denominator
    D_k=m_k^2-4*n_k^2=(m_k-2*n_k)*(m_k+2*n_k).       (2)
In particular D_1=5, and
    b_k=sf(D_k/5).                                  (3)
This equality is an equality of positive squarefree representatives, not an assertion that D_k/5 is squarefree.

## 4. Local divisibility and two distinct primitive denominator primes

At a good odd prime q>=5, a rational point on G has q dividing its denominator iff it lies in the kernel of reduction. On this formal group the logarithm is an isometry for the q-adic valuation: the integral formal parameter has valuation >=1, and its logarithm converges with the same valuation over Q_q. Also the valuation of the parameter -x/y is the valuation of D_k, by the integral Weierstrass equation when x has negative valuation. Therefore whenever q|D_j and h is a positive integer,
    v_q(D_(jh))=v_q(D_j)+v_q(h).                      (4)
This follows by applying the formal logarithm to multiplication by h; it is not an assumption of squarefree values. For context on standard denominator sequences and Silverman's primitive-divisor theorem, see Perfect powers in elliptic divisibility sequences, Bulletin of the London Mathematical Society, https://doi.org/10.1112/blms.13135 (HTML introduction and Theorem 1 checked), and Primitive divisors of sequences associated to elliptic curves with complex multiplication, https://doi.org/10.1007/s40993-021-00267-9 (HTML Theorem 1.2 checked). We do not apply a CM primitive-divisor result to G; the general Silverman theorem is quoted only for comparison below.

At q=5 the model has good reduction and v_5(D_1)=1. Hence v_5(D_l)=1 for each prime l!=5. For all admissible prime indices l in the fixed compact real interval from section 1, the numbers t_l are distinct, so n_l tends to infinity along them (there are only finitely many rationals in a bounded interval with bounded denominator). Both positive factors m_l-2*n_l and m_l+2*n_l in (2) tend to infinity. They are coprime since their gcd divides 4 and they are odd. Exactly one is divisible by 5, to exponent one. After dividing that factor by 5, both remain greater than one for all sufficiently large selected l. Thus D_l/5 has at least two distinct prime divisors, outside 2,3,5,11,17, one from each factor.

Each such prime q has exact reduction order ord(R mod q)=l: it divides D_l, and l is prime while q does not divide D_1. It is consequently a primitive denominator divisor (it cannot divide any D_j for 1<=j<l). Equivalently, by the direct duplication argument of the preceding note, ord(P mod q)=4l: the proof uses only t_l^2=4 modulo q, not the parity of the valuation. This strengthens that conclusion from primes dividing b_l to all primes dividing D_l/5. Every such q is at least (sqrt(8l)-1)^2 by the Hasse bound and full rational 2-torsion on H, as established in the preceding note. Silverman's theorem by itself guarantees a primitive divisor at sufficiently large indices, without guaranteeing odd valuation or a prescribed number. The two-prime conclusion here uses the exact factorization (2) and the compact real restriction.

Crucial limitation: the two coprime factors of D_l/5 can have even prime valuations. The proved assertion of two distinct primitive primes in D_l/5 does NOT imply that b_l has at least two prime factors. If b_l is prime, one of those two factors must be a perfect square, and the other must be that prime times a square. We have no theorem excluding these patterns for infinitely many or all large admissible prime indices. The perfect-power and primitive-divisor literature cited above does not supply that inference.

## 5. Composite indices with arbitrarily many squarefree prime factors

Fix the finite local prescriptions and M as in section 1. Choose any h>=1. Choose h distinct admissible prime indices l_1,...,l_h in progression 1 mod M with b_(l_i)>1 (all but finitely many of the selected primes have this property by the genus-five Faltings argument of the previous note). The supports of the b_(l_i) are disjoint by exact reduction order. We may choose the indices successively so large that l_j exceeds every prime dividing the earlier b_(l_i). In the other direction, every q dividing b_(l_j) exceeds l_j by the previous Hasse bound for sufficiently large indices, so q does not equal an earlier l_i. Thus if K=l_1*...*l_h, no prime dividing any selected b_(l_i) divides K.

Choose infinitely many further primes r=1 mod M, avoiding all these primes and the l_i, such that k=K*r is admissible and satisfies the same local conditions. This is possible: k=1 mod M handles the finite local requirements, and on the real circle group of H the angle K*alpha of KP is irrational. Vinogradov's theorem in the reduced progression gives infinitely many r for which kP belongs to the fixed real arc. No condition on the real position of rP itself is needed.

For q|b_(l_i), q is good and odd, q|D_(l_i), and its valuation in D_(l_i) is odd by (3), since q!=5. Formula (4), with multiplier k/l_i prime to q, shows that its valuation in D_k is the same odd integer. Consequently
    product_(i=1)^h b_(l_i) divides b_k.
In particular omega(b_k)>=h, where omega counts distinct prime factors. The rational parameters t_k are distinct by nontorsion of P; only finitely many can realize any one fixed b_k by the previously proved genus-five Faltings argument. Hence infinitely many distinct twists are produced for each h.

We have thus proved the following unconditional statement: for any finite set of local-square prescriptions equal to the base point's data and any h, infinitely many distinct squarefree b coprime to 5610 in the constructed family satisfy omega(b)>=h and rank E_(5610*b)(Q)>=2. No upper bound on the number of prime factors of b follows. In particular passing to composite indices can force arbitrarily many squarefree primes and is not by itself a method of producing semiprime b.

## 6. Status

The denominator-sequence identity, exact local propagation, two distinct primitive denominator primes on the selected prime-index subsequence, and unbounded squarefree support for composite indices are the actual deductions. They are not new general results about elliptic divisibility sequences; they apply standard tools to our particular family. We checked the coordinates of R with exact integer arithmetic. No enumeration of curves, independent rank computation, or formal proof-assistant verification was performed.

The two-prime Monsky determinant criterion from ee51be73 concerns primes of odd valuation in D_k/5. We have not proved infinitely many indices where exactly two such primes occur, nor controlled the mutual Legendre symbols for general supports. Consequently the remaining exact-rank infinitude, analytic rank and Sha finiteness problems remain open. The original BSD goal remains blocked. Further equivalent rewritings of the denominator sequence should not be counted as progress toward the proof.
