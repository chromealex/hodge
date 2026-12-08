# BSD — rank-sensitive recovery of CM Frobenius traces with a power-saving exceptional set

Continuation of theory-rank-two-hadamard-two-derivatives.md at 5f2356b9. We investigate a direct link between the two independent Mordell-Weil points and the prime coefficients of the complex L-function, rather than computing another central derivative. The new elementary estimate is a power-saving count of primes at which the sign of a CM Frobenius trace cannot be recovered from the reductions of the known points and their CM images. It does NOT control the prime sum at the central point or prove a rank-two converse.

## 1. Density-one recovery from rational points

Let E/Q be a CM elliptic curve with CM by the full ring of integers and P,Q independent modulo torsion. For a good rational prime l write G_l=<Pbar,Qbar> in E(F_l), g_l=|G_l|, and N_l=#E(F_l).

Akbary and Murty, Reduction mod p of subgroups of the Mordell-Weil group of an elliptic curve, International Journal of Number Theory 5 (2009), 465–487, DOI 10.1142/S1793042109002225, Theorem 1.3, author's PDF https://www.cs.uleth.ca/~akbary/npr.pdf (page index 2 visually inspected in this session), give for a free subgroup of rank r the lower bound l^(r/(r+2)+epsilon(l)) outside a set of primes of natural density zero, for any epsilon(l)->0. With r=2 and epsilon(l)=log(5)/log(l), this gives g_l>=5 sqrt(l) for a density-one set. No GRH is assumed in that theorem. The known points generate a free rank-two group; no global saturation hypothesis is needed.

Hasse gives |N_l-(l+1)|<=2 sqrt(l), and g_l divides N_l. If g_l>4 sqrt(l), the Hasse interval contains at most one multiple of g_l. It must contain N_l, so this recovers N_l and a_l=l+1-N_l uniquely. A smaller subgroup may also suffice if the interval happens to contain just one multiple. This is an elementary consequence of the cited density result, not a new proof of that result. The ordinary trace formula for CM curves already computes a_l much more directly; this observation is about the arithmetic information carried by independent points, not a claim of a faster point-counting algorithm.

## 2. A power-saving sign-recovery theorem for the congruent-number family

Fix D positive squarefree and E_D:y^2=x^3-D^2*x, together with two independent points P,Q in E_D(Q). In particular the following applies to every vertex of the earlier exact square. Put K=Q(i) and [i](x,y)=(-x,i*y), the CM automorphism over K.

At each split good rational prime l=1 mod4 choose a prime of K over l, and form
    G_l^CM=<Pbar,Qbar,[i]Pbar,[i]Qbar> in E_D(F_l),
    h_l=|G_l^CM|.
The choice of the other prime merely replaces i by -i and gives the same subgroup. Write l=a^2+b^2 with a>0 odd, b>0 even. The standard CM trace formula for E_1 and its quadratic twists gives a_l in {2a,-2a}. The possible group orders are
    N_-=l+1-2a, N_+=l+1+2a.
At inert good primes l=3 mod4 the trace is zero independently of the points. The trace magnitude at split primes follows, for example, from Kowalski, Elliptic curves, rank in families and random matrices, Example 1.10 (source used in 0cd6d314); equivalently it follows from the Gaussian CM Frobenius formula and the quadratic-twist relation. We intentionally use only the magnitude and not the known quadratic-character sign.

Call a split prime ambiguous if both candidates are divisible by h_l. Then
    #{ambiguous l<=X} = O_{D,P,Q}(X^(3/5)*log(2X)).
In particular the sign and hence the actual complex Euler factor are recovered from the reductions of these four explicit points outside a quantitatively bounded exceptional set. This estimate does not require the density theorem of Section 1 or a complex analytic rank hypothesis. We give its proof below and make no claim of novelty relative to the literature on reduction orders and CM Frobenius determination.

### 2.1. Four independent points over K and small image sizes

The four points P,Q,[i]P,[i]Q are independent modulo torsion over Z. Indeed apply complex conjugation to a purported integral relation. It fixes P,Q and negates their CM images; adding and subtracting the relations in E_D(K) tensor Q gives two separate rational relations between P,Q (use invertibility of [i] on the minus part). Independence of P,Q gives all coefficients zero. In particular every nonzero integer combination of the four points is non-torsion.

For X>=2, T>=1, consider split good primes X<l<=2X with h_l<=T. Put M=ceil(T^(1/4)). The (M+1)^4 combinations with coefficients in {0,...,M} give two equal reductions by the pigeonhole principle. Subtracting gives a nonzero combination R with four coefficients of absolute value <=M, reducing to the identity at the chosen prime over l.

Use the absolute logarithmic canonical height and the standard bounded difference between h(x(R)) and 2*canonical_height(R) (any fixed conventional factor is harmless). See Silverman, The Arithmetic of Elliptic Curves, Chapter VIII section 9, and Cremona–Prickett–Siksek, Height difference bounds for elliptic curves over number fields, J. Number Theory 116 (2006), 42–68, DOI and abstract https://www.sciencedirect.com/science/article/pii/S0022314X05000788 ; standard height properties consulted, not a new proof of them. Positivity and the triangle inequality for the square root of the canonical height give h(x(R))=O_{E,P,Q}(M^2), since the four points are fixed. The denominator ideal d_R of x(R) has log Norm(d_R)<= [K:Q] h(x(R)). At a good prime the short integral model is smooth, and reduction of the nonidentity point R to infinity implies negative valuation of x(R), hence the corresponding prime ideal divides d_R. Therefore the sum of log(l) over distinct split rational primes in the interval satisfying the small-image condition is at most the sum of log Norm(d_R) over all nonzero combinations with coefficients bounded by M. There are O(M^4) combinations and each term is O(M^2). This proves
    #{X<l<=2X: h_l<=T} = O_{E,P,Q}(T^(3/2)/log X).
All constants may depend on the fixed points and the fixed curve. No uniformity in D is asserted. The same proof with only P,Q gives O(T^2/log X); the four-generator argument is what improves the exponent.

### 2.2. Large ambiguous images

If l is ambiguous, h_l divides both N_- and N_+, and consequently divides 4a and l+1-2a. Put d_l=h_l/gcd(h_l,4). Then d_l divides a, and also divides l+1=a^2+b^2+1. Therefore
    d_l | a,  d_l | b^2+1,  d_l>=h_l/4.
In particular d_l<=a<=sqrt(2X) on the dyadic interval above.

If h_l>T, count all integer pairs 1<=a,b<=L=floor(sqrt(2X)) satisfying these two divisibilities for some integer d>T/4. We need not impose primality, parities, or the sum-of-two-squares constraint in this upper bound. Let rho(d) be the number of roots of u^2=-1 mod d. By CRT and the elementary odd-prime Hensel argument (at a root u is a unit) rho(d)<=2^omega(d)<=tau(d); the factors at powers of 2 also satisfy this inequality. For fixed d<=L there are at most L/d positive multiples a, and at most rho(d)*(L/d+1)<=2*rho(d)*L/d choices of b. Hence the number of large ambiguous primes is bounded by
    2 L^2 sum_(T/4<d<=L) tau(d)/d^2
       = O(X log(2T)/T).
For the last estimate, sum_(d<=u) tau(d)=sum_(m<=u) floor(u/m)<=u(1+log u), followed by dyadic subdivision of the tail; no prime-distribution estimate is required.

Take T=X^(2/5). Adding the small- and large-image bounds gives O(X^(3/5)*log(2X)) per dyadic interval, and summing the geometric series over dyadic intervals gives the stated total bound. Using only two rational generators gives the weaker O(X^(2/3)*log(2X)) by taking T=X^(1/3). The four-generator estimate uses the actual CM images and their proved independence, not an assumption that four rational points exist over Q.

## 3. Analytic meaning and the remaining barrier

Suppose we know the signs from the arithmetic reconstruction at every nonambiguous prime. At each ambiguous split prime one may choose the wrong sign, with the same absolute trace magnitude. By Hasse, the change in a_l is at most 4 sqrt(l). The power-saving count in Section 2 gives the unconditional majorant
    sum_(ambiguous l<=X) (log l)/sqrt(l)
        = O_{E,P,Q}(X^(1/10)*log^2(2X))
by dyadic summation. Consequently the exceptional Euler factors and their logarithmic derivatives converge absolutely for Re(s)>11/10 in weight-two normalization: the first logarithmic term is O(l^(1/2-Re(s))), the derivative adds log l, and all higher powers have faster decay. This holds for the ratio of the actual Euler factors and ones with arbitrarily chosen candidate signs on the exceptional set, in that open half-plane. The ratio is nonzero there by absolute convergence of the local logarithms; we make no assertion about continuation or nonvanishing at s=1.

This gets closer to the center than the ordinary absolute-convergence half-plane Re(s)>3/2, but the estimate does not reach s=1. In particular density zero, and even our power-saving count, do not imply an error o(log X) for the weighted prime sum sum a_l*log(l)/l. We do not assume that this unsmoothed prime sum directly measures the analytic rank without additional analytic hypotheses.

The issue is substantive. For example, using the prime number theorem one can choose floor(2^(j/2)/j) primes in each dyadic interval [2^j,2^(j+1)) for sufficiently large j. This abstract set has counting function O(sqrt(X)/log X) and density zero, but sum log(l)/sqrt(l) over its primes up to X grows on the order of log X: each complete dyadic interval contributes an amount bounded above and below by positive constants. Thus a density-zero claim alone cannot remove errors at the logarithmic scale. This example does not assert that the actual ambiguous primes of E_D have this distribution or signs.

Most importantly even exact reconstruction of every prime coefficient, as is already possible by the standard CM character formula for this family, does not bound the order of the central zero by the algebraic rank. The result above quantifies one possible arithmetic-to-Euler-product mechanism, and identifies a limitation of that mechanism. We have not proved a stronger exception estimate reaching s=1 or signed cancellation, and even such an estimate by itself would not imply rank equality unless the reconstructed part had a rank-sensitive central asymptotic. The prior source audit (Castella's CM rank-two generalized Kato paper, arXiv:2204.09608; Calonge Fabregat arXiv:2611.09192, actual current abstracts checked) still leaves the complex comparison as a distinct conjecture.

## 4. Executed finite replay

The companion rank-two-reduction-trace-check.mjs checks the four exact rank-two fixtures from ab18c634. At every good prime <=1009 it reduces the points, constructs the subgroup by finite group closure using only the Hasse bound, and enumerates possible Hasse multiples. An independent point count is used ONLY to validate the answer. At split primes it also tests the two CM trace candidates and adds the images of the two points under a root i modulo l. Whenever both candidates remain, it verifies the two divisibilities for d_l used above.

Executed results:
    D       good    Hasse unique (P,Q)   split   CM sign unique (P,Q)   CM sign unique (+iP,+iQ)
    210     165     157                  80      78                    80
    138     166     155                  81      79                    80
    154     166     156                  81      80                    81
    2530    165     159                  80      78                    80
All 662 good prime/curve pairs passed independent point-count validation. There are 322 split pairs, with 321 unambiguous signs after adding the CM images. The 340 inert pairs have trace zero. This finite test is an illustration of the method, NOT proof of the asymptotic bound, independence, or any analytic rank assertion. The asymptotic proof is Sections 2.1–2.2.

## 5. Handoff

- Derived density-one Hasse recovery from the published Akbary–Murty theorem (actual theorem statement and PDF page inspected).
- Proved a quantitative exceptional-set estimate O(X^(3/5) log X) for the j=1728 quadratic-twist family using four independent points over Q(i), the canonical height comparison, and an elementary Gaussian trace ambiguity divisor count.
- Established absolute convergence of the ambiguous-factor ratio for Re(s)>11/10 and a precise limitation at the center. This does not yield a rank-sensitive estimate of the central analytic order.
- Executed independent finite trace validation on 662 prime/curve pairs; no full repository suite, external CAS or formal proof audit. No new central derivative calculated and no uniform bound in D.
- Research decision: this is a useful direct arithmetic link to prime coefficients, not a solution of the missing real/p-adic comparison. Stop treating finite verifications or better prime-coefficient recovery as proofs of rank equality. A rank-sensitive signed prime asymptotic, or a new reciprocity theorem at the complex center, remains necessary. No general rank-two converse, full Sha finiteness, or BSD proof; no priority claim.
