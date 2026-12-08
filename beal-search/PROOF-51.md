# PROOF-51 — direct invariant bound for the original Jacobian

Retain PROOF-44–50, k=K', F/k cyclic cubic, E,E',
phi:E->E', f=phi^kappa:E'->E, S=Sel_f(E'/F).
Let s0=dim Sel_f(E'/k). Stage 50 gives total local
defect d=2; Stage 46 proves dim S^G <= s0+2.
We improve the rank bound by using the original-field
eigenspace of Stage 44 rather than the entire relative
Mordell-Weil quotient.

## 1. Compatibility of the two degree-three isogenies

Stage 44 defines eta:E->E', eta':E'->E over k by
Jacobian correspondences, with eta' eta=[-3].
Stage 45 independently constructs phi and f of degree
three. We must justify using the same Selmer group.

The field K has a real embedding (Stage 13); it extends
to k=K(sqrt(13)). For an elliptic curve over a field
embedded in R, every endomorphism defined over that
field is an integer multiplication. Indeed after
complex uniformization an endomorphism is multiplication
by a complex scalar preserving a rank-two lattice.
Being defined over R forces the scalar to be real
(it acts on the real tangent line), and in a lattice
basis over R multiplication by a real scalar is the
scalar matrix. Lattice preservation forces that scalar
to be an integer. This holds even if the geometric
endomorphism ring is larger.

Compose eta' with the dual of f. This is a k-defined
endomorphism of E' of degree nine, hence [3] or [-3].
Since the dual of f composed with f is [3], cancellation
of the nonzero isogeny in the rational Hom space yields
eta'=f or -f. In particular eta' and f have identical
kernels and images over every extension. The Selmer
conditions are identical, since sign does not change
the local Kummer subspace. This avoids any assumption
about non-CM geometric endomorphisms.

Put C0=eta' composed with kappa on E(F).
It commutes with sigma and satisfies C0^2=[-3]
(Stage 44). Its kernel on E(F) is zero by Stage 45
and eta'=+/-f. Thus C0 is bijective on the finite
torsion subgroup, and
E(F)/C0 E(F) injects into S, with the natural sigma
action. Kappa commutes with sigma and fixes k as a
set; kappa need not fix k pointwise.

## 2. Saturated lattice for the original-field rank

Let A=E(F)/E(F)_tors, a free abelian lattice, and
V=A tensor Q. By torsion bijectivity the quotient
A/C0 A identifies canonically with E(F)/C0 E(F).
Write W=ker(1+sigma+sigma^2) on V and B0=1+2*sigma^2.
Stage 44 proves the exact formula
 rank J(K) = dim_Q Wplus,
 Wplus={x in W:C0 x=B0 x}.
This is the +1 eigenspace of B0^(-1) C0; no assumption
of equal dimensions for the two eigenspaces is made.

Both C0 and sigma preserve Wplus. Define the saturated
lattice Aplus=A intersect Wplus. It has rank r=rank J(K).
On W, B0^2=-3, and C0^2=-3. On Aplus the exact identity
 B0=1+2*sigma^2=sigma^2-sigma=sigma*(sigma-1)
holds because 1+sigma+sigma^2=0.
Consequently C0 Aplus=(sigma-1) Aplus.

The inclusion Aplus -> A induces an injection
 Aplus/C0 Aplus -> A/C0 A.
Indeed if x in Aplus equals C0 y for y in A, then
y=C0^(-1)x belongs to Wplus (C0 is invertible there
and its inverse is -C0/3). Hence y lies in Aplus.
This saturation argument is essential: arbitrary
submodules need not inject after reduction modulo
an isogeny.

The quotient Aplus/C0 Aplus has dimension r/2 over
F3: it is killed by 3 since C0^2=-3, and the determinant
of C0 on the rational space has absolute value 3^(r/2).
It is pointwise fixed by sigma, since (sigma-1)Aplus
equals C0 Aplus. Combining with the equivariant Kummer
injection gives an injection
 Aplus/C0 Aplus -> S^G.
Thus
 rank J(K)/2 <= dim S^G <= s0+d.

This bound is directly on the original-field rank.
No subtraction of an uncertified base Mordell-Weil
dimension and no factor of three are required.

## 3. New sufficient numerical criterion

For all three models Stage 50 gives d=2, so
 rank J(K) <= 2*(s0+2).
A certified upper bound s0<=4 suffices for rank<=12.
More generally one may use the actual dimension of
the image of S^G/S0 in the local defect sum in place
of d=2, if that image is certified.

The criterion does not establish that s0<=4, nor
claim the original rank is 12. It improves the previous
sufficient criterion 3*(s0+2)-b<=6, which could only
hold if s0=0. The field for base Kummer arithmetic is
still degree 56, as in Stage 45. A numerical Selmer
calculation with certified class/unit information and
actual local maps remains necessary.

## 4. Audit

verify51.mjs checks the identities on the integral
two-dimensional Eisenstein representation and the
dimension bound for 39 finite parameter profiles.
The audit is bookkeeping and exact arithmetic, not
a formal proof of the lattice or isogeny arguments.
The proof above is mathematical and depends on the
earlier stages. JS audit executed in the connector;
standalone Node not run. No GP/Sage or global Selmer
calculation, no new independent obstruction or case
exclusion. All four global target/twist cases remain
open. Existing Mac computation is untouched.
