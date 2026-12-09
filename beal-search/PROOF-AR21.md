# PROOF-AR21 — Signed weighted redistribution and one-sided power certificates

## 1. Exact signed reconstruction

Let X,Y,Z>1 be pairwise coprime positive integers with X+Y=Z, X an exact pth power and Z an exact rth power, p,r>=3 (Y need not be a power). Fix positive integer weights s,t and sign eps=+1 or -1. Seek positive integers U,V with UV=XZ and Y=sU+eps*tV. Put Delta=Y^2-4*eps*s*t*XZ. This is equivalent to Delta being a nonnegative integer square H^2 and the following divisibility/positivity tests. For eps=+1 try both signs in sU=(Y±H)/2, tV=(Y∓H)/2, requiring both numerators positive and the quotients by s,t integral. For eps=-1 the unique possible choice is sU=(Y+H)/2, tV=(H-Y)/2, requiring positive integers U,V. The parity of H agrees with Y by reduction modulo 4. Multiplication proves UV=XZ; no approximation is involved. A square alone is not sufficient with general weights.

Necessarily gcd(U,V)=1 since a common prime would divide Y and XZ. Define A=gcd(X,V), B=gcd(X,U), C=gcd(Z,U), D=gcd(Z,V). These four factors are pairwise coprime, allowing units, and X=AB, Z=CD, U=BC,V=AD. Hence
 (C-eps*t*A)D=(s*C+A)B.
The left factor C-eps*t*A is positive. Write g=gcd(C-eps*t*A,s*C+A). Reduction gives exactly
 g B=C-eps*t*A, g D=s*C+A.
In addition gcd(g,A C)=1: a prime dividing g and A would divide C by the first relation, and one dividing g and C would divide A by the second. Combining the relations gives g | (1+eps*s*t), with divisibility of zero interpreted in the usual sense. The case eps=-1,st=1 is degenerate; the bound on g by |1+eps*st| is not available there. Also gcd(t,C)=gcd(s,A)=1, by the first and second relations respectively and coprimality of A,B,C,D,g with the relevant terms.

Conversely choose coprime A,C>=1, positive s,t, sign eps, C-eps*t*A>0, and define g,B,D by the above reduced quotients. If A,B,C,D are pairwise coprime, X=AB>1, Z=CD>X, Y=CD-AB>1, then U=BC,V=AD satisfy the signed weighted relation and product exactly. The pairwise coprimality check is essential: it is not automatic for arbitrary A,C,s,t.

## 2. Two independent sufficient power-preserving certificates

Because X and Z are exact powers and the recovered factors are coprime, A,B are exact pth powers and C,D exact rth powers. Units are allowed in factorization. The exact identities become
 eps=+1: t A+g B=C;
 eps=-1: t A+C=g B;
 both signs: A+s C=g D.

Certificate I: if t and g are exact pth powers (possibly 1), the first identity is a primitive additive triple of powers with labels (p,p,r) for plus, (p,r,p) for minus. It is primitive because gcd(tA,C)=1, established in section 1. It is a strict height descent when C<Z for plus (equivalently D>1), or gB<Z for minus. No assumption on s being a power or on g being an rth power is needed. The height in the minus case is gB, not C.

Certificate II: if s and g are exact rth powers (possibly 1), the second identity is a primitive additive triple with labels (p,r,r). Primitivity follows from gcd(A,sC)=1. Its height gD is strictly below Z=CD iff g<C. No condition on t being a power or on g being a pth power is needed.

In either certificate the new terms are positive; if a term were 1 the two others would be consecutive perfect powers of exponents >=3, impossible by Mihailescu's theorem (two units would sum to 2, also impossible). Thus a certificate with the displayed premises implies a genuinely smaller primitive nonunit Beal counterexample. In the plus branch g<=C-tA<C automatically, so Certificate II needs no additional height test. For both certificates simultaneously it suffices to take t a pth power, s an rth power, and g an lcm(p,r)th power, with the appropriate height tests. One-sided conditions are weaker and are the main point. For eps=+1,s=t=1 the AR20 construction is recovered after its parity orientation; the factor g may be 2 before that orientation.

## 3. Necessary restrictions and what changes in the signed branch

If the original triple is a hypothetical minimum-height Beal counterexample, neither Certificate I nor II can succeed, for any weights and either sign. This is a restriction on such a minimal triple, not a proof of its nonexistence.

For plus, a necessary condition is Y^2>=4st XZ; equivalently Y/X>=2st+2 sqrt(st(st+1)). Increasing positive weights therefore makes this particular balance obstruction worse, not better. For minus, Delta=Y^2+4st XZ is always positive, so this real obstruction disappears, although the exact square, divisibility, coprimality, power and height tests remain. If st>1 and |1+eps st| has no nonunit pth-power divisor, Certificate I requires g=1; the analogous statement holds for r and Certificate II. This follows from g dividing 1+eps st. No universal existence of weights with g=1 is asserted.

A concrete non-Beal positive control is A=2,C=3,s=1,t=1,eps=+1: B=1,D=5 yields X=2,Y=13,Z=15, U=3,V=10. A fully nonunit signed control can be found with A=2,C=3,s=1,t=2,eps=-1: g=gcd(7,5)=1,B=7,D=5, X=14,Z=15,Y=1, so it is excluded by Y>1. Instead use the explicit signed control A=3,C=5,s=1,t=2,eps=-1: g=gcd(11,8)=1,B=11,D=8, X=33,Z=40,Y=7, U=55,V=24. Then 55-2*24=7, 55*24=33*40, and the recovered identities 6+5=11 and 3+5=8 both have smaller heights than 40. All four factors are pairwise coprime. This shows a signed redistribution with Y<X, impossible in the positive-weight branch; it is not a Beal example and the weights need not satisfy the power conditions in an ordinary control.

## 4. Scope and priority

Preliminary literature search 2026-12-09: generalized Fermat descent weighted factorization and gcd factorization, Beal conjecture; related A. Ratcliffe and B. Grechuk, Generalized Fermat equation: A survey of solved cases, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688. The arithmetic used here is elementary factorization and gcd algebra; Mihailescu's theorem is known. The specific signed weighted extension of AR20 with two independent power/height certificates is recorded as PRIORITY UNRESOLVED. This preliminary search does not establish novelty or constitute a comprehensive audit. No independent review, no new unconditional solved signature and no proof of Beal. In particular removal of the real balance obstruction is not proof of an exact square or a successful certificate.

Reproduce node beal-search/verifyAR21.mjs. Exact finite BigInt tests check reconstruction and gcd identities, signed quadratic equivalence, height criteria and ordinary controls. No actual Beal counterexample is asserted. Mac BNF untouched.
