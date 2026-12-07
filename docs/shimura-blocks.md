# Stages 25–26: the rank-90 Shimura block

## Scope and result

The 90-block mixed orbit represented by (1,1,2,2,3,3) has Hodge vector
(0,1,1,1,0) per block. We compare its periods with the adjoint local
system on the discriminant-six quaternionic Shimura curve. This supplies
a candidate necessary and sufficient CM criterion for the rational Hodge
contribution of this orbit at the two parameters under investigation.

The two parameters behave differently: z=t^6=1331/8 has no contribution
from this orbit, whereas z=125/27 has contribution 90, subject to review
of the rational-local-system argument below. The latter is a Hodge rank,
NOT an algebraic-cycle rank. No new algebraic representative is supplied.

## 1. Exact projective period comparison

The stage-24 operator for D=(1,1,2,2,3,3), in z=t^6, is the full
symmetric square of the Gauss operator (a,b;c)=(1/12,1/4;5/6).
Its exponent differences at z=0,1,infinity are 1/6,1/2,1/6.

Let B be the indefinite rational quaternion algebra of discriminant 6
and let X* be the full Atkin-Lehner quotient of its maximal-order
Shimura curve. The quotient is a triangle orbifold of signature
(4,2,6) with coordinate s taking values 0,1,infinity at the CM
points of discriminants -4,-24,-3 respectively. Yang's hypergeometric
uniformization in this normalization uses the Gauss equation
(1/24,5/24;3/4); see the references below.

The rational map is

    s=f(z)=-(z-1)^2/(4z).

It has branch points z=1,-1 mapping to s=0,1. The points z=0,infinity
map to s=infinity. Pulling back the triangle orbifold divides the
orders 4 and 2 at the ramified points by two, giving the source
orders 2 and 1 there. In particular z=-1 is an ordinary point of
the source projective equation.

For an equation y''+p y'+q y=0 put I=q-p'/2-p^2/4. The code verifies
the entire projective normal-form identity

    I_D(z)=I_S(f(z))*f'(z)^2+Schwarzian(f,z)/2
          =(35*z^2-43*z+35)/(144*z^2*(z-1)^2).

Thus, on a common simply connected open set, the ratio of solutions
of the D Gauss equation is a Möbius transform of a lift w in the
upper half plane of the Shimura uniformization. Together with the
full symmetric-square operator identity, the rank-three period
solutions are spanned by a common nonzero factor times 1,w,w^2.
The factor is nonzero at the two parameters (ordinary points of
both projective equations and unramified points of f).

Work on the t-line with the points over z=0,1,-1,infinity removed,
and further finite covers if necessary. Neither special parameter
is removed. All local-system comparisons below refer to this open
curve, with arbitrary consistent choices of branches.

## 2. A rational rank-three piece, not merely a K-linear comparison

Write G for the product-one diagonal group acting fiberwise, and
K=Q(zeta_6). Let V be the rank-three character eigenspace on
primitive homology dual to the residue of D, and Vbar its conjugate.
Their sum descends to a rational rank-six local system by the
rational character-pair projector (the idempotents of the group
algebra are constant on the base). Both have Hodge vector
(0,1,1,1,0), using cohomological notation for the dual classes.

The coordinate permutation sigma=(0 4)(1 5) exchanges V and Vbar:
on D its entries become (3,3,2,2,1,1)=4-D. Adding the constant
tuple 4 does not change the restricted character. Sigma is a
fiberwise rational algebraic involution, so its plus and minus
eigensystems W+ and W- are defined over Q, each of rank three.
Projection onto V is an isomorphism after complexification on
either of these eigensystems.

If a nonzero rational Hodge vector in the character pair has
nonzero plus part, then W+ contains a nonzero such vector. If
its plus part is zero, apply the rational algebraic operator
g-g^{-1} with g the diagonal transformation having exponents
(1,0,-1,0,0,0) in sixth roots of unity. On the two character
blocks its eigenvalues are nonzero and opposite. On the pair,
sigma(g-g^{-1})sigma=-(g-g^{-1}), so this takes the minus
eigensystem isomorphically to the plus one and preserves Hodge
type. Consequently a rational Hodge vector in the pair exists
if and only if one exists in W+.

The F^3 generator in the representative block is the pole-two
residue of D, since sum(D)=12. In the invariant rational piece
the sum of this residue with its sigma translate generates
F^3. Its pairing with an invariant homology vector is twice
the period of the original residue. That residue has a
faithful scalar period realization by stage 24, and projection
W+_C -> V is an isomorphism. Hence the projective comparison
in section 1 applies to a Q-local system, not just a
complex differential equation or a local system over K.

## 3. Adjoint rational structure and the CM criterion

Let B^0 be the trace-zero subspace of B. The Shimura group
Gamma* is represented by rational quaternion normalizer elements
modulo scalars. Its adjoint action on B^0 gives a Q-local system
of rank three. At the real split place B embeds into M_2(R).
The adjoint representation over C is projectively the
symmetric square of the two-dimensional uniformizing
representation. One explicit equivariant conic is

    N(w) = [[w,-w^2],[1,-w]].

For g in GL2, N(g.w) is proportional to g N(w) g^{-1};
the code verifies the proportionality and the trace pairing.
Thus the projective period functional on B^0 can be written
v -> tr(v N(w)). Its coefficients span 1,w,w^2. The trace
form identifies the adjoint local system with its dual, so
the homology/cohomology convention does not change this criterion.

Here is the rational descent step. The projective comparison
of solution spaces identifies W+_C and the pulled-back adjoint
system up to a scalar monodromy character. The determinant
of the adjoint system is one; that of W+ is finite, since
its monodromy preserves the integral lattice obtained by
intersecting its rational subspace with integral homology
modulo torsion. Consequently the cube of the scalar character
has finite image, so the scalar character itself has finite
image. Passing to its kernel makes the comparison linear.
This finite unramified cover of an open algebraic curve may
be viewed algebraically by the Riemann existence theorem.

The pulled-back Shimura monodromy has finite index in the
triangle group: the rational map s=f(t^6) is finite and
unramified after deleting the preimages of its branch values.
The punctured triangle group surjects onto its orbifold group;
the image of a finite-index subgroup remains finite index.
Further finite covers preserve this property. The group is
a cocompact Fuchsian lattice in PSL2(R), Zariski dense; its
adjoint representation is absolutely irreducible.

The linear intertwiner space between the two Q-local systems
is the kernel of linear equations over Q, one for each
fundamental-group generator. Scalar extension to C preserves
that kernel. By absolute irreducibility its complex dimension
is one, since a complex comparison exists. Therefore there
is a rational isomorphism, and the actual complex comparison
differs from it by a nonzero scalar. In particular, the
period functional of W+ is identified, up to a nonzero
factor, with the functional tr(v N(w)) on B^0.

If v=[[a,b],[c,-a]], then

    tr(v N(w)) = 2 a w+b-c w^2.

Vanishing is precisely the condition that v preserve the
line spanned by (w,1), or that its Möbius action fix w.
A nonzero rational v in B^0 is nonscalar and invertible,
because B is a division algebra. At a nonreal w, this
condition forces Q(v) to be an imaginary quadratic subfield
of B: the matrix has nonreal conjugate eigenvalues and
its characteristic polynomial is rational. By the
definition of CM points on a quaternionic Shimura curve,
the image of w is a CM point. Conversely a CM embedding
fixing w supplies a nonzero trace-zero rational quaternion,
and the rational comparison supplies a rational W+
homology vector annihilating the F^3 generator. Since W+
is rational and its only Hodge types are (3,1),(2,2),(1,3)
in cohomological notation, conjugation gives the other
vanishing condition; the resulting class is of type (2,2).

Hence in the indicated open locus the proposed criterion is

    nonzero rational Hodge contribution from D
        iff f(t^6) is a CM point on X*.

Any such contribution exhausts the single (2,2) direction
per character block, and all 90 are obtained by the
rational G projectors and coordinate permutations. This
criterion is a Hodge-theoretic argument, not an algebraic
correspondence or proof of algebraicity of the extra
classes. It needs independent mathematical review.

## 4. Correct CM comparison at the two parameters

The exact s values are

    z=1331/8: s=-1750329/42592,
    z=125/27: s=-2401/3375.

One must not use a signed table without checking its
normalization. In the primary reference Elkies uses
T=0,1,infinity at discriminants -24,-4,-3. Thus s=1-T.
The signed entries in the arXiv version of Errthum's
Table 2 do not agree with that transformation (for
example, its entry at -120 is positive). This was caught
in the cross-check of the original algebraic formulas.
The initial exclusion of both points was therefore
withdrawn; no result rests on those signed entries.

For the first parameter the absolute value
1750329/42592 matches none of the 26 finite rational CM
values in the complete list (the remaining point is at
infinity). Errthum's verified norms and the rational-CM
classification of Elkies suffice for this exclusion;
there is no need to use the disputed signs.

For the second parameter T=5776/3375. This is an exact
CM point, not just a norm match. The degree-six covering
from the level-five Shimura curve in Elkies section 3.4
and Yang 2014 Lemma 10 can be written

    T(x)=1+135*x^4+324*x^5+540*x^6,
    w5(x)=(42-55*x)/(55+300*x).

At x=7/30, w5(x)=x and T(x)=5776/3375.
The Atkin-Lehner fixed point gives a CM point; Elkies
identifies its order discriminant as -120. This also
agrees with the absolute norm 2401/3375 in Errthum.
The code verifies the signed identity 1-T=f(125/27)
and the fixed-point equation over Q.

## 5. Updated conditional rank bounds

Combine the 1170 persistent algebraic directions, 30
additional algebraic directions on each special fiber
(stage 22), the conditional exclusion of 270 directions
(stage 24), and the CM criterion of this stage.

| z | D contribution to Hodge rank | primitive Hodge rank bounds | proven-by-construction primitive algebraic lower bound from earlier stages |
|---|---:|---|---:|
| 1331/8 | 0 | 1200..1391 | 1200 |
| 125/27 | 90 | 1290..1481 | 1200 |

The remaining four mixed orbits have capacities 1,30,120,40,
total 191. The possible rank increments on each fiber are
e+15b+120c+20f with e,c in {0,1}, b,f in {0,1,2}.
There are 36 distinct possible ranks for each of the
two different bases. These are symmetry-compatible
possibilities, not a realization theorem. The ambient
class contributes one additional dimension.

For z=125/27 the 90 directions of the Shimura block are a
concrete next target for algebraic-cycle constructions.
The previous orbit of the known degree-six surface does
not realize them, as computed in stage 22. No general
Hodge conjecture proof or novelty claim.

## References and reproduction

- N. D. Elkies, Shimura Curve Computations, arXiv:math/0005160,
  sections 3.4–3.5, Tables 1–2 (preprint pp. 23,26–27).
  https://arxiv.org/abs/math/0005160
- E. Errthum, Singular Moduli of Shimura Curves,
  Canadian J. Math. 63 (2011), 826–861,
  DOI 10.4153/CJM-2011-023-7, arXiv:0711.4316v2, Table 2
  (preprint pp. 28–29). Use its absolute values; check signs
  against Elkies and the normalization.
- Y. Yang, Special Values of Hypergeometric Functions and
  Periods of CM Elliptic Curves, arXiv:1503.07971,
  Proposition 5, uniformization and normalization.
  https://arxiv.org/abs/1503.07971
- Y. Yang, Schwarzian Equations for Shimura Curves of Genus Zero,
  Pacific J. Math. 269 (2014), Lemma 10, explicit covers.
  https://msp.org/pjm/2014/269-2/pjm-v269-n2-p.pdf

    python3 shimura_blocks.py
    python3 -m unittest discover -s tests -p test_shimura_blocks.py -v

The executable verifies exact operator, permutation, adjoint,
rational fixed-point and finite-rank arithmetic. The rational
local-system argument and the referenced classification of CM
points are mathematical inputs, not established by unit tests.
