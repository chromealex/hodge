# PROOF-34 — complete dyadic image for 864a1

## Scope and input

Continue PROOF-25–33. For the 864a1 genus-two twist, the
three triadic local images of dimensions 3,7,8 were obtained
in PROOF-33. Here we compute the complete dyadic image from
the certified integral order in PROOF-16. No class-group
computation for the larger fields is needed. No new GP
result is assumed.

Use K=Q(v), M=K(omega) with omega^2+omega+1=0, and
L=M(s), s^2=delta*(3*omega-1), delta=(v+2)^2+4, as in
PROOF-25. The degree-14 polynomial is the 864a1 polynomial
from PROOF-12. Its certified maximal-order integral basis
is in results/order16.json. The absolute K places at two
are (e,f)=(2,1),(2,2),(4,2).

## 1. Construct the five completions of M

Q_2(omega) is unramified quadratic. The K place (2,1)
has one M place with (2,2), while each of the two K
places with f=2 splits into two M places of the same
absolute e and f. Thus M has five places over two:
three of degree four and two of degree eight.

Use the integral basis of O_K and its product with
(1,omega). At 2, the unramified quadratic base change
of the local integer rings is integrally closed, so
this is a basis of the product of local integer rings.
Construct the fourteen multiplication matrices by
exact rational arithmetic using the companion matrix
of f and the certified change-of-basis matrix.
The script checks integrality before reducing modulo
2^b. Extend multiplication by omega^2=-omega-1.

In the 28-dimensional algebra modulo 2, solve
Frob_2(x)=x by linear elimination. Its fixed space
consists precisely of idempotents, and has dimension
five. Enumerate the 31 nonzero idempotents and select
the five minimal ones under the relation a*b=b.
Lift each by a -> a^2*(3-2*a) to coefficient precision
2^b. This doubles the precision of idempotency at each
iteration, and the final idempotency equation is checked.
The ranks of multiplication by the lifted idempotents
modulo two give their local degrees. In the program's
deterministic order they are 8,4,4,8,4. The ranks of the
projected K basis modulo two are 8,4,2,8,4, which
identify the corresponding K places.

For a component e=2 or 4 let a be its identity, and
choose a projected K basis element b. The element
pi=b-b^16 has zero residue because the residue field is
F_4. Find one with pi^(e-1) nonzero modulo 2 and
pi^e zero modulo 2. In a discrete valuation ring
with e as stated, these conditions imply that pi has
normalized valuation one. The local basis is then
pi^i and omega*pi^i, 0<=i<e, where pi^0=a.
The program explicitly finds an odd minor of the
basis matrix and checks the coordinate reconstruction.
The expression for pi^e gives the monic local
polynomial g, and its coefficient conditions are
verified to be Eisenstein. The projected v is expressed
in the same basis. All these operations are performed
modulo 2^b in the exact local algebra, not using a
numerical factorization of f. For the runs b=16,18
the 14^2 terms in each tensor contraction are bounded
in absolute value by 196*(2^18-1)^3<2^63, so the signed
64-bit NumPy arithmetic in those contractions is exact
before modular reduction. The local polynomial
arithmetic uses Python integers.

## 2. Determine square classes of the radicands

In each local component write F=Q_2(omega), and
normalize v_pi(pi)=1, v_pi(2)=e. The basis over O_F
is 1,pi,...,pi^(e-1). The valuation of a sum
sum a_i*pi^i is the minimum of e*ord_2(a_i)+i,
since these values are distinct modulo e.

For the radicand a=delta*(3*omega-1), compute its
valuation n, and, if n is even, divide out pi^n.
Division uses the Eisenstein equation to calculate
2/pi, and conservatively loses at most e valuation
digits per division. The normalized unit is determined
to at least precision pi^(2e+1).
At a unit, Hensel's lemma implies that a square root
modulo pi^(2e+1) lifts to an actual square root because
the derivative has valuation e. Conversely every
square root gives a residue representative at this
precision. Enumerate the four residue digits per
level, retaining only roots of the square equation
modulo the corresponding power of pi. This proves
both positive and negative square tests.

The two degree-eight components have unit radicands
and have square roots. The other three components
have radicand valuation two. After normalization
their candidate counts at levels 1,2,3,4 are 1,4,4,0,
proving that they are nonsquares. The positive tests
have strict Hensel witnesses. The field and square
certificates are regenerated at both coefficient
precisions 2^16 and 2^18 and agree on every component.
Thus exactly two M places over 2 split in L/M,
both over the degree-eight K place. The other three
do not split; their local cohomology contributions
are zero because the residue characteristic is 2,
mu_3 is present, and the norm on the cube-class
groups of a nonsplit quadratic local extension is
an isomorphism (both groups have dimension two
and norm after inclusion is squaring).

## 3. Complete local image over the degree-eight K place

At the remaining K place the two M factors are copies
of the same local field k, and each splits in L.
The local cohomology is (k*/k*^3)^2 of dimension
four. By the local index formula of PROOF-25–26,
the image of lambda=1-tau has dimension two:
the kernel rational over k has dimension two and
the residue characteristic is not three.

In the chosen local field use the exact cube-class
coordinates (valuation modulo 3, residue log base omega)
as in PROOF-27. The principal-unit group has invertible
cube map. If the leading coefficient a_r has valuation
q over F, so that v_pi(a)=e*q+r, the leading residue
after dividing by the uniformizer power is
(a_r/2^q)*(2/pi^e)^q mod pi. The latter unit
2/pi^e has residue inverse to that of g0/2
(the sign is immaterial in characteristic two).
This gives exact characters without precision loss
from repeated normalization.

Use the first degree-eight component. Construct both
square roots s corresponding to omega and omega^2
in that field, and evaluate the function of PROOF-26
in both components on actual local curve points.
The search finds two witnesses at x=pi^3 and
x=1+omega. Their coordinates and Hensel residuals
are in the reproducible full image output.
The primary calculation at 2^16 examined 193 x
candidates, found 193 square roots and made 382
usable evaluations before attaining rank two.
The resulting rows in coordinate order
(val1,log1,val2,log2) are

  (0,0,0,1), (0,1,0,2).

The first witness has y a unit, square residual
valuation 32 and derivative valuation 4. Its two
numerator/denominator valuation pairs are (10,16),
(10,10), with error lower bound 28.
The second has y valuation 3, square residual
valuation 38 and derivative valuation 7; its pairs
are (7,10),(16,7), with error bounds 28 and 30.
The two radicand roots have residual valuations
32 and 34 and derivative valuation 4. In all cases
the strict Hensel conditions and the evaluation
precision margins certify the exact cube classes
of genuine points over k. The fact that the chosen
M completion equals k follows from the unramified
base change and the projected K basis rank eight;
there is no field-membership issue for these points.

The second precision run gives the same two rows
and the same trial counts. The nine linear combinations
are exactly the vectors (0,a,0,b) over F_3.
Since the theoretical image dimension is two, this
is the entire local image. Thus all valuations at
places over 2 must be zero modulo 3.

## 4. Global consequence for 864a1

Together with PROOF-33 this completes the local
images of dimensions 2+3+7+8=20 for 864a1.
The only remaining possible nonzero valuations in
the global anti-norm classes are at the two L places
over the single M place above the degree-two K
completion at 3. All other places at 2 and 3 have
zero valuation projection or zero cohomology;
the places above 13 have zero cohomology by PROOF-25.

Let S_M and S_L be this one-place and two-place
support, respectively. The same Dirichlet/Kummer
dimension formula as in PROOF-25 now gives

  dim E = 15 + dim Cl(O_(L,S_L))[3]
             - dim Cl(O_(M,S_M))[3].

Here E is the norm kernel with this support.
This does not compute its actual dimension or its
intersection with the local images. The triadic
ambient dimension is 36 and the triadic image
dimension is 18. The two-adic condition is automatic
for supported classes, because the local image is
exactly the full unit subspace. Thus the remaining
global restriction map has target of dimension 18.
If c is a certified upper bound for the ordinary
class-group 3-rank of L, and r is a proved lower
bound for the restriction rank on supported global
classes, the same argument as PROOF-31 yields

  dim Sel_lambda <= 15+c-r.

In particular r>=9+c suffices for the desired
rank bound <=12 for this Jacobian. Neither c nor
such an r is obtained here.

## 5. Executed tests and limits

The three Python scripts were actually run at 2^16
and 2^18, using the 864a1 order record fetched
from the repository. verify34.py was run on all
six generated outputs: the component fields agree
modulo the lower precision, both sets of square
tests agree, both ranks are two, every witnessed
class has the strict precision margin, and the
nine linear combinations exhaust the unit subspace.
The compact output includes the six SHA-256 hashes
of the full reproducible certificates. The committed
source and summary Git hashes were checked against
the locally executed files. The precision replay
uses the same arithmetic engine; no second independent
implementation of the local field arithmetic was run.
The separate verifier checks the recorded certificates
and linear algebra, not an independent construction
of the local fields.

No new class group, S-unit generators, global restriction
rank, Selmer dimension or Mordell-Weil upper bound is
computed. All four global target/twist pairs remain open.
No Mac process, running BNF or counterexample-search
checkpoint was modified.
