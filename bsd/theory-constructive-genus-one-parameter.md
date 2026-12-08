# BSD — genus-one parameter curve with two fixed square classes

Follow-up to theory-constructive-family-reparametrization-obstruction.md at 35cebe34. The previous obstruction applies to rational parameter spaces. Here we use a positive-rank genus-one parameter curve to fix two square classes of the companion sextic, and prove that infinitely many distinct congruent-number twists of rank at least two still occur. This is not a proof of infinitely many twists of exact rank two, any analytic rank assertion, or BSD. No originality claim is made.

## 1. Parameter curve

Let D be the smooth projective model of
    t^2+2=11u^2,   t^2+8=17v^2.
The function field is the compositum of the two quadratic extensions of Q(t) with radicands (t^2+2)/11 and (t^2+8)/17. Over Qbar their four simple zeros are distinct, and the two square classes are independent. Thus D is geometrically integral, with degree-four map to P^1_t. At each of the four branch values there are two geometric points of ramification index two, and there is no ramification elsewhere, including infinity (both pole orders are even). Riemann-Hurwitz gives 2g(D)-2=-8+8=0, so g(D)=1. The point O_D=(3,1,1) is rational and makes D an elliptic curve.

## 2. Positive rank by one exact doubling

Put d=187. There is a nonconstant morphism
    f:D -> E',   E': Y^2=X(X+2d)(X+8d),
    X=d*t^2, Y=d^2*t*u*v.
Indeed the product on the right is d^3*t^2*(t^2+2)*(t^2+8)=d^4*t^2*u^2*v^2. The displayed rational map extends to the projective smooth curves.

The image of O_D is P=(9d,3d^2). The tangent law for y^2=x^3+a*x^2+b*x gives
    x(2P)=(x(P)^2-b)^2/(4*x(P)*(x(P)^2+a*x(P)+b)).
Here a=10d, b=16d^2. Substitution yields x(2P)=65^2/36. Under the integral short Weierstrass change X'=9X+3a, Y'=27Y, this coordinate becomes 4225/4+3a, which is not an integer. The short integral equation has nonzero discriminant and integral coefficients (expand the translated cubic). The Nagell-Lutz theorem therefore shows that 2P is not torsion, and neither is P. Reference for the standard theorem: https://planetmath.org/NagellLutzTheorem (HTML statement checked).

The point O' =(-3,1,1) also lies on D and f(O')=-P. Subtracting f(O_D) from f gives a pointed morphism of elliptic curves, hence a homomorphism. It sends O' to -2P, a nontorsion point. Thus O' has infinite order in D(Q) with O_D as origin.

## 3. Infinitely many parameters in the required local region

Take the open neighborhood of O_D in D(R) x D(Q_2) x D(Q_3) where t is finite, t>2 over R, t is a 2-adic unit, and t lies in 3 Z_3. This is a genuine neighborhood since t(O_D)=3. The product of these three local elliptic curve groups is compact. In a compact topological group, infinitely many distinct integer multiples of an infinite-order element lie in any prescribed neighborhood of the identity: take differences of a convergent subsequence of positive multiples, chosen with gaps tending to infinity. Thus infinitely many rational points of D lie in this neighborhood, obtained from multiples of O'. The map t has finite fibers, so they give infinitely many distinct rational t in the stated region. We need rational parameters, not integral multiples of three.

Set A=t^2-4, B=t^2+2, C=t^2+8, F=ABC, N=6F. The fixed square-class identities give
    N=1122*A*(uv)^2.
Let a be the unique positive squarefree integer representing the rational square class of A, so A=a*r^2 for some nonzero rational r. Since t is a 2-adic unit and belongs to 3 Z_3, A is a unit at both 2 and 3 and A=5 mod 8, A=2 mod 3 in their local integer rings. Consequently a is prime to 6 and a=5 mod 24. Also a is prime to 11 and 17: at 11 the odd valuation of B=11u^2 forces t to be integral there (otherwise the valuation of B would be twice the negative valuation of t). Then B has positive odd valuation, so t^2=-2 mod 11 and A=-6 mod 11 is a unit. At 17 the same argument with C=17v^2 gives A=-12 mod 17, also a unit. Thus n=1122*a is a positive squarefree integer. Its residue modulo 8 is 2. The twist E_N is Q-isomorphic to E_n because N/n=(r*u*v)^2 is a rational square; rescale coordinates by the corresponding square and cube.

## 4. Independence of the two rational points at these rational parameters

The algebraic identities from the companion sextic hold also for rational t:
    P_t=(F*B,F^2),
    Q_t=(-2*F*C/t^2,8*F^2/t^3)
on E_N:Y^2=X^3-N^2*X. The full 2-descent square-class triples for P_t,Q_t,T0=(0,0),T1=(N,0) are respectively
    (AC,BC,AB),
    (-2AB,-2AC,BC),
    (-1,-N,N),
    (N,2,2N).
For t>2 all A,B,C are positive; their signs give (+,+,+),(-,-,+),(-,-,+),(+,+,+). All A,B,C are 2-adic units and N has valuation one, so the parity triples of the 2-adic valuations are (0,0,0),(1,1,0),(0,1,1),(1,1,0). In any relation over F_2, signs force equality of the Q_t and T0 coefficients, the third valuation coordinate forces both zero, and the first valuation coordinate forces the T1 coefficient zero. Finally AC is a 2-adic unit congruent to 5 modulo 8, so it is not a rational square; the P_t coefficient must vanish. This proves independence of all four descent images. By Mordell-Weil finite generation and full rational 2-torsion, the two non-torsion generators are independent modulo torsion, giving rank E_n(Q)>=2, without assuming Sha finiteness. No search for points is used.

## 5. Infinitely many distinct twists by Faltings

For any fixed positive squarefree a consider the smooth projective curve D_a whose function field is Q(D)(sqrt((t^2-4)/a)). The map t:D->P^1 is unramified above t=2 and t=-2; each has four geometric preimages, and t^2-4 has a simple zero at each. These eight points have odd valuation, so the quadratic extension is geometrically nontrivial. Its only possible other branch points would be poles, but pole orders of t^2-4 are even. Hence the degree-two map D_a->D has eight geometric branch points. Riemann-Hurwitz gives
    2g(D_a)-2=2*(2g(D)-2)+8=8,
so g(D_a)=5. Faltings' theorem implies D_a(Q) is finite. For a statement of this theorem see M. Stoll, Determining the rational points on a curve of genus 2 and Mordell-Weil rank 1, introduction, https://epubs.siam.org/doi/10.1137/25M1804650 (HTML text checked); the cited finiteness theorem applies to all genera at least two.

Every rational point of D in our region with A of square class a lifts to a rational point of D_a, since A/a is a nonzero rational square. Thus for each fixed a only finitely many of the constructed parameters occur. Since there are infinitely many such parameters, infinitely many distinct a, and hence n=1122*a, occur. This is an unconditional infinite subfamily with the fixed square classes 11 and 17, even sign residue class n=2 mod 8, and rank at least two. The proof does not give a quantitative density, effective bound on the number of repeated square classes, or a full list of parameters.

## 6. The smaller Selmer criterion still applies

The finite-field reduction in theory-constructive-companion-monsky-reduction.md can be applied with B,C replaced by their fixed squarefree parts 11,17 and A replaced by a. In particular for each prime q|a, the valuation of A is odd. This forces t integral at q (a negative valuation would give an even valuation of A), and t^2=4 mod q. Thus B=6 and C=12 modulo q. Removing their square factors does not change the Legendre symbols because q is prime to 6 and these values are nonzero. The congruences at 2 and 3 and quadratic reciprocity are the same as in the earlier matrix derivation. Consequently its reduced alternating matrix criterion for exact rank two AND trivial 2-primary Sha applies, without any requirement that the original rational values A,B,C be prime or integral. Only the primes of a vary.

This does NOT establish that the reduced determinant equals one for infinitely many points of D(Q). The genus-one parameter curve is not a rational parameter space, so the one-quadratic prime-value theorem for linear forms in independent rational variables does not immediately apply. Infinitely many rank-at-least-two curves was known already; the added restriction on the two square classes is the new feature of this construction in the project. We do not infer analytic rank, odd-primary Sha finiteness, or an answer to the original universal BSD question. No numerical experiment, curve census, independent computer-algebra rank computation or formal machine verification was performed; the doubling calculation and descent identities are exact.
