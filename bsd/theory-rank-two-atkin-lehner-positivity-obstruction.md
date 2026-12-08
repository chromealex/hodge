# BSD — Atkin–Lehner orbit bound and a rigorous obstruction to uniform positivity

Follow-up to theory-rank-two-geometric-fiber-bound.md at 49f1627c. We obtain a stronger fiber-degree bound using the exact-divisor involutions, but disprove the proposed universal no-return or positivity condition even on rank-two congruent-number curves. This is a stopping test for that particular strategy, not a counterexample to BSD. We give an independent exact rank-two and sign-change certificate for D=226.

## 1. Fiber-preserving Atkin–Lehner subgroup

Let E/Q have conductor N>1, root number +1 and L(E,1)=0. Let phi:X_0(N)->E be the rational modular parametrization normalized at infinity. Denote by W the elementary abelian group of order 2^omega(N) of Atkin–Lehner involutions W_Q for exact divisors Q of N (gcd(Q,N/Q)=1). See the standard matrix convention in Modularity of elliptic curves over all but finitely many totally real fields of degree 5, section 1.2, https://doi.org/10.1007/s40993-022-00383-0 (HTML retrieved). The moduli action quotients by the Q-part of the cyclic subgroup and replaces that part by its dual. The newform differential is a simultaneous eigenvector, with signs eps_Q.

Equality of pullback differentials implies
    phi(W_Q P)=eps_Q phi(P)+T_Q, T_Q=phi(W_Q infinity) in E(Q).
Indeed the difference is a map to E with zero differential in characteristic zero and hence constant. The Fricke sign is eps_N=-1 because the root number is +1, and T_N=phi(0)=O by central vanishing. Commuting W_Q with W_N now gives T_Q=-T_Q. This proves T_Q belongs to E(Q)[2] without needing to bound the full torsion group or invoke Manin–Drinfeld. Consequently T_Q is an additive homomorphism on W: the translation composition rule has an eps factor which is trivial on 2-torsion. Write H=ker(T), a subgroup preserving the zero fiber. Since E(Q)[2] has at most four elements,
    |H| >= 2^(omega(N)-2), and W_N belongs to H.
The actual value of |H| has not been computed. On the constructed eleven-prime D, omega(N)=11 and |H|>=512.

## 2. Disjoint translates of the open upper half-axis

Every representative of W_Q, including multiplication on the left by Gamma_0(N), has shape
    [[Q*a,b],[N*c,Q*d]], det=Q,
so Q*a*d-(N/Q)*b*c=1. If this maps iy to another point of the imaginary axis, its real part vanishes, giving a*N*c*y^2+b*d=0. If all entries are nonzero, a*d and b*c have opposite signs; the absolute determinant equation would be at least Q+N/Q>1. Otherwise both products a*c and b*d are zero. A nonzero determinant then requires a diagonal or anti-diagonal matrix. The diagonal case forces Q=1 and is the identity on the axis; the anti-diagonal case forces Q=N and maps y to 1/(Ny). In particular no nonidentity exact-divisor involution maps a point of the OPEN upper half-axis y>1/sqrt(N) to another point of that same half-axis, even modulo Gamma_0(N).

It follows that for each distinct upper-half-axis point in the zero fiber its H-orbit has |H| elements, and the orbits of distinct such points are disjoint. The Fricke partners in the lower half are already included; they must not be counted a second time. Likewise the cusps W_Q infinity for Q in H are distinct: from the determinant equation gcd(a,(N/Q)c)=1 and gcd(c,Q)=1, and the reduced cusp a/((N/Q)c) has denominator gcd with N equal to N/Q (including the case infinity). This gcd is invariant under Gamma_0(N). Thus the orbit of infinity contributes another |H| distinct points of the zero fiber, including cusp 0.

If analytic rank is 2m, the preceding sign-change theorem gives at least m-1 distinct upper-half-axis zeros. Counting the |H| cusp points and these disjoint orbits proves deg(phi)>=|H|*m before counting the center.

## 3. Square-conductor improvement

Suppose N=M^2. The preceding note shows that the central point P_c=[i/M] has at least h(O_M) conjugates over Q, all in the zero fiber with common multiplicity mu. We must verify that the H-orbits counted above do not intersect this orbit. For an exact divisor Q=A^2, M=A*B with gcd(A,B)=1, the moduli action sends the central isogeny to one between the quotients by the A^2- and B^2-parts of its cyclic subgroup. Their j-parameters are i*A/B and i*B/A, respectively: quotient by the cyclic part of order Q replaces the lattice Z+tau Z with (1/Q)Z+tau Z. Each endpoint still has endomorphism order O_M, since the conductor of the rectangular parameter i*b/a in lowest terms is ab. The same holds for all algebraic conjugates. If a translated upper-half-axis point were a conjugate of P_c, its inverse translate would therefore have both endpoint orders O_M. The uniqueness argument from the preceding note says that the only such point on the axis is P_c itself, excluded from the open half. The cusp orbit is disjoint from all interior points.

Thus we obtain the unconditional inequality
    mu*h(O_M) + |H|*r_an/2 <= deg(phi).
In particular, assuming sign +1 and L(E,1)=0,
    deg(phi)<mu*h(O_M)+2|H| implies r_an=2.
For the eleven-prime progression a sufficient condition is deg(phi)<mu*h(O_M)+1024. No such inequality is proved for this progression; the modular degree and ramification multiplicity remain unknown. The gain comes from genuine orbit disjointness, not multiplying the central CM orbit by |H| (its translates could overlap). It is only a sufficient geometric criterion.

## 4. Falsify the universal positivity strategy on an actual rank-two curve

The previous handoff explicitly proposed a stopping test: check whether the sufficient condition G(t)>=0 on t>0 is even necessary on rank-two curves. It is not.

Take D=226=2*113 and E:y^2=x^3-D^2*x, conductor N=16D^2=817216, positive sign since D=2 mod 8. Two integral points are
    P=(-98,2016), Q=(6498,523488).
They satisfy the equation by direct substitution. For the full rational 2-torsion Kummer map use the first two factors (x,x-D) modulo rational squares, with the usual limiting value at torsion. The classes are
    P=(-2,-1), Q=(2,2),
    T0=(0,0):(-1,-226), TD=(D,0):(226,2).
Independence is immediate: the prime 113 in the first coordinate forces the TD exponent to vanish; the prime 113 in the second coordinate then forces the T0 exponent to vanish. The classes of P,Q are independent from the sign and factor 2 in the first coordinate. Hence rank>=2. For the one odd prime 113, (2/113)=(-1/113)=1; the even Monsky matrix in the convention of the earlier exact-rank notes is the zero 2-by-2 matrix. Pure Selmer dimension is two, so rank=2 and Sha[2^infinity]=0. Use the same even Monsky theorem of Watkins et al., Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), section 4.1, as in the earlier notes. By the rank-zero theorem and even functional equation L(1)=L'(1)=0.

Let Y=sqrt(N)/(2*pi)=452/pi and G(t)/Y=sum a_n/n exp(-n*exp(t)/Y) as in the previous handoff. At the rational q=491/500 choose t=log(-Y log q). This is positive because q<exp(-1/Y), which the script checks by intervals. For K=4096 the absolute tail of the primitive is <=2*q^(K+1)/(1-q) using |a_n|<=2n. Exact outward-rounded Horner evaluation and this tail give the following bounds, in units of 10^(-24):
    -148013395355491110844051 <= G(t)/Y <= -148013395355491110843985.
In particular G is negative at this point and positive in the eventual tail, so it has at least one sign-changing zero on the open upper half-axis. This is an actual zero of the unwrapped primitive, not just an equality modulo a period. Hence every normalized modular parametrization has at least one noncentral return on that half-axis. This disproves universal k=0 and universal G>=0 on the class of even squarefree congruent-number curves of algebraic rank two. It does NOT disprove positivity in the specific eleven-prime progression, of which D=226 is not a member.

We independently certify the complex rank of the same example by the exact interval method from theory-constructive-genus-three-analytic-rank.md. Write c=pi/452=1/Y. The Mellin derivative identity is
    Lambda''(1)=2 integral_1^infinity f(i*y/sqrt(N))*log(y)^2 dy,
    L''(1)=c*Lambda''(1).
Use the first 4096 Fourier coefficients, exact finite-field point counts and the good-prime recurrence, omitting the additive bad factors. Bound the omitted Fourier tail by
    8*145^3*146*(2/5)^28/4097^2 < 1/2,
since c>1/145, c*4097>28, e>5/2, and exp(-c)<145/146. For y>=8192 the truncated form is bounded by 8 exp(-y/145), as follows from |a_n|<=2n and exp(-c*y)<=1/2. Using log^2 y<=y^2 gives the remaining integrated error at most
    16*(145*8192^2+2*145^2*8192+2*145^3)*(2/5)^56 < 1/2.
Both inequalities checked with exact integers. For the finite integral split each dyadic interval from 1 to 8192 into 64 equal cells (832 cells). Use separate positive and negative Fourier sums, both decreasing, to enclose f between endpoint values and multiply by the corresponding log^2 endpoints according to sign. All elementary functions are enclosed by Machin's identity, the log atanh expansion with its geometric tail, and alternating exponential series plus squaring. All intervals are at integer scale 10^24. The sum of both infinite-tail allowances is less than one for Lambda'', and is included before multiplying by c. The executed resulting interval for L'' in units of 10^(-24) is
    [23453556795932069254221281,24852899903736607145689608].
In particular 23.45<L''(1)<24.86 and the analytic rank equals two. This is an independent nonvanishing certificate for the counterexample to the proposed geometric necessity, not a new general converse. The preliminary finite scan only selected a diagnostic example; the certificate itself uses rigorous intervals, not a numerical fit.

## 5. Research decision and handoff

The stronger Atkin–Lehner inequality is a legitimate necessary bound for any analytic rank. But no-return/nonnegativity cannot be the universal mechanism for proving the rank-two converse. The example shows explicitly that cancellation in the signed moment is necessary even when BSD rank equality holds. We therefore recommend not pursuing further equivalent fiber-count bounds unless they produce a usable bound for the actual signed moment or a rank-sensitive theorem. Recent OpenAI preprint Goldfeld's analytic density conjecture and the 2-converse for elliptic curves (October 7, 2026 revision, https://github.com/openai/math/tree/main/preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-October-7-2026 ) explicitly concerns full 2-power Selmer corank 0 or 1. It is not a rank-two converse. A potentially more relevant structural next task is to audit its integral binary-family interpolation mechanism for a rank-two analogue, without assuming that the rank-two central derivative has the requisite integral class realization. The source abstract and September 23 introduction were retrieved; the proofs have not been independently reviewed here.

New results: fiber-preserving Atkin–Lehner subgroup, disjoint upper-half-axis orbits, stronger square-level degree inequality, rigorous D=226 counterexample to uniform no-return/positivity and actual rank equality for that example. The exact JS interval test was executed successfully on 4096 coefficients and 832 integration cells. No full repository suite or proof assistant was run. No bound establishing the new degree criterion on the eleven-prime family, no large-curve analytic rank, no Sha finiteness beyond the stated 2-primary part for D=226, no general BSD proof or priority claim.
