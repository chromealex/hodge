# PROOF-25 — degree-nine isogeny and smaller arithmetic fields

## Scope and dependencies

The target remains the primitive signed equation U^4+V^3=W^13, with
the four target/twist pairs of PROOF-08. PROOF-24 reduces a sufficient
Chabauty rank condition to rank Jac(Y)(K) <= 13, where Y is the
genus-two twist in PROOF-12 and K is the degree-14 line field.
This stage gives a different descent isogeny, its exact kernel,
cohomological field description, and local result at 13.
No numerical Mordell-Weil rank or Selmer dimension bound <= 6 is
computed. No global target/twist pair is excluded.

Use K=Q(v), P(v)=v^2+3v+9, R(v)=v^4+3v^3+5v^2-4v-4,
delta(v)=(v+2)^2+4, and the degree-14 polynomial
f_j0=P R^3-j0(v-1). The curve is Y: y^2=delta G, where
N=v(x^3-3x-1)-9x(x+1), D=x^3+3x^2-1+v*x*(x+1),
G=(N+2D)^2+4D^2. Smoothness and good reduction outside the
rational primes 2,3,13 follow from PROOF-12.

## 1. An order-three automorphism and rank parity

The polynomial identities
(x+1)^3 N(-1/(x+1))=-N(x),
(x+1)^3 D(-1/(x+1))=-D(x), and
(x+1)^6 G(-1/(x+1))=G(x)
give an automorphism tau of Y over K:
tau(x,y)=(-1/(x+1),-y/(x+1)^3).
The rational formula extends to the smooth projective curve.
It has exact order 3 by direct composition (the minus sign in the
second coordinate matters). On differentials dx/y and x dx/y,
pullback is respectively -(x+1) dx/y and dx/y. Its characteristic
polynomial is T^2+T+1, so 1+tau+tau^2=0 on the tangent or cotangent
representation, and consequently on the Jacobian J (a characteristic
zero homomorphism of abelian varieties with zero differential is zero).
The same identity holds for the induced endomorphism, denoted tau
with either consistent pullback or pushforward convention.

Put lambda=1-tau. Then lambda^2=-3 tau, and deg(lambda)^2=deg[3]=3^4,
so deg(lambda)=9. The rational Mordell-Weil vector space of J is a
vector space over Q(zeta_3), using this action, and its Q-dimension
is even. In particular the Stage 24 condition <=13 is equivalent
to <=12 for this Jacobian.

## 2. Exact Galois module of the kernel

Let omega be a primitive cube root of unity and M_3=K(omega).
Since K has a real embedding, [M_3:K]=2. The fixed x-coordinates
of tau are omega and omega^2; they are finite and neither is -1.
At either root x, direct polynomial reduction modulo x^2+x+1 gives
N=3*x*D and G=D^2*(3*x-1). Here D=-v-3*x-3 is nonzero:
otherwise v would lie in a quadratic field, contrary to its
degree fourteen. Also delta and 3*x-1 are nonzero. Since
(x+1)^3=-1, both y-coordinates are fixed by tau.

There are exactly four geometric fixed points, Q_i^+,Q_i^-,
one hyperelliptic pair over each of omega,omega^2.
They are ramification points of index 3 of Y -> Y/<tau>.
Riemann-Hurwitz gives genus zero for the quotient. Therefore
3 times any fixed-point difference is principal over Qbar.
In particular d_i=[Q_i^+-Q_i^-] belongs to J[lambda] and
is killed by 3. These two classes are independent over F3:
a purported nonzero relation can be represented with coefficients
0,+1,-1. If only one term occurs it would yield a degree-one map
to P^1, impossible on a genus-two curve. If both occur, it would
make distinct effective degree-two divisors linearly equivalent.
A degree-two divisor with a moving linear system on a genus-two
curve belongs to its hyperelliptic pencil (also follows from
Riemann-Roch in degree two), but each divisor in this relation
contains points with distinct x-coordinates. This is impossible.
Thus the two classes generate the degree-nine kernel.

Over M_3 the action on the first generator is the quadratic
character chi of
L_3=M_3(sqrt(delta(v)*(3*omega-1))).
Indeed y^2=delta D^2(3*omega-1) at x=omega; changing the square
root exchanges the points, negating their difference class.
Galois elements outside G_(M_3) exchange the two pairs and
possibly their signs. It follows directly from this basis that
J[lambda] is the induced module Ind_(G_M3)^(G_K) F3(chi).
This does not require the two quadratic characters over M_3
to be independent.

The norm of delta from K to Q has 13-valuation one, by the
exact resultant calculation. Hence some prime above 13 has
residue degree one and delta-valuation one. The polynomial for
omega splits over Q_13; at the place of M_3 above that prime
with omega=3 mod 13, the factor 3*omega-1 is a unit. The radicand
there has odd valuation, so is not a square in M_3. Thus
[L_3:M_3]=2, [M_3:Q]=28, [L_3:Q]=56. Also J[lambda](K)=0:
invariants of the induced module identify with invariants of
the nontrivial sign character over M_3, which vanish.

Since lambda acts without a kernel on the finite torsion of
J(K), it acts bijectively there. The free quotient is a finitely
generated torsion-free Z[zeta_3]-module and hence a lattice over
that order; multiplication by 1-zeta_3 has index 3^(r/2), where
r=rank J(K). This follows by the determinant on its rational
Q(zeta_3)-vector space and is independent of the choice of lattice.
Consequently

  dim_F3 J(K)/lambda J(K) = r/2.

The quotient injects into the lambda-isogeny Selmer group by
the Kummer exact sequence. A certified upper bound
dim_F3 Sel_lambda <= 6 would therefore suffice for the rank
condition of PROOF-24. Such a bound has not been obtained.

## 3. A relative quadratic norm-kernel descent

Shapiro's lemma and inflation-restriction give
H^1(K,J[lambda]) = H^1(M_3,F3(chi))
as groups, and the latter is the anti-invariant subspace
of H^1(L_3,F3) for Gal(L_3/M_3). Restriction gives the
identification because the group of order two has no
positive-degree cohomology on F3-vector spaces (averaging).
M_3 contains mu_3, so choosing the primitive root omega
identifies this with the anti-invariant part of L_3^*/L_3^*3.
Norm followed by restriction on classes is the identity plus
the involution, and norm of a restricted class is its square,
an invertible operation modulo cubes. Hence exactly

  H^1(K,J[lambda]) =
  ker(N: L_3^*/L_3^*3 -> M_3^*/M_3^*3).

These identifications are compatible with restriction to the
products of completions. Good reduction outside 2,3,13 and
invertibility of 3 there imply that local lambda-Kummer images
are unramified outside these primes. Shapiro and the above
description identify unramified classes there with the norm
kernel of classes of elements having valuations divisible by 3.
Here both M_3 and L_3 are unramified outside 2,3,13: K is so,
M_3 adds a cube root of unity, and the radicand is a unit away
from 2,3,13 (Norm(3*omega-1)=13 and the verified support of
Norm(delta)). Thus only the relative quadratic arithmetic in
degree 56, rather than the degree-84 branch field of the
ordinary 2-descent, is needed for this route.

## 4. All local cohomology at 13 vanishes

At 13, omega has residues 3 and 9, so M_3/K splits above every
prime over 13. At the second branch omega=9 mod 13,
ord(3*omega-1) equals the ramification index over Q_13; at
the first branch this factor is a unit of residue 8.
The local decomposition of K in PROOF-15 is used below.

For 864a1 there is one prime of K over 13, with e=14 and f=1.
The delta-valuation is one, by the norm. The two radicand
valuations in M_3 are 1 and 15, both odd, hence both places
ramify in the quadratic extension.

For 864b1 and 864c1 the prime of e=1 has v=1 mod 13 and
delta-valuation one, and the prime of e=13 has respectively
v=4 or -2 mod 13 and delta-valuation zero. For the unramified
prime, the branch with omega=3 has odd radicand valuation.
The branch with omega=9 has valuation two. Hensel lifting the
simple root v=1 to 1+13*a modulo 169 gives a=9 or 4,
respectively. The root omega=9 lifts to 22 modulo 169;
(3*omega-1)/13 has residue 5. Thus the unit radicand after
division by 13^2 is (1+6*a)*5 mod 13, equal to 2 or 8,
both nonsquares in F13. That branch is inert. For the prime
with e=13, omega=9 gives odd valuation 13, and omega=3
gives the nonsquare unit residue 8*delta(v) mod 13 (delta
residue 1 or 4). Again one ramified, one inert. No place
of M_3 above 13 splits in L_3, in any model.

For each such nonsplit quadratic local extension, the two
multiplicative groups modulo cubes each have F3-dimension
two (one valuation and one residue-unit dimension since
mu_3 is present and residue characteristic 13). The norm
is surjective because its composition with restriction
is squaring. Its kernel is therefore zero. By the local
version of Section 3, H^1(K_q,J[lambda])=0 for every q
above 13. The local Selmer condition there is automatic,
and every global norm-kernel class automatically has all
valuations above 13 zero modulo 3.

At the archimedean places local H^1 vanishes for this
3-primary module, since the local Galois group has order
at most two.

## 5. Remaining finite global space and local conditions

Let S consist of places over the rational primes 2 and 3.
Write E(S,3) for elements of a field E modulo cubes whose
valuations at finite primes outside S_E are divisible by 3.
By Sections 3 and 4,

  Sel_lambda(J/K) subset
    ker(N: L_3(S,3) -> M_3(S,3)).

This is an ambient space, NOT a computed Selmer group. The
norm splits on these spaces because the degree two is
prime to three. Using Dirichlet's theorem and the exact
Kummer ideal-class sequence, its dimension is

  14 + (|S_L3|-|S_M3|)
     + dim_F3 Cl(O_(L3,S))[3] - dim_F3 Cl(O_(M3,S))[3].

Indeed both fields are totally imaginary (degrees 56 and
28), contain mu_3 and have a one-dimensional torsion-unit
quotient modulo cubes. The difference in the two unit
dimensions is 14 plus the difference in S-prime counts.
This latter difference equals the number of primes in
S_M3 splitting in the relative quadratic extension.
The remaining class-group difference is nonnegative by
norm/extension splitting. Neither difference has been
computed at 2 or 3. Even if both differences vanish, the
ambient dimension is fourteen, too large for the required
bound six. A proof must actually compute and impose local
lambda-Kummer conditions; the degree reduction alone
does not prove a sufficient rank bound.

For example, at a nonarchimedean completion K_q the local
quotient dimension is
  dim J(K_q)[lambda] + [K_q:Q_3] if q|3,
  dim J(K_q)[lambda] otherwise.
To see this, the self-isogeny has determinant 3 on its
tangent space, from the differential action above.
For a compact p-adic Lie group, choose a sufficiently small
open subgroup on which the logarithm linearizes the map.
Its local index times the finite kernel factor gives
|coker lambda|/|ker lambda|=|det(d lambda)|_q^(-1);
the normalized absolute value is used. This determines
the dimensions, not the subspaces or maps needed for
Selmer computation.

## 6. Explicit arithmetic polynomials and verification

The absolute polynomials for M_3 and L_3 are, respectively,

  Res_v(f_j0(v),(t-v)^2+(t-v)+1),
  Res_v(f_j0(v),t^4+5*delta(v)*t^2+13*delta(v)^2).

The first uses generator v+omega. The second uses a square
root of delta(v)*(3*omega-1): the sum of the conjugate
radicands is -5*delta, and the product is 13*delta^2.
The two resultants are monic, of degrees 28 and 56.
The exact gcd with their derivatives is one in all six
cases. Since the resultants are the products over all
embeddings of the respective fields already proved to
have those degrees, squarefreeness implies the chosen
elements have distinct images, hence are primitive
generators and the resultants are irreducible.

The Python/SymPy generator was actually run in the Linux
container. It checked seven universal polynomial identities,
constructed all six resultants, checked degree and squarefreeness,
the norms and local residues at 13. An independent determinant
method evaluates the norm polynomial at 29 or 57 distinct
integer arguments, for each field: the exact Bareiss determinants
agree with all 258 resultant evaluations. As each polynomial
has known degree, this is a full polynomial equality check,
not just a modular fingerprint. The compact summary stores
SHA-256 hashes of the coefficient lists and the full generated
JSON; the full JSON is reproducible and is not committed.
The committed Python source was verified by Git blob hash
against the actually executed file (a single extra blank line
was removed before the final tree).

A GP driver is supplied to compute exact field discriminants,
local decompositions and provisional class numbers on the
user's Mac, with optional quotient certification. PARI/GP,
Sage and cypari2 are absent in the current container, so this
driver has not been executed. As documented at
https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html ,
bnfinit outputs are provisional under GRH; bnfcertify(B,1)
success supplies only a certified class-group quotient, which
suffices for a 3-rank upper bound, not a basis of S-units.
A successful preflight or class group calculation is not a
rank computation. This approach trades the 84-degree field
for degree 56 and a different local computation; actual
runtime/feasibility is not yet known.

All four global target/twist pairs remain open. No full
signature proof, formal verification or research-priority
claim. The search engine and Mac checkpoint files are unchanged.
