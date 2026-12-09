# PROOF-F68 — period estimates and a modular-degree threshold

## Scope

Continue F67, but seek a different global invariant rather than another discriminant lower bound. We apply the published modular-degree formula and symmetric-square lower bound in M. Watkins, Explicit lower bounds on the modular degree of an elliptic curve, arXiv:math/0408126v1, https://arxiv.org/abs/math/0408126 (sections 1, 2, 4, Theorems 5.1–5.2). The explicit constants in the arXiv and later journal versions differ; we use only the qualitative absolute-constant bound. We do not independently reprove its analytic inputs. The following period estimates are elementary. No new signature is excluded; no polynomial upper bound for modular degrees is proved.

## 1. Period area of the central Frey curve

Let X,Y,Z be pairwise coprime positive integers, X+Y=Z, each a perfect power of exponent at least 3. Write S=min(X,Y), R=rad(XYZ). Consider E:y^2=x(x-X)(x+Y), with integral differential dx/(2y). Its three real roots are -Y,0,X and their extreme gap is Z. By the standard period formula for three real roots, its period lattice area in this differential is

 Omega_raw = pi^2/[Z*AGM(1,sqrt(X/Z))*AGM(1,sqrt(Y/Z))]
           = 4*K(sqrt(X/Z))*K(sqrt(Y/Z))/Z,

where K(k)=integral from 0 to pi/2 of (1-k^2 sin^2(theta))^(-1/2) dtheta, and AGM is the arithmetic-geometric mean. This is the area of a fundamental parallelogram, not the integral over the real locus alone.

For 0<delta<=1, substitute t=pi/2-theta in K(sqrt(1-delta)). The denominator is sqrt(delta+(1-delta)*sin^2(t)), which is >=sqrt(delta) and >=sin(t)>=2t/pi on this interval. Split at t0=(pi/2)*sqrt(delta). Integration of the two reciprocal bounds gives

 K(sqrt(1-delta)) <= (pi/2)*(1+log(1/sqrt(delta))).

The smaller of the two complementary moduli in Omega_raw is <=1/sqrt(2), so its K is <=pi/sqrt(2). Apply the logarithmic estimate to the other with delta=S/Z. Thus

 Omega_raw <= (2*pi^2/sqrt(2))/Z * (1+(1/2)*log(Z/S)).

All odd-prime places of this model are minimal: c4=16*(X^2+XY+Y^2) is an odd-prime unit at primes dividing XYZ, and the discriminant is a unit at the others. At 2, c4 has valuation exactly 4 by primitivity. In changing to a global minimal equation, the rational Weierstrass scaling factor u therefore has odd valuations zero and v2(u)<=1; its absolute value is <=2. The differential in the new coordinates is u times the old one, so Omega_min = |u|^2 Omega_raw <=4 Omega_raw. In particular the following deliberately relaxed bound holds:

 Omega_min <= 8*pi^2*(1+log(Z/S))/Z <= 8*pi^2*(1+log Z)/Z.       (A)

Also, if d=ceil(log_2(Z/S)), then AGM(1,sqrt(X/Z))*AGM(1,sqrt(Y/Z)) >=1/[2*(1+d)]. This follows from the same estimates, or directly from the raw formula and the period upper bound before scaling. This rational envelope is the one tested by the exact integer verifier.

## 2. Analytic input and dyadic correction

Let N be the conductor and m(E) the degree of a minimal modular parametrization X0(N)->E. Modularity gives such a map. Watkins' formula expresses m(E) as a positive absolute normalization times N*c^2*L(Sym^2 E,1)/Omega_min times a product of local correction factors at primes whose squares divide N. Here the symmetric square is in analytic normalization and the Manin constant c is a nonzero integer. Watkins' symmetric-square estimate gives L(Sym^2 E,1) >> 1/log N, using the symmetric-square conductor bound N^(2)<=N^2. Use N>=20000 as in that source; the bounded-conductor exception can be handled by the standard finiteness of elliptic curves with good reduction outside a fixed finite set (or S-unit finiteness for these triples), not enumerated here.

All odd bad primes are multiplicative, so only 2 can contribute to the correction product. If 2 is multiplicative or good the product is empty. If additive, the ordinary newform coefficient a_2 is zero, and its local Rankin convolution series sum_{j>=0} a_(2^j)^2*2^(-js) has only the constant term 1; the extra local symmetric-square Euler factor in the degree formula is consequently removed by its reciprocal, up to the conventional fixed zeta normalization at 2. In the present additive case the curve is potentially good: letting e=v2(XYZ)>=3, e=3 gives v2(j)=3*4-(4+2*3)=2; e>=4 is multiplicative by the normalized model of F60. In the potentially good case the normalized Frobenius eigenvalues on the symmetric-square inertia invariants have modulus 1, by the Weil bound after a finite extension with good reduction; the invariant space has dimension at most 3. Therefore the reciprocal local factor at analytic s=1 is a positive real number bounded below by (1-1/2)^3=1/8 (any fixed zeta convention is absorbed into the absolute constant). This gives a uniform positive lower bound for the dyadic correction in this family, without asserting an exact reduction type or using the published global numerical constant.

Combining the formula with (A), for N sufficiently large,

 m(E) >= C0*N*Z/[(1+log(Z/S))*log N]
      >= C0*N*Z/[(1+log Z)*log N],                         (B)

for an absolute C0>0. We do not compute its numerical value here. The analytic input is published external mathematics, not established by the regression tests. Formula (B) is a specialization of the usual modular degree/period approach to abc, and is not claimed to be a novel general modular-degree theorem.

## 3. Isogenies do not create independent degree constraints

For an isogeny psi:E->E' over Q of degree d, composition of a parametrization with psi gives m(E')<=d*m(E). Composition in the reverse direction with the dual gives m(E)<=d*m(E'). Thus for each rational 2-isogeny of F67,

 m(E)/2 <= m(E_T) <=2*m(E).

A polynomial upper bound for any of the four degrees transfers to all with at most a constant factor. In particular one cannot regard the four degrees as four independently adjustable arithmetic quantities. The larger minimal discriminant of a quotient does not force an independent increase in its modular degree; its periods and Manin constant matter.

## 4. Conditional uniform finite reduction

For normalized or unnormalized exponent triples p,q,r>=3 except the impossible all-cube case, put alpha=1/p+1/q+1/r<=11/12. Then R<=Z^alpha. From F60/F67, N<=2^7 R<=128 Z^alpha. Suppose a restricted modular-degree estimate held

 m(E)<=K*N^sigma

with fixed K and 1<=sigma<23/11. This is NOT proved. It would be sufficient to obtain it for the central curve or any of the three quotient curves. Inserting in (B), and using log N<=log 128+log Z<=8 log Z for Z>=2, gives

 Z^[1-(11/12)(sigma-1)] <= C1*K*(1+log Z)^2,

where C1>0 absorbs absolute constants, 128^(sigma-1), and the possible isogeny factor. The exponent delta=1-(11/12)(sigma-1)>0. Since the exponential in log Z outruns its square, this bounds Z uniformly, without enumerating signatures. For example sigma=25/12 works with delta=1/144. The familiar degree conjecture of Frey, m(E)<<_epsilon N^(2+epsilon), would imply this conditional finiteness by taking epsilon<1/11, but is not assumed as a proved result. This criterion does not establish a contradiction for the finitely many remaining solutions. An effective numerical cutoff would require explicit constants and treatment of the bounded-N cases.

For pairwise distinct odd primes the sharper alpha<=71/105 gives the sufficient range sigma<176/71. This improves the permissible exponent in the modular-degree target only for that subfamily. In the semistable case N=R and the conductor constant may be omitted.

Equivalently, because Z>=(N/128)^(12/11) and x/(1+log x) is increasing for x>=1, (B) implies m(E)>>N^(23/11)/(1+log N)^2 for the general Beal family as N grows (and exponent 176/71 in the distinct-prime case). This is a necessary lower bound on hypothetical Beal curves, not a bound for arbitrary rational elliptic curves. Any hypothetical unbounded family of primitive Beal solutions has unbounded Z and N by S-unit finiteness, so the asymptotic statements apply. No numerical modular degrees of hypothetical solutions have been computed.

Known general results about degrees or height (including the usual effective bounds via congruence numbers) do not supply the required restricted polynomial upper estimate in this argument. In particular the recent general upper bounds for log Delta mentioned in F61 are not polynomial bounds for Delta or m(E). We have not proved the needed upper estimate or resolved Beal.

## 5. Executed checks

verifyF68.mjs was actually executed in the JS runtime. It uses 96-bit fixed-point integer arithmetic and exact integer square roots to compute lower iterates of each AGM. Both rounded initial inputs and rounded subsequent iterates are componentwise lower bounds on the exact AGM iterates. Their geometric entries remain lower bounds for the AGM. The test checks the rational dyadic envelope from section 1 with these lower bounds, avoiding floating-point logarithm or elliptic integral evaluation. It also checks the central c4 valuation and the exact rational reciprocal-exponent inequalities.

PASS: 1610 period-envelope fixtures and 1610 dyadic c4 checks (including 88 very unbalanced stress fixtures, Z=2^k, 3<=k<=90); 1330 general exponent tuples and 720 distinct odd prime tuples. The stress fixtures and general additive triples are not purported Beal solutions. No L-values, modular parametrizations, modular degrees, Tate algorithms or analytic theorems tested independently. No separate Node/CAS run. No new Beal signatures or uniform upper estimate. Mac BNF untouched.

Reproduce: node beal-search/verifyF68.mjs

## Next direction

Seek an upper bound on the modular degree (or a congruence number controlling it) which uses the simultaneous perfect-power structure on X,Y,Z. The threshold is now sigma<23/11, but an ordinary polynomial degree bound close to N^2 is a major open target. Avoid treating this conditional reformulation or more elementary regression checks as proof. A genuinely different global modular constraint is required if the upper-bound route cannot be strengthened.
