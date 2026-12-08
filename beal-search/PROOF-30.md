# PROOF-30 — complete local descent data for 864b1

## Scope and dependencies

Continue the degree-nine isogeny descent of PROOF-25–29.
For 864b1 the final untreated completion of K at 3 has
(e,f)=(6,1), and the corresponding completion of M=K(omega)
has (e,f)=(6,2). The relative quadratic extension L/M splits
there. The proved local image dimension is seven, in an ambient
space of dimension fourteen (PROOF-26). The decomposition uses
the user's earlier partial Mac GP field-arithmetic record.
This stage computes the full local image and completes the
local conditions for this one target, not its global Selmer group.

## 1. Explicit local field

Use the degree-fourteen polynomial f of 864b1 in PROOF-12.
In the polynomial f(-1+T) modulo 3, T=0 has exact multiplicity
six. The monic sextic G(T)=T^6+a5*T^5+...+a0 lifts uniquely
by the coprime-factor Hensel lemma. The code checks the
remainder at every precision, multiplies the scaled remainder
by the inverse residual quotient modulo T^6, and checks
the final factor congruence. Its coefficient valuations,
in ascending order, are

  5,5,4,3,2,2.

The monic reciprocal polynomial for pi=3/T is

  pi^6+(3*a1/a0)*pi^5+...+(3^5*a5/a0)*pi+3^6/a0.

Every nonleading coefficient is divisible by 3, and the
constant coefficient has valuation one. It is Eisenstein,
so k=Q_3(pi) is a totally ramified extension of degree six.
The element v=3/pi-1 is a root of f, and conversely
pi=3/(v+1). This identifies k with the required K completion.
The computation lifts G at coefficient modulus 3^(b+7)
to obtain the reciprocal polynomial modulo 3^(b+2).

Let w^2+w+2=0 and F=Q_3(w), unramified quadratic.
Work in m=k(w), the unramified quadratic extension of k.
The basis 1,pi,...,pi^5 over F is integral, with valuations
0,...,5 modulo six; v_m(3)=6. This gives exact valuations
by taking the minimum of the six coefficient valuations
times six plus the corresponding power index.
The arithmetic is polynomial reduction modulo the lifted
reciprocal polynomial, with coefficients in Z_3[w].
The identity pi*(3/pi)=3 is checked. In particular
3/pi is computed without division by a nonunit in
the coefficient ring: if G_recip is monic with constant
g0=3*u, divide its equation by pi and multiply by -1/u.

The square-root computation for -3 in m produces
omega=(-1+sqrt(-3))/2. At b=30 the residual of
omega^2+omega+1 has valuation 176 and the derivative
2*omega+1 has valuation 3. Strict Hensel gives the
actual root with error valuation at least 173.
The field m is the M completion by the relative
decomposition in PROOF-26. A root s of
s^2=delta*(3*omega-1) is also constructed, explicitly
confirming the relevant splitting in L/M.
The square residual has valuation at least 180 at the
working precision. Accounting for the error in omega
and the polynomial coefficients, the code uses the
conservative error bound 168 for the exact root s.

## 2. Cube classes

The same local filtration argument as PROOF-29 applies
to m: its degree over Q_3 is twelve, it contains mu_3,
and m*/m*^3 has dimension fourteen. Its principal-unit
cube quotient has dimension thirteen. Put
U_j=1+pi^j O_m. The logarithm on U_4 implies that
U_10=U_4^3. There are nine levels of dimension two in
U_1/U_10, with residue directions in F_9.

For each level the code selects two linearly independent
leading residues, taking available cubes first.
The five cube directions obtained at this place are

  level 3: (1,0),(2,2)
  level 6: (1,0),(2,2)
  level 9: (2,0).

The thirteen complementary unit directions are (1,0)
and (0,1) at each of levels 1,2,4,5,7,8, and (0,1)
at level 9. The 18 directions give unique digit
expressions by successive residue elimination.
The five cube directions give 3^5 distinct products
in the cube subgroup; the known quotient dimension
thirteen proves its order is exactly 3^5 in U_1/U_10.
Thus the remaining thirteen directions form a basis
of the unit cube quotient. The coordinates used below
are valuation modulo 3 followed by these thirteen
unit coordinates in level order.

To evaluate coordinates, remove the uniformizer power,
raise the normalized unit to power eight to kill the
residue-unit group, perform triangular elimination
and multiply the thirteen coordinates by 2 modulo 3.
All computations are integral. The program checks
18 cube controls and 20 multiplicativity controls.
For repeated divisions by pi it conservatively allows
a loss of six valuation digits per division, using
the formula 1/pi=(3/pi)/3.

## 3. Witnesses and entire local image

Apply the explicit function from PROOF-26, with
H=N-vD, Z=y-delta D, c=3*omega-v:

  F(x,y)=(c*Z+(delta-s)*H)/(c*Z+(delta+s)*H).

Its reference value is one. The seven independent
witnesses use integral x coordinates in k:
pi^3 (both signs of y), 2*pi^3, pi^2,
pi^2+pi^3, 2*pi^2 and pi.

Candidates for y are found by square-root Newton
iteration in m. The code projects the candidate onto
the subspace k, setting the coefficients of w to zero,
and recomputes the strict Hensel inequality for the
square equation. Thus the witnessed points really
belong to Y(k), not merely to Y(m).
At precision b=30 all seven y are units and have
square residuals of valuation at least 180 in the
modular arithmetic. A conservative lower bound of
168 is used for all numerator/denominator errors,
including the precision of the field coefficients,
omega and s. The actual pairs of valuations of the
numerator and denominator are

  (3,3),(0,0),(3,3),(2,2),(2,2),(2,2),(1,1).

The code checks that the remaining precision after
normalization and the residue eliminations is enough
to determine the normalized units modulo pi^10.
Consequently these are exact cube classes of genuine
local points, with finite precision justified by
Hensel's lemma and integral arithmetic.

The seven rows are recorded in results/local30-summary.json.
In the zero-based coordinate numbering, their row-reduced
basis consists of the seven standard vectors e_j with

  j in {1,3,5,7,9,11,13}.

In particular the entire local image is precisely the
coordinate subspace defined by the seven even coordinates
being zero, including the valuation coordinate at index 0.
Here the statement refers to the explicitly defined
coordinate basis above, not to an arbitrary field embedding.
Rank seven follows by exact elimination; a direct
enumeration also gives 2187 distinct linear combinations.
The exact image dimension of PROOF-26 proves completeness.
No assumption that all local classes have point representatives
was needed: these seven witnessed classes already attain
the entire dimension.

## 4. Global support for 864b1

The local images at 2 and the two degree-six places over 3
have zero valuation projection by PROOF-27, PROOF-29 and
this stage. The other local groups are zero or impose the
previous unramified conditions. Hence the only allowed
nonzero valuations modulo 3 lie over the degree-two place
of K above 3 from PROOF-28. This gives a support S_M of
two M places and a support S_L of four L places, both
M places splitting in L.

The norm-kernel ambient dimension is therefore

  16 + dim Cl(O_(L,S_L))[3] - dim Cl(O_(M,S_M))[3],

by the same Dirichlet/Kummer formula as PROOF-25.
This is a dimension of an ambient space, not a computed
Selmer group. Changing support can increase the relative
S-class rank, so the numerical dimension is not asserted
to fall by one from PROOF-29.

In addition, the valuation projection of the degree-two
image of PROOF-28 imposes equality modulo 3 between the
two selected M-component valuations. This is a linear
condition to impose on the actual global localization
map. Its rank on the global space is not known yet.
If the ordinary class numbers of L and M are both prime
to 3, the relevant S-class ranks vanish and the valuation
map onto the anti-invariant split-prime coordinates is
surjective (take generators of class-number powers of
the primes and anti-symmetrize under the involution).
In that case the equality reduces the dimension from
16 to 15 before any remaining unit restrictions.
This last dimension statement is conditional: the
class-number hypothesis has not been proved.

## 5. Executed tests

The Python generator and field-construction module were
run in the Linux container at b=30 and b=34. Both runs
gave the same seven rows after ten x trials, ten accepted
square roots and eighteen usable evaluations.
The 38 character controls passed. Exact row reduction
and independent enumeration of 3^7 combinations gave rank
seven and zero valuation projection. Hensel and precision
checks are included in the executed generator, including
the projection of y to k and the precision of omega.
Both Python source blobs and the compact summary blob
were checked against the local files, with exact matching
Git hashes. The full JSON output files, including the
sextic, approximate roots and y coordinates, are reproducible
and their SHA-256 hashes are included in the summary.
The high-precision replay uses the same arithmetic engine,
not an independent implementation.

For 864b1 the local basis dimensions are now 2+4+7+7=20
of the required 20; all previously proved zero-dimensional
local groups remain zero. This completes the local arithmetic
of this descent for that model. It does not compute the global
relative class rank, an S-unit basis, the global localization
matrices, their intersection, or a Mordell-Weil rank bound.
The sufficient Selmer dimension bound six is still unproved.
The other target models require their own local arithmetic.
No global target/twist pair is excluded; the Beal conjecture
is not proved. No new Mac GP output has been received and
no GP run is claimed. No counterexample-search file or
checkpoint was modified.
