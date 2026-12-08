# PROOF-46 — cyclic cubic invariant Selmer bound

Retain PROOF-45 notation. Let k=K', F/k cyclic of degree three,
M=E'[phi^kappa], S=Sel_{phi^kappa}(E'/F), S0=Sel_{phi^kappa}(E'/k).
The kernel M(F)=0 was proved in Stage 45. Write sigma for a generator
of Gal(F/k). No numerical Selmer dimension is claimed.

## 1. Invariants and local defect

Inflation-restriction gives an isomorphism H^1(k,M) -> H^1(F,M)^G,
because both outside terms involve M(F)=0. Thus S^G descends uniquely
to global cohomology over k, but need not descend to S0.

At each place v of k let Qv=H^1(kv,M)/im(delta_v), where delta_v is
the local Kummer map for the incoming isogeny. Define Dv as the kernel
of restriction from Qv to the product of corresponding quotients over
F_w. Then S^G/S0 injects into the direct sum of Dv, by localization.
In particular dim S^G <= dim S0 + sum dim Dv.

The local Kummer sequence identifies Qv with H^1(kv,E')[phi^kappa].
If v splits, Dv=0. Otherwise inflation-restriction identifies Dv with
the phi^kappa-kernel in H^1(Gal(Fw/kv),E'(Fw)). This is an exact local
description, not an assertion that the defect vanishes.

Outside primes above 2,3,13 and primes ramified in F/k, Dv=0:
good reduction and degree prime to residue characteristic identify
the Kummer image with unramified cohomology, and restriction to an
unramified extension does not change inertia. At archimedean places
the extension splits and the defect is zero.

## 2. Bound using only invariants

Over F3, N=sigma-1 satisfies N^3=0. For any finite-dimensional
G-module V, Jordan blocks have lengths 1,2,3, so dim V <=3 dim V^G.
Apply this to S. Writing s0=dim S0 and d=sum dim Dv gives
dim S <=3(s0+d). With b a certified lower bound for the actual
base point quotient dimension, Stage 45 implies
rank J(K) <= 2*(3*(s0+d)-b).
In particular 3*(s0+d)-b <=6 suffices. This uses base degree-56
Kummer arithmetic plus local computations, not a degree-168 BNF.
It may be too weak; no values of s0,d,b have been certified here.

## 3. Stronger criterion on the Mordell-Weil lattice

Let A=E(F), C=phi^kappa composed with kappa. C commutes with sigma
and C^2=-3. The quotient V=A/CA injects into S. Its base subspace
B=E(k)/CE(k) injects into V and lies in V^G (Stage 45).
Set W=V/B. Since N^3=0 on V and B is invariant,
dim W <= 3 dim V^G - dim B <=3 dim S^G - dim B.
Do not replace V^G by B: invariants of the quotient need not lift
to invariant points. Indeed applying the snake lemma to C on the
group cohomology sequence gives the exact sequence
0 -> B -> V^G -> H^1(G,A)[C] -> 0.
The extra term is a genuine obstruction to that simplification.

## 4. Audit and scope

The finite-field Jordan bound is checked exhaustively for direct
sums of up to six blocks of each size in verify46.mjs. This validates
the dimension bookkeeping, not the arithmetic assumptions or theorem
by computation. The theorem follows from nilpotence and the Kummer
and inflation-restriction exact sequences above.
No new global obstruction or Beal case exclusion. Existing Mac
computation is untouched.
