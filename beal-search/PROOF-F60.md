# PROOF-F60 — uniform discriminant gap and simultaneous local approximation barrier

## Research direction and precise outcome

Continue F58-F59 without enumerating individual signatures. We derive an unconditional lower bound on the minimal discriminant of a Frey curve attached to any hypothetical primitive Beal counterexample, including repeated exponents and exponent 4. A weaker-than-full Szpiro-type upper bound on this restricted family would then give an effective finite problem if its constant were explicit. We also prove that the local realizability of the three joint elements of F59 can be satisfied simultaneously at any finite list of primes by global primitive integer triples which are not solutions. Neither result proves Beal, and no new whole signature is excluded. We do not claim novelty relative to the literature on abc and Szpiro.

## 1. Uniform discriminant gap from the size of all three terms

Suppose X=a^p, Y=b^q, Z=c^r are positive pairwise coprime integers with X+Y=Z and p,q,r>=3. Let S=min(X,Y), L=max(X,Y)=Z-S, and R=rad(XYZ). Write x,y,z for the exponents on L,S,Z, respectively (so x,y are a possible permutation of p,q, while z=r). Since L>=Z/2 and S>=1,

 4*(XYZ)^2 = 4*(L*S*Z)^2 >= Z^4*S^2 >= Z^4.

Every prime in R divides the corresponding base. Hence

 R <= L^(1/x) S^(1/y) Z^(1/z) <= Z^(1/x+1/z) S^(1/y).

The all-cube case x=y=z=3 is impossible by Fermat's Last Theorem. We now cover all other exponent choices without any bound on their sizes.

Case A: x,z are not both 3. Then 1/x+1/z<=7/12 and 1/y<=1/3. Consequently

 R^(32/5) <= Z^(56/15) S^(32/15) <= Z^4 S^2.

The last inequality is equivalent to S^(2/15)<=Z^(4/15), true since 1<=S<=Z.

Case B: x=z=3. Then y>=4. Write Z=k^3 and L=l^3 with positive integers k>l. Necessarily k>=2 and

 S=k^3-l^3 >= k^3-(k-1)^3 = 3k^2-3k+1 >= k^2 = Z^(2/3).

This gap between two distinct cubes is essential: treating S as an arbitrary positive number would lose a uniform exponent saving in this case. Since R<=Z^(2/3) S^(1/4),

 R^(32/5) <= Z^(64/15) S^(8/5) <= Z^4 S^2.

The last inequality is equivalent to S^(2/5)>=Z^(4/15), exactly implied by the cube gap. Thus in both cases we have the unconditional necessary inequality

 4*(XYZ)^2 >= R^(32/5).

This proof is not an asymptotic argument and has no unproved height input. It applies even when a base is 1, provided the terms are positive and the exponents meet the stated assumptions.

## 2. Stronger threshold for distinct odd prime exponents

If x,y,z are distinct odd primes, put s=1/x+1/z and t=1/y. Then s<=8/15 and s+t<=71/105, by the smallest distinct odd primes 3,5,7. Set lambda=log(S)/log(Z) in [0,1]. For kappa=15/2 the linear function

 4+2*lambda-kappa*(s+t*lambda)

is nonnegative at lambda=0 (kappa*s<=4) and lambda=1 (kappa*(s+t)<=71/14<6). It is therefore nonnegative throughout the interval. This proves

 R^(15/2) <= Z^4 S^2 <= 4*(XYZ)^2.

More generally, for any exponent choices one obtains a valid threshold min(4/s,6/(s+t)) by the same endpoint argument. When the two large exponents are both 3, the cube-gap constraint lambda>=2/3 strengthens the endpoint bound; section 1 deliberately uses the simple uniform value 32/5. We do not assert these constants are optimal.

## 3. Exact relation to the minimal Frey discriminant and conductor

Permute and change signs of the primitive terms to obtain A+B=C with B even and A=-1 mod4. This does not change the absolute product XYZ or R. Consider

 E: y^2=x(x-A)(x+B).

Its integral invariants are c4=16*(A^2+AB+B^2), Delta=16*(ABC)^2. At every odd prime dividing ABC, c4 is a unit, so the model is minimal multiplicative there. At other odd primes the discriminant is a unit and there is good reduction.

Write e=v2(B)>=3 (the even term is a perfect power of exponent at least 3). If e=3 the discriminant valuation is 10, below 12, so the integral model is already minimal at 2: any integral model with strictly smaller discriminant valuation would have to decrease it by a positive multiple of 12. If e>=4, use x=4u, y=8v+4u. The resulting equation is

 v^2+uv=u^3+((B-A-1)/4)u^2-(AB/16)u.

Its coefficients are integral by the normalization, c4=A^2+AB+B^2 is odd, and discriminant is (ABC)^2/256. Thus it is minimal at 2 as well. This reuses the explicit transformation of F18 but covers the omitted e=3 case. In all cases,

 |Delta_min(E)| >= (XYZ)^2/256.

It follows from sections 1 and 2 that every hypothetical primitive Beal solution must satisfy

 |Delta_min(E)| >= 2^(-10) R^(32/5),

and for distinct odd primes it must satisfy the stronger

 |Delta_min(E)| >= 2^(-10) R^(15/2).

Also |Delta_min(E)|>=2^(-10) Z^4. These are simultaneous lower bounds, not upper bounds.

Let N(E) be the conductor. The odd part equals the odd part of R, by the multiplicative/good reduction dichotomy proved above. The standard bound for the conductor exponent of an elliptic curve over Q at 2 is f_2<=8, including additive/wild reduction; see https://mathworld.wolfram.com/EllipticCurveConductor.html and Silverman's standard conductor theory. Because 2 divides R, N(E)<=2^7 R. In particular

 |Delta_min(E)| >= 2^(-10-7*(32/5)) N(E)^(32/5).

No conductor bound with f_2=1 is assumed in the exceptional e=3 case.

## 4. Precise sufficient uniform upper bound (NOT proved)

The ordinary Szpiro conjecture predicts |Delta_min(E)| <= K_epsilon*N(E)^(6+epsilon) for every epsilon>0. See Encyclopedia of Mathematics, https://encyclopediaofmath.org/wiki/Szpiro%27s_conjecture . We do not assume or prove it. The lower bound above gives a much narrower target: it suffices to prove a single inequality of the form

 |Delta_min(E)| <= K*N(E)^(31/5)

on the restricted Frey family of primitive perfect-power triples only. Here 31/5=6.2<32/5=6.4. More generally any fixed exponent below 32/5 would suffice; for distinct odd primes any fixed exponent below 15/2 would suffice in that subfamily. These are consequences of the lower bounds, not new unconditional upper estimates.

For an explicit illustration, if the 31/5 upper estimate held with K>=1, put

 C0=2^(10+7*(31/5))*K = 2^(267/5)*K.

Combining the two discriminant bounds and N<=2^7 R gives R^(1/5)<=C0, hence R<=C0^5. Since Z^4<=2^10*|Delta_min(E)|<=C0 R^(31/5), we get

 Z <= C0^8.

Thus all possible primitive counterexamples would have bounded positive integer terms, uniformly in every exponent. An effective explicit K would give a genuine finite check (whether feasible in practice is a separate issue). A non-effective K gives finiteness but not an explicit cutoff. Even such a bound would not by itself prove that the finite exceptional set is empty. No value of K and no proof of the required upper estimate have been obtained. This avoids conflating the ordinary Szpiro discriminant with the modified Szpiro height bound, which are different statements.

## 5. All three local descents can be simultaneously approximated

We now strengthen the finite-local limitation of F58 in the direction proposed in F59. For distinct odd prime exponents p,q,r, fix any finite set T of rational primes, and fix for each ell in T a local triple a_ell,b_ell,c_ell in Z_ell, all nonzero, at most one divisible by ell, and satisfying

 a_ell^p+b_ell^q=c_ell^r.

Such local triples always exist, even for arbitrary positive exponents >=3: take b_ell=1, a_ell=ell^h with h so large that ph>2*v_ell(r), and solve c_ell^r=1+ell^(ph) near c_ell=1 by Hensel. Nonzero, primitive local solutions result. The real equation also has positive solutions.

For the distinct odd primes, construct the F59 common local finite etale algebra with signed parameters a_ell,b_ell,-c_ell. All three distinguished elements are invertible since their absolute norms in their own target algebras are the nonzero local perfect-power terms. Their images in the common algebra are also invertible.

There is a neighborhood of this local triple in Z_ell^3 in which:
 (i) the common etale algebras (and all three target subalgebras) are isomorphic;
 (ii) under these isomorphisms, the three distinguished elements have identical finite valuations and identical multiplicative power classes modulo their respective target exponents.

Proof: if (a,b,c) is sufficiently close coordinatewise, each ratio a/a_ell, b/b_ell, c/c_ell lies arbitrarily close to 1 in Q_ell^*. The power map of any fixed positive degree maps a neighborhood of 1 onto a neighborhood of 1, by Hensel (or the local logarithm on a sufficiently small neighborhood). Choose roots near 1 of degrees qr,pr,pq of these ratios, respectively. Scaling U,V,W by these roots defines an exact isomorphism of the finite etale algebras and restricts to the three target subalgebras. The corresponding distinguished elements then approach the original invertible elements, componentwise in finite products of local fields. Their ratios approach 1. A sufficiently small neighborhood of 1 consists of units and of pth, qth or rth powers in the corresponding finite extension field, again by Hensel. With finitely many components and three elements a common sufficiently small neighborhood exists. This proves (i)-(ii), including ramified characteristic placements. It does not assert that any prescribed global Selmer class exists.

Finally approximate the local triples at all ell in T with positive integer bases a,b,c>1 using CRT at sufficiently high precision. Choose a first. When choosing b, impose also b=1 mod every prime dividing a outside T. When choosing c, impose c=1 mod every prime dividing ab outside T. At primes in T the local pairwise primitivity is already preserved by approximation. Thus the global bases are pairwise coprime. After a,b are fixed there are infinitely many allowed c in a positive arithmetic progression, so avoid the at most one value satisfying the exact integer equation. We have constructed a primitive global non-solution satisfying simultaneous local congruences, valuation patterns and power classes of all three distinguished elements at every prescribed finite list of primes.

This is an element-level local approximation theorem. It does not say that the global ideal equations of F59 hold at untested primes; indeed those conditions and the actual rational norm equality cannot be replaced by the finite local data. Nor does it rule out an adaptive or global finite certificate using additional information, the global class groups, or a fixed field family. F58's result fixes D for one norm equation; here the field parameters may vary but all three local elements are simultaneously respected. In particular, increasing a predetermined list of auxiliary primes while checking only local realizability is not a strategy for a uniform contradiction.

## 6. Executed regression checks and limits

verifyF60.mjs executed successfully in the JS tool runtime after replacing an initial slow CRT enumeration (which timed out and is not counted) with extended-Euclidean modular inverses. Actual PASS counts:
 - 478 ordered cube-gap fixtures with the larger cube at least half the largest term, including exact raised-integer discriminant-envelope comparisons;
 - 1522 primitive additive triples tested against the general radical envelope and 1522 against the example envelope for largest exponents 3,5 and smallest exponent at least 7 (these are tests of inequalities, not actual Beal solutions);
 - 720 distinct ordered prime-exponent signatures (primes 3..31), exact rational endpoint comparisons;
 - 50 integral dyadic Frey model fixtures (including e=3 and e>=4) verifying discriminant scaling and the unit c4 condition;
 - 5 constructive simultaneous local triples, including repeated and even exponents, and 75 exact norm-valuation checks across the three signed target sums at 5 primes per triple.

The finite local tests verify valuations of rational target sums and CRT congruences; the full local algebra and power-class assertion is proved by the neighborhood argument, not independently tested in a CAS. The upper bound in section 4 was NOT proved or numerically certified. No independent standalone Node/CAS run. No new signature, no full verification of F13-F59, no Mac BNF action.

Next F61: seek a genuinely uniform UPPER estimate for the discriminant on the restricted Frey family, or a global obstruction using arithmetic data not lost under the simultaneous approximation theorem. Do not resume indefinite pair enumeration or treat this conditional reduction as a proof of Beal.

Reproduce: node beal-search/verifyF60.mjs
