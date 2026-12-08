# PROOF-27 — full dyadic local image for 864b1

## Scope and dependencies

Continue PROOF-25–26 for the degree-nine self-isogeny lambda=1-tau
of the genus-two Jacobian for 864b1. Use the Stage 26 relative
local decomposition, derived from the user-supplied partial Mac
PARI/GP field record and the Stage 16 order certificates.
The other two completions of K above 2 have zero local cohomology.
The nontrivial completion k has absolute (e,f)=(4,2), and M/K
and L/M split in the required factors there. Its local image
has dimension two in an ambient four-dimensional space.

This stage certifies the entire local image at 2 for 864b1
and removes 2 from the necessary global support for that model.
No local basis at 3, class group, global Selmer dimension,
Mordell-Weil rank bound or new target/twist exclusion is claimed.

## 1. An explicit local field

Let w be a root of w^2+w+1 in the unramified quadratic extension
F of Q_2, and let f be the degree-14 polynomial for 864b1 in
results/descent13-12.json. Expand

  H(T)=f(3*w+4*T)/256.

Exact integer coefficient arithmetic in Z[w] proves that H is
integral and reduces modulo 2 to T^4. A monic degree-four
factor g(T) lifting T^4 exists uniquely over O_F, with the
remaining factor reducing to 1. One can use Hensel lifting
of a factor of a not necessarily monic polynomial: at each
stage divide H by the current monic approximation to g.
Its quotient reduces to 1, so adding the remainder modulo
the next power of 2 corrects the factor. The sequence of
monic factors converges in O_F[T]. The computed g has all
nonleading coefficients divisible by 2 and its constant
coefficient divisible by 2 but not by 4, so the exact factor
is Eisenstein. Its root pi is a uniformizer, and
v=3*w+4*pi is a root of f. Since v reduces to w in F_4,
Q_2(v) contains the unramified quadratic subfield F
(the root of w^2+w+1 is Hensel-lifted in Q_2(v)).
It also contains pi, so this is precisely the degree-eight
completion of K with (e,f)=(4,2) of PROOF-26.

The integral basis over O_F is 1,pi,pi^2,pi^3. If an
element is a=sum_i a_i*pi^i, with a_i in O_F, then its
normalized valuation is min_i(4*ord_2(a_i)+i): the four
summands have distinct valuations modulo 4.
Use coordinates (1,w,pi,w*pi,pi^2,w*pi^2,pi^3,w*pi^3).

The certificate stores g modulo 2^24, in ascending order
without the leading coefficient; a replay at modulus 2^28
reconstructs the same necessary cube classes. The exact
factor construction, not a floating-point embedding, defines
the local field. For the finite calculations the coefficient
precision provides a valuation lower bound 96 (or 112 in the
replay) on errors from the factor approximation.

## 2. Cube-class coordinates

The residue field is F_4. Since the cube map is an automorphism
of principal units in residue characteristic 2, the group
k*/k*^3 has the exact coordinate system

  c(a)=(ord_pi(a) mod 3, log_w(res(a/pi^ord_pi(a)))).

This is an isomorphism to F_3^2. The discrete logarithm
has values 0,1,2 on 1,w,w+1 respectively in F_4.
If ord_pi(a)=4*q+r, the leading residue of a/pi^ord_pi(a)
is the residue of (a_r/2^q)*(2/pi^4)^q. From g(pi)=0,
pi^4/2 reduces to -g_0/2, a nonzero residue, so the
second coordinate is computed directly from the coefficients.
The other terms in g have even coefficients and higher
valuation after division by 2. This formula applies to
integral numerator and denominator separately, and the
class of their quotient is their coordinate difference.

Take the two embeddings of M over k with omega=w and w^2.
The two radicands delta*(3*omega-1) are squares in k. The
certificate explicitly constructs their two square roots s_1,s_2
(one root for each radicand), independently corroborating the
split assertion at this completion. The roots are units,
with residual valuations 36 and 37 for the square equations.
Their derivative valuations are both 4. The strict Hensel
inequality v(residual)>2*v(derivative) guarantees actual roots
with errors of valuations at least 32 and 33. Choose these
signs for the two split norm-kernel coordinates. Changing
one of the signs only negates that coordinate pair.
The local norm kernel is k*/k*^3 x k*/k*^3 with coordinates
(valuation_1,residueLog_1,valuation_2,residueLog_2).

## 3. Two certified local points and full image

Use the notation of PROOF-26:
delta=(v+2)^2+4, H_0=N-vD, Z_0=y-delta D, c_i=3*omega_i-v,
and descent value in the i-th component
  [c_i Z_0+(delta-s_i)H_0]/[c_i Z_0+(delta+s_i)H_0].

The discovery calculation first tested integral x values
represented by pi digits and unit square roots. An initial
256-candidate run found no nonzero class. Extending to
nonunit square roots produced two independent classes at the
single x-coordinate x=1+w (the two signs of y).
The exact input x and approximate y coordinates are stored
in results/local27.json. For both y approximations, the
curve equation y^2=delta G has residual valuation 54,
with ord_pi(y)=9 and derivative valuation 13. Thus Hensel
guarantees exact local points, each with y-error valuation
at least 41. The two approximations are negatives of one
another modulo 2^24, and Hensel uniqueness gives the two
signs of the same square root. They avoid the descent
function zeros and poles. The base point Q0 of PROOF-26
has evaluation one, so these points give actual local
Jacobian classes [Q-Q0].

For each point and each embedding, evaluate the numerator
and denominator by exact ring arithmetic. The respective
valuation and residue-log pairs are:

 point  embedding   numerator   denominator   difference
  +         1         (1,2)       (1,0)         (0,2)
  +         2         (1,1)       (1,0)         (0,1)
  -         1         (1,2)       (1,1)         (0,1)
  -         2         (1,0)       (1,2)         (0,1)

Here the valuation entries in the pairs are modulo three.
The unreduced numerator/denominator valuations are
(13,22),(16,13),(13,22),(13,16), in the displayed order.
All coefficients in the evaluation formula are integral.
The errors from the Hensel roots have valuation at least
32 in the first component and 33 in the second, greater
than every relevant numerator or denominator valuation.
It follows that the computed normalized residue and
valuation give the exact cube classes of the actual
local points. This is a strict precision certificate,
not just agreement between two finite truncations.

The two resulting vectors are (0,2,0,1) and (0,1,0,1).
Their determinant in the residue-log coordinates is 1
modulo 3. Since PROOF-26 gives dimension exactly two for
the local isogeny image, the two vectors are a full basis.
In particular that image is precisely the entire
two-dimensional unit subspace (0,a,0,b), a,b in F_3.
The two other completions above 2 have zero ambient
cohomology by PROOF-26. Thus all three dyadic local
conditions for 864b1 are now determined.

## 4. Consequence for the global support

Every global Selmer element in the norm-kernel description
of PROOF-25 has valuation divisible by 3 at all places
above 2: in the split factors the local unit condition
proved here enforces this, and in the remaining factors
the local cohomology vanishes. Together with the previous
vanishing at 13 and good-reduction conditions elsewhere,
the Selmer group for 864b1 lies in

  ker(N:L(S,3) -> M(S,3)),   S={places over 3}.

The previous support was the places over 2 and 3.
By PROOF-26 there are eight L places and four M places
above 3. Therefore the exact ambient dimension formula is

  18 + dim Cl(O_(L,S))[3] - dim Cl(O_(M,S))[3].

The earlier formula for support {2,3} was 20 plus the
relative S-class 3-rank for that larger support. Removing
2 gives a subspace, but it does not necessarily reduce
the numerical dimension by exactly two, because the
S-class ranks can change when support is removed.
No claim of a bound 18, let alone six, is made without
the missing global class-group information. In particular
this does not yet prove the rank condition of PROOF-24–25.

## 5. Executed independent tests

The JavaScript generator was executed in the tool environment
on the committed degree-14 polynomial. It constructed the
explicit Eisenstein factor modulo 2^24, found 384 square-root
seed classes, and in the final discovery run examined 769
x candidates, with 769 square roots and 769 usable point
evaluations before reaching rank two. It checked the strict
Hensel conditions and all valuation precision bounds.
The two witnesses were recomputed at modulus 2^28, giving
the same two independent vectors and strict Hensel bounds.
The executable Node wrapper includes both calculations; the
wrapper itself was not separately executed in this session.

A separate Python verifier, using explicit 8 by 8 integer
multiplication matrices instead of the generator's polynomial
convolution, was actually executed in the Linux container.
It independently expanded the scaled polynomial using exact
integers before division by 256, checked its reduction,
the Eisenstein factor evaluation, both radicand and point
Hensel certificates, the eight numerator/denominator
characters, and the nonzero determinant. The result was
PASS, with exactly the same two vectors. The local input
files for the independent check were transcribed from the
fetched polynomial and the executed certificate. The
committed verifier source has exactly the Git blob hash
of the executed file.

The Stage 26 global field decomposition input is the
user-supplied Mac record, not a fresh PARI computation.
No class-group result for the degree-56 field has been
reported in the current turn. Local images at 3 of
dimensions 4,7,7 are still to be constructed, as are
the local images for the other two target models.
All four global target/twist pairs remain open. No
rational-point completeness or Beal conjecture proof
is claimed. No changes were made to the Mac search
or checkpoint files.
