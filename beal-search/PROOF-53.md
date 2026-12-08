# PROOF-53 — comparison of the two descents by the D4 transfer

## Scope

Retain PROOF-25–52 notation. J=Jac(Y) over K, lambda=1-tau,
k=K(d), F/k cyclic cubic, E,E' the elliptic quotients of
PROOF-44, and f=phi^kappa:E'->E. Let S_J=Sel_lambda(J/K)
and let T_rel denote the relaxed base cohomology group called
T in PROOF-52 (not the D4 exchange involution).

We prove that the natural D4 transfer identifies S_J with a
subspace of T_rel. Consequently the Stage 52 relaxed criterion
cannot improve the original Stage 38 rank estimate when both
use the same global data. No equality of Selmer groups is
asserted. No new class-group arithmetic or obstruction rank
is computed.

## 1. A diagram of isogenies over F

Use the quotient maps p:J_F->E and p':J_F->E', and the
correspondences eta:E->E', eta':E'->E of PROOF-44.
The identities there give

  2 p tau = -p + eta' p',
  2 p' tau = eta p - p',
  eta' eta = [-3].

Set h=-eta p-p':J_F->E'. Then

  eta' h = 3p-eta' p' = 2 p (1-tau).

By PROOF-51 eta'=epsilon*f with epsilon in {+1,-1}.
Thus with h_f=epsilon*h there is a commuting square

  J --lambda--> J
  |             |
  h_f           2p
  |             |
  E' ---f-----> E.

On A=J[lambda], tau acts as the identity. The two
correspondence equations imply eta p=3p'=0 and eta' p'=3p=0
on A, so the kernel map h_f|A is -epsilon*p'|A.
It takes values in E'[f].

This kernel map is surjective. The map (p,p'):J->E x E'
has kernel killed by 2, since i p+i' p'=[2] on J, where
i,i' are the pullbacks of PROOF-44. Hence its restriction
to A is injective. Its two components lie in E[eta] and
E'[eta'], respectively, each of order 3. As A has order
9, this restriction is an isomorphism onto their product.
In particular neither component is zero.

Although the square itself is over F, the kernel map
l=h_f|A is defined over k: the conjugacy relation
p^sigma=p tau^(-1) of PROOF-44, and its kappa-conjugate
for p', imply that p'|A is invariant under Gal(F/k).
The restriction is already a homomorphism of finite
etale group schemes over F, so Galois descent applies.
The sign epsilon is fixed. No descent of h_f on all of J
to k is required.

## 2. Shapiro isomorphism and compatibility with transfer

Write M_f=E'[f]. By PROOF-45 its quadratic character is
that of c'=delta*(-5+2d). By conjugating l under the
nontrivial automorphism of k/K, the other projection is
(up to the canonical conjugacy of its target) p|A.
The preceding product isomorphism therefore gives
an isomorphism of G_K modules

  A ~= Ind_(G_k)^(G_K) M_f.

Equivalently, the map to the induced module obtained
by adjunction from the G_k-map l is an isomorphism:
on restriction to G_k its two components are precisely
the independent projections. Shapiro now identifies

  H^1(K,A) ~= H^1(k,M_f),

by restriction followed by l. Denote this isomorphism by I.
It is compatible with localization, including products of
local completions by local Shapiro.

We make its relation to the explicit field transfer precise.
Use N, s,s', omega, A_sign,B_sign,T_ex,Z of PROOF-37,
where A_sign negates s, B_sign negates s', T_ex conjugates
omega and exchanges s,s', and Z=A_sign B_sign. We use
different names for these involutions to avoid confusion
with the kernel A=J[lambda].
Choose the kernel basis e1,e2 of PROOF-25 with
e2=T_ex e1. Then A_sign negates e1, B_sign negates e2,
and T_ex exchanges e1,e2. The sign of e2 is chosen by
this equality, which is possible because T_ex^2=1.
The representation is trivial over N.

After restricting a cohomology class to N, identify its two
coordinates with cube classes x1,x2 in N*/N*^3 using omega.
The restriction is injective and its image is the invariant
part of cohomology, since [N:K]=8 is prime to 3.
Galois covariance of the coordinates implies

  B_sign x1=x1, Z x1=-x1, x2=-T_ex x1.

The minus in the last formula is essential: T_ex inverts
omega, hence changes the scalar Kummer identification.
These are precisely the original relative cube-class
coordinates of PROOF-25 and PROOF-37, up to the choice
of generator of the first kernel line.

On the target M_f the action of T_ex is +1 because it
fixes s+s', whose square is c'. It acts by -1 for Z.
Thus G_k-equivariance of l implies that l(e1)=l(e2)
and the common value is nonzero (surjectivity).
Choose it as the generator of M_f. Under the same
Kummer identification over N, I is therefore

  x1 |-> x1+x2 = (1-T_ex)x1.

The target cube class is fixed by Z T_ex and negated
by Z. The corresponding Kummer field D is generated
by s-s', whose square is c=delta*(-5-2d), precisely the
field of PROOF-45. This is the conjugate alternative
field of PROOF-37, where the displayed transfer to
K(s+s') was 1+T_ex. Indeed B_sign(1+T_ex)x1 =
(1-T_ex)x1, using B_sign x1=x1 and
B_sign T_ex=T_ex A_sign with A_sign x1=-x1.

The inverse of 1-T_ex on these relative subspaces
is (1+B_sign)/2, by the same D4 identities.
All statements hold for local products as well.
Norm and inclusion preserve the property of having
all normalized valuations divisible by 3. Applying
the inverse transfer proves that I identifies the
ordinary global spaces E0 of PROOF-38 and E0' of
PROOF-52, and likewise their ordinary local spaces.
The map is not claimed to identify their Kummer images
without the argument in the following section.

## 3. Inclusion of local conditions

For any place v of K, let U_J,v be the lambda-Kummer
image. For x in U_J,v choose its representing point
P in J(K_v). After localization and restriction to
any completion F_w, the isogeny square of Section 1
and functoriality of the Kummer connecting maps give

  res I(x) = delta_f(2 p(P)).

Here delta_f is the f-Kummer connecting map over F_w.
In particular res I(x) is in the actual local
f-Kummer image there. This is exactly the defining
condition for the relaxed local subgroup at each
place of k above v. Hence I sends the original local
image into the relaxed image, and globally

  I(S_J) subset T_rel.

The conclusion uses the diagram over F, not a purported
diagram over K or k. Multiplication by 2 is invertible
on 3-primary cohomology, and no division of actual
Mordell-Weil points by 2 is needed.

This argument also gives a direct independent reason
why the relaxed route cannot certify a better bound
on rank J(K) merely by computing dim T_rel: the
original Selmer group already embeds into it.

## 4. Quantitative comparison of the obstruction maps

Transport the triadic local spaces using I. Let V0 be
the common ordinary (zero-valuation) space, of dimension
32 by PROOF-38,52. Let W_J0 and W_rel0 be the original
and relaxed local images intersected with V0.
The preceding inclusion and ordinary-space preservation
give W_J0 subset W_rel0. The previously proved dimensions
are 17 and 19. Thus the quotient W_rel0/W_J0 has
dimension 2 and there is a natural exact sequence

  0 -> W_rel0/W_J0 -> V0/W_J0 -> V0/W_rel0 -> 0.

Write Q for the final surjection. Under the D4
identification of the common global domain, the relaxed
obstruction map is exactly Q composed with the original
ordinary obstruction map R0, up to invertible coordinate
changes. Therefore for ANY subspace U of actually
supported global classes, the obstruction ranks satisfy

  max(0,rank R0|U - 2) <= rank R_rel|I(U) <= rank R0|U.

This follows from rank-nullity applied to Q on the
image of R0|U, and does not assume that its image
contains either of the two omitted directions.
The same comparison applies to the complete ordinary
global domain. The full local images have dimensions
18 and 20, so the original and relaxed Selmer groups
differ by at most two dimensions as well: localization
induces an injection of T_rel/I(S_J) into the product
of the relaxed local images modulo the original ones.
Outside 3 these conditions coincide: both correspond
to ordinary support at residue characteristic !=3
by PROOF-38,52 and the support-preserving transfer;
at 13 and infinity the groups vanish. At 3 their
total dimension difference is two.

In particular the original sufficient criterion
r0>=9+c of PROOF-38 is at least as strong as the
relaxed sufficient criterion r_rel>=9+c of PROOF-52
on any common collection of global inputs. A successful
relaxed criterion implies the original one, but not
conversely. The two missing local directions have not
been explicitly computed as coordinates. There is
no claim of equality or of a new positive rank
lower bound. Prior ordinary lower bounds (1,1,0)
alone yield no positive lower bound for the relaxed
obstruction after allowing the loss of two dimensions.

## 5. Decision and checks

Prioritize the original ordinary localization pipeline
of PROOF-38–43 for the ongoing degree-56 BNF. The
elliptic detour supplies a structural comparison and
a cross-check, but no better sufficient rank threshold.
Do not start a new degree-168 BNF or another degree-56
BNF solely to pursue the relaxed criterion.

verify53.mjs checks the D4 projection and inverse
on a two-dimensional signed representation over F3,
and verifies the quotient dimension inequality on
32 coordinate subspace profiles of a small test space.
The latter is an illustrative bookkeeping audit, not
an exhaustive test of arbitrary subspaces or a local
arithmetic certification. The general rank inequality
is proved above. The JS audit function ran in the
connector environment; standalone Node was not run.
No new GP/Sage, unit basis, localization rows, numerical
Selmer bound or case exclusion. All four global
target/twist pairs remain open. The running Mac GP
process and its damaged tee descriptor are untouched.
