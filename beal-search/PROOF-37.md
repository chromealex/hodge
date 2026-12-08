# PROOF-37 — alternative quartic field and exact transfer of global 3-classes

## Scope

Continue PROOF-25–36. The local images are known for each
of 864a1, 864b1, 864c1. The degree-56 BNF computation is
the remaining computational bottleneck. This stage proves
an alternative global arithmetic route, implements its
exact transfer to the existing localization, and supplies
a generalized, not yet runtime-tested GP driver. No class
group or new obstruction rank has been computed.

## 1. The dihedral normal closure

Write K=Q(v), delta=(v+2)^2+4, M=K(omega),
omega^2+omega+1=0, and L=M(s) with
s^2=delta*(3*omega-1). The degree statements, the
real embeddings of K and the nonsquareness of this
radicand over M were proved in PROOF-25.
Choose s' satisfying s'^2=delta*(3*omega^2-1), and put
N=M(s,s'). Then

  (ss'/delta)^2=(3*omega-1)*(3*omega^2-1)=13.

Write d=ss'/delta and M'=K(d). The field K does not
contain sqrt(13): it has a completion at 2 of residue
degree one (PROOF-16), while Q_2(sqrt(13)) is unramified
quadratic. For instance (1+sqrt(13))/2 satisfies
X^2-X-3, irreducible modulo 2. Nor can sqrt(13) belong
to M, since otherwise K(sqrt(13))=K(sqrt(-3)), implying
that -39 is a square in K, which has a real embedding.
Thus 13 is nonsquare in M. The conjugate radicand is
also nonsquare and their product is delta^2*13, so
the two square classes are independent. In particular
[N:M]=4 and [N:K]=8.

Use A for the sign change of s, B for the sign change
of s', and T for the involution conjugating omega and
exchanging s,s'. These satisfy A^2=B^2=T^2=1,
AB=BA, TAT=B. Their group is D4 of order eight, with
central involution Z=AB. Define the alternative field
L'=K(a), a=s+s'. Then

  a^2=delta*(-5+2*d),
  a^4+10*delta*a^2-27*delta^2=0.

Indeed d=(a^2/delta+5)/2 belongs to K(a), and the
stabilizer of a is exactly <T>. Consequently

  L=N^<B>,       M=N^<A,B>,
  L'=N^<T>,      M'=N^<T,Z>.

Both L and L' have degree 56 over Q. A defining
polynomial for a is

  Res_v(f(v), X^4+10*delta(v)*X^2-27*delta(v)^2).

The generator and the field isomorphism are checked
exactly by the alternate power-basis tests below.
For each real embedding of K, the two d choices
give opposite signs of a^2; this gives two real
embeddings and one complex pair of L' over that place.
The remaining six complex places of K each contribute
four complex pairs. Hence L' has signature (4,26),
whereas L has signature (0,28). M' has signature
(4,12), whereas M has signature (0,14).

## 2. Isomorphism of relative 3-primary spaces

Let S_K consist of the unique degree-two K place
above 3. In each field E intermediate in N/K take
all places above S_K as S_E. For the original L,M
these are exactly the restricted support of
PROOF-30,34,35. Norm and extension preserve the
condition of valuation divisible by 3 outside S_E.

We use the following elementary D4 module identity.
For any F_3-vector space V with D4 action, define

  V_b = {x : Bx=x, Zx=-x},
  V_t = {y : Ty=y, Zy=-y}.

The maps F=(1+T):V_b->V_t and
G=(1+B):V_t->V_b are well-defined. Since TBT=A,
the relations imply

  G F x = 2x,      F G y = 2y.

For the first equality, Bx=x and BTx=TAx=-Tx.
For the second, Ty=y and A y=-B y because Zy=-y.
As 2 is invertible in F_3, these maps are isomorphisms
with inverses obtained by dividing the reverse map
by 2. The same identities hold on abelian groups
killed by a power of 3.

For supported multiplicative cube classes, inclusion
from an intermediate fixed field into N identifies
its group with the corresponding invariants. Indeed
the norm after inclusion is multiplication by the
extension degree, a power of 2; inclusion after norm
is the sum of the subgroup actions. Thus restriction
is injective and onto invariants. The relative norm
kernel from L to M is identified with V_b, since
A acts there by negation. The relative norm kernel
from L' to M' is identified with V_t, since Z acts
there by negation. Hence there is an exact isomorphism

  ker(N:L(S_L,3)->M(S_M,3))
    ~= ker(N:L'(S_L',3)->M'(S_M',3)).

The same argument applies to S-ideal class groups
on their 3-torsion. Extension and norm on class groups
satisfy the same identities (including at ramified
primes, with multiplicities). Therefore, for either
S_K as above or empty support, the difference of the
class-group 3-ranks is equal for the two pairs:

 dim Cl_S(L)[3] - dim Cl_S(M)[3]
   = dim Cl_S(L')[3] - dim Cl_S(M')[3].

In particular, for the ambient space of PROOF-36,
a certified upper bound c' for the ordinary class
3-rank of L' is sufficient, even if the ordinary
class group of L is not known. One may combine
a bound obtained from either field with independently
supported generators obtained in the other field.
If both upper bounds are available, use their minimum.
This does not prove that the two absolute class
groups are isomorphic, or that their entire class
ranks are equal. Only the relative anti-invariant
parts are identified.

## 3. Discriminant comparison and support of L'

The permutation-character identity of D4 is

 Ind_<B> 1 - Ind_<A,B> 1
   = Ind_<T> 1 - Ind_<T,Z> 1.

It follows either from the common two-dimensional
representation, or by checking the eight group elements.
Induction to Q and the conductor-discriminant formula
give the absolute discriminant identity

  |D_L| / |D_M| = |D_L'| / |D_M'|.

We compute the discriminant ratio from the already
proved local decompositions, not from a new nfinit run.

All three K fields have absolute discriminant
2^18*3^14*13^13. For M/K only the (3,2) completion
over 3 ramifies, with tame quadratic relative
discriminant exponent 1 and residue degree 2.
All other 3-adic completions of M/K are split or
unramified, by PROOF-26,33,35. At 2 the base change
by omega is unramified, and at 13 it is split.
Thus |D_M|=|D_K|^2*3^2=2^36*3^30*13^26.

For 864b1, |D_L|=2^84*3^60*13^54 is the prior
Mac field record. For 864a1 and 864c1 the same
formula follows from PROOF-34,35. At 2 exactly
three degree-four M completions are nonsplit,
each with e=2,f=2. After removing the even
radicand valuation, their nonsquare unit u
has a square approximation h with valuation
v(u-h^2)=3 (the residue test has solutions at
precision pi^3 but none at pi^4). In the
quadratic extension the element
(sqrt(u)-h)/pi satisfies a monic Eisenstein
quadratic with coefficients 2h/pi and
(h^2-u)/pi^2. Its discriminant is 4u/pi^2,
of valuation 2 in M. The relative discriminant
norm exponent at 2 is therefore 3*2*2=12.
At 3 all relative quadratic completions split.
At 13 there are two ramified relative quadratic
places of residue degree one (PROOF-25); all
others are inert if present. The relative
discriminant norm exponent at 13 is 2. Away
from 2,3,13 the extension is unramified.
This gives |D_L|=|D_M|^2*2^12*13^2 for all
three models.

For M'/K the rational quadratic field Q(sqrt(13))
is unramified outside 13. At 13, an odd
ramification index in K makes 13 have odd
valuation, so adjoining its square root is
tamely ramified quadratic. An even index gives
a unit radicand after removing an even power,
hence split or unramified. For 864a1 the single
K place has e=14, f=1, and M'/K is unramified.
For 864b1 and 864c1 the two places have e=1,13
and f=1, both relatively ramified. Consequently
|D_M'|=|D_K|^2 for 864a1, and
|D_M'|=|D_K|^2*13^2 for the other two.
The expected absolute L' discriminants are

  864a1: 2^84*3^58*13^54 = |D_L|/9,
  864b1: 2^84*3^58*13^56 = |D_L|*169/9,
  864c1: 2^84*3^58*13^56 = |D_L|*169/9.

These follow from the mathematical discriminant
identity and prior inputs; they have not been
independently measured by PARI in this stage.
The alternative is smaller for 864a1, larger for
the other models. No BNF speedup is asserted.

Above S_K the two degree-two K completions for
864b1 and 864c1 contain omega and both square
roots, so N splits completely there. In L'
this gives four absolute degree-two places.
For 864a1, M/K at S_K is unramified quadratic,
and both radicands split over M. The completion
of N is therefore unramified quadratic over
the degree-two k, with decomposition subgroup
generated by an exchange involution conjugate
to T: the product ss'/delta is fixed because
13 is square over Q_3. On the four cosets of
<T>, this involution fixes two and exchanges
the remaining pair. Thus L' has two degree-two
and one degree-four place above S_K. The
original L has two degree-four places there.
Every other K completion over 3 has absolute
degree six, so all primes of L or L' of
absolute local degree <=4 at 3 lie exactly
above S_K. In every model their degrees sum
to 8. This characterizes the support without
needing individual prime-label conventions.

## 4. Explicit transfer in the existing tower

To use an alternative-field compact product
h(a), first express its factors in the original
a power basis. Write h(s+s')=U+V*s' with
U,V in L. This expression can be computed by
integer polynomial arithmetic in the 112-element
basis v^i*omega^j*s^k*(s')^l, using
s'^2=delta*(-4-3*omega).
Then N_(N/L)(h)=U^2-s'^2*V^2 belongs to L.

For any supported element h of L', the original
anti-norm of this norm,

  N_(N/L)(h) / A(N_(N/L)(h)),

is supported and has relative norm one in L/M.
On the alternative relative anti-invariant
space the norm is G=1+B and the anti-norm is
multiplication by 2. Thus this procedure spans
the original norm kernel if the input spans the
alternative norm kernel modulo cubes. More generally
it yields valid individual supported classes from
supported inputs. This is enough for the partial
obstruction-rank criterion. If the S-class group
has 3-torsion, S-units alone need not span the
entire supported multiplicative cube space.

transfer37.py performs this exact norm calculation
factor by factor and passes the resulting primitive
tower polynomials to localize36.py. Clearing rational
scalar denominators or dividing by a common integer
gcd cancels in the anti-norm. The converter verifies
the alternate defining polynomial and power-basis
independence before accepting compact factors; it
rejects zero factors, wrong-model exports, malformed
or incomplete record streams. The actual support
of input products remains a separate proof obligation,
checked by the proposed GP driver, not by a marker
in the text format alone.

The obstruction target is still dimension 18 and
the sufficient criterion of PROOF-36 is unchanged:
r>=9+c for 864a1 or r>=10+c for either other model.
Here c may be an upper bound on the ordinary
3-rank of either L or L' by Section 2. No positive
obstruction rank has been obtained.

## 5. Executed tests

tests37.py was executed in the Linux container and
repeated with byte-identical output. For all three
models it computed the exact resultant independently
using SymPy, verified irreducibility, degree 56,
the polynomial relation in the full tower, and
rank 56 of the power basis modulo 5.
For the known rational divisor reference factor
h(s,w), the exchange-invariant product h*T(h) was
converted into the a power basis by an exact
integer linear solve. Transfer back gives
h^2 times a factor fixed by A, so the resulting
anti-norm is the square of the original reference.
The code verifies the equality by cross multiplication,
without computing a floating-point embedding.
It parses a synthetic alternate export for each
model, rejects all six cross-model attempts, and
localizes the equivalent square reference in all
nine blocks at two precisions. Each block agrees
with the doubled original coordinate vector and
has zero obstruction. The precision-safe equivalent
representative is used for localization, not a
claim that arbitrary large transferred coefficients
fit at the default precision.

There are also eight exact permutation-character
checks and sixteen projected regular-module vector
checks of the two transfer identities. The output
results/transfer37-tests.json records the actual
checks and theoretical expected discriminants;
the latter are not independent nfinit results.
Git blob hashes of the source and output were
matched against the local files.

## 6. Generalized GP driver

export37.gp generalizes export32.gp to three models
and either field. It checks the signature, expected
discriminant, maximal order, exact isomorphism
between the reduced and original generator, and
restricted prime support. It retains the compact
principal-ideal support checks and the BEAL32 wire
format. Checkpoints include the model and field
choice in their filenames and are saved immediately
after completed BNF, not during relation collection.
Mode 4 performs a class-only flag-zero BNF, saves
it, and requests quotient certification without an
exact unit export. This can later be recertified
with mode 3. Mode 1 requests exact units.

API semantics of bnfcertify(B,1), bnfunits,
polredbest and nfcertify were checked against
https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html .
PARI/GP is unavailable in the Linux container:
the new GP driver has not been runtime-tested.
Its preflight must pass on the Mac before launching
any heavy computation. Do not restart the currently
reported BNF merely to try the alternate field.
Use fresh checkpoint filenames/directories for new
jobs because writebin appends.

No new global unit basis, actual ordinary or relative
class-rank certificate, positive global obstruction
rank or Selmer dimension bound has been obtained.
All four target/twist pairs remain open. No Mac
process or counterexample-search checkpoint has
been modified.
