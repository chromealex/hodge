# PROOF-54 — a joint relative mod-three relation certificate

## Scope

Retain PROOF-38 and PROOF-53. Let L/M be the original
quadratic tower and A its involution. Let E0 be the ordinary
norm-kernel cube space and R0 its triadic obstruction map.
Write c_rel for the relative ordinary class 3-rank, r0 for
the rank of R0. PROOF-38 gives dim Sel_lambda <=15+c_rel-r0.
The present stage combines the two unknown ranks in a single
certificate. It does not certify completeness of any existing
factor base or produce new arithmetic relations.

## 1. Only split prime pairs are required

Write C=Cl(L)/3Cl(L), as an F3 vector space. The idempotents
(1+A)/2 and (1-A)/2 decompose it into Cplus and Cminus.
Norm and extension for L/M compose to multiplication by 2
on the base class quotient, and extension after norm is 1+A
on C. Thus Cplus is isomorphic to Cl(M)/3Cl(M).
For any finite abelian group the dimensions of its 3-torsion
and its quotient modulo 3 are equal, by the elementary
divisor theorem. Consequently dim Cminus=c_rel.

The projection of a prime ideal fixed by A is zero in Cminus.
Such primes include inert and ramified primes of L/M.
For a split pair P,A(P), the anti-invariant class is spanned
by [P]-[A(P)] (the factor 1/2 is invertible). Hence to
generate Cminus it suffices to generate it by these signed
split-pair classes. Neither the plus part of the class group,
nor its prime-to-3 components, nor the orders of its cyclic
3-primary components have to be determined.

Fix a finite list of n distinct split prime pairs of L/M,
with an orientation for each pair. The formal signed
divisor space P=F3^n maps to Cminus by sending a coordinate
vector to [P_i]-[A(P_i)]. Assume this map is surjective;
this is a separate generation obligation, not an outcome
of the relation rank computation.

## 2. Joint relation and obstruction matrix

Choose nonzero h_j in L with exact ideal factorizations
and put x_j=h_j/A(h_j). Then N_(L/M)(x_j)=1. Require that
all signed valuations of x_j outside the listed split
pairs vanish modulo 3, with no exceptions at 2 or 3.
They need not vanish as integers. At nonsplit primes the
signed valuations cancel automatically.

Let V be the matrix whose j-th row is the n signed
valuations of x_j modulo 3. Each row represents a
principal divisor and therefore lies in the kernel of
P -> Cminus. With v=rank V, surjectivity gives

  c_rel <= n-v.

For each x_j, compute its triadic localization and reduce
in the full quotient V_local/W_local from PROOF-38, even
if the valuations are nonzero. Denote the matrix of
these obstruction coordinates by O. This uses the
full local quotient, not an invalid reduction against
an ordinary basis for a nonordinary element.

For any coefficient row t in the left kernel of V,
the product of x_j to powers t_j has all valuations
zero modulo 3, hence represents an element of E0.
Its obstruction equals t O by linearity. On such
ordinary classes the full local quotient map agrees
with R0 via the injection V0/W0 -> V_local/W_local.
By rank-nullity the dimension of this certified
obstruction subspace is exactly

  r_cert = rank([V|O])-rank(V).

This is a lower bound for r0; it does not require the
products to be independent in the global cube space.
Combining the two inequalities cancels rank(V):

  r0-c_rel >= rank([V|O])-n.

In particular the single sufficient condition

  rank([V|O]) >= n+9

implies dim Sel_lambda<=6 and rank J(K)<=12.
This is an unconditional sufficient certificate IF
the generation and exact support/localization obligations
are satisfied. It requires only F3 elimination, not
integer Smith normal form, full class numbers, exact
cyclic orders or a complete system of fundamental units.

A useful refinement: if the cokernel of P -> Cminus
has certified dimension at most t, the same argument
gives c_rel <= n-v+t and the threshold n+9+t.
An unproved generation claim must never be treated as t=0.

## 3. Completeness is the hard part

Minkowski's theorem gives a finite unconditional generating
set of the ideal class group by primes of norm at most

 B=(4/pi)^r2 * 56! / 56^56 * sqrt(abs(discriminant)).

Projecting those generators onto Cminus discards all
nonsplit prime pairs. This is a sufficient unconditional
generation method, not a practical proposal to enumerate
all those primes. Using the discriminants and signatures
of PROOF-37 and the exact inequality pi>3, verify54.mjs
computes integer ceilings for upper bounds on B by BigInt
arithmetic. They are enormous, so naive Minkowski
enumeration is not a useful replacement for BNF.

The currently sampled Stage 43 columns have NO certified
generation property. Their obstruction lower bounds
(1,1,0) remain valid, but they cannot be turned into
class-rank upper bounds merely by observing a high
relation rank. Similarly the debug factor base size and
relation deficit printed by the ongoing Mac GP are not
a generation certificate.

For a completed PARI BNF, bnfcertify(B,1) supplies an
unconditional quotient certificate, not necessarily
exact class group equality. PARI's official documentation
states that this flag certifies that the actual class
group is a quotient of the computed group and does not
require fundamental units. Thus counting cyclic orders
divisible by 3 in that certified quotient presentation
gives a valid upper bound on the actual class 3-rank.
The current mode-1 proof_class25.gp does not save B and
cannot retrospectively be certified from printed orders
alone (PROOF-52). Do not interrupt the active Mac run.

References:
- https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html
  (bnfcertify, flag 1).
- Standard Minkowski ideal-class bound, e.g.
  https://kconrad.math.uconn.edu/blurbs/gradnumthy/classgpex.pdf

## 4. Verification

verify54.mjs exhaustively checks every 3-by-3 matrix over F3
(19683 matrices), using two valuation columns and one
obstruction column. It enumerates the coefficient kernel
independently of elimination and verifies both the exact
obstruction-rank formula and the cancellation identity.
It also computes the rigorous rational Minkowski ceilings
using the previously derived field discriminants.
The audit function ran in the connector environment.
The standalone Node wrapper was not separately executed.
The finite audit is not a proof of generation or an actual
number-field class computation; the general theorem is the
linear-algebra and ideal-class argument above.

## 5. Next

Implement an actual ingestion of exact principal ideal
relations and compact products with a certified factor-base
generation input. The original Stage 38 pipeline remains
the immediate route if a certified BNF becomes available.
Investigate explicit generation certificates or bounds on
the missing anti-invariant class quotient; do not extend
arbitrary bounded norm scans merely to accumulate rows.
No new numerical class-rank bound, obstruction, Selmer
bound or global case exclusion. The Mac process is untouched.
