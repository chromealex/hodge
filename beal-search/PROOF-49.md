# PROOF-49 — wild-prime localization and a uniform defect bound

Retain PROOF-44–48. Write k=K', F/k cyclic cubic,
M=E'[phi^kappa]. We isolate the possible defect at 3
to the degree-two part of K at v=0 mod 3, and bound it.
No numerical global Selmer dimension is computed.

## 1. Good reduction of the constant pair at 3

The field Q_3 contains sqrt(13) by Hensel. Select d=1 mod 3.
For the constant curves (delta=1), a=-5-2d is a unit,
B=-22/d-2 is divisible by 3, and B+4 is a unit.
Since B*B'=-432/13, ord_3(B)=3. In the E equation
x=9X, y=27Y gives integral coefficients
a, -2*B*a^2/27, B^2*a^3/729 in degrees 2,1,0
respectively (the linear coefficient is -6*B*a^2/81).
The discriminant has original valuation 12 and is divided
by 3^12, hence is a unit. The constant E has good reduction.
The constant E' is isogenous over Q_3 by PROOF-45 with
delta=1, so it too has good reduction by the
Neron-Ogg-Shafarevich criterion and invariance of rational
Tate modules under isogeny. The other embedding d->-d
interchanges the two constant curves.

The actual E,E' are common quadratic twists by delta.
They acquire good reduction over an extension of degree
at most two. If delta is a unit, that extension is
unramified at 3 and both curves already have good reduction.

## 2. Unramified cubic at every v-unit place

Over k(omega), write pi=omega-1; pi^2=-3*omega.
The Kummer parameter is
 C/A=(3*omega-1)/(3*omega^2-1)
     *((v-3*omega^2)/(v-3*omega))^2.
When v is a unit at 3 all denominators here are units.
Each ratio differs from one by a multiple of
3*(omega-omega^2), which generates the ideal (pi^3).
Therefore C/A=1+pi^3*h with h integral.
The substitution q=1+pi*z in q^3=C/A gives the monic
integral polynomial
 z^3+(3/pi)*z^2+(3/pi^2)*z-h.
Its reduction is z^3-z-hbar with derivative -1,
since omega reduces to one. Hence its splitting field
is unramified (lift each simple residue root in a finite
unramified extension). Thus F(omega)/k(omega) is
unramified, and F/k is unramified there by coprime
quadratic base change as in Stage 47.

## 3. Vanishing for unramified cubic even at residue characteristic 3

For good reduction over a local field L, and finite
unramified cyclic extension U/L, H^1(G,A(U))=0.
One proof uses the formal group filtration A_i(U):
each quotient A_i/A_(i+1) is the additive residue field
with natural G-action, cohomologically trivial by the
normal basis theorem for finite fields. A cocycle in
A_1(U) is killed modulo successive A_i by lifting
coboundaries, and the corrections converge by completeness.
Thus H^1(G,A_1(U))=0 even when the extension degree
equals the residue characteristic. The reduction group
has vanishing H^1 by Lang and inflation-restriction,
so the full H^1 vanishes by the exact reduction sequence.

For a quadratic twist, pass to its quadratic untwisting
field L, apply the same result after unramified base
change, then use restriction/corestriction prime to 3
on the isogeny-killed torsor as in Stage 48.
Therefore D_v=0 at every v-unit place above 3.

## 4. Remaining local degree and bound

For every j0 in {-216,-13824,1536}, the reduction of
f_j0 is v^2*R(v)^3, where
 R(v)=(v+1)^2*(v^2+v+2) mod 3.
The factor v^2 is coprime to R. Hensel factorization
gives exactly a degree-two local factor over Q_3
containing the nonunit roots; the sum of local degrees
of these completions of K is 2. Since sqrt(13) is
already in Q_3, there are two copies in k, total degree 4.
There are at most four such completions.

At a nonunit v place, delta=(v+2)^2+4 is a unit (residue 2).
Thus E,E' have good reduction there by Section 1.
For the isogeny f=phi^kappa and its dual, exactly one
is etale on the good integral models and the other
has connected special-fiber kernel. Indeed the constant
E in the d=1 embedding has a nonzero 3-torsion kernel
point with scaled x=0 and scaled y=-B*a*sqrt(a)/27
a unit, so its outgoing isogeny has etale kernel after
unramified base change. Duality then gives the connected
kernel for the other isogeny. An unramified quadratic
twist preserves the two types. The d=-1 embedding swaps
them.

If f is etale, the local Kummer image is unramified
cohomology: the finite etale kernel extends over the
valuation ring and inverse images of integral points
are finite etale torsors. Conversely Lang's theorem
and smooth lifting, or the exact sequence of etale
sheaves of the isogeny of abelian schemes, give equality.
If the cubic is ramified, the only possible kernel
of restriction modulo unramified classes lies in
H^1(I/I_U,M) with Frobenius invariance, by inflation-
restriction on inertia. Here I/I_U is cyclic of order
3 and M is unramified of dimension one. Consequently
dim D_v <=1. If the cubic is unramified, Section 3 applies.

If f has connected special-fiber kernel, its dual is
etale. Local Tate duality identifies the quotient of
H^1(k_v,M) by the f-Kummer image with the linear dual
of the dual-isogeny Kummer image. The latter is
unramified cohomology for a one-dimensional unramified
module, hence has dimension at most one. Again
dim D_v <=1. This bound does not require the exact
ramification at the remaining primes.

Combining, the sum d3 of defect dimensions satisfies
0 <= d3 <= 4 for each model, and is supported only
on the two-degree local factor and its quadratic copies.
For a field with one nonunit completion of K, the
bound improves to 2. This does not imply the desired
rank bound: the sufficient inequality from Stage 48
still requires 3*(s0+d3)-b <=6.

## 5. Verification and limitations

verify49.mjs checks the residue factorization, multiplicity
of v=0 for all three f_j0, and constant-branch residue
conditions in exact arithmetic. The unramified and
local-duality arguments are mathematical proofs, not
claims of a computed local Selmer space.
No exact ramification or defect at nonunit places is
computed. No BNF, numerical rank or new global exclusion.
All four target/twist pairs remain open.

Next: factor the degree-two local component explicitly
and determine the Kummer cubic and the actual defect
there. The existing Mac computation is untouched.
