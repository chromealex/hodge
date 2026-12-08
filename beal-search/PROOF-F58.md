# PROOF-F58 — universal norm descent, the exceptional prime, and the uniformity barrier

## Research direction

Stop enumerating isolated exponent pairs. F52–F57 demonstrate a useful descent in particular support configurations, not a proof of Beal. This stage establishes general algebraic statements, identifies exactly where a finite certificate stops being uniform, and records an explicit sufficient uniform height criterion. No new Beal signature is excluded. No bounded numerical test is presented as proof of the unbounded conjecture.

## 1. Every hypothetical Beal counterexample admits a norm descent

A positive primitive solution of a^x+b^y=c^z, x,y,z>2 has pairwise coprime terms: any prime dividing two divides the third. Each exponent greater than 2 has an odd prime divisor or is a multiple of 4; absorb the complementary factor into the base and reduce each exponent to an odd prime or 4. If all three resulting exponents are 4, Fermat's Last Theorem excludes it. Otherwise choose a leg of odd prime exponent q, absorb its sign into its base b, and choose a different leg of exponent m>=3. The third signed leg can be written D z^q, where D is a positive q-power-free integer (every prime valuation is between 0 and q-1), and z is a nonzero signed integer. The equation becomes
 b^q + D z^q = sigma a^m, sigma in {+1,-1},
with a nonzero and the three terms pairwise coprime. The original third power condition is retained as an additional constraint, not assumed automatic. The case D=1 is treated in section 5. Thus the reduction covers all possible normalized signatures, including 4 and repeated exponents.

For D>1, let theta^q=D and K=Q(theta). For a prime ell with 0<v_ell(D)<q, a root has ell-adic valuation v_ell(D)/q, so any local extension containing it has ramification index divisible by q. Thus X^q-D is irreducible over Q_ell and over Q, and [K:Q]=q. The signature is (1,(q-1)/2). The integral element alpha=b+theta*z has norm
 N(alpha)=b^q+D z^q=sigma a^m.
The sign is allowed because m need not be odd. Only norm valuations are needed below.

## 2. Uniform arithmetic of the pure field

Write D=product ell^e_ell, 1<=e_ell<=q-1. Set
 h_i=product_(ell|D) ell^floor(i*e_ell/q),
 omega_i=theta^i/h_i, 0<=i<q.
Each omega_i is integral since its qth power is a rational integer. At ell|D the field is totally ramified, and in the normalized local valuation the basis elements have values i*e_ell mod q, precisely a permutation of 0,...,q-1. For a rational local linear combination their nonzero terms have distinct valuation classes. Integrality therefore forces all coefficients ell-integral. At primes not dividing qD the power-order discriminant is a unit. Thus the lattice L spanned by the omega_i is maximal locally everywhere except possibly q when q does not divide D.

If q|D there is no exception. If q does not divide D, the following two cases exhaust the possibilities:
 (i) D^(q-1) != 1 mod q^2. The shifted polynomial (X+D)^q-D is Eisenstein at q (constant term D^q-D has valuation exactly 1). The shifted root is a uniformizer, and the distinct valuation argument proves that Z_q[theta] is maximal.
 (ii) D^(q-1) = 1 mod q^2. For a q-adic unit this is equivalent to being a qth power in Q_q. Indeed on the q-1 roots of unity the q-power map is an automorphism, and on 1+q Z_q its image is 1+q^2 Z_q, by the q-adic logarithm or digit lifting. Thus there is a unique delta in Z_q^* with delta^q=D, and
 K tensor Q_q = Q_q x Q_q(zeta_q).
The second factor is totally ramified of degree q-1, since Phi_q(X+1) is Eisenstein. Its discriminant exponent is q-2: the derivative Phi'_q(zeta_q)=q*zeta_q^(q-1)/(zeta_q-1) has normalized valuation q-2 and the residue degree is one. Hence the local discriminant exponent of the product is q-2, while L has exponent q. The index is exactly q.

An explicit integral generator for the correction in case (ii) is
 w = (theta^(q-1)+D*theta^(q-2)+...+D^(q-1))/q.
In the linear q-adic factor theta=delta, all q terms are equal modulo q, so their sum is divisible by q. In the cyclotomic factor theta=delta*zeta_q, the numerator equals (D-D^q)/(theta-D). Its normalized valuation is at least 2(q-1)-1>=q-1: the denominator has valuation exactly 1 because delta-D is divisible by q. Thus w is integral in both factors and at every other prime. Its leading coordinate in the omega_i basis is h_(q-1)/q, not an integer. Since the index is q, adjoining w to L gives the maximal order. If an actual Z-basis is desired, take u*h_(q-1)=1 mod q and replace omega_(q-1) by u*w-((u*h_(q-1)-1)/q)*omega_(q-1). The lower q-1 basis elements are unchanged.

Write eta=1 in case (ii), and eta=0 otherwise. Using sum_(i=0)^(q-1) floor(i*e/q)=(q-1)(e-1)/2, the absolute discriminant is exactly
 |disc(K)| = q^(q-2eta) * rad(D)^(q-1).
Its sign is (-1)^((q-1)/2). This includes F57's mixed septic fields as q=7,D=2*7^s. The formula is a general pure-field computation; no novelty relative to the number-field literature is claimed.

## 3. Exact ideal factorization, including the prime q

For each rational prime ell dividing a, primitivity implies b,z,D are ell-units. If ell!=q, the power order is maximal locally at ell, and a prime ideal over ell dividing alpha has theta=-b/z in the residue field. This determines a single linear root of the reduced polynomial and hence exactly one such prime ideal, with residue degree one. (The polynomial is separable there.) Its valuation in (alpha) is v_ell(N(alpha))=m*v_ell(a). A prime ideal over a rational prime not dividing a cannot divide alpha.

If q does not divide a, this proves directly
 (alpha)=J^m
for an integral ideal J.

If q divides a, then q does not divide b,z,D and v_q(N(alpha))=m*h, h=v_q(a)>=1. Reducing the norm identity modulo q^2 shows D congruent to (-b/z)^q modulo q^2, so section 2(ii) necessarily holds. Let P_0,P_1 be the primes from the two local factors Q_q and Q_q(zeta_q), both with residue degree 1, with ramification indices 1 and q-1 respectively. Write delta^q=D as above. Since b+delta*z is divisible by q, the usual odd-prime lifting-the-exponent identity gives
 v_q(b+delta*z)=v_q(b^q+(delta*z)^q)-1=m*h-1.
In the cyclotomic factor alpha=b+delta*z*zeta_q=(b+delta*z)+delta*z*(zeta_q-1). The first summand has normalized valuation at least q-1, and the second has valuation exactly 1. Hence v_(P_1)(alpha)=1. Together with the preceding away-from-q argument, this gives the exact fractional-ideal identity
 (alpha)=P_1 * P_0^(-1) * J^m,
where J is integral and v_(P_0)(J)=h. This exceptional pair cannot be ignored even when the class number is one.

Since (q)=P_0*P_1^(q-1), in the ideal class group Cl(K) one has [P_1/P_0]=q[P_1]. Necessarily
 q[P_1] belongs to m Cl(K).
If gcd(q,m)=1 this is equivalent to [P_1] belonging to m Cl(K), by Bezout. If gcd(q,m)!=1 retain the exact condition q[P_1] in m Cl(K). Thus one gets a genuine global class-group obstruction without needing to assume that the class group has no m-torsion.

The small exact norm equation 1^3+242*1^3=3^5 illustrates the exceptional case: q=3,m=5,D=242=2*11^2 is cube-free, and the two valuations above 3 are 4 and 1, not multiples of 5. This is not a Beal counterexample because its third term is not a perfect power of exponent >2. It shows why the unrestricted argument cannot assert (alpha)=J^m in every characteristic placement.

## 4. Complete Selmer-class formulation

For any number field K and integer m>=2 let
 S_m(K)={ [u] in K^*/K^{*m} : v_P(u)=0 mod m for every finite prime ideal P }.
This is the multiplicative m-Selmer group with empty exceptional set. It is finite and fits in the standard exact sequence
 1 -> O_K^*/(O_K^*)^m -> S_m(K) -> Cl(K)[m] -> 1.
For completeness, write (u)=J^m. Sending [u] to [J] gives the displayed map, independent of the representative u. Its kernel is precisely the unit classes: if J=(gamma), u/gamma^m is a unit. Each m-torsion ideal class has a representative J with J^m principal and therefore arises. This proves exactness. Dirichlet's theorem then gives
 |S_m(K)|=m^(r_1+r_2-1)*gcd(m,|mu(K)|)*|Cl(K)[m]|.
For the pure fields above mu(K)={+1,-1} because there is a real embedding. The exact cardinality is m^((q-1)/2)*gcd(m,2)*|Cl(K)[m]|.

When q does not divide a, [alpha] belongs to S_m(K), not necessarily the subset of unit classes. When q divides a, the class obstruction of section 3 must hold. If it does hold, select any fractional ideal J_0 with m[J_0]=-[P_1/P_0] and a generator beta of P_1/P_0*J_0^m. Then [alpha/beta] belongs to S_m(K). Thus every possible alpha lies in a SINGLE explicitly defined affine coset beta*S_m(K) in K^*/K^{*m}; the exceptional placement does not require inventing extra independent unit classes. Different choices of beta give the same coset. No computational assumption about the absence of m-torsion is made.

This is the complete ideal-valuation classification, not a converse for solutions: one must still impose alpha=b+theta*z, the original coefficient/power restrictions, the norm sign when relevant, primitivity and integrality. The coset may be nonempty without containing any genuine solution. Conversely a verifier that enumerates only units when Cl(K)[m] is nonzero need not be sound.

## 5. The degenerate coefficient D=1: cyclotomic descent

If D=1 use F=Q(zeta_q), lambda=1-zeta_q. The norm equation factors as
 b^q+z^q=product_(i=0)^(q-1) (b+zeta_q^i*z).
Outside the unique prime (lambda) over q the factors are pairwise coprime as ideals: a common divisor divides z times a difference of distinct roots of unity, hence divides z and b or lies over q. Both b,z are coprime. All valuations outside lambda in each factor are therefore multiples of m.

Put delta=1 if q divides a and delta=0 otherwise. If delta=0, every factor is a lambda-unit. If delta=1, b,z are q-units, q divides b+z, and the nonzero-index factors have lambda valuation exactly 1 by the same two-term calculation as section 3. Thus
 [(b+zeta_q*z)/lambda^delta] belongs to S_m(F).
Also the rational factor b+z is a signed mth power when delta=0 and is of the form +/-q^(m-1)*h^m when delta=1: away from q its valuations are multiples of m, while at q LTE gives v_q(b+z)=m*v_q(a)-1. These assertions preserve the sign when m is even. The cyclic conjugates give equivalent constraints; they need not be independent.

The cyclotomic unit rank is (q-3)/2 and its roots of unity have order 2q. The Selmer sequence applies including all torsion. This handles D=1 even when m=q or m=4. Combined with section 1, every hypothetical Beal counterexample falls under one of the two uniform descent formulations.

## 6. Why repeating auxiliary-prime sieves cannot by itself solve the general problem

Here is a precise obstruction to a naive extension of the F52–F57 local tests. Fix any m>=3, odd prime q, integer r>=3 coprime to q, and positive q-power-free D>1. Fix any finite set T of rational primes with any desired finite precisions. One can construct positive pairwise coprime bases a,b,c>1 satisfying
 b^q+c^r = a^m modulo every prescribed prime power,
with c^r=D*z^q, and with alpha=b+theta*z a LOCAL mth power in every completion of K at primes over T. In fact exact local solutions exist simultaneously for this fixed b,z and suitable local a_ell.

Proof: choose z positive supported on T union primes dividing D (add another prime if necessary to ensure c>1). For each prime ell in this union choose a nonnegative v_ell(z) satisfying q*v_ell(z)+v_ell(D)=0 mod r; possible since gcd(q,r)=1. Make these exponents arbitrarily large on T, in particular v_ell(z)>2*v_ell(m) and large enough for all requested precisions. Then D*z^q is an exact positive rth power c^r. Choose a prime w outside the support and T, and set b=w^m. At every place of K over T, b is an mth-power unit and alpha/b=1+theta*z/b is sufficiently close to 1 for Hensel's lemma (v(alpha/b-1)>2*v(m)), because theta is integral. Hence alpha is locally an mth power there. Its norm is also locally an mth power in Q_ell, either by taking norms on the local product or by Hensel applied near w^q; obtain a unit root a_ell with a_ell^m=b^q+D*z^q. Choose positive integral a>1 by CRT to approximate a_ell at the requested precisions and to be 1 mod every prime dividing b or c outside T. At T it is already a unit. Therefore gcd(a,b)=gcd(a,c)=gcd(b,c)=1. This proves the claimed finite-local existence. It does NOT prove that alpha is a global mth power or that a^m=b^q+c^r as integers.

Consequently, a fixed finite collection of tests using only the local norm equation and local realizability of an mth-power class cannot refute even a fixed coefficient D in the unrestricted problem. The zero-coordinate and divisible-z placements matter. F52–F57 succeeded because the global support reduction forced additional nontrivial coefficient classes on A, and prevented this escape at suitable primes. That is a different situation. This proposition does not rule out finite mathematical certificates built from stronger global information, nor does it claim that every Selmer class has a global solution. It isolates the missing universal ingredient.

The discriminant formula also explains why the family of fields itself is not uniformly bounded: q and rad(D) are unbounded among the available input parameters, and the Minkowski bound scales with sqrt(|disc(K)|). It has not been proved that all hypothetical solutions have unbounded D; rather no uniform bound on their coefficients has been derived. A finite list for each fixed field is not a finite list for all exponents or coefficients.

## 7. A precise uniform target

Independently of the descent, a sufficient way to replace infinitely many signatures by one finite problem is a uniform height bound. Let positive coprime X=a^x,Y=b^y,Z=c^z satisfy X+Y=Z, x,y,z>=3. The all-cube case is impossible by FLT. Otherwise
 1/x+1/y+1/z <= 1/3+1/3+1/4 = 11/12,
 rad(XYZ)=rad(abc) <= abc <= Z^(11/12).
Suppose a uniform effective abc-type inequality Z <= K*rad(XYZ)^(23/22) were available, even only for these perfect-power triples. Then
 Z <= K*Z^(23/24), hence Z <= K^24.
Every base >=2 would have exponent <=log_2(K^24); a base 1 can be represented with exponent 3. An explicit K would give a genuine finite, global reduction; a non-effective K establishes only finiteness. The ordinary abc conjecture would imply such an inequality for epsilon=1/22. This is a conditional deduction, not an established uniform inequality, not a proposed detour through proving all of abc, and not a proof of Beal. The known Darmon–Granville theorem gives finiteness for each fixed hyperbolic signature, not the required uniform effective bound.

The research objective is now either a uniform obstruction to simultaneous descent classes for the three legs, or a uniform effective bound specific to primitive perfect-power triples. Do not increment a signature exclusion counter as a substitute for either objective.

## 8. Executed checks and limits

verifyF58.mjs was actually executed in the JS tool runtime: 3196 unit residues modulo q^2 (q primes 3..31), 180 exact digit-lifting fixtures for the exceptional valuation pattern (m distinct odd prime in the tested fixtures), 148 local integral-basis exponent patterns, 78788 basis multiplication-carry identities, and 30 constructive finite-local examples with three distinct odd prime exponents. All passed. These are regression tests of the exact identities, not a finite proof of the universal statements. The general m>=3 and cyclotomic case are proved algebraically above, not independently tested in a CAS here. No class-number computation for arbitrary q,D, no proof of a uniform bound, and no new whole Beal signature. The earlier F52–F57 chain was not independently replayed in F58. Mac BNF untouched.

References: standard multiplicative Selmer exact sequence, SageMath number field documentation https://doc.sagemath.org/html/en/reference/number_fields/sage/rings/number_field/selmer_group.html (Cremona et al.); known Darmon–Granville theorem and abc connection, Nils Bruin https://www.cecm.sfu.ca/~nbruin/research.shtml and Abderrahmane Nitaj https://nitaj.users.lmno.cnrs.fr/abc.html. The pure-field local identities and affine-coset formulation are derived above; no claim of novelty or external peer review.

Reproduce: node beal-search/verifyF58.mjs
