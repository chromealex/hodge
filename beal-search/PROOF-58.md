# PROOF-58 — exact small-block Hilbert symbols and a reciprocity refinement

Retain PROOF-25–57. We compute the full cubic Hilbert
matrices in the degree-two K block of every model, with the
actual stored cube coordinates. The degree-six K blocks
are not computed in this stage. We also obtain a general
reciprocity refinement of the Selmer bound.

## 1. Reconstruction by exact Steinberg relations

For a local field m containing mu_3 define H(x,y) by
rec_m(x)(cuberoot(y))/cuberoot(y) = omega^H(x,y), where
the local reciprocity map sends a uniformizer to arithmetic
Frobenius on the maximal unramified extension. H is a
nondegenerate alternating F3-bilinear form on m*/m*^3.
The Steinberg relation H(x,1-x)=0 holds: x is the norm
of 1-cuberoot(1-x) from the Kummer algebra. Thus, for
coordinate vectors X,Y of x and 1-x, the unknown skew
entries h_ij satisfy the exact linear equation
 sum_(i<j) (X_i Y_j-X_j Y_i) h_ij=0.
For the unique unramified cube line, all unit pairings
with it vanish. The pairing of a uniformizer with its
generator is the Frobenius value, which fixes the scalar
and sign. We solve these equations over F3, rather than
assuming a standard symplectic matrix in arbitrary
coordinates. Full column rank is the certificate:
the actual Hilbert symbol satisfies the equations,
so the unique solution is the actual symbol.

Standard references for these properties include
Neukirch, Algebraic Number Theory, Chapter V, Section 3,
and the Encyclopedia of Mathematics, Norm-residue symbol
(https://encyclopediaofmath.org/wiki/Norm-residue_symbol;
check argument order). Our convention is explicitly
rec(x) acting on the cube root of y.

## 2. Frobenius normalization in the two small fields

For b1,c1, m=Q_3(w), pi=w-1, and the coordinate basis
of PROOF-28,35 is
 (pi, w, 1+pi^2, 1+pi^3).
By PROOF-55, for the last generator, substituting
t=1+pi*z in its cubic gives reduction z^3-z=1.
Arithmetic Frobenius sends z to z+1, so H(pi,1+pi^3)=1
when measured using w.

For a1, m=Q_3(pi,i), pi^2=3, i^2=-1, and
omega=(-1+i*pi)/2 as in local2degree33.py.
The basis of PROOF-33 is
 (pi, 1+pi, 1+i*pi, 1+pi^2, 1+i*pi^2, 1+i*pi^3).
Put q=omega-1=(-3+i*pi)/2. The residue of q/pi in F9
is -i, whose cube is i. Therefore the generator
1+i*pi^3 is 1+q^3*h with h having residue 1.
The Artin-Schreier trace in PROOF-55 is Tr_F9/F3(1)=2,
so H(pi,1+i*pi^3)=2 with respect to the displayed omega.
These calibrations use the actual unramified extension,
not just a nondegenerate alternating form up to scale.

## 3. Executed exact reconstruction

verify58.mjs implements the two local rings in exact
BigInt arithmetic in bases (1,pi) or (1,i,pi,i*pi).
The respective relations are pi^2=-3*pi-3, or
pi^2=3 and i^2=-1. Their valuation and integral
uniformizer-division formulas follow from the
Eisenstein quadratic and unramified base in PROOF-28,33.
Since pi^4 O=9 O, their unit tables are reconstructed
modulo 9 exactly as in the earlier coordinate engines.
All 54 or 729 table representatives have zero cube
coordinates on cubing. The previous logarithm argument
shows U_4 consists of cubes; thus the table coordinates
are exact, not a heuristic truncation.

For each integral x tested, the valuation is determined
from its exact coefficients, and normalization is by
exact division before reducing the unit. This also
applies to 1-x. The search for independent Steinberg
relations terminates with rank 6 of 6 and 15 of 15,
respectively, including the Frobenius normalization.
The saved JSON records all independent equations
with their exact element coefficients and cube vectors.
The matrices are

 H2 =
  0 0 0 1
  0 0 1 0
  0 2 0 0
  2 0 0 0

 H4 =
  0 0 0 0 0 2
  0 0 1 0 2 0
  0 2 0 2 0 0
  0 0 1 0 0 0
  0 1 0 0 0 0
  1 0 0 0 0 0

All entries are modulo 3. Both are nondegenerate.
The exhaustive replay over x=pi^k*a, 0<=k<=3,
with all coefficients of a in {0,...,8}, skipping
x=0,1, verifies 319 and 26239 Steinberg equations.
This finite replay is a cross-check; uniqueness
of the solution of valid equations proves the
matrix on the entire local cube space.

For each relative split pair, the sum of Hilbert
symbols of the two L factors equals twice the
symbol on the selected factor. The factor 2
can be omitted for zero tests provided it is
omitted uniformly. For a1 the selected-factor
matrix is H4. For b1,c1 the two M embeddings
send global omega to w,w^2 respectively, so
the matrix is diag(H2,-H2). Omitting the minus
sign would give the wrong pairing. Using the
committed local rows of PROOF-28,33,35, all
41 Gram entries (9+16+16) vanish, with the
correct half-dimensions 3,4,4. These are actual
numerical checks of the local image isotropy in
the first block, not checks for the larger blocks.

## 4. Why all local Kummer images are isotropic

We use local Tate duality for an abelian isogeny:
the local Kummer images for an isogeny and its dual
are exact annihilators under the perfect local
pairing. Here the dual of lambda=1-tau is
mu=1-tau^(-1)=-tau^(-1)*lambda, by PROOF-26.
Their kernels coincide and the two local images
coincide under the canonical automorphism
identifications (the factor -tau^(-1) acts
as -1 on the kernel). Thus the local Kummer
image is isotropic for the pairing on its own
cohomology space obtained from the perfect
isogeny pairing.

We must identify that pairing with the Hilbert
pairing used in PROOF-57, not assume equality
of arbitrary perfect pairings. Use the D4 normal
closure N of PROOF-37 and the basis e1,e2 of the
lambda kernel of PROOF-25,53. On that basis the
two independent sign changes A_sign,B_sign
fix mu_3 and negate just one basis vector each.
Hence any G_K-equivariant perfect pairing of the
kernel with itself valued in mu_3 has zero off-
diagonal entries: changing just one sign negates
the entry but fixes its value. Write its diagonal
exponents relative to global omega as a,b in F3.
Perfection makes them nonzero. The exchange
T_ex swaps e1,e2 and inverts omega, so b=-a.
This applies to the isogeny pairing after the
above identification. It also shows the induced
degree-one cohomology pairing is alternating.

Here are the factors explicitly. Restrict two
cohomology classes over K_v to all factors of
N tensor K_v. In the first kernel coordinate
their Kummer classes x,y descend to L; in the
second they are -T_ex x,-T_ex y in additive
notation by PROOF-53. The sum of local invariants
of the restricted pairings is 8 times the original
invariant, by restriction/corestriction and
[N:K]=8 (this applies to products of fields).
The first-coordinate contribution is a times
the sum of cubic symbols of x,y at the N
factors. The second has coefficient -a, but
the exchange inverts global omega and permutes
the factors, so contributes the same sum as
the first. Restricting from L to N multiplies
the sum of the symbols by [N:L]=2.
Consequently the original pairing is a nonzero
common scalar multiple of the sum of symbols
over the L factors. Changing the first kernel
generator or the common inverse symbol convention
does not affect the zero condition. This agrees
with the selected-factor description (opposite
global omega choices are handled by the preceding
sign rule). The reasoning also works if a local
completion of the normal closure has smaller
degree, because the sums are over all factors.

Thus the full triadic local Kummer space W of
PROOF-36 is isotropic for the same nondegenerate
alternating form on V used in PROOF-57. Its
dimension is 18 of 36, so it is Lagrangian.
The unramified space U is the annihilator of V0
by local reciprocity and the split-factor pairing.
The projection B=(W0+U)/U is isotropic in V0/U,
and has dimension 14 of 28. Hence B is also
Lagrangian, just as G was proved to be in
PROOF-57. This is a mathematical consequence of
duality, not a claimed numerical Gram calculation
for the degree-six blocks.

For the local annihilator theorem see e.g.
Miller and Stoll, isogeny descent,
https://mathe2.uni-bayreuth.de/stoll/papers/isogeny-descent.pdf
and standard local Tate duality for abelian varieties.

## 5. A new valuation exclusion independent of the class D

Define epsilon to be the dimension of
 im(R0) intersect ((W0+U)/W0).
The last quotient is a line by PROOF-55, so epsilon
is 0 or 1. Projection onto V0/(W0+U) gives exactly
 rank R0 = rho+epsilon.
The rank on H established in PROOF-55 shows d<=epsilon,
but epsilon may be 1 even if d=0.

Let nu be the Selmer valuation projection and eta
its dimension (0 or 1). We prove epsilon*eta=0.
Suppose epsilon=1. Choose an ordinary global class
y whose local vector is w+u with w in W0 and u in U
but u not in W0. If a Selmer class x had nonzero
valuation vector, its local vector would lie in W
but not V0. Since V0=U^perp, the functional
<u,x> on U is nonzero. Since W is isotropic it
vanishes on U intersect W; this intersection has
codimension one in U. It must therefore be nonzero
on the chosen u. Also <w,x>=0 by W isotropy.
Hence the sum of the triadic Hilbert symbols of y,x
is nonzero. At every other place both classes have
valuation divisible by 3 (PROOF-38), and the tame
unit-unit symbol vanishes. Global reciprocity makes
the total sum zero, a contradiction. This proves
eta<=1-epsilon.

Combining with the exact ordinary dimension gives
 dim Sel_lambda
   =14+c_rel-rho-epsilon+eta
   <=15+c_rel-rho-2*epsilon.
Equivalently, if one exhibits an ordinary class with
zero projected obstruction but nonzero unramified
obstruction residual, then the sufficient threshold
on rho drops from 9+c to 7+c for any certified
upper bound c on c_rel. This is not conditional on
proving D nonzero. It recovers PROOF-55 when d=1,
and can be stronger when d=0. In particular for c1
the known Selmer valuation witness has eta=1;
therefore epsilon=0 and rank R0=rho exactly for
that model. We have no epsilon=1 witness for a1,b1.

## 6. Verification and limitations

The JS audit function was executed in the connector.
It checked the two unique local matrices with 21
independent equations in total, 783 cube controls,
26558 Steinberg replay evaluations, and 41 Gram
entries from actual committed first-block bases.
The standalone Node wrapper was not separately run.
No new GP/Sage, class-group or full global
localization calculation was performed.
The larger triadic matrices remain uncomputed;
the same Steinberg technique is a prospective
method for constructing them. No new ordinary
obstruction rank, class quotient upper bound,
or numerical Selmer bound. All four global
target/twist pairs remain open. The running Mac
BNF has not been changed.

Next: extend exact Steinberg reconstruction to the
degree-six K blocks using the existing certified
degree-twelve local arithmetic and faithful physical
subspaces. Alternatively use actual ordinary compact
products to search for epsilon=1 and enlarge G.
