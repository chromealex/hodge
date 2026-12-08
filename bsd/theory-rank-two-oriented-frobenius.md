# BSD — oriented CM Frobenius recovery: a finite exceptional set and its precise limitation

Continuation of theory-rank-two-reduction-trace.md at cc9c215a. The earlier O(X^(3/5) log X) estimate concerned the deliberately weaker test using only the cardinality of a subgroup. Retaining the oriented Gaussian endomorphism instead of discarding it in favor of its norm removes the infinite exceptional set entirely. This is a genuine strengthening of the arithmetic reconstruction, but also establishes why this reconstruction alone is not sensitive to rank two.

## 1. Oriented Gaussian Frobenius

Fix E_D:y^2=x^3-D^2*x over Q, D positive squarefree, and a good prime l not dividing 2D. If l=3 mod 4, a_l=0 by the usual CM trace formula (or directly by pairing x with -x in the quadratic-character sum). At l=1 mod 4 choose i_l in F_l with i_l^2=-1, and use the explicit automorphism I(x,y)=(-x,i_l*y). Its square is [-1]. Good reduction at split primes is ordinary for this family. The standard ordinary endomorphism-ring theorem then identifies End over the algebraic closure with Z[i]: it is an imaginary quadratic order containing the displayed maximal order Z[i]. In this identification i maps to I. The l-power Frobenius F has norm l and trace a_l. The Gaussian Frobenius description for the untwisted j=1728 curve is discussed by E. Kowalski, Analytic problems for elliptic curves, p.16, equation (3.24), https://people.math.ethz.ch/~kowalski/analytic-pbs.pdf (actual PDF page index 15 visually inspected in this turn). We do NOT impose the primary congruence (3.24) on arbitrary twists. The argument below only uses full rational two-torsion, the ordinary CM ring, and the differential of Frobenius.

Write l=a^2+b_0^2 with a>0 odd and b_0>0 even; the representation of this type is unique by unique factorization in Z[i]. Frobenius fixes all of E[2], since its points O,(0,0),(D,0),(-D,0) are rational over F_l. The endomorphism F-[1] thus factors through the separable isogeny [2] (the standard quotient property of a separable isogeny). Hence F=1 modulo 2 in Z[i], so the real coordinate is odd and imaginary coordinate even. The norm condition restricts F to the four Gaussian integers +/-a +/- b_0*i.

The invariant differential dx/(2y) pulls back under I by i_l, since -1/i_l=i_l. The differential map from End(E) to F_l is a ring homomorphism, and the differential of the l-power Frobenius is zero. Therefore F is in the kernel of the map Z[i] -> F_l sending i to i_l. Choose b among {b_0,-b_0} such that a+b*i_l=0 in F_l. Exactly one sign works: their product (a+b_0*i_l)(a-b_0*i_l) is l=0, and both cannot vanish since 2a is nonzero modulo l. Put pi=a+b*i in the ring. It follows that
    F is either pi or -pi.
These candidates have distinct traces 2a and -2a. This proof determines the orientation without knowing a_l, the quadratic residue character of D, or the sign in a Gauss sum. Choosing the other root i_l simultaneously reverses the chosen imaginary coordinate, leaving the test invariant.

## 2. Exact finite-exception theorem

For a fixed rational point P, its reduction Pbar at a good prime is rational over F_l, so F(Pbar)=Pbar. Evaluate the oriented candidate
    R=[a]Pbar + [b]I(Pbar).
At least one of R=Pbar and R=-Pbar holds by the preceding characterization. Both hold if and only if [2]Pbar=O. When only R=Pbar holds, F=pi and a_l=2a; when only R=-Pbar holds, F=-pi and a_l=-2a. This uses group addition and signed scalar multiplication only, without knowing the group order. An identity or order-two reduction cannot distinguish the two candidates, as expected.

Assume P is nontorsion, so 2P is not the point at infinity over Q. Write the reduced denominator of the rational x-coordinate x(2P) as d_P>0. At a good prime the integral Weierstrass model is smooth, and the reduction of a rational point R!=O is O precisely when its x-coordinate is nonintegral at that prime. This follows directly by the valuation equation and the projective coordinates on the smooth cubic: negative v_l(x) forces v_l(x)=-2e, v_l(y)=-3e, e>0, giving reduction [0:1:0]; if x is integral, y is integral and the point reduces in the affine chart. Reduction commutes with multiplication by 2. Consequently the ambiguous split good primes for this exact test are precisely
    { l: l=1 mod4, l not dividing 2D, l divides d_P }.
This set is finite with an explicit description; no distribution theorem, height estimates, GRH, or rank-two hypothesis is required.

For multiple rational points P_1,...,P_k, each of infinite order, use any unambiguous point. All unambiguous answers agree with the actual Frobenius sign. Ambiguity for all points occurs precisely when l divides gcd(d_P1,...,d_Pk) and l is split and good. If that gcd has no good split prime factor, this method recovers the trace at every good prime (using the inert formula at the others). In contrast to the previous norm-only test, we distinguish Frobenius elements, not the possible integer group orders.

The result is elementary CM arithmetic, closely related to standard CM point-counting methods. No priority claim or algorithmic speed claim is made. In particular known CM character formulas already calculate the trace without finding any rational point.

## 3. Complete exceptional sets for the four existing fixtures

Use the triangle parameters from cc9c215a, with m*n*(m^2-n^2)=D*s^2 and P=(D*m/n,D^2*s/n^2). The tangent formula gives
    x(2P) = (x(P)^2+D^2)^2/(4*x(P)*(x(P)^2-D^2))
           = (m^2+n^2)^2/(4*s^2).
Thus the exact reduced denominator is obtained by an ordinary integer gcd, and its factorization is tiny for these fixtures. The two denominators and their gcd, with the full good split exceptional set, are:
    D       d_P     d_Q      gcd    exceptions
    210       4       4        4    empty
    138     400     900      100    {5}
    154      36     900       36    empty
    2530     36     576       36    empty
These are statements for all good primes, not extrapolations from tests up to a cutoff. At 5 for E_138, direct counting gives #E(F_5)=4 (the entire group is two-torsion); hence the exceptional factor can be filled independently. For the other three curves the first point alone already suffices. For E_138 both given points are ambiguous at 5, and adding the second does not remove that exceptional prime. Independence of the points, established earlier, is not required for this sign computation.

The new script rank-two-oriented-frobenius-check.mjs checks the exact tangent denominator calculation and factorization, the oriented Gaussian norm, the two candidate actions using signed scalar multiplication and the explicit I, the equivalence of ambiguity and [2]Pbar=O, and the agreement of the recovered trace with a separate direct point count. It executes for every good prime <=1009 in the four fixtures:
    D       good    split   sign resolved   ambiguous split
    210     165       80           80        none
    138     166       81           80        5
    154     166       81           81        none
    2530    165       80           80        none
All 662 prime/curve pairs passed validation (321 of 322 split pairs were resolved, with the single exception predicted exactly, and 340 inert traces verified). The test enumerates small primes only; the finite-exception theorem and exact denominators are the proof for all primes.

## 4. The central analytic consequence and a rank-sensitivity obstruction

Let a'_l agree with the arithmetic sign recovered above at all nonexceptional good primes, choosing either admissible sign at each member of the finite exceptional set B. At bad primes retain the actual Euler factors. Define the finite correction ratio
    C(s)=prod_(l in B) (1-a'_l*l^(-s)+l^(1-2s))/(1-a_l*l^(-s)+l^(1-2s)).
All local roots have complex absolute value sqrt(l) for both candidates, because the two traces are +/-2a and a^2+b^2=l. Thus C(s) is holomorphic and nowhere zero throughout Re(s)>1/2, in particular at s=1. The Euler product using the guessed coefficients agrees with C(s)*L(E,s) in the absolutely convergent half-plane. It therefore has this analytic continuation to Re(s)>1/2, with
    ord_(s=1) (C(s)*L(E,s)) = ord_(s=1) L(E,s).
This supplies the finite-exception correction at the center that the previous O(X^(3/5) log X) estimate could not reach. It does NOT prove absolute convergence of the whole infinite Euler product at s=1 or convergence of the unsmoothed prime sum. The fact is merely that a finite number of admissible Euler-factor changes cannot alter the central order.

The decisive limitation is that this reconstruction, including the central-order-preserving finite correction, works for any curve in the family with a SINGLE rational nontorsion point. It also works if the algebraic rank is one; e.g. E_6 has the infinite-order point (12,36). There is no new dependence on the number of independent points in the proof. Once coefficients are recovered exactly, adding more points can at most remove finitely many ambiguous primes. Thus one cannot extract the specific value two of the analytic rank merely from the success of this reconstruction. This is a limitation of the particular mechanism, not a theorem that all possible use of reductions or Kummer theory is incapable of detecting rank.

The meaningful remaining problem is to use the simultaneous reduction relations or the Kummer representations of independent points to derive a central-order-sensitive analytic estimate, beyond their ability to determine the trace. In particular neither an asymptotic for the signed prime sum at the central scale nor an archimedean reciprocity identity is established here. We should not continue trying to improve the count of ambiguous primes: the finite exceptional set is already optimal for this test and resolves the previous analytic correction question completely.

## 5. Handoff

- Replaced the weaker norm-only sign test of cc9c215a by the oriented CM endomorphism test. Proved its exact finite-exception criterion and explicit denominator gcd certificate.
- Checked the actual classical Gaussian Frobenius description in Kowalski's paper (PDF p.16); used standard ordinary endomorphism-ring and separable isogeny facts, not a full literature or priority audit.
- Executed rank-two-oriented-frobenius-check.mjs on 662 prime/curve pairs, with independent finite-field counts. All checks passed. No repository-wide test suite, CAS or formal proof audit was run.
- Proved the correction is a finite product nonvanishing at the center, and established the rank-one limitation of this reconstruction. No new central derivative or full Sha computation, no rank-two converse or BSD proof.
- Research decision: stop the trace-ambiguity optimization. The next step, if this path is pursued, must concern rank-dependent joint reduction/Kummer data or a genuinely new real reciprocity theorem, not further prime-counting tests or stronger versions of coefficient reconstruction.
