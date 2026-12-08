# Stages 59–60 — arithmetic comparison and elimination of the orientation twist

## Result and scope

Continue the candidate rational parabolic VHS comparison of stage 58 on the double cover

    x=1/z=-4r/(1-r)^2,
    S=P^1_r minus {0,1,-1,infinity}.

Let V be the rank-five invariant primitive cohomology of the Dwork fourfold in weight four, and let W be the rank-four weight-three parabolic cohomology of the two elliptic families defined in stage 58. Write P=(Lambda^2 W)_prim(1).

The new results are:

- Independent finite-field counts for W and its primitive wedge at the split reductions of the two special z values. All six parameter/prime/sheet records match the full previously computed rank-five Frobenius polynomials without a sign twist. Two records at p=31 are shared by the two special parameters.
- Independent Dwork quotient counts at r=2, z=-1/8, and five primes agree with the first two power traces of the wedge of W.
- The normalized Dwork determinant character is trivial on S over Q, using the earlier local monodromy and independent determinant certificates at the rational anchor r=2. This removes the potential arithmetic quadratic twist in the comparison. Conditional on the stage-58 geometric local-system identification and the compatible geometric realizations, the rational intertwiner is l-adically Galois equivariant for every l, not merely after a finite extension.
- A separate de Rham descent argument for the global comparison: its one-dimensional horizontal space and its nondegenerate pairing give a global intertwiner defined over a field of degree at most two, whose complex field conjugates differ by a sign. Its tensor square is sign-independent in all realizations. We do not assert that the original intertwiner is motivated, or that its de Rham sign and its l-adic sign are compatible before taking the square.
- Under the prior special-fiber SO5 group result and the comparison, the connected l-adic group of W is GSp4, so every potentially Galois-invariant endomorphism is scalar.

This is not a proof of ordinary Hodge-endomorphism comparison. The rational Hodge rank of the last invariant block remains unknown (zero or one). No new exact total Hodge rank, explicit algebraic spin correspondence, or novelty claim. The geometric comparison and mathematical implications still need independent expert review.

## 1. Geometric realizations and what is being compared

For a fixed r in S let B_r=P^1_v minus {0,1,r,infinity}. Put

    E1(q): y^2=u^3-3u+2-4q,
    E2(q): y^2=u^3+(u+q/27)^2/4,
    q1=v/(v-1), q2=r/(r-v).

Let M be the smooth fiber product of the two elliptic schemes over B_r. The two fiberwise inversion involutions define rational projectors, one for each factor. In their joint negative eigenspace the relative cohomology of the proper smooth map M -> B_r has only degree two, namely L=R^1(E1)_* tensor R^1(E2)_*. The Leray spectral sequences for ordinary and compactly supported cohomology, equivariant for the projectors, identify the corresponding image

    image[H_c^3(M) -> H^3(M)]^(-,-)

with image[H_c^1(B_r,L)->H^1(B_r,L)], i.e. parabolic H^1(P^1,j_*L). These identifications are compatible with the map forgetting supports. The latter is pure of weight three by parabolic purity. This also supplies a realization of W as a pure geometric subquotient using the same definitions in Betti, algebraic de Rham and l-adic cohomology; the polarizations come from those on the elliptic cohomology and parabolic cup product. A projective smooth compactification and the usual cohomological weight maps give a pure Hodge subquotient of projective cohomology. No algebraic projector onto an arbitrary Hodge class is needed.

For the variation over S, the same construction applies to the relative fiber products and compact-support image. One may restrict to a nonempty smooth algebraic open where the realizations are local systems; as explained in stage 58, the disjoint puncture sections and fixed local monodromy types give the parabolic variation on the configuration locus. The exact sequences and comparisons of the realizations are the usual functorial comparison theorems for geometric cohomology with and without supports. If a smaller open is used, one should extend by the local-system identification at points where the geometric construction is smooth. These geometric assertions, as well as stage 58's period-to-local-system identification, are proof inputs requiring review, not outcomes of the finite-field tests.

Normalize the weight-four objects by Tate twist (2) when discussing orthogonal groups. The similitude of W is the weight-three cyclotomic power; its primitive exterior-square representation normalized by this similitude is a representation into SO5, not merely O5. This follows either from the explicit B2/C2 identification of stage 54 or from the identity det(Lambda^2 A)=(det A)^3 for a rank-four symplectic similitude A, with det A equal to the square of its multiplier. The removed line has multiplier equal to that of W, and the five-dimensional normalized determinant is therefore one.

## 2. Finite-field trace calculation on the parabolic model

For p>3 and the good configurations over F_q, q a power of p, the elliptic families have multiplicative nodal degenerations at their two q-parameter values 0,1 and finite local monodromy at infinity. Here the symbol q used for a field size is independent of the elliptic parameter q1 or q2. The latter local orders are 6 and 3, prime to p. The reduction of the tame local models gives the same local fixed spaces as in stage 58. The smooth elliptic fibers have traces

    a_i(c)=-sum_(u in F_q) chi(P_i(u,c)),

where chi is the quadratic character with chi(0)=0. These formulas follow by counting the two possible square roots and the unique point at infinity. At v=1,r the tensor sheaf has no inertia invariants. At v=0,infinity its inertia invariants have rank two.

For a nodal elliptic curve the unipotent inertia-invariant line has Frobenius sign +1 or -1 according as the tangents at the node split or not. For E1 at parameter 0 and 1 the cubics factor as (u-1)^2(u+2), (u+1)^2(u-2), giving signs chi(3), chi(-3). For E2 at 0 and 1 the factorizations are u^2(u+1/4) and (9u+1)^2(36u+1)/2916, giving signs +1 and chi(-1/12). The two unipotent blocks in the tensor at 0 or infinity have a two-dimensional common inertia kernel. Its Frobenius eigenvalues are the product of the split signs times 1 and q. Indeed choose bases of each rank-two representation with invariant eigenline of eigenvalue sign and quotient eigenvalue q*sign. The kernel consists of the product of the invariant vectors and a linear combination of the two mixed tensors, so its two graded eigenvalues are as asserted (extensions do not affect traces).

The parabolic trace formula is therefore

    Tr(Frob_q|W) =
       -sum_(v != 0,1,r,infty) a1(v/(v-1))*a2(r/(r-v))
       -(q+1)*(chi(3)*chi(-1/12)+chi(-3)).

The minus sign follows from the trace formula for j_*L, since H^0 and H^2 vanish: at v=1 there is no invariant vector, and duality gives the same for H^2. The formula computes the parabolic cohomology of the reduced elliptic model; identifying it with the good-reduction arithmetic realization uses tame base change. The independently obtained comparison of arithmetic local systems below does not depend on assuming that equality from these point counts.

With T1=Tr(F_p|W), T2=Tr(F_p^2|W), the symplectic weight-three characteristic polynomial is

    s^4-T1*s^3+[(T1^2-T2)/2]*s^2-p^3*T1*s+p^6.

The program computes the characteristic polynomial of its six-dimensional wedge by 2x2 minors of the companion matrix, divides by the Tate factor (s-p^3), and twists by one to return the weight-four primitive polynomial. This avoids extracting approximate roots.

The exact results at the split special reductions are:

| z | p | r mod p | T1 | T2 | wedge comparison |
|---|---:|---:|---:|---:|---|
| 125/27 | 13 | 2,7 | -36 | -5152 | exact equality |
| 1331/8 | 31 | 14 | 243 | -67927 | exact equality |
| 1331/8 | 31 | 20 | -243 | -67927 | exact equality |
| 125/27 | 31 | 14 | 243 | -67927 | exact equality |
| 125/27 | 31 | 20 | -243 | -67927 | exact equality |

The p=31 reductions of the two z values coincide, so those rows are not independent reductions. At p=13 the two sheets give the same spin polynomial. At p=31 the sheets differ in the sign of the spin trace but not in the wedge polynomial. The common p=31 weight-three polynomials are

    s^4 -/+ 243*s^3 + 63488*s^2 -/+ 7239213*s + 887503681,

with corresponding signs on the two odd coefficients. At p=13 the polynomial is s^4+36*s^3+3224*s^2+79092*s+4826809. The full wedge polynomials match the stage-34 independently counted witnesses, not only their traces.

The direct field-table implementation supports prime and quadratic fields of order at most 2500; it uses exact integer field operations and quadratic characters. Tests also independently enumerate the affine points of every smooth elliptic fiber over the indicated prime fields, verify the nodal signs, and test the wedge construction against a polynomial with known roots.

## 3. Independent rational anchor and orientation

Use the rational point r=2 of S, hence z=-1/8. The original rational z-model is the smooth sextic

    -8*x0^6 + x1^6+...+x5^6 = 6 product xi.

It has good reduction at all p>3: the coefficients are units, the characteristic does not divide 6, and z differs from 1 modulo p. This follows from the same smoothness criterion as the original pencil after adjoining a sixth root. The full diagonal group has order 1296, prime to p. Over an algebraic closure its invariant projective quotient has equation

    sum Yi=6 Z,    product Yi=z^(-1) Z^6,

where Yi are the six coefficient-scaled sixth powers and Z is the coordinate product. The quotient is defined over the prime field even at p not congruent to 1 mod 6. The tame finite quotient after geometric base change identifies its rational l-adic cohomology with invariant cohomology, and the identification is Frobenius-equivariant. Thus subtracting 1+q+q^2+q^3+q^4 from the quotient point count gives the rank-five invariant primitive trace. The argument is the same geometric quotient and transfer argument as stage 34, with no assumption that all roots of unity are rational over the finite field.

For an independent direct count, group ordered triples of nonzero elements by their sum and product to get a table H(u,s). On Z=1 the point count is

    sum_(u != 0,s) H(u,s) H(z^(-1)/u,6-s).

On Z=0 the projective boundary with k nonzero Yi contributes

    binomial(6,k)*[(q-1)^k+(q-1)*(-1)^k]/[q(q-1)]

for k=1,...,5. The program enumerates triples without using the earlier twisted Fourier counts. A test independently enumerates every projective quotient point over F5, including the boundary.

At r=2 we obtain:

| p | Dwork trace | Dwork square trace | spin trace | spin square trace |
|---:|---:|---:|---:|---:|
| 5 | 11 | 481 | -12 | -216 |
| 7 | -5 | 1187 | -15 | -391 |
| 11 | -95 | 2645 | 24 | 4 |
| 13 | 79 | 56369 | -36 | -5152 |
| 17 | 179 | 192079 | -57 | -12663 |

The two Dwork traces in every row agree with those deduced from the primitive wedge of the spin polynomial, without using any old stage-34 value as input for these controls.

We now determine the orientation character using only the Dwork quotient, independently of the elliptic trace comparison. Write n=p^2 and let epsilon be the determinant of normalized Frobenius. The unnormalized rank-five polynomial has a factor (s-epsilon*n) and its remaining quartic is

    s^4+a*s^3+b*s^2+a*n^2*s+n^4,
    a=epsilon*n-T1,
    b=(T1^2-T2)/2+epsilon*n*a.

Purity forces the two roots of w^2+a*w+b-2*n^2 to lie in [-2n,2n]. The exact discriminant, vertex and endpoint inequalities from stage 34 admit only epsilon=+1 at p=13,17 for the new rational anchor. At p=7 both candidates survive. For this prime a third independent trace over F_(7^3)=F_7[w]/(w^3-2) is computed; 2 is not a cube modulo 7. The result is T3=-94247. Newton's identities give elementary coefficients

    e2=(T1^2-T2)/2=-581,
    e3=(T3-T1*T2+e2*T1)/3=-28469.

Reciprocity of the normalized orthogonal polynomial in odd dimension gives e3=epsilon*n*e2. Thus epsilon=+1 also at p=7. All three signs are determined using Dwork counts alone.

The normalized determinant of V is a quadratic character of the arithmetic fundamental group of S. Its geometric restriction is trivial: in x=1/z the two local determinant signs at x=1,infinity are -1, and at x=0 the local monodromy is unipotent. The double cover is branched exactly at 1 and infinity before deleting the punctures, so it kills this geometric character. This uses the prior hypergeometric local-system comparison (stage 54). The exact fundamental-group sequence thus makes the character the pullback of a quadratic character of G_Q. The rational point r=2 gives a section and determines it uniquely from its restriction there.

For each l, the determinant of normalized Dwork cohomology at the anchor is unramified at every p>3 with p!=l by smooth proper base change and the Galois-stable primitive invariant projector. These determinant characters are independent of l: at every common good p their values are the determinants of the same rational Frobenius characteristic polynomial (the quotient counts over all finite extensions give the power traces, and Newton's identities recover it), and Chebotarev gives equality of the finite characters. In particular the common character is unramified also at each p>3 by choosing l different from p. Thus its rational quadratic squareclass is one of

    -6,-3,-2,-1,1,2,3,6.

The signs +1 at 13 and 17 leave just -1 and 1. The sign +1 at 7 leaves only 1. The program checks these Legendre-symbol conditions exactly. Hence the determinant is trivial on S, for every l. This finite argument does not require the arithmetic comparison with W, an assumption of W good reduction, or knowledge of the Mumford-Tate group of the anchor.

## 4. Arithmetic comparison by a one-dimensional Hom space

Assume the stage-58 geometric comparison, namely the complex local-system isomorphism between P and V on S_C. As explained there, rational linear equations for intertwiners descend it to a one-dimensional rational Hom space; its nonzero elements are isomorphisms. The theorem of the fixed part for the weight-zero polarizable variation Hom(P,V) makes them Hodge morphisms. This is a geometric and Hodge-theoretic proof input, not a result of the finite-field counts.

Choose one nonzero rational global flat intertwiner T. Compatibility of the Betti and geometric l-adic local systems of these geometric objects identifies

    Hom_(pi1(S_Qbar))(P_l,V_l) = Q_l * T_l

for each l, using a chosen complex base embedding. For instance, for finite-dimensional Q_l representations of the geometric etale fundamental group, the dense topological fundamental group suffices to compute the invariant subspace; the Betti-to-etale comparison respects the cohomology and image construction of section 1. Full geometric monodromy and Schur's lemma give the dimension one assertion.

This line is stable under the arithmetic fundamental group since its geometric subgroup is normal. The induced action is a scalar character c_l. Normalize the two weight-four objects to weight zero so that their forms are invariant. Let T^dagger be the adjoint of T for the nondegenerate forms. Since T is an isomorphism, T^dagger*T is invertible, and by irreducibility it is a scalar multiple of the identity. Its scalar is rational and nonzero. Therefore the pairing tr(T^dagger*T) on the Hom line is nonzero and preserved in every realization. The arithmetic character satisfies c_l^2=1. Equivalently any arithmetic action on an isomorphism in a one-dimensional orthogonal Hom line can only change its sign.

The normalized P_l has determinant one by the symplectic exterior-square construction. The normalized V_l has determinant one on S by section 3. Taking determinants in g*T_l=c_l(g)*T_l, with the natural conjugation action on Hom, gives c_l(g)^5=1. Together with c_l^2=1 this implies c_l=1. Hence T_l is an isomorphism of arithmetic local systems over S, for every l, not merely over the geometric base and not merely up to an unspecified quadratic twist. This conclusion is conditional on the stage-58 local-system comparison and geometric realizations; finite Frobenius checks alone would not prove it.

In particular it specializes at each of the two reciprocal r values for z=1331/8 and 125/27, defined over their respective quadratic parameter fields. This is an arithmetic comparison of representations; it is not an algebraic correspondence.

## 5. de Rham descent of the global comparison tensor

There is also a separate conjugation statement for the global intertwiner. We record it because it distinguishes the ordinary special-fiber Hodge vector from the global comparison itself.

The regular algebraic Gauss-Manin connections of the geometric subquotients in section 1 are defined over Q on a suitable smooth algebraic open of S. Their Hom connection is regular singular as well. Deligne's regular singular comparison identifies its algebraic horizontal sections after extending to C with the topological flat sections of the complex Hom system. One can shrink to an affine open over Q, so base change for the kernel of the algebraic connection follows from the flatness of field extension (or use algebraic de Rham H^0 base change). Hence the one-dimensional space of algebraic horizontal sections has a generator T0 defined over Q.

On this line the form B(A,B)=tr(A^dagger B) is algebraic, horizontal and compatible with the rational Betti pairing, with the same Tate normalization on both objects. In particular B(T0,T0) is a nonzero constant in Q, and B(T,T) is a nonzero rational number in the Betti realization. Write the de Rham image of the chosen rational flat T as c*T0, with c in C. Compatibility of pairings yields

    c^2=B(T,T)/B(T0,T0) in Q^*.

Thus the de Rham section is defined over a field of degree at most two. Under every automorphism of C it is sent to itself or its negative, as a section on the conjugate base (the underlying model and T0 are over Q). The corresponding rational Betti section at every complex fiber is Hodge by the fixed-part argument. Hence this is an absolute-Hodge statement for the **de Rham/Betti conjugates of the global comparison**. It does not concern a new endomorphism that appears only on a special fiber.

To be precise about the adelic issue, the sign character of c in de Rham has not been computed. Although section 4 gives l-adic invariance of T_l, we do not claim that the signs of the de Rham and l-adic realizations agree under all field conjugations for T itself. Over a finite field extension both are defined/invariant, but that is not by itself a proof of the stronger simultaneous comparison under all embeddings. The tensor T tensor T is sign-independent: it has a rational de Rham section, conjugates to the same global section, and has invariant l-adic realizations. Under the geometric-realization and VHS comparison hypotheses, this gives a compatible absolute Hodge comparison tensor in the tensor-square Hom, as well as an analogous sign-independent conjugation identification of endomorphism systems. It does not construct an algebraic or Andre motivated correspondence. No assertion that arbitrary absolute Hodge tensors are motivated is used.

References for the background: P. Deligne, Equations differentielles a points singuliers reguliers (1970), II.6.2; F. Charles and C. Schnell, Notes on absolute Hodge classes, https://www.math.ens.psl.eu/~charles/AH.pdf (de Rham comparison, global invariant cycles, and Principle B); the standard functorial Betti-etale comparison and arithmetic fundamental group exact sequence; and stage 58's parabolic purity and fixed-part references. The scalar norm descent here is a direct argument in this special one-dimensional Hom situation, not an invocation of a theorem proving general absoluteness.

## 6. Consequence for the spin arithmetic group, and the remaining gap

By stages 37–40 the connected l-adic group of the special normalized Dwork V at l=53 is full SO5 (subject to the earlier arithmetic-group proof). Through section 4 the same holds for the normalized primitive wedge of W on either reciprocal r sheet. Restricting to the quadratic parameter field does not change a connected Zariski closure.

Let G be the connected l-adic Galois group of W, inside GSp4 by its polarization. Its image in the primitive normalized wedge representation is SO5, and the map Sp4 -> SO5 is the central isogeny. The commutator Lie algebra of G lies in sp4 and maps onto so5; since these Lie algebras have the same dimension ten and the map is an isomorphism, it contains all of sp4. Thus G contains Sp4. The similitude character is the cyclotomic character to the third power up to the convention for geometric Frobenius; its image is infinite over a number field, so the connected multiplier image is G_m. Consequently G=GSp4. This conclusion uses the comparison and prior SO5 result, not a claim that matching finitely many traces establishes the connected group.

Every endomorphism of W_l fixed by an open subgroup of the arithmetic Galois group must commute with its connected Zariski closure. The standard representation of Sp4 is absolutely irreducible, with scalar commutant. Hence every such endomorphism is scalar. In particular there can be no nontrivial motivated self-adjoint splitting or real quadratic action whose endomorphisms have potentially invariant l-adic realizations. Ordinary rational Hodge endomorphisms at the special fibers are still not proved to have that property. The special Betti Mumford-Tate group is not determined by the geometric local-system comparison or the arithmetic group.

The new arithmetic comparison strengthens the relation between the two geometric models. It is not a proof of the last rational Hodge line's absence. The conditional primitive algebraic ranks 1200,1290 and Hodge rank ranges 1200..1201,1290..1291 remain unchanged. The general Hodge conjecture is not proved.

## Reproduce

    python3 spin_arithmetic.py
    python3 spin_orientation.py
    python3 -m unittest discover -s tests -p test_spin_arithmetic.py -v
    python3 -m unittest discover -s tests -p test_spin_orientation.py -v

The finite tests certify the field operations, independent point counts, wedge polynomials, nodal signs and determinant character census. The geometric and arithmetic comparison proofs, the standard comparison theorems, and previous monodromy and rank results still require independent mathematical review.
