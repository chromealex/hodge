# PROOF-24 — rational abelian factors of the twisted Jacobians

## Scope

Continue PROOF-21–23, for each of the three symplectic 13-congruence
twists X=X_F(13). Let J=Jac(X), of dimension 50. The four target/twist
pairs of PROOF-08 remain open. We construct two explicit complementary
isogeny factors defined over Q, and derive sufficient rank conditions
for a Chabauty argument. No Mordell-Weil rank is computed here, nor a
rational-point classification.

The action of G=PSL_2(F_13) on X over Qbar is by precomposition of the
symplectic isomorphism with automorphisms of F[13], modulo sign. The
absolute Galois action on these automorphisms is conjugation through
the projective image PGL_2(F_13), established in PROOF-22. All group
algebra sums below use this specified subgroup of geometric
automorphisms; no assertion about the full automorphism or
endomorphism group is needed.

## 1. Exact representation on homology

Over C the modular map X->P^1_j has Galois group G of order 1092
and inertia groups I_2, I_3, I_13, cyclic of orders 2,3,13,
respectively (PROOF-21). The character of V=H_1(X(C),Q) is

  chi_V = 2*1_G + reg_G - Ind_(I_2)^G(1)
                        - Ind_(I_3)^G(1)
                        - Ind_(I_13)^G(1).

For completeness, triangulate the sphere with the three branch
points as the three vertices, three edges, and two faces. Lift this
cell structure to the cover: the vertex permutation modules are
the three coset modules, the three open edges and two open faces
are free G-orbits, and H_0 and H_2 are each trivial (the holomorphic
action preserves orientation). The Euler characteristic in the
representation ring gives the formula. Its dimension is
2+1092-546-364-84=100. This uses only the topological modular-cover
description, not a table of irreducible characters or a rank
conjecture.

The exact finite audit constructs determinant-one matrices modulo
sign, the product and conjugation tables, and the character from
coset fixed points. For a subgroup H, its group-algebra average
e_H=|H|^-1 sum_(h in H) h acts on V as the projection onto V^H.
Use a positive definite G-invariant inner product on V (obtained
by averaging); all e_H are self-adjoint idempotents. Every sum
of subgroup sums is therefore self-adjoint. The same group
algebra acts on J up to isogeny, with faithful action of End^0(J_C)
on rational homology (a homomorphism of complex tori is determined
by its action on the lattice). Thus identities on V are identities
of rational endomorphisms of J.

## 2. A Q-defined factor of dimension fourteen

There are exactly fourteen unipotent subgroups U_i of order 13,
one fixing each line of P^1(F_13). Let

  Z = sum_i sum_(h in U_i) h.

It is fixed under Galois conjugation, which permutes the subgroups
U_i. Hence Z defines an endomorphism over Q. Its coefficient
at the identity is 14 and at each of the 168 nonidentity
unipotent elements is 1. The audit computes exact group-ring
powers and their traces on V:

  tr(Z)   = 728
  tr(Z^2) = 18928
  tr(Z^3) = 492128
  tr(Z^4) = 12795328.

Consequently tr((Z^2-26Z)^2)=0. Since Z is self-adjoint for the
invariant positive definite inner product, this implies
Z^2=26Z as an endomorphism of V, and hence of J. Therefore
e=Z/26 is a rational idempotent defined over Q. Its trace and
rank on rational homology are 28. Put B=im(Z) and
C=im(26*id-Z), the connected images as abelian subvarieties
of J. Addition gives a Q-isogeny

  B x C -> J, with dim B=14 and dim C=36.

Indeed the two complementary rational idempotents act as
projections and their images span rational homology. We do not
assert that the isogeny is an isomorphism of polarized abelian
varieties or that B or C is Q-simple.

Each individual U_i quotient is a genus-two curve Y_i
(the audit gives dim V^U_i=4). The pullback and pushforward
maps of Jacobians satisfy pi_i^* pi_i,* = sum_(h in U_i) h,
because pullback of a pushed divisor sums all its translates,
including ramification multiplicities. Thus B is generated
by the images of the fourteen genus-two quotient Jacobians.
These are the geometric X_1(13) quotients used by the
degree-fourteen field construction of Freitas, Naskrecki and
Stoll, The generalized Fermat equation with exponents 2, 3, n,
Compositio Math. 156 (2020), 77–113, section 9, DOI
10.1112/S0010437X19007693. See PROOF-12 for the explicit
genus-two twists and the modular interpretation.

## 3. A Q-defined complementary factor from genus-three quotients

Let N_s be the normalizer of the split Cartan in G, of order 12;
it stabilizes an unordered pair of distinct projective lines.
Let N_ns be the normalizer of a nonsplit Cartan in G, of order 14;
the Cartan itself has order 7. These subgroups are determined
by the indicated split or nonsplit Cartan structures. Their
G-conjugacy orbits have 91 and 78 members respectively. Each
orbit is also invariant under PGL_2(F_13), since conjugation
preserves the respective Cartan type. Their quotient curves
both have genus three, as independently computed by the
character-average formula.

For either orbit of normalizers let

  W = sum_H sum_(h in H) h.

The exact audit computes the following for BOTH normalizer
orbits (they have the same total subgroup-weight sum 1092):

  tr(W)   = 6552
  tr(W^2) = 596232
  tr(W^3) = 54257112
  tr(W^4) = 4937397192.

The identities tr((W^2-91W)^2)=0 and tr(WZ)=0 are exact.
The first proves W/91 is an idempotent of homology rank 72.
The averages W and Z are positive semidefinite sums of
orthogonal projections; their normalized projections with
zero cross trace have orthogonal images. Their ranks sum to
100, so W/91=1-e on V and hence in End^0(J).
Both the split-normalizer and nonsplit-normalizer quotient
Jacobians therefore generate precisely C. In particular
this conclusion is over Q after summing all conjugates,
not a claim that one genus-three quotient is Q-defined.

The intermediate subgroup calculations give:

 subgroup               order  quotient genus  B contribution  C contribution
 U                        13         2               2               0
 split Cartan              6         8               2               6
 split normalizer         12         3               0               3
 nonsplit Cartan           7         8               2               6
 nonsplit normalizer      14         3               0               3

The last two columns are half the trace of the product of the
subgroup average with the complementary idempotents. The
idempotents commute with the averages since the sums are central.
They are dimensions of contributions to quotient Jacobians
over Qbar, not ranks of their rational points.

For comparison only, the classical split-normalizer curve of
level 13 over Q has a genus-three quadratic-Chabauty
classification in Balakrishnan, Dogra, Muller, Tuitman, Vonk,
Explicit Chabauty-Kim for the split Cartan modular curve of
level 13, Ann. Math. 189 (2019), 885–944,
https://annals.math.princeton.edu/2019/189-3/p06 .
That theorem is not a classification of the twists here,
nor a rank bound over their much larger fields of definition.

## 4. Descent of individual quotients and rigorous rank bounds

Let K be the degree-14 line field of PROOF-12, and select its
unipotent subgroup U. The normalizer of U in the projective
Galois group is the line stabilizer of order 156. Thus U is
Galois-stable over K, and the quotient map pi:X_K->Y=X_K/U
is defined over K. The coarse moduli interpretation identifies
Y with the genus-two twist of X_1(13) described in PROOF-12:
modding out by U keeps the image of a generator up to sign
of the selected line, with the original Galois action on
that generator. This is the twist determined by the
target's generator-modulo-sign torsor. No rational
generator or line over Q is required.

The pushforward gives, by Weil restriction adjunction, a
Q-homomorphism

  b:J -> Res_(K/Q) Jac(Y).

Over Qbar its components are the fourteen quotient
pushforwards pi_i,*. On B the kernel is finite: if a point is
killed by all the component maps, it is killed by Z, while
Z acts as multiplication by 26 on B. In particular the
restriction b|B has finite kernel over Q and implies

  rank B(Q) <= rank Jac(Y)(K).

This is a genuine unconditional rank inequality, not a
numerical rank bound. The right-hand side has not been
computed. Unlike a classical Chabauty argument on Y over
K itself, for this application it is sufficient to prove
rank Jac(Y)(K) <= 13, because B has dimension 14.

Similarly, the individual split-normalizer quotient is defined
over the fixed field K_s of the unordered-pair stabilizer
in PGL_2(F_13), of index 91 (and order 24). For the nonsplit
normalizer, the analogous field K_ns has degree 78:
the nonsplit torus corresponds to an unordered pair
{l,l^13} of conjugate nonrational points of P^1(F_169);
there are (170-14)/2=78 such pairs, with stabilizer of
order 28 in PGL_2(F_13). These stabilizers normalize the
corresponding subgroup of G. Quotient maps to Y_s and Y_ns,
each of genus three, exist over the respective fields.
The sum-of-pullbacks argument with W shows

  rank C(Q) <= rank Jac(Y_s)(K_s),
  rank C(Q) <= rank Jac(Y_ns)(K_ns).

Either right-hand rank at most 35 suffices to make the
corresponding Q-factor rank-deficient. No equations or
Mordell-Weil group over these two larger fields have been
constructed in this stage. We do not assume the genus-three
curves themselves descend to Q.

## 5. Precise Chabauty consequence and remaining tasks

For the factor B (or C), compose the Abel-Jacobi map based
at the known rational reference point with the nonzero
projection Z (or 26*id-Z). Its image generates that abelian
factor, since the Abel-Jacobi image generates J. In characteristic
zero, pullback of invariant differentials on the factor is
injective: the dual assertion follows from the surjection
of Jacobians, or from the fact that the curve generates
the factor. If the rational Mordell-Weil rank of the factor
is smaller than its dimension, its p-adic logarithms have
a nonzero annihilating invariant differential, whose pullback
to X is nonzero. This gives a Chabauty function on X at
good primes. This is a sufficient starting condition, not
a computation of its zeros or a proof that only P0 survives.
One still needs effective rank bounds, usable generators
or annihilators, and a certified local/global completeness
argument, incorporating the zero isogeny evaluation and
the arithmetic decoder.

At present no rank bound of 13 or 35 has been proved.
In particular, the prior 7-torsion class-group certification
in the degree-fourteen fields is not a rank bound on the
genus-two Jacobians. The earlier degree-84 class-group
difficulty in their 2-descent remains; the new rank target
is less restrictive than requiring their ranks to be <2.
Computing their actual ranks or sufficient upper bounds
is the preferred next task. The other route through the
genus-three quotients may be more expensive.

The finite JavaScript audit was actually run in the tool
environment, first for Z and then for both W projectors.
It checks all 1092 group elements, the three inertia
subgroups, exact coset character counts, all fourteen
unipotent subgroups, trace powers up to four by exact
BigInt group-ring convolution, and the five quotient
dimensions. The standalone Node CLI was not executed
here. This is an exact certificate for the finite algebra
in the above argument, not a proof of rational-point
completeness or a numerical Jacobian rank computation.
No class-group rerun, no new Beal case eliminated,
no external peer review or formal verification claimed.
