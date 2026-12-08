# PROOF-50 — exact wild-prime defect: two in every model

Retain PROOF-44–49. Let k=K', F/k cyclic cubic,
f=phi^kappa:E'->E and M=ker(f). All local valuations
below are extended from ord_3(3)=1. Stage 49 reduced
the possible defect to the v-nonunit part above 3.

## 1. Exact local quadratic factor

Let g=f_j0=P R^3-j0(v-1). Exact integer Taylor
coefficient valuations at the indicated centers are:

 model   center h   ord g(h)   ord g'(h)   ord(g''(h)/2)
 864a1      12          5           3           0
 864b1      12          5           3           0
 864c1       0          1           3           0

All higher coefficients are integral. The initial lower
Newton segment from (0,m) to (2,0) has slope -m/2,
m=5,5,1. The intermediate point is strictly above it.
All other segments have slope >=0. The Newton polygon
theorem gives precisely two roots with ord(v-h)=m/2.
These are the v-nonunit roots from Stage 49.
Since m is odd, either root has ramification index
divisible by two over Q_3. The degree-two local factor
is therefore irreducible, with e=2,f_residue=1.
This argument needs no p-adic approximation of roots.

Write K_v for this completion. Since d=sqrt(13) belongs
to Q_3, there are exactly two completions of k over it,
each isomorphic to K_v, with d residues +1 and -1.

## 2. The remaining cubic is totally ramified

Set L=K_v(omega). It is either K_v or a biquadratic
compositum over Q_3. It has absolute ramification index
two: both quadratic fields are tame, and tame inertia
in a finite Galois extension is cyclic, so in the
biquadratic case its order divides two (and is at least
two). Its value group is (1/2)Z.

As in Stage 44, F after adjoining omega is given by
q^3=C/A. Direct reduction using omega^2+omega+1=0 gives

 C-A=3*(omega-omega^2)*(v^2-2*v-12).

For a1,b1 write v=12+s, ord(s)=5/2. Then
v^2-2v-12=108+22*s+s^2 has valuation 5/2.
Also v-3=9+s has valuation 2, whereas
3*(omega-1) has valuation 3/2. Thus v-3*omega
has valuation 3/2, and A has valuation 3.
It follows that ord(C-A)=4 and ord(C/A-1)=1.

For c1, ord(v)=1/2. The term -2v is uniquely of
lowest valuation in v^2-2v-12, giving valuation 1/2.
The denominator A has valuation 1, so ord(C-A)=2
and again ord(C/A-1)=1.

If q belonged to any finite unramified extension of L,
it would be a unit with residue 1, since its cube has
residue 1 in characteristic three. Then ord(q-1)>=1/2,
and the binomial expansion of q^3-1 would have valuation
>=3/2. This contradicts the exact valuation 1 above.
In particular C/A is not a cube, and the degree-three
extension of L is ramified. Hence the local cubic
F_w/k_v is nonsplit and totally ramified: an unramified
extension would remain unramified after adjoining omega.
This holds for both choices of d in all models.

## 3. Exact defect by local isogeny duality

The curves have good reduction at these places by Stage
49. In the d=+1 residue embedding, a=-5-2d and delta
both have residue 2 in F3. Therefore c=a*delta is a
square unit by Hensel. The outgoing isogeny phi of E
has rational etale kernel: Stage 49 showed the kernel
point has nonzero reduction on the scaled good model,
and sqrt(c) is local. Its dual f (up to sign) has
connected special-fiber kernel. In the other embedding
the two curves and the isogeny types are exchanged.

Case 1: f is etale with trivial generic module F3.
Its local Kummer image is H^1_unr(k_v,F3) by Stage 49.
The nonzero character of Gal(F_w/k_v) inflated to
H^1(k_v,F3) is ramified, because the cubic is totally
ramified. Its class modulo unramified cohomology is
nonzero, and restricts to zero over F_w. Thus D_v has
dimension >=1. The Stage 49 bound <=1 gives equality.

Case 2: f has connected special-fiber kernel and its
dual is etale with trivial module F3. Local Tate duality
identifies the quotient by the f-Kummer image with the
dual of the dual-isogeny Kummer image. The latter is
H^1_unr(k_v,F3), of dimension one. Under these perfect
pairings restriction on the quotient is dual to
corestriction on the dual Kummer image. Corestriction
H^1_unr(F_w,F3)->H^1_unr(k_v,F3) is multiplication by
the ramification index 3, hence zero. For example local
reciprocity identifies unramified characters with
valuation characters and corestriction with restriction
of characters along k_v^* -> F_w^*, whose valuations
scale by e. Therefore the entire one-dimensional
quotient lies in D_v. Again dim D_v=1.

Consequently both remaining places have defect dimension
one in every model. All other places have zero defect
by Stages 46–49. The exact sum is d3=2, not zero.

## 4. Consequence: the naive invariant criterion is too weak

Stage 48 gives the sufficient condition 3*(s0+d3)-b<=6.
With d3=2 this becomes 3*s0<=b. Since the actual base
point quotient injects into the base Selmer group,
0<=b<=s0. Thus the sufficient condition can hold only
when s0=0 and b=0. This is a genuine limitation of
the bound, not a proof of any lower rank or a global
obstruction. Also dim S^G <= s0+2 is an upper bound;
the localization map need not surject onto the two
defects. The actual invariant Selmer group may be smaller.

The next approach must exploit the simultaneous sigma
and isogeny action, calculate the image of the global
localization map, or return to the original degree-56
Jacobian descent rather than simply substituting a
larger upper bound into the Stage 46 criterion.

## 5. Verification and limitations

verify50.mjs checks exact Taylor valuations, initial
Newton segments, valuations of the Kummer expressions
and the polynomial identity for C-A. The arithmetic
audit was executed in the connector environment.
The local cohomological argument is a mathematical
proof conditional on the earlier field/curve results,
not a PARI/Sage rank calculation or formal verification.
Standalone Node was not separately run. No global
Selmer dimension, new independent obstruction or global
case exclusion is claimed. All four cases remain open.
The existing Mac computation is untouched.
