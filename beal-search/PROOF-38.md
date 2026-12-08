# PROOF-38 — ordinary-class reduction and a common rank criterion

## Scope

Continue PROOF-25–37. All three local image systems are available.
The remaining bottleneck is global arithmetic, not further local
point enumeration. This stage gives an ordinary-ideal-class
reduction that avoids the need for a full S-unit calculation
in a sufficient proof of the rank bound. It verifies the
valuation projections and the zero-valuation images using the
stored local bases. No new BNF result is assumed.

## 1. The ordinary norm-kernel space

Retain K, M=K(omega), L=M(s) and the relative involution A from
PROOF-25. For a number field F define

 F(empty,3) = { x in F*/F*^3 : ord_p(x)=0 mod 3
                                     at every finite prime p }.

This group includes ordinary units modulo cubes, but can also
contain nonunit elements whose principal fractional ideals
are cubes. Let

 E0 = ker(N:L(empty,3) -> M(empty,3)),
 c_rel = dim Cl(L)[3] - dim Cl(M)[3].

The exact ideal-class sequence

 0 -> O_F^*/O_F^{*3} -> F(empty,3) -> Cl(F)[3] -> 0

sends x to the ideal class of I with (x)=I^3. This follows
by unique factorization of fractional ideals into prime ideals.
Norm and extension preserve the sequence. Their composition
from M to L and back is squaring, hence an isomorphism
on 3-primary groups. Consequently the norm kernel has
dimension

 dim E0 = 14 + c_rel.

Indeed the two original fields have signatures (0,28)
and (0,14) and each has a one-dimensional torsion-unit
quotient modulo cubes, so the unit-dimension difference
is 14. The relative class rank c_rel is nonnegative.
By PROOF-37 the same c_rel is obtained from the alternate
pair L',M', using empty support rather than S-support.
Thus a certified upper bound c for the ordinary class
3-rank of either L or L' also bounds c_rel. A certified
lower bound on the ordinary class 3-rank of the corresponding
intermediate field could be subtracted from a certified
absolute upper bound. No such numerical improvement is
assumed in this stage.

## 2. Restrict the Selmer group to ordinary support

The exact local image computations of PROOF-27,30,33–35
show that every class in Sel_lambda has zero valuations
modulo 3 away from the single degree-two K place at 3.
Here and below valuation refers to normalized integer
valuation in the appropriate component of M or L.

Above that K place, the anti-invariant valuation coordinates
have dimension one for 864a1 and two for 864b1,864c1.
In 864a1 the local image has valuation projection F_3.
In the other two cases it has valuation projection
{(t,t):t in F_3}, in the fixed embedding conventions.
This is a one-dimensional line in all three models.
The anti-invariant valuation coordinates determine all
valuations of the relative norm-kernel classes: in each
split M factor the two L valuations are negatives modulo
3, and at nonsplit places the norm condition forces
zero valuations because the relevant local degree is
prime to 3.

Define nu on Sel_lambda by these valuation coordinates.
Its kernel is precisely Sel_lambda intersect E0, and
its image has dimension at most one. Therefore

 dim Sel_lambda = dim(Sel_lambda intersect E0) + dim im(nu)
                <= dim(Sel_lambda intersect E0) + 1.

This inequality does not require the class number to be
prime to 3. It replaces the former ambient-space estimate
involving relative S-class ranks by one involving only
ordinary class ranks.

For 864c1, the global divisor class in PROOF-36 has
valuation coordinates (1,1) in the degree-two block.
It lies in Sel_lambda and has nonzero valuation projection.
Thus dim im(nu)=1 exactly in that model. For 864a1
and 864b1 the known reference classes lie in E0;
they do not decide whether the valuation line is attained.

## 3. Exact obstruction space for E0

Let V,W be the direct sums of the three triadic cohomology
spaces and local image spaces of PROOF-36. Define V0 to
be the kernel of all four independent valuation coordinates,
and W0=W intersect V0. Every local component in the
norm-kernel description is a split multiplicative group
modulo cubes; its valuation map is surjective, by taking
a uniformizer. For 864a1 the auxiliary-extension
representation at the last place is faithful and the
extension is unramified, so the normalized valuations
do not change. Hence

 dim V0 = 36-4 = 32.

By Section 2 the restriction of the valuation projection
to W has rank one, hence dim W0=18-1=17 and

 dim(V0/W0)=15.

The local conditions at 2 and 13 are automatic for E0,
and at other primes zero valuation gives the unramified
Kummer condition, as in PROOF-31. Let
R0:E0 -> V0/W0 be the restriction and quotient map.
Then Sel_lambda intersect E0=ker R0. It follows that

 dim Sel_lambda = 14 + c_rel - rank R0 + dim im(nu)
                <= 15 + c_rel - rank R0.

For 864c1 the last inequality is equality if rank R0 and
c_rel are the actual values. For the other two models the
exact formula differs by at most one.

If c is a certified upper bound on c_rel and r0 is a
proved rank lower bound on R0 from ANY collection of
ordinary-supported norm-kernel classes, then

  dim Sel_lambda <= 15 + c - r0.

Therefore for ALL THREE models the sufficient condition is

  r0 >= 9 + c,

implying dim Sel_lambda<=6 and rank Jac(Y)(K)<=12.
This uses a smaller domain than the Stage 36/37
obstruction map; r0 cannot be substituted for an arbitrary
rank on classes with nonzero valuations, and the threshold
reduction does not imply an unconditional speedup.
The desired numerical upper bound still needs actual
global data. If a separate proof shows im(nu)=0, the
sufficient threshold becomes 8+c.

An ordinary unit a of L gives an element a/A(a) of E0.
Ordinary units of L' can similarly be transferred via
PROOF-37 to E0. No S-unit generators or S-prime
principalization are necessary if enough independent
obstructions already come from ordinary units. More
generally a nonzero element whose principal ideal is a
cube gives a valid candidate by the same norm projection.
If a class group is fully known, generators of I^3 for
3-torsion ideals I give lifts of the ideal-class quotient.
For a provisional BNF, an element generating I^d with
d divisible by 3 is still a valid ordinary-supported
candidate if its actual principal-ideal valuations
are verified to be divisible by 3. It need not span
any specified class-group component. A sufficient
obstruction-rank proof does not require these candidates
to form a complete system.

## 4. Executed finite verification

verify38.mjs uses the committed bases from
results/local33-summary.json, local28-independent.json,
local29-summary.json, local30-summary.json and
local35-summary.json, and the actual reference coordinate
records from local36-tests.json. The JavaScript audit
function was executed in the connector tool environment
on these fetched records. It performs exact elimination
over F_3 to calculate the valuation projection rank and
its coefficient kernel for each of the nine local blocks.
The program forms a basis of the resulting W0-block
and checks its zero valuation coordinates.

Independently within the same audit, all local basis
linear combinations are enumerated: 8775 for 864a1,
4455 each for 864b1 and 864c1, totaling 17685.
For each block the full span, its valuation projection
and the intersection with zero valuations are checked
against the eliminated basis. It verifies that the
previously recorded reference vector belongs to that
local span and extracts its valuation coordinates.
The output is results/relative38.json, including the
explicit zero-valuation basis of every block and the
dimension results 32,17,15 for all models.

This is a finite linear-algebra verification of the
previously calculated local data, not a new local-field
arithmetic run or an independent re-certification of
the earlier point witnesses. The Node wrapper reproduces
the executed audit; the wrapper itself was not separately
run in this environment.

## 5. Proposed ordinary-product GP exporter

export38.gp adapts export37.gp for ordinary support.
The usual beal_target, beal_alt and beal_mode options
and checkpoint filenames are retained. The export path
uses bnfunits(B) without S, unless beal_units=0.
For beal_ideals=1 it additionally attempts compact
principal generators using bnfisprincipal(B,I,5) for
I equal to a provisional cyclic class generator raised
to its provisional order when that order is divisible
by 3. Missing compact generators are skipped with
an explicit message. No assumption of exact class
group generation or unit completeness is needed for
the rank lower bound.

For each compact product, factor its constituent
principal ideals and check exact ideal reconstruction.
Sum the signed factor exponents by prime HNF, checking
the rational primes for primality. For ordinary units,
all resulting exponents must be zero; for optional
principal cube candidates, all exponents must be divisible
by 3. No finite places are exempted from this test.
Clearing rational coefficient denominators is done only
after these checks. Such denominators cancel in the
subsequent anti-norm, so the converted class retains
ordinary support even if the cleared factors separately
do not. The original Stage 32 wire format is preserved
and can be passed to convert36.py or transfer37.py.

PARI's documented bnfisprincipal flag 5 requests the
generator in compact form; with a flag-zero BNF it
may fail to recover the generator. bnfunits likewise
needs unit data in the BNF. The driver has NOT been
run in GP, and neither its syntax nor its runtime
behavior has been verified here. Before using a new
heavy run, test mode 0 on the Mac; the current BNF
does not need to be restarted. See the official
function documentation for bnfcertify, bnfisprincipal
and bnfunits:
https://pari.math.u-bordeaux.fr/dochtml/html-stable/General_number_fields.html

No ordinary or relative class rank is newly certified,
no actual ordinary unit list is obtained, and no positive
global obstruction rank is computed. All four global
target/twist pairs remain open. No Mac process or
checkpoint was modified.
