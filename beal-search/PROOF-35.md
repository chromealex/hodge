# PROOF-35 — complete local 3-isogeny images for 864c1

## Scope and dependencies

Continue the degree-nine isogeny descent of PROOF-25–34, now
for the third target 864c1. The previous maximal-order
certificates and the three K-completions at each bad prime
are from PROOF-16. The isogeny, its Galois kernel and exact
local dimension formula are from PROOF-25–26. This stage
computes all nonzero local images at 2 and 3. The vanishing
above 13 is already supplied by PROOF-25.

Use K=Q(v), M=K(omega), L=M(s), omega^2+omega+1=0,
s^2=delta*(3*omega-1), delta=(v+2)^2+4, and the 864c1
polynomial f from PROOF-12. Its final two coefficients
are -3456 and 960. The arithmetic is run independently
of the user's BNF computation for 864b1.

## 1. The triadic degree-two completion

Let pi=omega-1, so pi^2+3*pi+3=0. The polynomial
H(T)=f(pi*T)/3 has integral coefficients over Z_3[pi]
and reduction T^2-1 modulo pi. This is checked by exact
expansion before division by 3. Lift the simple root
T=1, obtaining v=pi*T. The computed derivative is a unit.
Thus v has valuation one in Q_3(omega), which identifies
this field with the degree-two K completion at 3.
Here M/K splits into two factors, with omega and omega^2.
In each, the radicand has residue one, hence is a square
by Hensel; the generator computes both roots explicitly.

For cube coordinates use PROOF-28: the valuation modulo
3 and the three principal-unit coordinates represented
by omega,1+pi^2,1+pi^3. The unit table modulo pi^4 checks
all 54 unit residues, and U_2^3=U_4 by the logarithm.
This gives four coordinates for each split M factor.

The script local2degree35.py uses the new simple-root
embedding, caps all square residuals by the embedding
precision, and checks enough remaining precision after
uniformizer normalization. At coefficient precision 3^24
it returns four independent point-evaluation rows:
 
 (2,2,2,1,2,2,0,0),
 (2,2,0,0,2,2,0,0),
 (0,0,0,2,0,0,0,2),
 (1,1,1,2,1,1,2,1).

The replay at 3^28 returns the same rows. The local
dimension theorem gives [k:Q_3]+2=4, so these rows
span the full image. The valuation projection is
exactly {(a,a):a in F_3}.

## 2. The two degree-six completions

For (e,f)=(3,2), work over F=Q_3(w), w^2+w+2=0.
The reduction of f(w+3+T) has the factor T^3, coprime
to its remaining factor. The Hensel lift of this
monic cubic has all three nonleading coefficients
of valuation one. It is already Eisenstein in T,
so pi=T and v=w+3+pi (no reciprocal change as in
PROOF-29). Then k=F(pi). Adjoining omega is ramified
quadratic because the absolute ramification index
of k is odd. Over the resulting degree-twelve field
m use the integral basis and rho=(omega-1)/pi from
PROOF-29. The radicand has normalized m valuation
two and its square root is explicitly constructed
with a strict Hensel precision certificate. Thus
there is one M factor and it splits in L.

For (e,f)=(6,1), the Hensel lift of the sextic factor
of f(-1+T) reducing to T^6 is also already Eisenstein.
Its six nonleading coefficient valuations are
1,2,1,2,4,5 in ascending order. Put pi=T, v=pi-1.
The constant coefficient g0 satisfies g0/3=2 modulo 3.
The unit -3/pi^6 therefore has nonsquare residue
1/(g0/3)=2 in F_3. Hence -3 is not a square in k,
and adjoining omega gives the unramified quadratic
extension m=k(w), w^2+w+2=0. Construct omega therein
by lifting a root of X^2+X+1, and include its precision
in the radicand and descent evaluations. Here the
radicand is a unit square. There is one M factor,
splitting in L.

The degree-twelve m-fields contain mu_3. The cube-class
dimension is fourteen; the valuation and thirteen
principal-unit coordinates are constructed by the
filtration procedure of PROOF-29–30. In both models
U_4^3=U_10 and the code checks the triangular leading
residue directions and its cube/multiplicativity controls.
Approximate y roots are projected to k and checked by
the strict Hensel inequality there, not just over m.
The primary calculations at 3^30 return seven rows
for each completion, with exact agreement at 3^34.
The local dimension formula gives six plus one, hence
both bases are complete. All rows have zero valuation
coordinate. See the full matrices and reproducible
output hashes in results/local35-summary.json.

## 3. The dyadic completions and square tests

Use the 864c1 maximal-order record from PROOF-16 and
the primitive idempotent procedure of PROOF-34,
unchanged except for the defining polynomial and basis.
At 2, the unramified base change by omega gives five
M components. In the program order their degrees
are 8,4,8,4,4, and the K projection ranks identify
the two degree-eight components as the two M factors
over the (4,2) K place. The other three components
are of absolute e=2, f=2.

The dyadic35.py script constructs integral local bases
and monic Eisenstein polynomials by exact modular
arithmetic in the certified order, and checks
idempotency and all coordinate reconstructions.
As in PROOF-34, the NumPy tensor-contraction overflow
bound holds at the two tested coefficient precisions
2^16 and 2^18. The projected K and local polynomial
data agree modulo the lower precision.

local35.py evaluates the square test for each radicand.
The two degree-eight factors have square unit
radicands and strict Hensel witnesses. The three
degree-four factors have radicand valuation four;
after normalization the successive square-residue
candidate counts are 1,4,4,0, proving nonsquareness.
The patterns agree in both precision runs. At residue
characteristic 2 the nonsplit quadratic norm on
cube-class groups is an isomorphism: the dimension
of each multiplicative cube-class group is two,
and norm after inclusion is squaring. Thus the
nonsplit components contribute zero local cohomology.
The only nonzero K-local cohomology at 2 is the
direct sum of two copies of k*/k*^3 at the degree-eight
place. The local image dimension is two.

## 4. Fixed-point evaluations without a larger point search

A trial of the affine-point search from PROOF-34
obtained rank one. Instead of assuming completeness
or increasing a search bound, evaluate on the four
fixed points of the order-three automorphism. The
regularization here is necessary: the descent
function has a triple zero/pole at the corresponding
fixed points. One cannot directly evaluate a quotient
with a vanishing numerator or denominator.

Use N,D and the curve equation from PROOF-26. For
w in {omega,omega^2}, put u0=3*w, c=u0-v, and
z^2=delta*(3*w-1), with z=s or -s for the chosen
w and sign. The identities

 N-u0*D = -c*(x-w)^3,
 y^2-z^2*D^2 = -c*delta*(x-w)^3*(N+(u0+4)*D)

hold in the curve ring. Both are checked independently
by symbolic polynomial reduction modulo w^2+w+1
in verify35.py.

At the point x=w, y=z*D, use the descent function
with square-root parameter z. Write H=N-vD and
Z=y-delta*D. Its numerator is

 A_- = c*Z+(delta-z)*H
     = c*(y-z*D)-c*(delta-z)*(x-w)^3.

Rationalize y-zD using the second identity and y+zD.
The denominator A_+ is nonzero at the point and equals
2*z*c*D there. As y is nonzero, x-w is a local
parameter; the leading coefficient of F/(x-w)^3 is

 [-c*delta*(u0+2) -(delta-z)*z] / [2*z^2*D],

evaluated at x=w. The factors c,D,z are nonzero.
The corresponding cube class is the local value of
the connecting map: nearby k-points exist by Hensel,
and the cube-class quotient and the map to the
Jacobian's local isogeny quotient are locally
constant. Removing the exact cube (x-w)^3 and
taking the limit therefore gives the same class.
For the negative sign, the function with parameter
-z is the reciprocal of the chosen function with
parameter z; invert the computed leading class.
In the other omega component use the regular
nonzero numerator and denominator.

fixed35.py implements these four evaluations.
All the quantities used in the numerator and
denominator are integral expressions in the local
field coefficients and the lifted square roots.
Each relevant valuation is strictly less than the
certified precision bound. The exact character
formula is the valuation modulo 3 followed by
the F_4 residue log, as in PROOF-34. The four rows
are

 (0,1,0,1), (0,1,0,2), (0,2,0,0), (0,0,0,0).

They agree at 2^16 and 2^18, and their span is
precisely {(0,a,0,b):a,b in F_3}. In particular
the rank is two, which is the theoretical dimension
of the entire local image. No assumption about
exhaustiveness of the earlier affine sampling is
needed. The local image has zero valuation
projection, so all places above 2 can be removed
from global support.

## 5. Global consequences

For 864c1 the four nonzero local image dimensions
are 2 at 2, and 4,7,7 at 3. Their sum is 20.
Their triadic cohomology space has dimension
8+14+14=36, with image dimension 18.
The valuation restrictions reduce global support
to the two M places and four L places above the
degree-two K completion at 3, exactly as for 864b1.
The valuation projections at that degree-two
place must in addition agree.

Let E denote the global anti-norm cube-class
space with this restricted support. Then the
Dirichlet/Kummer dimension calculation of
PROOF-25 and PROOF-30 gives

 dim E = 16 + dim Cl(O_(L,S_L))[3]
            - dim Cl(O_(M,S_M))[3].

The exact local 2 condition is automatic for
supported classes, and the triadic condition
is a linear restriction with codomain dimension
18. If c is a certified ordinary L-class-group
3-rank upper bound and r is a proven lower bound
for the restriction rank on actually supported
global classes, then

 dim Sel_lambda <= 16+c-r.

Thus r>=10+c suffices for the genus-two Jacobian
rank bound <=12 required in PROOF-24–25. The
formula is an upper-bound criterion, not an
actual global rank computation.

All three models now have complete bad-place
local image data for this descent. For 864a1 the
corresponding constant in the ambient formula is
15; for 864b1 and 864c1 it is 16. The class-rank
and global restriction-rank obligations remain
outstanding for each field.

## 6. Executed checks and limitations

All primary and higher-precision runs in HANDOFF-35
were actually executed. verify35.py checked 12 output
hashes, the two symbolic identities, the Hensel
and character precision records, and independently
enumerated 81+2187+2187+9=4464 linear combinations
of the local bases. The source and summary Git
blob hashes match the locally executed files.
The local arithmetic replays reuse the same
engine; they are not an independent second
implementation. The exact square-root and cube
coordinate algorithms are justified by the local
field arguments from the preceding proofs.
The full output files are reproducible but not
committed; their SHA-256 values are in the summary.

No global class-group calculation, S-unit basis,
new obstruction rank, numerical Selmer upper bound,
Mordell-Weil upper bound, or rational-point
classification is obtained. All four global
target/twist pairs remain open. No Mac BNF or
counterexample-search process was modified.
