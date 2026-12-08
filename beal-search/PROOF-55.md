# PROOF-55 — unramified characters and a distinguished class at 3

Retain PROOF-25–54. Write L/M for the quadratic tower,
A for its involution, Cminus=(Cl(L)/3Cl(L))^-, and c_rel
for its dimension. Use the actual committed ordinary local
bases of PROOF-38, not fresh local point sampling.

We isolate the contribution of the unramified cyclic cubic
extensions of L to the ordinary obstruction map. We obtain
a refined class quotient and a sufficient criterion that
can be stronger than PROOF-38. No new complete class
group or global obstruction rank is computed.

## 1. Unramified Kummer classes and the four local lines

Since mu_3 is in M, Kummer theory and unramified class
field theory identify the anti-invariant space H of classes
in L*/L*^3 defining everywhere-unramified cubic extensions
(including the trivial class) with Hom(Cminus,F3).
The identification is equivariant for A because A fixes mu_3.
Both fields are totally imaginary. For a finite prime
P of L, evaluation of a character on [P] is its
arithmetic Frobenius value. Thus dim H=c_rel.
All valuations of an unramified Kummer class are divisible
by 3, since a root in an unramified extension cannot
have a fractional normalized valuation. Hence H is
a subspace of the ordinary norm kernel E0.

Here is an explicit local description. In a finite
3-adic field m containing a primitive cube root w,
put q=w-1, so q^2=-3w and q has normalized valuation e/2.
The unramified cubic Kummer line is the image of
1+q^3 O_m in m*/m*^3. Indeed substituting t=1+qz into
t^3=1+q^3 h gives
 z^3+(3/q)z^2+(3/q^2)z-h=0.
Its reduction is z^3-z-hbar with derivative -1,
so its roots lift in an unramified extension. Conversely
choose h with nonzero absolute residue trace; the
Artin-Schreier reduction is irreducible of degree three,
so the resulting class is nontrivial and generates
the unique unramified cubic line. More precisely the
arithmetic Frobenius acts on z by translation by
Tr(hbar), and on t by multiplication by w^Tr(hbar):
compare t modulo q^2. The trace is taken to F3.

In the local cube bases of PROOF-28–30,33,35, this
line is the final unit coordinate. For degree two
with residue field F3 this is 1+q^3. For degree four
or twelve with residue degree two it is the one
remaining generator at the highest filtration level,
3e/2 (level 3 or 9), respectively. The coordinate
constructions in those proofs show exactly one
noncube direction there. For 864a1's degree-six
split factors evaluated in an auxiliary unramified
quadratic extension, the unramified line restricts
isomorphically to the auxiliary unramified line
(the degree two is prime to three). Thus the stored
last-coordinate direction belongs to the physical
space, not merely to the larger auxiliary space.

All M places above 3 split in L/M, four in each model.
For a split pair the norm kernel has one selected
cube coordinate and its negative in the other factor.
The direct sum U of its four unramified lines lies
in V0, the ordinary local space of PROOF-38.
The exact coordinate axes (zero-based) in the three
blocks are:

  864a1: [5], [13], [13,27]
  864b1: [3,7], [13], [13]
  864c1: [3,7], [13], [13].

The executed rank audit on results/relative38.json
gives dim(U intersect W0)=3, where W0 is the ordinary
local Kummer image. The quotient image of U in
V0/W0 has dimension one, entirely in the degree-two
K block. For a1 that block's unramified line has
zero intersection with W0. For b1,c1 its two lines
intersect W0 in the diagonal line spanned by e3+e7.
All unramified lines in the other blocks lie in W0.
Consequently
 dim V0/(W0+U)=32-(17+4-3)=14.

## 2. A single ideal class controls both exceptional effects

Let P_i denote the selected L-prime (the chosen s
embedding of the earlier coordinate system) above
the degree-two K place at 3, one prime for a1 and
two for b1,c1. Define the signed divisor
 D0=sum_i (P_i-A(P_i)),
and let D be its class in Cminus. Write d=dim <D>
in {0,1}. This is a fixed divisor class, not the
parameter delta or the square root d used earlier.

First, the rank of the restriction of R0 to H is
exactly d. For a1 the single unramified coordinate
is nonzero exactly when the corresponding Artin
character is nonzero on P_1. As the character is
anti-invariant, its value on D is twice its value
on P_1, a nonzero scalar in F3.

For b1,c1 the two selected M embeddings send global
omega to w and w^2 in the same degree-two local
field Q_3(w), respectively. The coordinate bases
use 1+(w-1)^3 in both copies (PROOF-28,35).
For coordinates (u_1,u_2) on the two unramified
lines, the arithmetic Frobenius values measured
relative to the global omega are therefore
(u_1,-u_2). This sign is essential. The obstruction
modulo the diagonal line is u_1-u_2, hence is the
sum of the two Artin character values. It is
again a nonzero scalar multiple of character
evaluation on D. Changing the selected prime
orientations changes the corresponding coordinates
and D consistently. The class field characters
give the full dual of Cminus, so the evaluation
map on D has rank exactly d.

Second, every global norm-kernel class with the
allowed nonzero valuation direction of PROOF-38
has valuation divisor congruent modulo 3 to
t D0 for a nonzero t in F3. Its ideal class is zero
modulo 3 because the divisor comes from an element.
Thus d=1 excludes that valuation line globally:
 dim im(nu on Sel_lambda) <= 1-d.
This uses only a necessary condition, not an
assertion that D=0 makes the line attainable in
the Selmer group. In fact D=0 is sufficient for
attainability in the supported cohomology space
before imposing the remaining local conditions:
choose a fractional ideal I such that D0+3I
is principal, then apply (1-A)/2 modulo cubes
to its generator to recover the anti-invariant
valuation divisor. The resulting class need not
satisfy the local Kummer images.

For 864c1 the rational divisor witness of PROOF-36
has valuation coordinates (1,1) and no other
nonzero valuations. Therefore D=0 in Cminus,
and d=0 is already proved for this model.
For a1,b1 the value of d remains unknown.

## 3. Refined sufficient certificate

Let rho be the rank of the ordinary localization
E0 -> V0/(W0+U). This map kills H. Its rank can
be bounded below by actual ordinary-supported
global elements exactly as in PROOF-38, now
quotienting the additional unramified direction.
Since H maps under R0 with rank d and its image
is in the kernel of the extra quotient, rank R0
is at least rho+d (rank-nullity).

Define Cstar=Cminus/<D> and cstar=dim Cstar=c_rel-d.
Combining the exact ordinary dimension of PROOF-38,
the obstruction inequality, and the valuation bound,
gives
 dim Sel_lambda <= 14+c_rel-(rho+d)+(1-d)
                 = 15+cstar-rho-d.
Thus a certified upper bound cstar<=c and lower
bound rho>=r suffice for rank J(K)<=12 if
 r >= 9+c-d.
When d=1 the threshold in terms of the quotient
rank is 8+c; equivalently relative to c_rel it
is 7+c_rel. When d is unknown use the conservative
threshold 9+c. For c1 d=0 and the previous rank
criterion is not automatically improved; projecting
out U can lose one rank, so retain the original
PROOF-38 map as well.

There is also a necessary condition for the desired
Selmer bound: dim Sel_lambda >= dim(H intersect ker R0)
= cstar. All other local conditions on H are automatic
by PROOF-38. Thus cstar>6 makes the particular
Selmer-dimension-six strategy impossible, even
though the actual Jacobian rank might still be <=12.

To adapt PROOF-54 to the quotient Cstar, include
the known formal relation D0 (not asserted
principal) and project ideal columns to P/<D0>
when bounding the class quotient. IMPORTANT:
kernel combinations modulo D0 are not necessarily
ordinary-supported classes; one must still enforce
the original valuation matrix when computing rho.
This stage does not equate the two rank computations
or claim a new joint-matrix threshold without that
extra check.

## 4. Factor-base generation reformulated

By class field theory, the dual of Cstar is exactly
the unramified cubic character space annihilating D.
A list of oriented split pairs generates Cstar
if and only if no nonzero such character vanishes
also on every listed signed prime class. More
generally the number of unramified cyclic cubic
extensions satisfying those Artin conditions is
(3^t-1)/2, where t is the dimension of the missing
quotient. Opposite nonzero characters give the
same cyclic cubic extension. The condition on D
for two selected primes is a sum of Artin values;
it does NOT require both primes individually to split.

This is an exact class-field-theoretic criterion
for completeness, not a practical enumeration or
a proof of completeness for the Stage 43 list.
Nonsplit prime pairs are irrelevant by PROOF-54.
For comparison, general cubic extension counting
with a fixed quadratic resolvent is treated in
Cohen–Morra, J. Algebra 2011,
https://doi.org/10.1016/j.jalgebra.2010.08.027 .
We do not invoke an asymptotic estimate as a
finite exhaustive certificate.

## 5. Verification and limitations

verify55.mjs reads the actual committed Stage 38
basis file, checks all nine block intersections,
the two diagonal assertions, and the refined
dimension inequalities for finite parameter profiles.
The JS audit function ran in the connector.
Standalone Node was not separately run. The rank
audit reuses the already certified local arithmetic;
no new local-field engine was run. The class field
and valuation arguments above are mathematical
deductions, not a computed class group.

The known global ordinary obstruction ranks remain
(1,1,0) for the original map. No positive lower
bound on rho is newly established, no cstar numerical
upper bound is certified, and d for a1,b1 is unknown.
All four global target/twist pairs remain open.
The running Mac BNF is untouched.

Next: use actual principal ideal relations to decide
D=0 for a1,b1, or certify D nonzero by an unramified
character; obtain compact ordinary classes and a
certified upper bound on the relevant class quotient.
Do not start a new large BNF just for this refinement.
