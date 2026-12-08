# PROOF-36 — unified global localization for all three models

## Scope

Continue PROOF-31–35. The three targets 864a1, 864b1, 864c1
now have all local image bases needed for the degree-nine
isogeny descent of PROOF-25. This stage gives a common exact
localization interface and model-aware absolute-to-tower
conversion. It also proves a nonzero global Jacobian class
for each model. It does not compute global class groups,
supported unit bases, or a numerical Selmer upper bound.

## 1. Physical local spaces and the auxiliary extension

For each model write K=Q(v), M=K(omega), L=M(s) as before,
with s^2=delta*(3*omega-1), delta=(v+2)^2+4.
The restriction map on the supported global norm kernel E
takes values in the direct sum V of the three local
cohomology groups at 3. Its local image subspace W has
the following block dimensions:

  model   dim V blocks   dim W blocks   storage widths
  864a1   6,14,16        3,7,8          6,14,28
  864b1   8,14,14        4,7,7          8,14,14
  864c1   8,14,14        4,7,7          8,14,14

In all three cases dim V=36, dim W=18, dim V/W=18.
The 864a1 last block has width 28 because its two
degree-six factors are evaluated in an auxiliary
unramified quadratic extension of degree twelve.
That coordinate space must not be mistaken for the
actual local cohomology space.

Let k be the degree-six completion of K in this block.
It contains mu_3 by PROOF-33. The map
k*/k*^3 -> m*/m^*3 for m/k unramified quadratic is
injective, because norm after inclusion is squaring.
The rank of its image is [k:Q_3]+2=8. The modified
local6split33.py computes the images of pi and
1+pi^j for 1<=j<=9. These elements lie in k.
The local coordinate calculation gives rank eight,
at both precisions, proving that they span the entire
image of k*/k*^3. Taking two copies gives an explicit
16-dimensional subspace of the 28 stored coordinates.

The localization engine checks that the stored
local image bases and every evaluated global vector
belong to the correct physical ambient space. It
rejects auxiliary-only vectors. This prevents a false
obstruction-rank claim from counting the extra
coordinates of the auxiliary extension.

## 2. Common restriction and intersection

localize36.py dispatches to the three triadic local
engines for the chosen model, using the same embeddings,
square-root choices and cube coordinates as the
previously verified local images. The 864a1 degree-two
engine needs six coordinates (not the four used in
864b1 and 864c1). The two 864a1 engines without a
complete hook now provide one, preserving their
default point-search outputs.

The input is a list of compact anti-norm products
as in PROOF-31. Each factor is an integral tower
polynomial a(v,omega,s) and an integer exponent e,
representing (a(v,omega,s)/a(v,omega,-s))^e.
The program evaluates both signs separately and
checks the conservative normalization precision
margin before applying the exact local characters.
It checks even factors whose exponent is divisible
by three, so a zero or insufficiently resolved factor
is not silently treated as a valid cube. It repeats
localization at higher precision and requires the
same block vectors and ambient bases.

Row reduction of each W-block defines a representative
of its quotient class by subtracting pivot multiples.
Concatenating the block residuals implements the map
R:E -> V/W from PROOF-31. The intersection routine
returns its rank on the supplied classes and a basis
of the coefficient kernel. It also verifies every
kernel vector and the rank bound 18. The coefficient
kernel is not asserted to be the Selmer group:
the input may be redundant or incomplete, and its
global support must be certified separately.

All models have the same dyadic unit-subspace
condition and zero cohomology at 13, by PROOF-27,
34 and 35. These conditions are automatic for the
restricted supported norm kernel. The exact ambient
constants from those proofs are a=15 for 864a1 and
a=16 for 864b1 and 864c1. If c is a certified ordinary
class-group 3-rank upper bound for L and r is a
proved rank of the restriction map on supported
classes, then

  dim Sel_lambda <= a+c-r.

The respective sufficient targets for rank <=12
are r>=9+c, r>=10+c and r>=10+c.
Neither c nor a positive r is obtained here.

## 3. Model-aware absolute power-basis conversion

The arithmetic of convert32.py is parameterized by
the defining polynomial of v, preserving 864b1 as
its default. convert36.py chooses the polynomial
explicitly and tags the converted output by model.
For each target the degree-56 polynomial

 T(X)=Res_v(f(v), X^4+5*delta(v)*X^2+13*delta(v)^2)

is independently computed with SymPy in the tests.
The first 56 powers of s in the corresponding tower
basis have rank 56 modulo 5 in all three cases.
This verifies exact power-basis identification for
each field. The converter checks T(s)=0 and the
power-basis independence before accepting the export.
Wrong-model exports are rejected by this exact
polynomial check. The localizer also rejects a
mismatched model tag. As before clearing nonzero
rational scalar denominators cancels in anti-norm
ratios.

The existing export32.gp is still the 864b1 driver;
its generalization and actual GP runtime tests are
not part of this stage. Synthetic wire fixtures in
the tests verify conversion, not GP ideal arithmetic
or class-group certificates.

## 4. Nonzero global classes in all three models

The argument of PROOF-31 applies uniformly to each
curve Y. Q0=(0,delta) and Q1=(0,-delta) are K-rational
points. In the conic coordinate of PROOF-26 the
values of t are infinity and v+2. The descent of
[Q1-Q0] is exactly

  (8+2*v+6*omega+3*v*omega-s) /
  (8+2*v+6*omega+3*v*omega+s).

This is a genuine supported global Kummer class
for each model, not an arbitrary smooth-norm
candidate. The explicit local vectors are recorded
in results/local36-tests.json. Each of the nine
blocks (three for each model) is nonzero and belongs
to its full local image, with obstruction residual
zero. The higher-precision replay reproduces every
block exactly. The reference roundtrip through each
absolute power basis gives the same local coordinates.

By PROOF-25, J[lambda](K)=0, and the quotient of
J(K) by lambda has dimension equal to half its
Mordell-Weil rank. The nonzero local images therefore
prove for each of the three genus-two Jacobians

  rank Jac(Y)(K) >= 2.

This was already proved for 864b1 in PROOF-31;
the two other models now satisfy the same lower
bound. For 864c1 the reference class additionally
has nonzero valuation projection (1,1) in its
degree-two block, so the permitted valuation line
is actually attained by a global Kummer class.
No upper rank bound or new global obstruction rank
follows from this reference class.

## 5. Executed tests and limitations

tests36.py was executed in the Linux container with
Python and SymPy. All three models passed the
reference localization, exact power-basis conversion,
and higher-precision replay. The actual tests include
45 blockwise product controls, 12 multiplication
comparisons, 6 wrong-model rejections, one auxiliary-only
class rejection and 15 deterministic small matrix cases.
The latter compare the computed coefficient kernels
against direct membership tests on all 1089 possible
coefficient vectors. Testing a basis of each physical
ambient space gives obstruction rank 18, as required
for the quotient V/W; this is NOT the rank on global E.
The modified 864a1 default point-search outputs agree
byte-for-byte by SHA-256 with the Stage 33 primary
certificates. The historical Stage 31/32 tests also
reran successfully in their original directories.
All changed source and test-output Git blob hashes
were matched against the executed/local files.

No PARI/GP computation, new global S-unit list or
class-group certificate was obtained. No supported
class with a nonzero obstruction was constructed.
The global restriction-rank lower bound from actual
supported classes remains zero. The known reference
is a Mordell-Weil class and hence has zero obstruction.
No global target/twist pair is excluded and no proof
of the signature or the Beal conjecture is claimed.
The user's ongoing BNF process was not modified.
