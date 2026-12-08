# PROOF-64 — relative unit saturation and the unramified defect

Continue PROOF-57,62,63. We distinguish two notions of completeness
that must not be conflated: the relative unit group modulo cubes,
and the projected global ordinary space G of dimension 14.

## 1. Exact unit sequence

Write C=Cl(L)[3]^- and E0 for the ordinary relative cube space.
The usual virtual-unit sequence, projected by (1-A)/2, is exact:
  0 -> Uminus -> E0 -> C -> 0,
where Uminus is the anti-invariant summand of O_L^*/O_L^{*3}.
The map sends x with div(x)=3I to [I]. Exactness follows by
choosing a generator of a principal cube of an ideal and
anti-projecting. The norm-one integral units map onto Uminus:
if a unit has anti-invariant cube class, u/A(u) represents
twice that class, and is an actual norm-one unit.
The torsion contribution to Uminus is zero, since roots of
unity modulo cubes have at most one dimension and the global
omega is fixed by A (A acts trivially on the 3-primary roots
of unity: an involution fixing mu3 acts trivially on any
cyclic group of order 3^a). The rank calculation of Stage63
therefore gives dim Uminus=14.

Let H be the everywhere-unramified Kummer subspace of E0,
of dimension c_rel by PROOF-55. Define u=dim(Uminus intersect H).
The image of Uminus under the ramified localization ell of
PROOF-57 has dimension 14-u. Thus it is not guaranteed that
even a complete system of relative units will give all 14
projected directions. This corrects the overly optimistic
interpretation of a search for fourteen projected units.
They exist if and only if u=0.

The image of H in C has dimension c_rel-u. Hence C/im(H)
has dimension u, and the map ell induces the exact sequence
  0 -> ell(Uminus) -> G -> C/im(H) -> 0.
Indeed G=E0/H and quotienting further by the unit image gives
E0/(H+Uminus), identified with C/im(H) by exactness.
So precisely u additional independent projected directions
from virtual units (principal ideal cubes) suffice to
complete the global ramified image once the units are complete.
This is a dimension statement, not an algorithm for finding
the missing ideal classes.

## 2. Finite residue certificates for units

Let e_1,...,e_m be actual integral norm-one units in L.
At a prime P of residue characteristic !=3, residue field
F_q, reduction of a global cube unit is a cube. Since mu3
embeds in F_q, 3 divides q-1. The map
  chi_P(e)=log_(omega mod P)((e mod P)^((q-1)/3))
is a well-defined F3-linear character on Uminus; the
log is just comparison with 1,omega,omega^2.
If a global unit is a cube in L, its cube root is an
integral unit by valuations. Therefore rank m of a
matrix of such characters certifies independence of
the m unit classes. For m=14 this certifies a basis
of Uminus, with no regulator or full class calculation.
It does not certify G completeness unless the projected
localization also has rank 14.

The same test applies to ordinary virtual units after
choosing primes at which each input is a unit; for
compact products it suffices to avoid all factor
numerators and denominators. A nonsplit relative prime
gives zero character on norm-one elements: A fixes the
prime, acts trivially on mu3 in the residue field and
sends the norm-one element to its inverse, so its
character equals its negative. Use split primes only.

Existence of a separating finite list for any independent
cube classes follows from Kummer theory and Chebotarev:
the compositum of their cube-root fields over L has
Galois group dual to their span. Each nonzero class has a
nontrivial Frobenius at some prime outside any finite
excluded list. Successively picking such primes gives a
full rank character matrix. This is not a useful numerical
bound on how many small primes must be searched and does
not certify completeness of any bounded factor base.

## 3. Combined local and residue rank test

For a list of m certified units, form the matrix L0 of
ramified localization rows and F of residue character
rows. Let l=rank(L0), k=rank([L0|F]). Then k<=dim span
of the actual unit classes<=14. The coefficient kernel
of L0 maps under F to a space of dimension k-l.
All those products are actual unramified unit classes;
hence
  c_rel >= u >= k-l.
If k=14, the unit basis is certified, and u=14-l exactly.
This gives a potentially useful *lower* bound on the
class rank, never an upper bound. A full projected rank
14 automatically certifies the unit basis without F.
If the unit basis is certified but l<14, exactly 14-l
additional independent virtual-unit projections are
needed to determine G. It is not sound to search for
more integral units hoping to exceed l.

This yields a precise stopping rule for the proposed
unit-only arithmetic and a diagnosis of a possible
failure of that approach. It supplies no actual new
units or class upper bound. The previous ordinary
reference h for a1,b1 has nonzero ideal valuations
(PROOF-56), and must not be treated as an integral unit
without an independent proof of an equivalent unit class.

## 4. Audit and status

verify64.mjs checks the rank-kernel identity on every
3-by-3 matrix over F3 with two local columns and one
residue column, and checks all small dimension profiles
0<=u<=min(c_rel,14) with c_rel<=14. The audit was executed
in the connector. The general statements are consequences
of the exact sequence and Kummer theory, not finite
experiments. Standalone Node was not executed.

Next: implement residue characters for actual certified
unit candidates or compact ordinary products, rather
than starting a new heavy BNF. Current numerical global
obstruction ranks and class upper bounds are unchanged.
All four global target/twist pairs remain open. The
running Mac BNF is untouched.
