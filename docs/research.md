# Mathematical research notes — stages 1 and 2

## Scope and notation

Work over the complex numbers. Let the Fermat fourfold be
`X_d: x_0^d + ... + x_5^d = 0` in projective 5-space.
All ranks below refer to primitive middle cohomology. The ambient class h^2
is algebraic and is excluded from all counts.

The sextic Dwork family is F_t = sum(x_i^6) - 6t M, where M = product(x_i).
Its smooth finite parameter locus is t^6 != 1. This follows by inspecting
the six partial derivatives: at a singular projective point every coordinate
must be nonzero, and x_i^6 = t M for all i, hence t^6 = 1. Conversely such
a parameter admits a singular point with all coordinates nonzero.

## Stage 1: Fermat characters

The primitive Fermat cohomology over C has one-dimensional eigenspaces indexed
by a = (a_0,...,a_5), 1 <= a_i < d, with sum(a_i) = 0 modulo d.
The residue representative with numerator product(x_i^(a_i-1)) and pole order
q = sum(a_i)/d has Hodge type (5-q,q-1). This is the Griffiths residue
description, combined with the diagonal symmetry.

A rational Hodge subspace is the sum of those eigenspaces whose entire Galois
orbit lies in type (2,2). Thus for every unit u modulo d, the least positive
residues of u*a must sum to 3d. In particular for d=6 the units are 1 and -1.

The linear-plane character criterion is the ability to partition the six
entries into three pairs of sum d. The census counts character dimensions,
not the number of geometric surfaces. For linear planes one obtains the
criterion by factoring the intersection/period expression coordinate-pair
by coordinate-pair; the nonzero character components can be isolated by
the diagonal symmetry. See the references below. A gap does NOT imply a
non-algebraic class.

| d | Rational primitive Hodge rank | Linear-plane rank | Gap |
|---:|---:|---:|---:|
| 2 | 1 | 1 | 0 |
| 3 | 20 | 20 | 0 |
| 4 | 141 | 141 | 0 |
| 5 | 400 | 400 | 0 |
| 6 | 1751 | 1001 | 750 |
| 7 | 1860 | 1860 | 0 |
| 8 | 5881 | 3301 | 2580 |
| 9 | 8000 | 5120 | 2880 |
| 10 | 19881 | 7761 | 12120 |
| 11 | 10900 | 10900 | 0 |
| 12 | 52991 | 15101 | 37890 |
| 13 | 19920 | 19920 | 0 |
| 14 | 77401 | 26041 | 51360 |

At d=6, 1001 characters have three complement pairs, 720 have exactly one,
and 30 have none. The last 30 are the permutations of (1,1,4,4,4,4)
and (2,2,2,2,5,5). Compare Braun et al. (2024), who construct algebraic
cycles on the Fermat sextic; the base fiber is a benchmark, not an open
case of the conjecture.

## Stage 2: flat Hodge directions in the Dwork pencil

Let A be the sextic primitive character set (2605 elements), H its subset
with sum 18 (1751), and B the subset with sum 6 or 12. B indexes a residue
frame for F^3 at t=0. For a real/rational flat class v to remain of type
(2,2), its intersection pairing with F^3 must vanish identically.

For a residue numerator P and pole order q, differentiation n times gives

    d^n/dt^n (P Omega / F_t^q)
      = 6^n (q)_n P M^n Omega / F_t^(q+n).

At t=0, Griffiths reduction uses partial_i F_0 = 6 x_i^5.
When a_i+n > 6, reduction replaces the exponent a_i+n-1 by
a_i+n-7 and multiplies by (a_i+n-6)/(6*(pole_order-1)).
If a coordinate becomes a multiple of 6 in character notation, the
residue is zero (the corresponding primitive character is absent).
Otherwise reduction yields a nonzero scalar times the unique residue with
character T_n(a) = a+n (componentwise modulo 6). No coefficient
cancellation is involved for a single monomial at t=0.

The local frame of F^3 is obtained by taking the same B-indexed numerators
with F_t in the denominator; independence persists near 0. Pairing is zero
unless the characters are opposite. Since rational classes are stable under
complex conjugation, the constraints at order n eliminate both T_n(B)
and their negatives from H. Derivatives of all orders vanish precisely
when all these constraints hold: analyticity implies vanishing in a
neighborhood, then analytic continuation along any smooth path. This
argument concerns flat germs and continuation; it does not assert that
every such class is a globally single-valued section.

The residue character support repeats with period 6, so testing n=1..6
exhausts the possible constraints. The finite arithmetic results:

| Order through | Remaining rational dimension |
|---:|---:|
| 0 | 1751 |
| 1 | 1220 |
| 2 | 1190 |
| 3 | 1190 |
| 4 | 1170 |
| 5 | 1170 |
| 6 and all subsequent | 1170 |

At first order before imposing the rational/conjugation condition, the
complex kernel inside H has dimension 1415. The second order removes 30
more directions and the fourth removes 20 (50 total after order one).

### Independent symmetry argument and classification

The product-preserving diagonal group G = {z in mu_6^6 : product(z_i)=1}
/ diagonal mu_6 acts on every fiber. Its character classes identify a
and a+(n,...,n) modulo 6. A restricted character block consists of the
valid primitive characters from this orbit. Its Hodge numbers are locally
constant, since the finite group acts by morphisms of the variation of
Hodge structure. Blocks consisting entirely of H at t=0 therefore remain
pure (2,2) over the smooth base. Galois conjugation permutes these pure
blocks, so their sum descends to a rational sub-local system.

The code checks exact equality between the pure blocks and the surviving
derivative characters. Up to coordinate permutations and common shifts
the pure blocks have four representatives:

| Representative | Complex block rank | Number of blocks |
|---|---:|---:|
| (1,2,3,3,4,5) | 1 | 360 |
| (1,1,2,4,5,5) | 2 | 180 |
| (1,1,3,4,4,5) | 2 | 180 |
| (1,1,3,3,5,5) | 3 | 30 |

Total: 750 blocks, 1170 dimensions. Including h^2 gives 1171 persistent
rational dimensions. This is not a classification of all Hodge classes
at special parameter values, which may have additional Hodge classes.

## Stage 3 — not implemented

Seek explicit algebraic surfaces in generic smooth fibers. One possible
search ansatz is a homogeneous decomposition F_t = A1*B1 + A2*B2 + A3*B3,
where deg(Ai)+deg(Bi)=6. If the ideal (A1,A2,A3) defines a codimension-three
subscheme of projective 5-space, its dimension-two cycle is contained in X_t.
Verify dimension, multiplicities and generic smooth-fiber containment,
compute the primitive cohomology class, and project onto the representative
blocks. The sum of required complex projection ranks is 1+2+2+3=8.
This is a target for a rank certificate, not a proof that eight surfaces
exist or that eight rational classes necessarily suffice. Coordinate
symmetries and Galois descent must be accounted for when extending any
certificate to the full rational subspace. The ansatz may miss cycles
which are not complete intersections.

## Limits

* The program enumerates exact characters; it is not a symbolic period
  evaluator, cycle generator or proof assistant.
* The mathematical argument above relies on the classical residue theorem,
  the pairing and symmetry facts, and analytic continuation. It has not
  received independent mathematical review or formal verification.
* No algebraic representatives on generic deformed fibers are constructed
  here; no claim of the variational or general Hodge conjecture is made.
* Novelty of the character census and its application has not been established.

## References

* P. A. Griffiths, On the periods of certain rational integrals I (1969),
  https://www.cimat.mx/~luis/seminarios/Teoria-de-Hodge/period_integral_I.pdf
* T. Shioda, The Hodge Conjecture for Fermat Varieties, Math. Ann. 245,
  175–184 (1979).
* N. M. Katz, Another Look at the Dwork Family (2009), pp. 89–126,
  https://doi.org/10.1007/978-0-8176-4747-6_4
* A. P. Braun, H. Fortin, D. Lopez Garcia, R. Villaflor Loyola,
  More on G-flux and General Hodge Cycles on the Fermat Sextic,
  JHEP 06 (2024) 046, https://doi.org/10.1007/JHEP06(2024)046
  and https://arxiv.org/abs/2401.00470.
