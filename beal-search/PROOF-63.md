# PROOF-63 — exact limits of intermediate-field unit transfer

Continue PROOF-37 and PROOF-62. We test the proposed use of
units from smaller intermediate fields, rather than restart
the degree-56 BNF or conduct another arbitrary norm scan.

## 1. No quadratic intermediate field can supply the needed units

Use N/K, A,B,T,Z=AB from PROOF-37. The Galois group D4 has
order eight. Write U(E) for the group of ordinary integral
units of a field E, additively when convenient, and let
U(N)_(3) = U(N) tensor Z_(3), with denominators prime to 3
allowed. This localization retains the 3-primary torsion.
Since every intermediate extension degree divides eight,
extension and norm identify the localized units of each
fixed field N^H with the H-invariants. Indeed the composite
norm after extension is multiplication by |H|, a unit in
Z_(3), and the other composite is the sum of H-actions.

The desired relative unit summand is
  X = {x in U(N)_(3): Bx=x, Zx=-x}.
It identifies exactly with the localized relative norm
kernel U(L/M)_(3). Let C=(1-Z)/2 be the central idempotent.
For any subgroup H of index at most two, Z belongs to H:
every homomorphism D4 -> C2 kills the commutator subgroup,
which is <Z>. The assertion for H=D4 is immediate.
Thus C kills the extension of every unit of every
intermediate field E with K subset E subset N and
[E:K]<=2. Since C is central it commutes with every
Galois conjugation, and hence with all sums of such
conjugations, including relative norm operators.
No sequence of inclusions, conjugations, norms and
products starting solely with these units can contribute
to X. This also applies modulo cubes, and to ordinary
supported multiplicative cube classes, by the same
prime-to-three norm argument.

In particular the degree-14 field K and the three
degree-28 quadratic intermediate fields cannot supply
the relative directions by this transfer method. This
does NOT exclude using other subfields over Q not
containing K, nonlinear constructions of units, or
a direct relative algorithm exploiting small-degree
arithmetic. The statement concerns the specified tower
and linear norm/conjugation constructions.

## 2. What the quartic intermediate fields can provide

The index-four subgroups have order two. There are five:
<A>, <B>, <T>, <ZT>, <Z>. The central subgroup <Z>
again gives zero after C. The other four give one
reflection-fixed line in each copy of the signed
two-dimensional representation. Up to K-conjugacy
they give exactly the original L and the alternative
L' (and their conjugates) from PROOF-37. All four fields
have absolute degree 56.

For clarity, the signed representation describes the
Z=-1 summand in arbitrary modules over Z_(3): the
commuting involutions A and B split this summand into
the B=+1 and A=+1 parts via the idempotents with
denominator 2, and T exchanges them. Thus the
two-line calculation is valid with arbitrary
multiplicity and does not assume a free rank-two
unit group.

Put Y = {y in U(N)_(3): Ty=y, Zy=-y}, the relative
unit summand of L'/M'. The maps F=1+T and G=1+B
satisfy GF=2 on X and FG=2 on Y by PROOF-37.
Hence they identify the localized relative unit groups,
not just their ambient cube spaces. On actual
multiplicative norm-one units these are the explicit
maps x -> x*T(x) and y -> y*B(y). They map integral
units to integral units, since field automorphisms
preserve integrality of a unit and its inverse.
The composites are squaring. In particular any
difference from surjectivity on actual relative unit
groups is killed by 2, so the maps give exact inverse
isomorphisms up to the factor 2 modulo cubes.
No fundamental unit calculation is needed for this
identity. A global unit that becomes a cube in the
larger field is already a cube in the smaller field
by the same degree-prime-to-three norm argument.

The rank on each side is 14:
 L/M: (28-1)-(14-1)=14;
 L'/M': (4+26-1)-(4+12-1)=14.
The rank formula uses that the norm image contains
the squares of base units, hence has full base rank.
These ranks are not statements that their triadic
ramified projections have rank 14. Relative units
can have nontrivial everywhere-unramified cube classes.

## 3. Consequence for the computational strategy

The smallest intermediate field containing K that
can contribute a relative unit through these maps
has degree 56 over Q. Therefore the proposed reduction
to degree 28 does not work in this tower. The alternative
degree-56 field remains usable, with exact transfer
already implemented in transfer37.py, but its degree
is not smaller. For b1 and c1 it even has the larger
absolute discriminant by PROOF-37; that does not prove
a runtime comparison.

The practical alternative to full BNF is still
genuinely relative unit or principal-ideal arithmetic,
or the use of certified compact ordinary classes,
not simply transferring base-field units. To establish
the whole ramified image G one needs fourteen independent
projected ordinary classes by PROOF-57; no need to prove
that they generate every fundamental unit. Obtaining
such classes alone still does not certify the class
quotient bound. No numerical improvement is asserted.

## 4. Audit

verify63.mjs enumerates all ten subgroups of D4 using
its explicit eight-element multiplication law and
checks the invariant dimensions of the signed
representation over F3 (the representatives -1,0,1
are enumerated using the equivalent sign-permutation
action). It checks both integral transfer compositions
on 33 signed inputs each. The general identities in
Sections 1 and 2, not this finite audit, prove the
unit statements. The JS audit was executed in the
connector; standalone Node was not run.

No new ordinary global class, unit basis, class-rank
upper bound, obstruction or Selmer dimension bound.
All four global target/twist pairs remain open.
The running Mac BNF is untouched.
