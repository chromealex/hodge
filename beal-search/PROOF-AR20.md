# PROOF-AR20 — Product-preserving double redistribution as a relaxed descent certificate

## 1. Statement

Let X,Y,Z>1 be pairwise coprime positive integers with X+Y=Z, and suppose X and Z are exact powers of exponents p,r>=3, respectively. If the quadratic discriminant Delta=Y^2-4XZ is a nonnegative integer square, then there are two primitive additive triples of strictly smaller height whose terms are exact powers of exponents >=3. No power condition on Y or on the intermediate redistributed terms is needed for this implication. In particular it applies to a hypothetical Beal counterexample. This is a conditional descent certificate, not a proof that every counterexample has such a square discriminant.

## 2. Exact double redistribution and factor recovery

The discriminant condition is equivalent to positive integers U,V with U+V=Y, UV=XZ. Necessity follows by Delta=(U-V)^2. Sufficiency follows from U,V=(Y±sqrt(Delta))/2: the square root has the parity of Y by the identity Delta=Y^2 mod 4, and is strictly less than Y because XZ>0. Also gcd(U,V)=1 since any common prime divides Y and XZ, which are coprime. In fact U,V>1 since U=1 would imply Y=1+XZ>Z. These statements require no power condition.

Define A=gcd(X,V), B=gcd(X,U), C=gcd(Z,U), D=gcd(Z,V). Because X,Z and U,V are separately coprime, unique factorization gives pairwise coprime A,B,C,D, allowing units, with
 X=A B, Z=C D, U=B C, V=A D.
The equality Z-X=Y=U+V gives (C-A)D=(C+A)B, so C>A. Since gcd(B,D)=gcd(A,C)=1, reduction to lowest terms gives exactly
 B=(C-A)/g, D=(C+A)/g, g=gcd(C-A,C+A) in {1,2}.
If Y is even, then X,Z are odd, all A,B,C,D are odd, g=2, and (C-A)/2,(C+A)/2 have opposite parities. Contradiction. Thus Y is odd and exactly one of A,B,C,D is even. By interchanging U and V if necessary, put this even factor in A or C (that interchange simultaneously swaps A,B and C,D). Now A,C have opposite parity, so g=1. We get a canonical choice of orientation, determined by requiring the unique even prime block in A or C, with
 B=C-A, D=C+A,
 A+B=C, A+C=D,
 Y=A^2+C^2.
In particular all prime divisors of Y are 1 mod4: Y is odd, and if an odd prime dividing it divided A or C then it would divide both, impossible. Otherwise -1 is a square in its residue field, forcing prime congruent to 1 mod4. This parity and prime-support constraint is unconditional for ordinary primitive triples admitting the redistribution.

Conversely, take coprime A,C with C>A>=1 and opposite parity. Put B=C-A,D=C+A. All four factors are pairwise coprime, since the only possible common prime of B,D divides 2 and they are odd. Define X=AB,Z=CD,Y=A^2+C^2,U=BC,V=AD. These are positive primitive additive triples X+Y=Z and U+V=Y, UV=XZ. Hence the above classification is exact, with no search over factorizations beyond extracting the gcds once U,V are known.

## 3. Hidden power-preserving descent

Because AB=X is a pth power and gcd(A,B)=1, both A and B are pth powers, including a possible unit. Likewise C,D are rth powers. The two recovered identities
 A+B=C, A+C=D
therefore yield two primitive additive triples of respective exponent labels (p,p,r) and (p,r,r). All their terms exceed 1: if A or B is 1, the identity A+B=C gives consecutive nontrivial powers with exponents >=3, excluded by Mihailescu, unless both are 1, which makes C=2, also impossible. C>A and D>C already ensure C,D>1. Both heights C,D are strictly smaller than Z=CD since C,D>1. Thus the original square-discriminant condition alone guarantees a genuine descent even when Y,U,V are not perfect powers. This strengthens the AR17-style strategy in one specific way: perfect-power preservation of the intermediate redistributed terms is unnecessary. The exact products and primitive factor recovery supply it indirectly. It does not show existence of a square discriminant.

If a hypothetical Beal counterexample is minimal by height, Delta cannot be a nonnegative square for either choice of unchanged leg Y. This is a necessary restriction on a minimal counterexample, not an unconditional exclusion of its signature. Quantitatively, any such redistribution needs Y/X>2+2sqrt(2): Delta>=0 gives Y^2>=4X(X+Y); equality is impossible at positive rational Y/X. In particular only the larger of the two original legs can be the unchanged one.

For example, the ordinary non-Beal triple 6+29=35 has Delta=1, and 14+15=29 with 14*15=6*35. Orient U=15,V=14; the recovered factors A=2,B=3,C=5,D=7 give the two smaller identities 2+3=5 and 2+5=7. This is a positive control for the construction, not a counterexample to Beal.

## 4. Connection to established repeated-exponent exclusions

The first recovered identity is a^p+b^p=c^r, and the second is a^p+c^r=d^r, with primitive positive bases all >1. Thus any proven exclusion of either labeled equation automatically excludes the square-discriminant branch for that pair p,r, even without assuming that Y is a power. For instance, Darmon–Merel and Poonen exclude nontrivial primitive integer solutions of s^k+t^k=w^2 for k>=4 and s^k+t^k=w^3 for k>=3. Poonen's latter statement is unconditional using the subsequently established modularity theorem. The first recovered identity is therefore impossible if 3|r, or if 2|r and p>=4. When r is odd, the second identity can be written d^r+(-c)^r=a^p, so it is excluded if 3|p, or if 2|p and r>=5. No signed conversion of a difference of even powers to a positive sum is claimed. These are applications of known results, not new unconditional exclusions of original Beal signatures.

For the literature: B. Poonen, Some diophantine equations of the form x^n+y^n=z^m, Acta Arithmetica 86 (1998), 193–205, DOI 10.4064/aa-86-3-193-205; H. Darmon and L. Merel, Winding quotients and some variants of Fermat's Last Theorem, J. reine angew. Math. 490 (1997), 81–100, DOI 10.1515/crll.1997.490.81. The survey A. Ratcliffe and B. Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688, catalogues solved families. Preliminary web searches on 2026-12-09 for product-preserving factor exchange, primitive additive triples, and repeated-exponent equations located these related results, but did not establish scientific priority for the specific double-redistribution descent criterion. This is elementary gcd algebra with a conditional arithmetic application; record as PRIORITY UNRESOLVED, no novelty assertion. Classical results are not claimed original.

## 5. Scope

This result is for product-preserving redistribution of two original terms with one original leg held fixed and becoming the sum of the redistributed terms. If an unordered pair has the same product and the same absolute difference as the original pair (X,Z), the pair is identical, as the pair is determined by the positive difference and product. If the original largest term Z is fixed, a new pair with sum Z and unchanged product is also identical; making a different term largest cannot decrease height below Z. Thus for this exact product-preserving, fixed-one-term strategy the only possible strict ordinary redistribution is the square-discriminant case above. It does not cover modifying products or all three terms. No universal existence, no unconditional new solved Beal signature, no proof of Beal. Mac BNF untouched.

Reproduce node beal-search/verifyAR20.mjs. Exact finite BigInt regression of the discriminant equivalence, gcd recovery, parity and prime support, and positive ordinary examples; no actual Beal counterexample is known or asserted.
