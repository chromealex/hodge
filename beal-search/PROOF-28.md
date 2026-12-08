# PROOF-28 — full 3-adic local image at the degree-two place of 864b1

## Scope

Continue the degree-nine isogeny descent of PROOF-25–27.
For 864b1 the three completions above 3 have local image
dimensions 4,7,7, respectively, according to PROOF-26. Here
we compute the first of them exactly, using the degree-two
completion with (e,f)=(2,1). The degree-six completions remain
uncomputed. No class-group calculation, global Selmer dimension,
Mordell-Weil rank bound, or rational-point exclusion is claimed.

## 1. Explicit local field and embedding

Let w be a primitive cube root of unity and put pi=w-1.
Then pi^2+3*pi+3=0 is Eisenstein at 3, so k=Q_3(pi) is
totally ramified of degree two, with normalized v_pi(3)=2.
Its integer ring is Z_3[pi], and
v_pi(a+b*pi)=min(2*v_3(a),2*v_3(b)+1).

Use the defining polynomial f of the 864b1 field from
results/descent13-12.json. Direct exact expansion in Z[pi][T]
shows that

  H(T)=f(12+9*pi*T)/243

has integral coefficients and reduces modulo pi to T^2-1.
In particular T=1 is a simple residue root. Hensel's lemma
gives a unique t congruent to 1 modulo pi with H(t)=0.
The chosen embedding of K in k sends its generator to
v=12+9*pi*t. Its difference from 12 has odd valuation 5;
hence v cannot belong to Q_3, and Q_3(v)=k. This is the
unique degree-two completion in the previously certified
decomposition. The branch chosen by t=1 fixes the coordinate
convention of the certificate.

There are two M=K(w) factors above this completion, with
omega=w,w^2. In each, delta=(v+2)^2+4 reduces to 2 mod pi,
and 3*omega-1 reduces to -1. Their product reduces to 1.
Thus each radicand delta*(3*omega-1) has a square root s in k
by Hensel, with the sign chosen to have residue 1. This also
independently proves the two relative splittings in L/M
at this place. The explicit local norm-kernel space is
(k*/k*^3)^2, and the proved local image dimension is four.

## 2. Exact cube coordinates

Write U_j=1+pi^j O_k. The cubic map sends U_2 onto U_4.
For instance the logarithm on U_2 is an isomorphism to
pi^2 O_k and multiplication by 3 gives pi^4 O_k.
Alternatively expand (1+b)^3-1 for v_pi(b)>=2: its linear
term 3b has valuation v_pi(b)+2, strictly smaller than the
other two terms. Lifting successively in the pi-adic digits
proves surjectivity onto U_4.

The unit group modulo pi^4 has 54 elements. The exact finite
audit finds all of them uniquely in the form

  sign * w^a * (1+pi^2)^b * (1+pi^3)^c mod pi^4,

where sign is +/-1 and a,b,c range over F_3. The cubes in
this finite group are precisely the two signs (checked on
all 54 unit residues), and U_4 consists of cubes in k.
Thus the coordinates of a nonzero z modulo cubes are

  (v_pi(z) mod 3, a,b,c),

where the last three entries are obtained by expressing the
unit z/pi^v_pi(z) in this table. This is an isomorphism
k*/k*^3 -> F_3^4, not merely a necessary character test.
In the norm-kernel algebra use these coordinates for the
two selected square-root embeddings, in order omega=w,w^2;
the other square-root choices give their inverses.

## 3. Four exact local witnesses

Evaluate the function of PROOF-26 on points of Y:
N=v(x^3-3*x-1)-9*x*(x+1),
D=x^3+3*x^2-1+v*x*(x+1),
y^2=delta*((N+2D)^2+4D^2),
H_0=N-vD, Z_0=y-delta D, c_i=3*omega_i-v,
F_i=(c_i Z_0+(delta-s_i)H_0)/(c_i Z_0+(delta+s_i)H_0).

The base point Q0=(0,delta) has normalized evaluation one.
Four independent witnesses are found among integral x values
with residues represented by the following x coordinates:
1 (both signs of y), 1+2*pi, and -2-3*pi. The last x is stored
as its nonnegative coefficient representatives modulo 3^24;
using the signed lift yields the same cube classes by the
precision bounds below. The full integral approximations,
numerator/denominator valuations, cube coordinates, and
root residuals are in results/local28.json.

The output rows are, in the above eight-coordinate order,

  (2,2,0,1, 2,2,1,0),
  (1,1,2,0, 1,1,2,0),
  (0,0,2,0, 0,0,0,2),
  (2,2,1,2, 2,2,2,1).

The computations are entirely integer modular arithmetic.
In particular the square roots are not floating-point
approximations taken on trust. At coefficient modulus 3^24
the exact residual valuation for H(t) is 46 and its derivative
has valuation zero. Thus v=12+9*pi*t is determined to at least
valuation 48 by the stored representative. The square-root
equations for the two radicands have residual valuations
46 and 45, and unit roots. The four point y approximations
have residual valuations 46,46,45,45 and root valuations
5,5,3,5 respectively. At p=3 the derivative of the square
equation has the same valuation as y. In each case the
strict inequality v(residual)>2*v(derivative) guarantees
an actual local point with error at least
v(residual)-v(derivative).

All evaluation coefficients are integral. The error in the
numerator and denominator of each F_i is at least the minimum
of the v, s_i and y error bounds. After removing its computed
valuation, each normalized unit needs only precision pi^4.
The independent verifier checks the bounds directly, giving
a minimum margin of 27 in normalized valuation (required 4).
Every stored cube class is consequently the exact class of
a genuine local point in k, not just a finite truncation.

The four vectors have rank four over F_3. Their row-reduced
basis is

  (1,1,0,0, 1,1,0,0),
  (0,0,1,0, 0,0,0,1),
  (0,0,0,1, 0,0,0,1),
  (0,0,0,0, 0,0,1,2).

By the exact dimension target of PROOF-26, this is a basis
of the entire local isogeny image. In coordinates
(z0,z1,z2,z3,z4,z5,z6,z7), the local membership test is
equivalently z1=z0, z4=z0, z5=z0 and
z7=z2+z3+2*z6, modulo 3. The valuation projection has rank
one: both component valuations agree modulo 3, and can be
nonzero. Thus unlike the dyadic image of PROOF-27, this image
does not by itself force zero valuations above 3. The global
support S={3} for 864b1 remains a valid necessary support.
The remaining local conditions at 3 can impose further
restrictions, and the present result alone does not prove
that a global Selmer class with nonzero valuation exists.

## 4. Executed verification

The Python generator proof-local28.py was executed locally.
The search over pi-digit representatives at depth six needed
only eleven x candidates, all with square roots, and eighteen
usable evaluations to reach rank four. It also checked the
scaled polynomial, all 54 unit representatives and the cube
condition on each. Repeating the search at coefficient modulus
3^28 recovered the same four rows after eleven candidates.
results/local28-replay.json records the actual replay counts
and vectors.

A separate Python verifier tests/verify_local28.py was actually
executed on a transcription of the fetched 864b1 polynomial
and the generated JSON. Instead of the modular (1,pi) basis
used for discovery, it uses exact (1,w) integer arithmetic
without truncating products, division by pi via (-2-w)/3,
and reduction modulo 9 for the normalized unit group
(pi^4 O_k=9 O_k). It verifies the simple root, Hensel bounds,
all sixteen numerator/denominator character evaluations
and the row rank. The output is stored in
results/local28-independent.json. The discovery script,
independent verifier and primary JSON have Git blob hashes
matching the locally executed source and generated result.
A trivial equivalent spelling of the constant one caused
an initial verifier transfer hash mismatch; this was corrected
before committing. No external PARI/GP execution occurred
in this stage, and no new result from the Mac BNF is assumed.

## 5. Remaining obligations

For 864b1 the complete dyadic image (dimension two) and this
first triadic image (dimension four) are now available.
The other two triadic images each have dimension seven and
must still be constructed. Hence six of the required twenty
local basis dimensions are certified across the nonzero
completions. This is progress on local arithmetic, not
a percentage of the proof of Beal. Global relative 3-class
ranks, S-unit generators, global localization maps, the
intersection giving the lambda-Selmer bound, and the
Mordell-Weil rank bound remain uncomputed. The sufficient
Selmer dimension bound six is not established by this result.
No new target/twist pair is excluded. No search engine or
Mac checkpoint files were modified.
