# PROOF-52 — ordinary support for the base and relaxed elliptic descent

Retain PROOF-25–51 notation. Let k=K'=K(d), d^2=13,
E and E' be the conjugate elliptic curves, f=phi^kappa:E'->E,
M_f=E'[f], D=k(sqrt(c)), c=delta*(-5-2d).
By PROOF-45, H^1(k,M_f) is the relative norm kernel of
multiplicative cube classes in D/k. The field D is conjugate to
the alternate L' of PROOF-37. Write S0 for the base f-Selmer
group, and T for the unique global cohomology space identified
with Sel_f(E'/F)^Gal(F/k) by PROOF-46. Thus T uses the preimages
of the local Kummer images over F, not the full relaxed group
with arbitrary conditions at bad primes.

This stage identifies all base local conditions abstractly and
the dimension of the ordinary part of the relaxed local conditions.
It compares arithmetic obligations with PROOF-38. No new
numerical class rank or global obstruction rank is computed.

## 1. Exact local conditions over k

For a finite place w of k, use the local Kummer exact sequence
and write U_w for the f-Kummer image, and H^1_unr for the
kernel of restriction to inertia. The same notation applies to
the dual isogeny, which equals -phi.

At primes away from 2,3,13, good reduction and degree prime
to residue characteristic give U_w=H^1_unr(k_w,M_f).
At 13, H^1(k_w,M_f)=0 by PROOF-47. At infinity it is zero
by the order of the local Galois group.

At 2, the constant pair (c=1 on E, c'=1 on E', respectively)
has good reduction by PROOF-48. For the actual E' use the
untwisting extension k_w(sqrt(c')). If it is unramified or
trivial, E' has good reduction by descent of good reduction
along unramified extensions (or Neron-Ogg-Shafarevich); E
does too by isogeny. Hence U_w=H^1_unr. If the quadratic
character of c' is ramified, so is that of c, since their
product is the character of -3 and the latter is unramified
at 2. Both M_f and its Tate dual have no local invariants.
The prime-to-residue-characteristic local Euler characteristic
formula and local Tate duality give H^1(k_w,M_f)=0.
Thus U_w=H^1_unr in every case at 2 as well.

At 3, d belongs to Q_3 and there are two completions of k
above each completion of K. The constant curves with delta=1
have good ordinary reduction and one etale and one connected
isogeny kernel, by PROOF-49: the etale order-three kernel of
the constant outgoing phi is defined over an unramified
extension, and its dual has connected special-fiber kernel.
In the d=-1 residue embedding f is the etale-type map,
and in the d=+1 embedding its dual is the etale-type map.
Here "type" refers to the untwisted map after adjoining
sqrt(delta); the actual twisted curves need not have good
reduction before this base change.

For an etale isogeny of good abelian schemes over a local
field, the local Kummer image is unramified: preimages of
integral points form finite etale torsors, and Lang's theorem
plus smooth lifting gives the reverse inclusion. This is
valid also at residue characteristic three. Apply over the
quadratic untwisting field. The Kummer condition descends
along this field extension: the quotient H^1/U embeds into
H^1 of the source curve and is killed by 3, so restriction
is injective by corestriction of degree one or two.
The unramified condition descends too: restriction on
inertia cohomology is injective for an index dividing two,
by inflation-restriction (or corestriction).
Consequently at the etale-type places of k the exact local
Kummer image is H^1_unr(k_w,M_f), whether or not delta
is a ramified twist. At the connected-type places the exact
image is the annihilator of H^1_unr(k_w,M_f^D) under local
Tate duality, where M_f^D is the Tate dual module.

The latter condition is especially simple in the norm-kernel
description. If c is a square in k_w then M_f=mu_3, and
its dual is the constant F_3. The pairing with unramified
characters is given by the valuation modulo 3 by local
reciprocity. Thus U_w consists of exactly the valuation-zero
classes (the split norm-kernel coordinate is one copy of
k_w^*/k_w^*3). If c is nonsquare, its character is the
nontrivial character of M_f^D. The dual unramified
cohomology is zero: either inertia invariants vanish or
Frobenius acts by -1. Hence U_w is the whole norm kernel.
Its valuation coordinate is already zero, since
ord Norm(x)=f_residue*ord(x) and f_residue divides two.
Thus at connected-type places U_w is precisely the
valuation-zero subspace, without exception.

At etale-type places an unramified class has zero valuation
in every Kummer factor. Indeed restrict to D locally; an
unramified cohomology class remains unramified after any
base change. Where the module becomes mu_3, a class
represented by an element of valuation nonzero modulo
three cannot vanish over the maximal unramified extension:
a cube root would have a nonintegral valuation in the
unchanged normalized value group. For split D the same
argument applies componentwise.

The identical valuation argument at all other finite
places with unramified conditions shows that S0 is
contained in the ordinary relative norm kernel E0':
  ker(N:D(empty,3)->k(empty,3)).
Conversely ordinary support suffices outside 3: at 13
the local space is zero, at infinity it is zero, at
all other primes a unit cube class at residue
characteristic different from 3 becomes a cube over
an unramified extension by Hensel. Restriction back
from the local quadratic Kummer splitting field detects
the unramified condition by the prime-to-three inertia
argument above. Thus only the etale-type triadic local
conditions need to be imposed on E0'.

## 2. Exact dimension of the base obstruction space

By PROOF-37 the D4 transfer is an isomorphism of relative
ordinary cube spaces, also for the conjugate field D.
It applies to products of completions above a rational
prime, and preserves ordinary support: norm and inclusion
send valuation multiples of three to valuation multiples
of three. The inverse transfer has the same property.

Therefore the full local triadic cohomology space V'
for the base elliptic descent has dimension 36 and
its zero-valuation subspace V0' dimension 32, using
the certified local basis dimensions of PROOF-38.
These are aggregate dimensions across all places of k
over 3, not dimensions at a single completion.

The two d embeddings over each K-place are conjugate
by kappa, which interchanges the isogenies (up to sign).
Local Tate duality pairs their cohomology spaces
perfectly, and the two corresponding Kummer images
are exact annihilators. Hence their image dimensions
sum to half the total cohomology dimension of the pair.
Summing gives dim U'=18. Section 1 shows U' lies
entirely in V0'. Therefore dim V0'/U'=14.
If R_base is the restriction and quotient map
E0' -> V0'/U', then exactly
  s0 = 14 + c_rel - rank R_base.
Here c_rel is the same relative ordinary class 3-rank
as in PROOF-38 by the D4 transfer, and dim E0'=14+c_rel.
For a certified upper bound c_bound on c_rel and a
certified lower bound r_base on rank R_base, the
sufficient Stage 51 condition s0<=4 follows from
  r_base >= 10+c_bound.
This is one more independent obstruction than the
original Jacobian criterion in PROOF-38.

## 3. Use the relaxed invariant group directly

We can instead work with T and avoid the loss incurred
by the inequality dim T<=s0+2. At every place other
than the two exceptional completions of PROOF-50,
the relaxed condition equals U_w by the proved
zero local defect. At those two completions it
enlarges U_w by one dimension each.

At the connected-type exceptional completion d=+1,
c is a local square by PROOF-50, and the local relaxed
condition is the whole H^1(k_w,mu_3): its quotient
by U_w was proved one-dimensional and entirely in
the restriction kernel. Thus it adds one independent
valuation direction.

At the etale-type exceptional completion d=-1,
the new local direction is generated modulo U_w by
the ramified cyclic character of F_w/k_w, as in
PROOF-50. This direction has zero valuation in the
norm-kernel coordinates. If D/k_w is nonsplit, this
is automatic for the entire local norm kernel.
If split, M_f=mu_3 is the trivial module, so k_w
contains mu_3. Under the Kummer identification, the
ramified character is represented up to a nonzero
scalar by C/A, the unit parameter of PROOF-44,50.
Indeed F_w/k_w is then exactly the field obtained by
adjoining its cube root. Therefore it has zero
valuation also in this case. This uses the exact
ramification proof of PROOF-50, not merely the
dimension bound on the defect.

Let U_rel be the direct sum of all the relaxed local
conditions at 3. Then dim U_rel=20, the valuation
projection on U_rel has rank exactly one, and
dim(U_rel intersect V0')=19.
Thus dim(V0'/(U_rel intersect V0'))=13.
All ordinary global classes already satisfy the
local conditions away from 3 by Section 1.

Let R_rel:E0' -> V0'/(U_rel intersect V0') be the
restriction and quotient map. Then
  T intersect E0' = ker R_rel.
Every class in T has zero valuations outside 3,
and its valuation projection at 3 lies in the single
line just identified. Thus
  dim T = 14+c_rel-rank R_rel+dim im(nu|T)
        <= 15+c_rel-rank R_rel.
The Stage 51 injection gives
  rank J(K) <= 2 dim T
            <= 2*(15+c_rel-rank R_rel).
In particular a sufficient condition for rank<=12 is
  r_rel >= 9+c_bound,
where r_rel is a certified rank lower bound for
R_rel. This is the same numerical threshold as
the original Jacobian ordinary criterion in PROOF-38,
but the relaxed obstruction target has dimension
13 instead of 15. It is not automatically easier:
the rank of the new map on global classes has not
been computed, and existing Jacobian obstruction
ranks cannot be substituted without a comparison
of the two local maps.

If a future argument proves that the global valuation
line is not attained, the threshold decreases to
8+c_bound for that model. No such claim here.

## 4. Reuse of ongoing BNF and important operational limitation

The current user Mac run (864b1, proof_class25.gp,
beal_part=2, beal_mode=1) computes the original L,
not D. A certified upper bound on its absolute
class 3-rank also bounds the alternate relative
class rank by PROOF-37. Thus no new BNF in degree
168 or in the alternate degree-56 field is logically
required for the class-rank term of this criterion.
Global supported representatives may also be
transferred by D4, but the new local character maps
must be implemented or related to the existing maps.

The current script's mode 1 only prints provisional
class data; it does not call bnfcertify(B,1), and
B is local to run25(). It does not save a completed
BNF object. The appended quit() ends the process.
Therefore the current result, even if it completes,
is not itself an unconditional upper-bound certificate
and cannot simply be recertified from the printed
cyclic invariants. This limitation was checked against
the committed script, not inferred from the debug log.
Official PARI documentation:
https://pari.math.u-bordeaux.fr/dochtml/ref/General_number_fields.html
(bnfinit and bnfcertify). A future run should save the
BNF object to a fresh internal-disk checkpoint and
certify its class quotient, or use an independent
certificate. Do not interrupt the active user run,
whose tee file descriptor was revoked. Its printed
results remain useful as provisional arithmetic.

## 5. Verification and limitations

verify52.mjs checks the dimension bookkeeping and
210 finite parameter profiles of the sufficient
criteria. Its audit function was executed in the
connector environment. Standalone Node was not run.
The local conditions and transfer arguments are
mathematical deductions from the prior certified
local dimensions and local duality; no new local
field numerical evaluation or global localization
matrix was executed. No new BNF, class certificate,
global obstruction rank, numerical rank bound,
or global case exclusion. The original Stage 38
route remains at least as attractive on the known
evidence. All four target/twist pairs remain open.

Next: compare R_rel with the original R0 via the
explicit D4 transfer, or prioritize the existing
ordinary global obstruction pipeline. Do not
restart the Mac process merely to change routes.
