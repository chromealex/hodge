# PROOF-AR14 — Rigidity under a fresh disjoint multiplicative direction

## 1. Statement

Let X,Y,Z>1 be pairwise coprime positive integers, X+Y=Z, such that every nonzero prime valuation of XYZ is at least 3. This includes every hypothetical primitive nonunit Beal counterexample but does not require each term to be a perfect power. Let w>1 be an integer with gcd(w,XYZ)=1. Put u=X/Z, v=Y/Z, and let G be the rational saturation of the positive group <u,v,w>. Thus its elements are rational positive numbers expressible as u^a v^b w^c with rational exponents.

Then the only positive ordered solutions A+B=1 in G are (u,v),(v,u), and allowing signs produces only the six pairs of AR13. In particular no new primitive additive triple, of smaller or larger height, can be obtained by this enlargement. The result is not a statement about extensions in which the new generator shares prime support with XYZ, or about adjoining several independent generators.

## 2. Reduction to one scaled term

Write A=u^a v^b w^c and B=u^d v^e w^f, all exponents rational. Because the four prime supports are nonempty and disjoint, the valuations on the first three supports are respectively positive multiples of R1=(a,d), R2=(b,e), R3=(-a-b,-d-e), while on the fourth support they are multiples of R4=(c,f).

The valuation rule for A+B=1 restricts each direction to zero or one of the positive rays (1,0),(0,1),(-1,-1). The first three directions sum to zero. As proved in AR13, they are either all zero, or a permutation of the three rays with the same positive rational coefficient lambda.

In the all-zero case A,B have only prime divisors of w in their numerator or denominator, and their valuation directions are proportional to a single ray. In the first two rays one of A,B equals 1, impossible. In the third ray A=B, so A=B=1/2. This would require 2|w, impossible: exactly one of X,Y,Z is even and w is coprime to XYZ. The fourth zero direction also gives A=B=1, impossible.

In the nonzero case write A=N1/N3, B=N2/N3 with primitive positive integers N1,N2,N3 satisfying N1+N2=N3. The valuation rays allocate each original support to exactly one of N1,N2,N3. Therefore, disregarding order, their three values are X^lambda,Y^lambda,Z^lambda, with at most one multiplied by a positive integer F=w^mu for rational mu>=0. Indeed the fourth direction is zero or a single ray, and integrality of all individual valuations follows from rationality and primitive reduction. We have gcd(F,XYZ)=1. All X^lambda,Y^lambda,Z^lambda are integers separately, by their disjoint supports. Conversely any such triple satisfying addition lies in the enlarged group after normalization.

Write g for the gcd of all nonzero prime valuations of XYZ. Then lambda*g is an integer. Fermat's Last Theorem forces g<=2, since otherwise X,Y,Z are all gth powers and satisfy addition. Thus lambda is either a positive integer or a nonintegral positive half-integer, with the latter possible only when all three original terms are squares.

## 3. Integer lambda: exclusion of single-term scaling

Let lambda=n>=1. If Z^n receives the factor F, it is the largest term, so F Z^n=X^n+Y^n. For n>1 the right side is strictly less than Z^n by binomial expansion; for n=1 this forces F=1.

If a leg is multiplied, denote it by X (swap X,Y if necessary). The other two terms Y^n,Z^n satisfy Y^n<Z^n, so addition requires F X^n=Z^n-Y^n or F X^n=Z^n+Y^n. Take any prime P|X and h=v_P(X)>=3. For the minus sign, odd-prime LTE yields v_P(Z^n-Y^n)=h+v_P(n). For P=2, Y,Z are odd, Z-Y=X divisible by 8, hence v2(Z+Y)=1; the odd or even version of LTE gives the same formula. If n>=2 then h+v_P(n)<nh, because v_P(n)<=n-1 and h>=3. This contradicts v_P(F X^n)=nh. For n=1 the minus sign gives F=1.

For the plus sign and odd P, Z=Y mod P and Y is a unit, so Z^n+Y^n is nonzero modulo P. For P=2 the valuation of the sum is exactly 1: for even n use the odd-square congruence modulo 4, for odd n use Z=Y mod 4 and preservation of that congruence. Either contradicts the required valuation nh>=3. The only possible integer case is n=1,F=1, recovering the original triple.

## 4. Half-integer lambda: exclusion using a Pythagorean triple

Now let lambda=n/2 with n odd and positive. Write X=U^2,Y=V^2,Z=T^2. Then U,V,T are pairwise coprime positive integers, U^2+V^2=T^2. Every positive prime valuation of U,V,T is >=2, because the corresponding original valuation is even and >=3.

If T^n receives the factor F, then F T^n=U^n+V^n. For n>=3, U/T,V/T are strictly between 0 and 1, and their squared sum is 1, so their nth-power sum is strictly less than 1. Hence F<1, impossible. For n=1, 1<(U+V)/T<2, so F cannot be a positive integer.

If a leg receives F, denote it by U. We must have F U^n=T^n-V^n or F U^n=T^n+V^n. For n=1, multiplying by the complementary T±V gives F*(T±V)=U. Since gcd(F,U)=1, F=1. But neither T-V nor T+V equals U in a positive nondegenerate Pythagorean triple: T<U+V and T>U. Thus n=1 fails.

For odd n>=3, take any P|U and h=v_P(U)>=2. Since (T-V)(T+V)=U^2, both factors have valuations at most 2h, and T,V are units at P. For odd P, whenever the relevant signed nth-power expression is divisible by P, its base expression is divisible by P: T^2=V^2 mod P, so T=±V mod P and n is odd. Applying LTE gives valuation at most 2h+v_P(n); if the signed expression is not divisible by P its valuation is zero. For P=2, T,V are odd and n odd, so v2(T^n±V^n)=v2(T±V)<=2h. In either case the valuation is strictly less than nh, because v_P(n)<=n-2 for n odd >=3 and h>=2. But v_P(F U^n)=nh. Contradiction.

All nonintegral cases fail. Together with sections 2–3 this proves the positive theorem. A signed solution with one negative entry normalizes to a positive solution by dividing by the positive entry greater than 1, exactly as in AR13. Hence the signed list is unchanged. QED.

## 5. Hypotheses matter: an explicit non-Beal control

Take the primitive triple 9+16=25 and the new generator w=7, coprime to 9*16*25. With lambda=3/2, the new terms are 7*9^(3/2)=189, 16^(3/2)=64, 25^(3/2)=125, and 64+125=189. These are pairwise coprime, and their ratios belong to the rational saturation of <9/25,16/25,7>. For example 64/189=(16/9)^(3/2)/7 and 125/189=(25/9)^(3/2)/7. This shows that the fresh-direction rigidity does not hold for arbitrary primitive additive triples. In particular the step excluding the half-integer case uses the lower bound h>=2, which fails at the root 3. The new triple is not a Beal counterexample.

## 6. Literature and scope

Screened 2026-12-09: rational S-unit equations in finitely generated groups and their saturation, disjoint prime supports, Fermat's Last Theorem, lifting-the-exponent identities. Related general bounds: F. Beukers and H.P. Schlickewei, The equation x+y=1 in finitely generated groups, Acta Arithmetica 78 (1996), 189–199, DOI 10.4064/aa-78-2-189-199; E. Bombieri and W. Gubler, Heights in Diophantine Geometry, Cambridge (2006), section 5.2. Fermat's Last Theorem: A. Wiles, Modular elliptic curves and Fermat's Last Theorem, Ann. Math. 141 (1995), 443–551, with Taylor–Wiles. Standard LTE formulas: https://circles.math.ucla.edu/circles/lib/data/Handout-4781-4926.pdf and https://s3.amazonaws.com/aops-cdn.artofproblemsolving.com/resources/articles/lifting-the-exponent.pdf. These ingredients are known. The particular exact fresh-direction rigidity combining AR13 ray geometry with integer and half-integer exclusions is recorded as a candidate, PRIORITY UNRESOLVED. Searches located related general theory but did not establish scientific priority. No exhaustive audit or independent review.

This is another structural obstruction, not a proof of Beal, not a new unconditional solved signature, and not a constructive bridge to a contradiction. It suggests that the next independent direction must interact with at least one original prime-support block, or that more than one new direction or intermediate sums are needed. It does not imply any such method succeeds. Mac BNF untouched.

Reproduce node beal-search/verifyAR14.mjs. Tests verify local valuation estimates on ordinary primitive additive and Pythagorean triples under the relevant local hypotheses, and the explicit non-Beal counterexample to the unrestricted version. No actual Beal counterexample is used or claimed.
