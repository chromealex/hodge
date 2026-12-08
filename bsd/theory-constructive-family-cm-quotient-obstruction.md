# BSD — the two-quotient CM obstruction and a second constructive sextic

Follow-up to theory-constructive-family-graph-specialization.md. We check a recent prime-values theorem that might remove the simultaneous-prime conjecture from the rank-two construction. We identify a precise obstruction within the split-root even-sextic genus-two construction and derive a companion family with fewer irreducible quadratic factors. The new family has an unconditional rank-at-least-two result, not a rank upper bound. No claim of originality, exhaustive literature coverage, proof-assistant verification, or proof of BSD is made.

## 1. Literature input

N. Achenjang and K. Woo, Prime values of linear forms and a quadratic form: one proof and two arithmetic applications, arXiv:2611.16062, submitted 11 November 2026, https://arxiv.org/abs/2611.16062 . Theorem A (printed p.3, PDF index 2), Theorem 10.1 and Proposition 10.2 (p.39, index 38), Definition 10.4 (p.40, index 39), and the concluding rank argument (p.67, index 66) were visually inspected in https://arxiv.org/pdf/2611.16062 . We have not reconstructed their analytic proof. This is a preprint, not a claim of confirmed peer review.

Their Theorem A covers simultaneous prime values of suitable linear polynomials in two variables and ONE positive-definite quadratic norm form. Their Theorem 10.1 applies it to a Rubin–Silverberg family and establishes infinitely many twists of exact rank two for admissible pairs (mu,lambda) in the model y^2=x(x-mu)(x-lambda). In particular admissibility requires lambda/mu=m^2, m a positive integer congruent to 2 mod 8. For j=1728, the three rational roots form an arithmetic progression, so lambda/mu belongs to {-1,2,1/2}. None is a rational square. Thus their admissible-pair result does not cover our congruent-number curves, regardless of which rational root is translated to zero. This says nothing against their theorem or its other applications.

## 2. Classification within the even-sextic construction

Let a,b,c be distinct nonzero rational numbers and d a nonzero rational number. Consider the smooth projective genus-two curve
    D: s^2=d*(t^2-a)*(t^2-b)*(t^2-c).
The two degree-two quotient morphisms associated with (t,s)->(-t,s) and (t,s)->(-t,-s) have affine equations
    E1: y^2=d*(u-a)*(u-b)*(u-c),
    E2: z^2=d*(1-a*v)*(1-b*v)*(1-c*v).
Here u=t^2, y=s, v=1/t^2, z=s/t^3. The second equation has leading coefficient -d*a*b*c and roots 1/a,1/b,1/c. Quotients have genus one and rational points at infinity.

Suppose both quotients have j=1728. For a cubic with three distinct roots in characteristic zero, j=1728 holds exactly when those roots form an arithmetic progression: after translating their mean to zero, the constant term of the depressed cubic vanishes. Relabel a,b,c with b the middle root, so a=b-h and c=b+h for h!=0. The reciprocal progression cannot have 1/b as middle, as the equation 2/b=1/(b-h)+1/(b+h) would force h=0. If its middle is 1/a, the identity 2/a=1/b+1/c gives h=-3b; if its middle is 1/c the identity 2/c=1/a+1/b gives h=3b. Both cases give the same unordered root set
    {a,b,c}={-2b,b,4b}.
Conversely this set satisfies both progression conditions.

Use this ordering for the roots from now on. Translating and scaling the first quotient via X=d*(u-b), Y=d*y gives E_(3db): Y^2=X^3-(3db)^2*X. The second cubic has leading coefficient e=8*d*b^3, midpoint 1/(4b), and half-spacing 3/(4b) (up to sign). The change X=e*(v-1/(4b)), Y=e*z gives E_(6db^2). Their twist ratio is 2b.

For the rational nonzero parameters N,M, the curves E_N and E_M can be Q-isogenous only if M/N is a square or a negative square in Q. Indeed over Qbar the isomorphism E_N->E_M is given by (x,y)->(r*x,r*sqrt(r)*y), r=M/N, and all geometric endomorphisms are in Z[i], defined over K=Q(i). If sqrt(r) is not in K, an element of G_K negates sqrt(r), hence sends the isomorphism to its negative while fixing all endomorphisms. Every geometric homomorphism is the isomorphism composed with an endomorphism, so a Q-defined homomorphism must equal its negative and vanish. If sqrt(r) is in K then r is a rational square or its negative (square a+bi and use 2ab=0). Conversely in either case E_N and E_M are Q-isomorphic, using E_M=E_(-M) if necessary and the usual rational square rescaling.

Thus both quotients can be isogenous over Q to the same congruent-number curve only if
    b=2*w^2 or b=-2*w^2, w in Q^*.
In the first case none of the six branch points is rational, and the sextic has three irreducible quadratic factors over Q. In the second case only t=+-2w are rational branch points; the other four lie in Q(sqrt(-2)) and the sextic has two irreducible quadratics and two linear factors. In neither case is there a factorization into four rational linear factors and one irreducible quadratic. Rational fractional-linear changes of t preserve the degrees of the closed branch points.

This classification assumes the displayed even-sextic model with three rational squared roots and its two indicated elliptic quotients. It is not a classification of all genus-two constructions, all degree-two covers, arbitrary rational base changes, or all possible methods of producing rank-two twists. Its conclusion only excludes adapting the Achenjang–Woo one-quadratic prime pattern directly within this restricted construction.

## 3. Companion family and explicit points

Take b=-2 and d=1. Define
    A=t^2-4, B=t^2+2, C=t^2+8, F=ABC, N=6F.
Here F has two linear factors and two positive-definite irreducible quadratics. On E_N:Y^2=X^3-N^2*X put
    P=(F*B,F^2),
    Q=(-2*F*C/t^2,8*F^2/t^3).
Check P by B*(B-6)*(B+6)=B*A*C=F. For x=-2*C/t^2,
    x-6=-8*B/t^2,
    x+6=4*A/t^2,
    x*(x-6)*(x+6)=64*F/t^6.
Scaling X=F*x yields the asserted exact point identities. The choice of sign of the second y-coordinate is immaterial.

For every odd positive t>=3 divisible by 3 these factors are positive odd integers and pairwise coprime: their differences are 6 and 12 and none is divisible by 3. On the full rational 2-descent map (X,X-N,X+N), with the standard replacements at the roots, the square-class triples are
    P: (AC,BC,AB)
    Q: (-2AB,-2AC,BC)
    T0: (-1,-N,N)        [T0=(0,0)]
    T1: (N,2,2N)         [T1=(N,0)].
The signs of the four triples are respectively (+,+,+), (-,-,+), (-,-,+), (+,+,+). Their coordinatewise 2-adic valuation parities are respectively (0,0,0), (1,1,0), (0,1,1), (1,1,0). In any relation modulo squares, the signs force the coefficients of Q,T0 equal, the third-coordinate valuation forces both zero, and the first-coordinate valuation forces the T1 coefficient zero. Finally AC is not a square: A lies strictly between (t-1)^2 and t^2 for t>=3 and gcd(A,C)=1. Hence the coefficient of P is also zero.

The four 2-descent images are independent. Since E_N has full rational 2-torsion, the Mordell–Weil rank is at least two by dim E_N(Q)/2E_N(Q)=rank+2. The images of P,Q are independent modulo torsion (use independence of the torsion images and a relation with relatively prime integer coefficients). No condition on Sha is used.

There are infinitely many distinct positive squarefree parameters n with N=n*u^2. If only finitely many n occurred, let S contain all odd primes dividing them, and 3. Take an odd multiple t>=3 of all primes in S. Then A=t^2-4 is coprime to every prime in S and odd and nonsquare. Some prime outside S divides A to odd order. It does not divide B,C or 6, so occurs to odd order in N, contradicting the choice of S. Rescale by (X,Y)->(X/u^2,Y/u^3) to pass to E_n, preserving ranks. Since t is odd, F=5*3*1=7 mod 8 and N=2 mod 8; its square divisor is odd, hence n=2 mod 8.

Thus the companion family yields infinitely many distinct congruent-number curves of rank at least two unconditionally. It reduces the number of irreducible quadratics from three to two in this construction, but does not reduce it to one. No simultaneous primality theorem for the two quadratics has been proved here. Nor has a uniform Selmer upper bound for these new fibers been obtained.

## 4. Decision

The new preprint provides a significant unconditional result for other fixed j-invariants. Its hypotheses cannot be imposed on j=1728 in the indicated family; the elementary quotient computation explains the factorization barrier. The companion sextic gives a second explicit infinite rank-lower-bound family, not an infinite exact-rank-two result. No curve enumeration or machine rank computation was run. The analytic rank and full Sha for these twists remain undetermined. General BSD and the original restricted rank-two converse are still open in this investigation.
