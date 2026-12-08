# PROOF-48 — zero unramified cubic defect at 2

Retain PROOF-44–47 notation: k=K', F/k cyclic cubic,
M=E'[phi^kappa]. Stage 47 proved F/k unramified at 2.
We eliminate the local defect at 2 without computing
component groups or assuming good reduction of the twist itself.

## 1. Explicit good reduction of the constant curves

Write d=sqrt(13), t=(d-1)/2. Then t^2+t-3=0.
Its reduction X^2+X+1 is irreducible over F2; hence
Q_2(d) is unramified quadratic and its residue field is F4.
Put b=B/4 and b'=B'/4, with B=-22/d-2, B'=-B-4.
Directly
  13*b=-12-11*t,
  13*b'=-1+11*t.
Both b and b+1, and both b' and b'+1, are units:
their reductions are t or t+1 in F4.

For either parameter B0=B or B', consider the untwisted curve
  y^2=x^3+(3*x-B0)^2.
The substitution x=4*X, y=8*Y+12*X-B0 gives
  Y^2+3*X*Y-(B0/4)*Y=X^3.
This is an integral Weierstrass equation at 2. Its discriminant
is -27*(B0/4)^3*(B0/4+1), a unit. Indeed the original
discriminant is -432*B0^3*(B0+4) by Stage 45, and the change
of scale divides it by 2^12. Thus the constant model has good
reduction over Q_2(d) and every finite extension of it.

The actual E' has parameter c' and equation
  y^2=x^3+c'*(3*x-B'*c')^2.
Over the extension obtained by adjoining sqrt(c'), the scaling
x=c'*x0, y=c'*sqrt(c')*y0 identifies it with the constant
curve for B'. This extension has degree one or two. Therefore
E' acquires good reduction over a local extension of degree
prime to three. No claim is made about its original Kodaira type.

## 2. Local unramified cohomology

Let k_v be a completion at 2 and F_w/k_v a nonsplit local
extension (otherwise D_v=0). It is unramified cyclic cubic by
Stage 47. Let L=k_v(sqrt(c')), so [L:k_v] divides two.
The compositum F_w L/L is again unramified cyclic cubic:
unramified extensions remain unramified under base change,
and coprime degrees ensure the cubic degree remains three.

For an elliptic curve A with good reduction over L, put
U=F_w L and G=Gal(U/L). Reduction gives the exact sequence
  0 -> A_1(U) -> A(U) -> Abar(k_U) -> 0.
The reduction map is surjective by smoothness and Hensel.
Multiplication by three is an automorphism of the formal
group A_1(U), because the residue characteristic is two.
Thus its positive-degree G-cohomology vanishes by averaging.
For the finite-field group, inflation-restriction injects
H^1(G,Abar(k_U)) into H^1(k_L,Abar); the latter vanishes by
Lang's theorem for connected algebraic groups over finite
fields. Hence H^1(G,A(U))=0.

Apply this to A=E'_L. Any local class in D_v, identified
as in Stage 46 with an isogeny-killed torsor in H^1(k_v,E'),
restricts to a class over L that becomes zero over U.
Inflation-restriction and the preceding vanishing imply
that the restriction to L is already zero.
The original torsor class is killed by three, because the
dual isogeny composed with phi^kappa is multiplication by
three (up to sign). Restriction followed by corestriction
is multiplication by [L:k_v], prime to three. Thus the
original class is zero. This argument works whether L/k_v
is ramified, unramified or trivial.

Consequently D_v=0 for every v over 2, for all three models.

## 3. Updated sufficient criterion

Only the places above 3 contribute to the defect bound of
Stage 46, by Stages 47–48. Writing d3 for the sum of their
dimensions, the sufficient criterion is now
  3*(s0+d3)-b <= 6.
Here s0 is the actual base isogeny Selmer dimension and b
is a certified lower bound on the actual base point quotient.
The field degree-56 arithmetic is still needed for s0;
no numerical rank bound follows until the remaining
quantities are certified. The factor three may be too weak.

## 4. Verification

verify48.mjs checks the exact coordinate substitution in
Z[X,Y,B], the quadratic integer identities and four unit
conditions in F4. The proof of cohomological vanishing is
mathematical, not a result of a finite-field sampling test.
The JS audit function was executed in the connector
environment; standalone Node was not separately run.
No GP/Sage, local arithmetic at 3, class-group or numerical
Selmer computation was performed. No new global case
exclusion. All four target/twist cases remain open.
