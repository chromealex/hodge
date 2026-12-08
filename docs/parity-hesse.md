# Stages 49–50 — a degree-four Hesse quotient and a Chow-theoretic support criterion

## Scope and main results

The previous Hesse route used a degree-108 torus quotient and required equal entries in three pairs of a residue character. Instead quotient by simultaneous sign changes within pairs, using the ordinary ratios within the pairs as base coordinates. The degree is only four, and the weaker character condition covers 1250 of the 1296 Dwork blocks, including all 750 pure blocks of total dimension 1170.

Together with the old triple-K3 route for two remaining mixed orbits (45 blocks), the method covers every nontrivial restricted character: 1295 blocks of cohomological dimension 2600 and middle Hodge capacity 1750. Only the trivial character block of dimension five and middle capacity one is omitted. This is a simplification of the previous candidate proof, not an increase of previously claimed algebraic rank. The combined conclusion still uses the relative divisor argument for the triple-K3 route.

The new Hesse route is valid for every smooth member of a 48-coefficient family with 36 independent first-order Fermat deformation directions. For this route there is a direct good-base proof for all smooth members; no specialization argument is necessary. Moreover, a rational equivalence of relative translation graphs with the diagonal yields a Chow-theoretic support decomposition of the joint projector on the product of the original fourfold with itself. We prove a corresponding abstract algebraicity criterion for a generically finite map to a genus-one fibration, without requiring global automorphisms of its source.

All mathematical arguments remain subject to independent review. The computations verify finite character data, polynomial identities and group operations, not the general geometric and Chow-theoretic implications. No assertion about novelty, unrestricted rationality of the final Hodge line, or the general Hodge conjecture is made.

## 1. The degree-four isogeny

Write zeta for a primitive sixth root, omega=zeta^2, and use the six coordinates in three ordered pairs. Define the product-one diagonal group generators by exponents modulo six:

    h1=(3,3,0,0,0,0), h2=(0,0,3,3,0,0),
    g=(1,1,-1,-1,0,0).

Let H=<h1,h2> and K=<H,g> as effective projective groups. H has order four and K has order twelve. The simultaneous sign change in the last pair is the same projective action as h1*h2. The residual action of g modulo H has order three.

On the projective coordinate torus take

    r=x0/x1, s=x2/x3, h=x4/x5,
    [u:v:w]=[x1^2:x3^2:x5^2].

In the chart x5=1 the exponent matrix of the five target torus coordinates is

    [[1,-1,0,0,0],
     [0,0,1,-1,0],
     [0,0,0,0,1],
     [0,2,0,0,0],
     [0,0,0,2,0]].

Its determinant has absolute value four. Its kernel is exactly H, also checked directly among sixth-root phases. Equivalently, on the coordinate torus after choosing the last coordinate as one, x1 and x3 can independently be recovered up to sign and the three ratios determine the remaining coordinates. This is a finite etale torus isogeny over C, and restricting to any pulled-back hypersurface gives the finite etale quotient by H.

The residual g-action fixes all three ratios and acts by

    tau:[u:v:w] -> [omega*u:omega^(-1)*v:w].

Thus the earlier Hesse translation is obtained without the extra cube roots used in the degree-108 map.

## 2. A 48-coefficient family, with direct smoothness argument

The entire degree-six polynomial space invariant under K consists of

    F = A1(x0,x1) + A2(x2,x3) + A3(x4,x5)
        + D(x0,x1; x2,x3; x4,x5),

where the A_i are binary sextics and D is of multidegree (2,2,2) in the three pairs.

Indeed invariance under the sign changes forces each pair total to be even, and g requires that the first two pair totals be equal modulo six. With total degree six the only possibilities are (6,0,0), (0,6,0), (0,0,6) and (2,2,2). There are 3*7+3^3=48 coefficient monomials. At Fermat the Jacobian ring kills precisely the monomials with some exponent >=5. In the three binary sextics there are 3*3=9 surviving monomials, and all 27 multiquadratics survive. This gives 36 independent Fermat tangent directions. These are counts of first-order deformation directions, not an assertion of a global moduli parameterization.

Put A=A1(r,1), B=A2(s,1), C=A3(h,1), and E=D(r,1;s,1;h,1). The quotient equation over the ratio torus is

    A*u^3 + B*v^3 + C*w^3 + E*u*v*w=0.

The finite code checks every monomial both by the exponent matrix and by independent direct substitution. The letters D and E distinguish the original multiquadratic and its dehomogenized coefficient; the program calls the latter D in the flex calculation.

Suppose the original sextic X is smooth. Then none of A1,A2,A3 is identically zero: otherwise the entire corresponding projective coordinate-pair line lies on X and every first derivative of F vanishes there (the multiquadratic has degree two in each other pair). Hence ABC is nonzero on a nonempty open of the ratio torus.

For coefficients with ABC!=0 a plane cubic of the displayed form is smooth precisely when

    E^3+27ABC != 0.

For a singular point with a vanishing coordinate the other two partials force all coordinates to vanish, a contradiction. At a singular point on the torus the three equations, multiplied by u,v,w respectively, give

    3Au^3=3Bv^3=3Cw^3=-Euvw.

Their product gives E^3=-27ABC. Conversely that equality with ABC nonzero implies E!=0; setting w=1, take u^3=C/A and v^3=C/B and choose their cube-root factors so that uv=-3C/E. This produces a singular torus point. Euler's identity also ensures the point is on the cubic.

The discriminant expression cannot vanish identically on the ratio torus for a smooth X. Indeed the coordinate-torus part of X is smooth, and the finite etale quotient above shows that the total coordinate-torus part of the cubic family is smooth. Over the open where ABC!=0 the map to the ratio torus is dominant: each plane cubic has a curve component meeting the coordinate torus, since no coordinate divides its equation. Generic smoothness in characteristic zero then gives a nonempty base open with smooth torus fibers. If E^3+27ABC vanished identically, every such fiber would have a torus singularity by the previous calculation, a contradiction. This proves nonemptiness of the explicitly described good base for every smooth X in this family, without specialization from Fermat.

Let B0 be the open of the ratio torus where ABC(E^3+27ABC)!=0. The whole projective cubic family Y->B0 is smooth proper of relative dimension one. Each smooth plane cubic is a geometrically connected genus-one curve. Write V for its relative coordinate-torus part and U for the inverse image in X. Then U->V is finite etale of degree four and V is the H-quotient of U.

The open U is exactly the complement in X of the following closed hypersurface support:

    Z = { (product_i xi) A1 A2 A3 (D^3+27 A1 A2 A3) = 0 }.

Indeed on the projective coordinate torus the polynomial A_i equals the corresponding sixth power of the second coordinate times its base coefficient, and D^3 equals the product of these three sixth powers times E^3. All factors are homogeneous; the last factor has degree 18. The preceding good-base argument ensures that this is a proper closed subset of X.

For the Dwork polynomial A=r^6+1, B=s^6+1, C=h^6+1 and E=-6t*r*s*h. The normalized base discriminant is

    (E^3+27ABC)/27 = (1+r^6)(1+s^6)(1+h^6)-8t^3*r^3*s^3*h^3.

Its constant term is one, an additional direct check for all t. On the original variety the last factor of the support may be taken to be

    (x0^6+x1^6)(x2^6+x3^6)(x4^6+x5^6)
       -8t^3*(product_i xi)^3.

The support also includes the coordinate hyperplanes and the vanishing binary sextics. This assertion concerns the support of classes or of correspondences; the degree-18 hypersurface section is not itself a codimension-two cycle.

## 3. Cohomological coniveau

The residual tau action on Y is fiberwise fixed-point-free, since its three projective eigenlines are coordinate vertices, and none lies on the cubic when ABC!=0. A fixed-point-free automorphism of a genus-one curve over C is a translation: after choosing an origin, if its linear part differed from the identity, the difference would be a nonzero isogeny and give a fixed point. Therefore tau acts trivially on every fiber cohomology group.

The rational idempotent E_tau=1-(1/3)(1+tau+tau^2) acts as zero on all entries of the Leray spectral sequence of Y->B0. Since the spectral sequence and its finite filtration are equivariant, its image on H^4(Y,Q) is zero (alternatively take the exact direct summand spectral sequence for this idempotent). No degeneration or section is needed.

For the original X let Pi=avg(H)-avg(K). This is an algebraic correspondence, rational and self-transpose, and is an idempotent because H is normal in K and the latter contains H. For any alpha in Pi H^4(X,Q), its restriction to U descends under the finite etale quotient to beta in W_4 H^4(V,Q), in the E_tau summand. Transfer identifies invariants and respects mixed Hodge structures. The lowest-weight restriction identity from the previous coniveau proof gives a lift from W_4 H^4(Y,Q); projecting the lift by E_tau yields zero. Hence beta=0 and alpha restricts to zero on U. This proves geometric coniveau at least one for the entire projector summand, with the explicit support Z just described.

A rational Hodge class of degree four on a smooth projective fourfold supported on a divisor is algebraic: the kernel of restriction to its complement is the sum of Gysin images from H^2 of smooth projective resolutions of the divisor components. Semisimplicity of polarizable rational Hodge structures allows a rational Hodge lift in degree two, and the Lefschetz (1,1) theorem realizes that lift by divisors. See the support lemma in Voisin, The Hodge conjecture, Theorem 3 and Lemma 6, https://webusers.imj-prg.fr/~claire.voisin/Articlesweb/voisinhodge.pdf . Thus every rational Hodge class in the image of Pi is algebraic.

## 4. A stronger Chow identity using flex tangents

For this particular family, the translation correspondence can also be handled by an explicit rational equivalence rather than mixed Hodge theory.

Take the degree-three finite etale base cover B1->B0 obtained by adjoining gamma with

    gamma^3=-A/B.

Since A and B are units, gamma is a unit and the derivative of the defining monic polynomial is a unit. The cover need not be connected; finite flat push-pull has degree three on the entire cover. Write Y1 for the pulled-back family. The section O=[1:gamma:0] makes Y1 an elliptic scheme. The translated sections O_j=tau^j(O) have the same form [1:omega^j*gamma:0]. The action is translation by O_1 relative to O, as follows fiberwise from the fixed-point-free argument, and thus also on the relative group scheme.

The tangent line at O is

    L_0 = 3A*u + 3B*gamma^2*v + E*gamma*w = 0.

On that line v=gamma*u-E*w/(3B*gamma). Substitution into the cubic gives the exact identity

    F|_(L_0=0) = (C+E^3/(27AB))*w^3.

The coefficient on the right is a unit on B1, so the intersection with the cubic is exactly the section O with multiplicity three. The same holds for the tangent form L_j at O_j by replacing gamma by omega^j*gamma. These forms are global sections of the same relative O(1); neither vanishes identically on any fiber. Their divisors have no vertical component, and the displayed substitution verifies their horizontal multiplicities. In particular

    div(L_j/L_0) = 3[O_j] - 3[O]

on Y1. This is a relative identity, not merely a rational equivalence checked on each complex fiber separately.

The relative difference morphism d:Y1 x_(B1) Y1 -> Y1, (a,b)->b-a, is smooth. The inverse images of O_j and O are the graph of tau^j and the diagonal, respectively. Pulling back the principal divisor identity gives

    3([Gamma_(tau^j)]-[Delta])=0
        in CH^1(Y1 x_(B1) Y1).

Pushing down the degree-three finite etale cover of relative products, and using push-pull, gives

    9([Gamma_(tau^j)]-[Delta])=0
        in CH^1(Y x_(B0) Y).

In particular the classes are equal with rational coefficients on this entire good base. The integer 9 is only an annihilator, not a claim about exact torsion order. The proof does not need to shrink the good base further.

The same equality holds on V x_(B0) V by restriction and hence on V x V by proper pushforward along the closed immersion of the relative product (the base is separated). The relative graph has dimension four, so after the pushforward its class has codimension four. Now pull back along the finite etale map U x U -> V x V. The preimage of the diagonal is the disjoint union of graphs of h in H; that of Gamma_(tau^j) is the union of graphs of h*g^j. All multiplicities are one because the map is etale. Dividing by four and averaging over the three powers of tau proves

    Pi|_(U x U)=0 in CH^4(U x U)_Q.

The group-algebra expression of Pi is a sum of 12 graphs, with coefficients 1/6 on the four elements of H and -1/12 on the remaining eight elements of K. We use the graph action convention up to transposition, which does not affect the averaging projector. The finite code checks exact idempotence and self-transposition by rational convolution.

Chow localization now gives a decomposition of Pi on X x X represented by rational cycles supported on (Z x X) union (X x Z), with Z the explicit closed support above. This is a statement of rational equivalence of correspondences, stronger than equality of their cohomology classes on U x U. It does NOT assert that Pi is rationally equivalent to zero on the whole projective product, nor does it determine explicit equations for every desired surface cycle.

There is also a direct algebraicity proof from this decomposition, which is independent of the Leray/lowest-weight argument in section 3. In general suppose X is a smooth projective fourfold and a correspondence C in CH^4(X x X)_Q restricts to zero on U x U for some dense open U. By localization represent it as a sum of cycles supported on D x X and X x D for a divisor D containing X minus U. Resolve each component of D into smooth projective threefolds T. A cycle supported on D x X or X x D lifts with rational coefficients to T x X or X x T: take, over the generic point of each irreducible support component, a closed point of its nonempty inverse image, close it up and divide by the resulting finite degree. Proper pushforward then recovers that component.

For a source-supported cycle the induced action on a rational degree-four Hodge class factors through its restriction to H^4(T,Q); the codimension-three lifted correspondence T x X -> X acts on degree four without a shift. Every rational degree-four Hodge class on a smooth projective threefold T is algebraic by hard Lefschetz H^2(T)->H^4(T) and the Lefschetz (1,1) theorem. For a target-supported cycle the lifted correspondence X x T acts into H^2(T,Q) (degree-four codimension-four classes act by integration over X, with the lifted cycle of codimension three); the final Gysin pushforward shifts by two. The intermediate Hodge class is of type (1,1), hence algebraic by the same theorem. All the correspondences involved are algebraic and preserve the appropriate Hodge types and cycle-class maps.

Thus C sends rational degree-four Hodge classes to algebraic classes. In particular this holds on the image of Pi, since a projector fixes every class in its image. This argument also applies if a Hodge class lies in a sum of images of such algebraic Hodge endomorphisms: pure polarizable rational Hodge structures are semisimple, so a rational Hodge vector in the sum admits rational Hodge lifts under the sum map.

## 5. General criterion without a global diagonal group on the source

The essential input to section 4 is the following. Let X be any smooth projective complex fourfold with a dense open U admitting a finite etale morphism pi:U->V of degree d, where V is a dense open of a smooth projective relative genus-one curve Y->B over a smooth irreducible three-dimensional base. Here 'projective relative' means projective over B; Y need not be proper over C. Suppose Y has a nonidentity fiberwise torsion translation tau of finite order m. For this statement the translation may be defined as a torsion point of the relative Jacobian acting on the genus-one torsor, without a chosen section. Require that V be tau-stable; one may shrink to the intersection of its finite translates when it is not.

Over the function field C(B), choose a finite extension over which the generic genus-one curve has a point. It becomes an elliptic curve over that extension; tau is a translation by a torsion point. The divisor consisting of that point minus the origin has torsion class in Pic^0. Pullback by the difference map shows that the graph of tau and the diagonal are equal in the rational Chow group of the generic relative product after extension. Finite flat push-pull descends this equality to C(B). By spreading a finite rational equivalence, or the direct-limit description of Chow groups on generic fibers, it extends to the relative product after restricting to a nonempty base open. The same holds for all the finitely many powers of tau. In the Hesse case section 4 gives a stronger explicit version without this shrink.

Restrict V and U accordingly. On U x U the cycle

    (1/d) (pi x pi)^* (Delta_V - (1/m) sum_j Gamma_(tau^j|V))

is zero in CH^4(U x U)_Q. Take the closure of this linear combination of graphs and finite relations in X x X, as a codimension-four rational correspondence C. It restricts to zero in the rational Chow group and so, by the previous section, C sends every rational Hodge class of degree four to an algebraic class. No global finite automorphism group on X was used. This is a sufficient criterion for classes in the relevant image, not an assertion that C is automatically a projector or that its image equals all Hodge classes. The applicability to a genuinely nonsymmetric fourfold depends on constructing such a finite map and identifying its cohomological image. Our explicit Hesse application uses symmetries.

In fact the boundary-supported correspondence criterion by itself makes no assumption about the origin of the correspondence. The usefulness of a relative torsion translation is that it supplies an explicit relation on a large open from which the boundary support follows.

Standard ingredients in this section and section 4 include rational equivalence of divisors, flat pullback and proper pushforward on Chow groups, finite locally free push-pull (Stacks Project, Lemma 42.15.2, https://stacks.math.columbia.edu/tag/02RH), and the Chow localization sequence (https://stacks.math.columbia.edu/tag/0EQ5, Lemma 82.15.2). See also Voisin's decomposition-of-diagonal methods. These are standard methods applied to this family; no priority claim for the abstract observation is made.

## 6. Character coverage: all noninvariant blocks with two routes

The restricted product-one diagonal character a has entries in {1,...,5}, total sum divisible by six, and is taken modulo common shifts as in the previous census. On the new Hesse projector its eligibility is

    a0+a1 and a2+a3 even (hence a4+a5 even),
    (a0+a1)-(a2+a3) != 0 mod 6.

These conditions express triviality on H and nontriviality on g. After permuting coordinates, this is equivalent to being able to partition the entries into three equal-parity pairs whose pair sums are not all the same modulo six. There are exactly 15 unordered pairings of six indices, which provides an independent exhaustive check without relying on orbit representatives.

For a fixed pairing and fixed g the projector has Hodge vector (0,90,300,90,0), total dimension 480 and 216 restricted blocks on the Dwork pencil. For every smooth member of the 48-coefficient symmetry family the Hodge vector is the same by constancy of the ranks of the rational group idempotent on Hodge bundles and connectedness of the smooth open of the coefficient space. These are complex Hodge dimensions, not necessarily rational Hodge ranks.

On Dwork all permutations act fiberwise, so we can take the finite sum of permuted projector summands. The census gives:

| Route | Blocks | Cohomological dimension | Middle capacity |
|---|---:|---:|---:|
| Parity Hesse, all permutations | 1250 | 2450 | 1690 |
| Of which pure | 750 | 1170 | 1170 |
| Additional old triple-K3 | 45 | 150 | 60 |
| Union (disjoint counts) | 1295 | 2600 | 1750 |
| Omitted invariant block | 1 | 5 | 1 |

The only orbits not reached by the new Hesse quotient are

    (1,1,1,1,1,1): 1 block, dimension 5, middle capacity 1;
    (1,1,1,1,4,4): 15 blocks, dimension 4 each, middle capacity 30;
    (1,2,2,2,2,3): 30 blocks, dimension 3 each, middle capacity 30.

Both noninvariant omissions have three equal entries with two unequal remaining entries, and are covered by the triple-K3 route of stage 32. The earlier unaddressed pure orbit (1,2,3,3,4,5), 360 blocks, now has an independent Hesse witness: pair the entries (1,3),(2,4),(3,5) with sums 4,6,8. This route covers all 1170 pure directions and all but 60 of the 580 noninvariant mixed middle directions. The additional triple-K3 route covers those 60.

The finite sum of the rational projector images contains the complexification of every nontrivial restricted character eigenspace; rationality of the sum follows from the rational projectors, not from individual complex characters being rational. Combining the support argument for the triple-K3 route with the new Hesse argument, every rational Hodge class in the nontrivial sum is algebraic, subject to the geometric proofs and their review. The Hesse part no longer depends on the earlier explicit pure-cycle families or the K3 relative-divisor argument. The remaining two mixed orbits still depend on that K3 proof. The result is a simplification and independent route, not a new exact total rank on the two special fibers.

The invariant block is trivial on all these groups, so neither the original nor new projector sees it. The earlier arithmetic obstruction, finite-height period tests, conditional ranks, and open rationality question are unchanged. In particular the coverage of 1295 of 1296 blocks is not a percentage of progress toward the general Hodge conjecture.

## 7. Reproduction

    python3 parity_hesse.py
    python3 -m unittest discover -s tests -p test_parity_hesse.py -v

The six tests include the exact isogeny kernel, projector convolution and all character tests; direct substitution of all 48 invariant monomials and independent family enumeration; exhaustive 15-pairing checks on every character; singular and nonsingular cubic controls by exact Groebner bases in the three projective charts; the symbolic flex-tangent identity and numerical-exact specializations; and exact union coverage and the omitted invariant block. The test suite verifies finite identities. Independent mathematical review of the coniveau, Chow and correspondence proofs, and of the earlier triple-K3 argument, is still needed. The last rational Hodge line is not decided.
