# PROOF-57 — exact fourteen-dimensional ramified quotient and reciprocity

Retain PROOF-38,55,56. Write E0 for the ordinary relative
cube space, H for its everywhere-unramified Kummer subspace,
c_rel=dim Cminus=dim H, D and cstar as in PROOF-55.
The objective was to decide D for a1,b1 using reciprocity.
We show precisely why the known principal cube does not
by itself decide D, and give a class-rank-independent
completeness target for the remaining global localization.

## 1. Exact kernel of the ramification map

At a finite prime of L away from 3, a class of valuation
divisible by 3 is represented by a local unit. A cube root
of a unit belongs to an unramified extension: lift a residue
root of X^3-u using its unit derivative. This remains true
at 2 and 13, including relative ramified primes of L/M.
There are no real places of L. Thus for an ordinary class,
everywhere-unramified is equivalent to being unramified
at all primes above 3.

All relative places at 3 split, and their unramified lines
give the subspace U of PROOF-55 in V0. Consequently the
map
    ell: E0 -> V0/U
has exact kernel H. This is stronger than merely knowing
that H lies in the kernel of the projected obstruction.
The global dimension formula and unramified class field
theory yield
    dim im ell = (14+c_rel)-c_rel = 14.
This is unconditional given the preceding field results,
without a class-group computation or unit saturation.

The physical local space V0/U has dimension 28 (not the
larger auxiliary stored width in a1). The projected local
Kummer space (W0+U)/U has dimension 14, by PROOF-55.
Write G=im ell and B=(W0+U)/U. Then
    rho = dim G - dim(G intersect B)
        = 14 - dim(G intersect B).
In particular, fourteen independent projected localization
vectors from individually certified ordinary classes suffice
to determine G completely. They need not be fundamental
units or an independent generating set of E0; they need
not cover any unramified class. Fewer than fourteen vectors
may still certify a useful obstruction lower bound.

## 2. Reciprocity and a Lagrangian constraint

For a local field containing mu_3, use the additive cubic
Hilbert symbol, with values in F3 via the fixed GLOBAL
omega. This is a perfect alternating pairing on the full
multiplicative cube space. The valuation-zero subspace
has codimension one. Its annihilator is exactly the
unramified cubic line: local reciprocity says units act
trivially on unramified extensions, and the dimension
of the annihilator is one. That line is contained in the
valuation-zero subspace. Thus quotienting by the line
gives a nondegenerate alternating pairing.

Take the direct sum of these pairings over all L-primes
above 3, restricted to the anti-invariant local norm-kernel
space. Each split pair has coordinates x,-x and y,-y,
so the two Hilbert symbols add to twice the symbol on
the selected factor. The involution A fixes global omega,
so there is no sign cancellation between the two primes
of a relative split pair. Across different M embeddings
one must measure the symbols using the image of the same
global omega, not an independently chosen local root.
The resulting pairing on V0/U is nondegenerate and
alternating, as each summand is multiplied by the unit 2.

For x,y in E0, Hilbert symbols at all finite places away
from 3 are trivial by the tame unit-unit formula after
removing local cubes. At infinity they are trivial.
Global Hilbert reciprocity therefore gives zero for the
sum over the primes above 3. Consequently G is isotropic.
Since it has dimension 14 in the nondegenerate alternating
28-dimensional space, it is Lagrangian: G=G^perp.
No claim that B is isotropic is needed here, and no
Hilbert-symbol matrix has been computed in stored local
coordinates. In particular do not replace the actual
local pairing by a guessed standard symplectic matrix.

This provides a new independent completeness check for
future projected global localization matrices. A set of
fourteen independent projected ordinary classes is complete
by dimension; all pairwise reciprocity symbols must vanish.
If a future calculation obtains fewer classes, orthogonality
to their span is only a necessary condition, not a way to
invent missing global classes.

## 3. What the known principal cube can and cannot tell us

For a1,b1 the h of PROOF-56 is ordinary, and its cube class
equals twice the reference class g_P because g_P=-h^2
and -1 is a cube. Its local reference vectors do not lie
in U (checked against the actual records below). Thus
L(cuberoot(h))/L is ramified somewhere above 3. In
particular this is not an unramified class field character
detecting D. For any everywhere-unramified character,
evaluation on the principal divisor of h is zero; but
its signed valuations are already all multiples of 3,
so this says nothing about evaluation on D itself.
One cannot divide the resulting mod-three reciprocity
identity by three. We have not decided D for a1,b1.

The earlier g_R of PROOF-39 is ordinary for a1,b1.
Its projected obstruction remains nonzero after quotienting
by U, since it has a nonzero obstruction in a degree-six
block where all unramified directions lie in W0.
The actual linear-algebra replay gives rho>=1 for a1,b1,
rather than the unverified projected lower bound left
open in PROOF-55. Also their reference classes give
a nonzero vector in G intersect B, independent of the
projected g_R vector. For c1 g_R fails ordinary support
and cannot be counted; the reference has nonzero valuation
and lies outside E0.

## 4. A stricter necessary condition on the class quotient

The subspace H intersect Sel_lambda has dimension cstar
by PROOF-55. In each model the actual global reference
class of PROOF-36 is in Sel_lambda but not in H:
a1,b1 have nonzero localization modulo U, and c1 has
nonzero valuation modulo three. It follows that
    dim Sel_lambda >= cstar+1.
Therefore the desired Selmer upper bound six requires
cstar<=5, not merely cstar<=6. This is a necessary
condition on this proof strategy, not an upper bound
on cstar or a lower bound on the Mordell-Weil rank
coming from the unramified class space. It does not
show cstar=5 or exclude a target.

Using rho=14-dim(G intersect B), the sufficient upper
bound from PROOF-55 can also be expressed as
    dim Sel_lambda <= 1+cstar+dim(G intersect B)-d.
The outstanding numerical tasks are the class quotient
bound, the actual intersection (or its upper bound),
and possibly deciding D. The two known projected
vectors for a1,b1 do not determine G.

## 5. Executed audit and limitations

verify57.mjs reads the actual committed Stage 38,39,36,55
JSON records, reconstructs the nine local blocks with
their original storage widths, verifies the reference
classes are outside U and checks the projected obstruction
of g_R. The JS audit was executed in the connector.
Standalone Node was not separately run. There is no
new local field arithmetic or explicit Hilbert-symbol
evaluation; the Lagrangian statement is a consequence
of the mathematical reciprocity argument.

Background: standard Kummer theory and class field theory,
e.g. https://metaphor.ethz.ch/x/2022/fs/401-3118-22L/sc/notes.pdf
(section 8.4.2), and local Hilbert symbols and global
Hilbert reciprocity.

No numerical cstar bound, new ordinary obstruction rank,
or global case exclusion. The original ranks (1,1,0)
remain unchanged; the projected ranks have now been
checked to be at least (1,1,0). All four cases remain
open. The user's running Mac BNF is untouched.

Next: target actual compact ordinary-supported inputs
that enlarge G toward its exact dimension fourteen,
rather than repeatedly sampling the known two-dimensional
family. For a1,b1 an unramified character or an explicit
ideal relation modulo cubes is still needed to decide D.
