# PROOF-31 — global localization interface and a nonzero global class for 864b1

## Scope

Continue the degree-nine isogeny descent of PROOF-25–30.
For 864b1 all local conditions have been calculated. The
global class group and S-unit arithmetic of the degree-56
field remain outstanding; the user's last reported Mac
bnfinit process was collecting relations. No completed class
number or unconditional Selmer upper bound is assumed here.
This stage gives a global-to-local interface using the
explicit tower coordinates of the previous certificates,
a tested linear intersection routine, a nonzero actual
global Mordell-Weil class, and a sufficient upper-bound
criterion that does not require a complete global basis
if enough independent obstruction vectors are certified.

## 1. Global space and exact remaining constraints

Use K=Q(v), M=K(omega), L=M(s) and
s^2=delta*(3*omega-1), delta=(v+2)^2+4.
Write sigma for the nontrivial automorphism of L/M:
s -> -s. From PROOF-25 the global Kummer cohomology is
the anti-invariant part of L*/L*^3. Let S_M consist of the
two places over the degree-two K completion at 3 and let
S_L be the four L places above them. This is the support
proved in PROOF-30. Define

  E = ker(N:L(S_L,3) -> M(S_M,3)).

The dimension formula is
  dim E = 16 + dim Cl(O_(L,S_L))[3] - dim Cl(O_(M,S_M))[3].
In particular, if a certified upper bound on the ordinary
class-group 3-rank of L is c, then dim E <= 16+c:
the S-class group is a quotient of the ordinary class group,
and its 3-rank cannot exceed the ordinary 3-rank.

The local conditions outside 3 are automatic for a class
in E: the dyadic image of PROOF-27 is exactly the entire
unit subspace at its one nonzero completion, and the other
dyadic groups vanish; the groups above 13 vanish by
PROOF-25; at every other finite place the unramified
Kummer image for an isogeny of degree prime to the residue
characteristic and good reduction is exactly the unramified
cohomology, given by valuations divisible by 3. The
archimedean H^1 groups vanish.

Let V be the direct sum of the three 3-adic cohomology
spaces in the order used in PROOF-28–30. Their dimensions
are 8,14,14, with respective local images W_i of dimensions
4,7,7. Thus V has dimension 36 and W=direct_sum W_i has
dimension 18. The localization and quotient map gives
  R:E -> V/W,
and, under the preceding descent identifications,
  Sel_lambda(J/K)=ker R.
This is the actual remaining global linear-algebra problem,
not a new independent assumption on local image ranks.

If g_1,...,g_n are a certified basis of E, let r be the
rank of the columns R(g_i). Then dim Sel_lambda=n-r.
For a spanning but redundant generating set one must
subtract its dependency dimension from the coefficient
kernel dimension. There is also a useful partial-basis
criterion: if a collection of rigorously supported global
classes yields obstruction rank r, then dim Sel_lambda <=
dim E-r <=16+c-r. Consequently r >= 10+c suffices for
dim Sel_lambda <=6 and rank J(K)<=12. The collection
need not span E for this implication, because the rank
of the full map is at least the rank on that collection.
No such r or certified c has yet been obtained.
The class-group quotient certification of PARI/GP,
if successful, is sufficient to bound c from above, even
without exact computation of a fundamental-unit lattice.
See the official bnfcertify documentation:
https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html .

## 2. Compact products in tower coordinates

Every norm-kernel class is anti-invariant: sigma acts as
negation on it. Since 2 is invertible modulo 3, anti-symmetrizing
elements as a/sigma(a) spans the norm kernel. Explicitly
the operation on the norm kernel is multiplication by 2.
The support sets are sigma-stable. If a set of representatives
spans L(S_L,3), its anti-symmetrizations span E. An S-unit
basis alone suffices only when the S-class 3-torsion is
trivial; otherwise representatives of the additional
ideal classes are required.

The input to localize31.py is a JSON object with products,
each with a name and a list of factors. A factor has an integer
exp and terms [coefficient,i,j,k], defining a finite
integral polynomial a(v,omega,s). It represents the product
of (a(v,omega,s)/a(v,omega,-s))^exp. Integer coefficients
may be encoded as decimal strings to avoid transport precision
loss. Rational scalar denominators can be cleared factor by
factor because they cancel in the ratio. Powers may be
reduced modulo three. This permits evaluation of enormous
exact algebraic units expressed by compact products without
ever expanding their full product as an algebraic integer.

The routine accepts these products as inputs; it DOES NOT
certify that they have the prescribed support, that they
span the global space or that their classes are independent.
A factor vanishing or lacking sufficient p-adic precision
causes an error instead of producing a guessed coordinate.
The input factors are assumed nonzero algebraic elements.
An exponent-zero factor is not evaluated, so validity of
the original factorization remains a separate obligation.

The Stage 28–30 arithmetic engines now expose an optional
localizer callback after constructing the exact fields,
chosen roots and cube-coordinate maps. Their default
discovery outputs remain unchanged. The callback evaluates
each compact factor at both signs of s using the same
field embeddings and cube coordinates as the local bases.
It checks sufficient valuation precision, subtracts
coordinates for the two signs, and adds with the exponent
modulo three. The first 3-adic block combines the two
degree-two M factors. The program repeats localization
at higher precision and demands exact equality of the
resulting coordinates. Only the three 3-adic blocks are
needed because of Section 1.

For each local block, use the row-reduced basis of its
previously proved image and subtract the pivot multiples
from the local vector. The residual represents its class
in V/W. Concatenate the residuals, row-reduce and compute
the kernel on coefficient vectors by row reduction of
the transpose. The code reports the rank and coefficient
kernel, explicitly labeling it as distinct from the
Selmer dimension in the absence of certified global
basis/support data.

## 3. An actual nonzero global class

Let Q0=(0,delta), Q1=(0,-delta), both K-rational points of
Y. The conic coordinate of PROOF-26 takes t(Q0)=infinity,
and t(Q1)=v+2 by its second chart. With c0=3*omega-v, the
value of the descent function on [Q1-Q0] is therefore

  (c0*(v+2)+delta-s)/(c0*(v+2)+delta+s)
  = (8+2*v+6*omega+3*v*omega-s) /
    (8+2*v+6*omega+3*v*omega+s).

This is the compact product in reference31.json. It is
a genuine global Kummer class, because it is the evaluation
on an actual rational divisor. Its norm is one and its
necessary support follows from the proven local conditions.
It is not necessary to certify a general S-unit basis to
use this particular element.

The exact local coordinates of this class, in the chosen
conventions of PROOF-28–30, are

  degree two: (0,0,2,1, 0,0,0,0);
  (3,2):      (0,0,0,0,0,0,0,2,1,0,2,2,1,1);
  (6,1):      (0,0,0,0,0,0,0,2,0,2,0,2,0,1).

Each block is nonzero and belongs to its corresponding
local image; the concatenated obstruction residual is zero.
Thus [Q1-Q0] is nonzero modulo lambda J(K). PROOF-25 gives
J[lambda](K)=0, so lambda acts bijectively on the torsion of
J(K); the quotient dimension is rank J(K)/2. Hence
  rank Jac(Y)(K) >= 2
for the 864b1 genus-two twist. This is a lower bound for
the Jacobian over K, NOT a lower bound for the factor B(Q)
of PROOF-24, nor the required upper bound of twelve.

## 4. Verification

The exact integer Python localization and linear-algebra
programs were actually run in the Linux container.
The previous local discovery scripts with the new optional
callback produce the same Stage 28 output by Git hash and
the same Stage 29 and Stage 30 primary outputs by SHA-256.
For the new reference class the three localization blocks
agree at precisions (24,30,30) and (28,34,34).
The compact product controls include the inverse, square,
cube, a fixed-field factor and cancellation; all fifteen
blockwise controls passed.

Using the 36 standard coordinate vectors, the intersection
routine reports codimension 18 on V. Thirty small
deterministic random matrices were checked against direct
enumeration of all 5460 coefficient vectors and of the
computed kernel spans. These are exact checks of the
linear-algebra interface, not the global restriction rank.
The reference evaluation and test outputs were independently
rerun in the current session and matched the saved outputs
byte-for-byte. The updated local engines, new source and
primary test certificate were checked against the Git blob
hashes of the executed files.

An exploratory search for simple tower elements whose
absolute norm has support in 2,3,13 found the already-known
reference pattern, but did not yield an independent basis
of global norm-kernel classes. Smooth norm alone does
not certify the narrower S-support, and no global
completeness claim is made from the search.

## 5. PARI input and remaining obligations

The currently reported Mac run uses bnfinit(P,0,...) and
will give provisional class invariants if it finishes.
According to the PARI documentation, flag 0 may omit exact
fundamental units when they are too large, and bnfunits
can return compact units when the bnf contains the necessary
data. For a later run, preserve the computed bnf and request
compact algebraic units, rather than relying solely on
the printed class number. A full export and verified
conversion between PARI's reduced absolute generator and
the explicit tower generators is not implemented here.
Do not restart the currently running job merely for Stage 31.

The remaining required inputs are the certified ordinary
class 3-rank bound (or certified relative S-class data),
nonzero global products with proved S-support, and their
actual obstruction rank. The localizer and intersection
routine are ready, but do not manufacture those inputs.
No global Selmer dimension upper bound has been proved.
All four target/twist cases remain open. No Mac process or
search checkpoint was changed.
