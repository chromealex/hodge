# HODGE — stages 97–98: focused dependency audit and independent arithmetic replay

Base: 207aae56ef129b89680652558d11bc608252c708.

Scope: review the central noninvariant Chow-support construction (stages 49–52 and 75–76), the invariant arithmetic obstruction (stages 33–40), and the density-one application (stage 96). This is a new review pass, not an external referee report or a complete audit of all 96 historical stages. No solution of the two remaining ordinary rational Hodge ranks is claimed.

## 1. Stage 97: remove the character enumeration from the proof

Work with G = {a in (Z/6)^6 : sum a_i=0}/<(1,1,1,1,1,1)>. Its characters are tuples c with sum c_i=0 modulo 6, up to simultaneous translation. The two families of projectors in stage 76 cover a character whenever either:

- Hesse: some partition into three equal-parity pairs has pair sums not all equal modulo 6;
- K3: some triple has three equal residues and the complementary triple has two residues of opposite parity.

Here is a short proof that they cover every nontrivial character, without enumerating 1296 possibilities.

The number of odd entries is even because the sum is zero mod 6. Thus there are either six entries of the same parity, or a parity class of four and one of two. Suppose the Hesse condition fails. In either case choose any two distinct indices i,j in a parity class of size at least four, choose two other indices k,l in that class, and pair the remaining two indices m,n (which have equal parity). Compare the two allowed partitions (i,k),(j,l),(m,n) and (j,k),(i,l),(m,n). Failure of the Hesse condition implies c_i+c_k=c_m+c_n=c_j+c_k modulo 6, hence c_i=c_j. Therefore every entry in the parity class of size at least four is equal.

If all six have that parity, the tuple is constant, i.e. the trivial character. Otherwise there are four identical residues and two of opposite parity. Choose three of the identical residues as the first triple. The remaining triple contains one of the identical residues and two of opposite parity, so satisfies the K3 condition. This exhausts the possibilities. The trivial character is covered by neither route.

For nested subgroups H<=K of G, the difference of rational averages p=e_H-e_K acts on a character by 1 precisely if it is trivial on H and nontrivial on K, and by 0 otherwise. Fourier inversion now proves

    1-e_G = 1-product_i(1-p_i)

for the coordinate-permuted projectors of the two constructions. This is an identity of the rational group algebra, not merely a character count on the particular cohomology. It replaces the finite enumeration in the logical proof; the old enumeration remains a useful regression check.

## 2. Stage 97: review of the two geometric inputs

We reread docs/parity-hesse.md, docs/chow-k3.md and docs/handoff-stage76.md at the base commit. The following is the dependency chain checked in this pass.

### A. Parity-Hesse route

On the coordinate torus the simultaneous sign quotient of degree four has base ratios r,s,h and fiber coordinates [u:v:w]. The equation is A u^3+B v^3+C w^3+E uvw=0. For the Dwork pencil A=1+r^6, B=1+s^6, C=1+h^6 and E=-6t r s h. The Laurent polynomial ABC+(E^3/27) has constant term one, so the good open ABC(E^3+27ABC)!=0 is nonempty for each complex t. The coordinate-vertex and torus partial-derivative arguments verify smoothness of the plane cubic there.

The residual action tau:[u:v:w]->[omega u:omega^-1 v:w] fixes no point of a smooth fiber, because the only fixed projective points are coordinate vertices, excluded by ABC!=0. A fixed-point-free automorphism of a genus-one curve is a translation, by the isogeny argument after choosing an origin. The etale degree-three cover gamma^3=-A/B provides the origin [1:gamma:0]. Its tangent cuts out exactly three times that section: after substitution v=gamma u-Ew/(3B gamma), the cubic becomes (C+E^3/(27AB))w^3. The latter coefficient is a unit. The same holds at the translated origins; ratio of tangent forms is a rational function with divisor three times the difference. Pullback by the relative difference morphism and finite-flat push-pull show equality of graph and diagonal in rational Chow on the relative product. This is an identity on the relative space, not an inference from fiberwise equality alone. Restriction to the torus open and the closed immersion of the relative product into the absolute product preserve it. Pullback by the finite etale quotient gives the stated vanishing for the difference of subgroup averages on a dense open product. No issue was found in this chain for the Dwork pencil; the larger 48-coefficient family is not independently audited here.

### B. K3 route

The degree-36 triple quotient has the base r=x^6/u^2,s=y^6/u^2,u=xyz in weighted fiber coordinates. Its torus kernel consists exactly of product-one sixth-root phases in x,y,z: fixing u fixes the product, and fixing r,s forces sixth powers of the ratios of original coordinates to equal one. On A=r+s+1/(rs)!=0 and A^3!=27t^6 its completed-square equation is the double plane Q^2=9t^2 a^2 b^2 c^2-A(a^6+b^6+c^6). The derivative criterion gives a smooth branch sextic, hence a smooth projective K3 surface. The involution (-a,-b,c,Q) preserves the two-form da wedge db/Q on c=1 and is not the covering involution. Voisin's theorem applies to each complex K3 fiber: see her publisher abstract and Theorem 0.3 indexed text, DOI 10.4171/DM/383, https://ems.press/journals/dm/articles/8965315 and https://arxiv.org/abs/1204.6684.

The necessary generic-point step is valid in the following form. Descend the fixed complex parameter and the family to a countable algebraically closed subfield k of C. The function field L=k(Y) embeds in C over k because its transcendence degree over k is finite. Under such an embedding the K3 surface over L becomes a complex projective K3 surface and the tautological point is a complex point. Voisin's theorem kills the difference of its two zero-cycles. Rational Chow injectivity under field extension descends the equality to L: spread the finite rational equivalence to a finite-type model of its field of definition, shrink to an open where it holds, choose a closed point of the open, and push back from its finite residue extension after refined fiber pullback. This only uses rational coefficients. Localization then gives equality of the two relative graphs on an open in the first factor, and restriction to an involution-stable dense open in both factors suffices. The closed immersion of the relative product and finite etale pullback have the required codimension shift and multiplicities. This avoids the false inference from pointwise Chow equality to a global graph identity on a projective K3 product. No explicit equation for the additional open is produced.

### C. Combining the projectors and the support argument

Take the intersection of all translates of the finitely many opens. Graphs of automorphisms preserve this common G-stable open, so the group-algebra identity above gives vanishing of the noninvariant projector in CH^4(U x U)_Q. This is a rational equivalence on an open, not necessarily a vanishing in the global Chow group. Localization places the projector on D x X and X x D for some divisor D. To lift a cycle component to a resolved product, choose a closed point over its generic point and divide the closure by its finite degree. This works even for a cycle supported entirely in the singular locus. The lifted source-supported correspondence factors through H^4 of a smooth projective threefold, and the target-supported one through H^2 of a smooth projective threefold. Hard Lefschetz and Lefschetz (1,1) give algebraic representatives of both intermediate rational Hodge classes. This proves algebraicity of all rational degree-four Hodge classes in the noninvariant summand from the reviewed inputs.

The argument covers the noninvariant rational Hodge classes, not all 1750 complex (2,2) directions as rational classes. That dimension is a capacity, not a rank over Q. The persistent 1170-dimensional construction and the precise special-fiber noninvariant ranks rely on other historical calculations and are not independently replayed here. The invariant projector cannot have the same support, since it acts nontrivially on H^(4,0). The audit strengthens confidence in the noninvariant proof by supplying a direct character argument and checking the essential geometry; independent mathematical review is still needed.

## 3. Stage 98: independent finite-field arithmetic audit

Added audit/stage98-reductions.mjs, a dependency-free replay. The projective quotient has coordinates Y_i and Z with sum Y_i=6Z and product Y_i=z^-1 Z^6. The tame quotient calculation identifies its rational l-adic cohomology with the G-invariant cohomology; smoothness of the quotient itself is not needed. On Z=1, split the six nonzero coordinates into ordered triples. For fixed product u and sum s of a triple, choose the last nonzero coordinate c. The first two coordinates are the two roots, counted as ordered pairs, of

    X^2-(s-c)X+u/c=0.

The number of roots equals the number of square roots of (s-c)^2-4u/c in the finite field, since the characteristic is odd; neither root is zero. Summing over c gives the entire triple row. This is different from the earlier direct enumeration of the first two variables for fixed cube-class representatives. Scaling c gives all product rows from three cube classes. The convolution over product and sum then counts the torus. The boundary count uses the closed formula for nonzero k-tuples with zero sum and is evaluated with BigInt. Each integer-valued field operation is small, every nonnegative convolution partial sum is checked to be a safe integer, and the characteristic-polynomial arithmetic is BigInt.

Executed the same audit function in the JavaScript tool runtime (not from a Node checkout). All six traces matched:

| p | z mod p | trace F_p | trace F_p^2 | epsilon | a | b | complement square class |
|---|---|---:|---:|---:|---:|---:|---:|
| 13 | 8 | 79 | 56369 | +1 | 90 | -9854 | 166 |
| 31 | 23 | 1087 | 1456787 | +1 | -126 | -258695 | 193 |
| 43 | 32 | -1653 | 15348437 | -1 | -196 | -5945610 | 282 |

For each row, Newton identities and reciprocal symmetry give two possible determinant signs. Purity reduces to the exact interval test on the roots of w^2+a w+b-2p^4; the replay retained precisely one sign in every case. The normalized quartics were tested against all cyclotomic polynomials of degree at most four (orders 1,2,3,4,5,6,8,10,12), by exact polynomial division. None divides any quartic. Therefore each five-dimensional polynomial has only the displayed simple root of unity. The complement square classes and local unit Legendre symbols were independently recovered, including the different valuations at 193:

| square class | Q_53 unit sign | Q_193 valuation parity | Q_193 unit sign |
|---|---:|---:|---:|
| 166 | +1 | 0 | +1 |
| 193 | -1 | 1 | +1 |
| 282 | +1 | 0 | -1 |

The elementary Pfaffian identity from stage 34 was reread: for an orthogonal four-dimensional complement W with isometry U having no eigenvalue +/-1, B_W(U-U^-1) is skew and invertible, so its determinant is a square. Thus the complement discriminant has square class det(U-I)det(U+I). A potentially Galois-invariant vector must lie in the unique simple root-of-unity line at each witness prime. Its orthogonal complement would have one discriminant over the same auxiliary local field, contrary to the table. The two target z values use p=31,43 and p=13,31 respectively. The same argument applies to the two stated rational congruence families. Cycle-class comparison and spreading to a number field exclude projected algebraic surface classes. This does not exclude a rational Betti Hodge class without a further theorem.

The more ambitious full connected SO5 proof in docs/monodromy-families.md was reread: the rank-two Frobenius torus, transitivity on short roots over Q_53 and the discriminant obstruction to the zero-weight line are logically separate from the Hodge-group comparison. In this pass the trace, polynomial, torsion-root and local-class inputs were recomputed. The quartic modular irreducibility, companion Lie rank and root-bracket calculations were not independently executed; neither the full old suite nor the Chebotarev counts were replayed. The new arithmetic replay suffices for the narrower no-potential-invariant conclusion, given standard comparison and purity, but is not a new independent full SO5 verification.

Run from repository root:

    node audit/stage98-reductions.mjs

This is verification of exact finite arithmetic, not a period-height search or a proof of the Hodge conjecture.

## 4. Density-one audit and corrected scope

The published arXiv abstract of Baldi–Binyamini–Urbanik (https://arxiv.org/abs/2606.08882) and the v1 text mirrored at https://www.researchgate.net/publication/406464440_Algebraic_Hodge_generic_points_are_dense were checked again. Theorem 6.6 in that text indeed gives density one for integer parameters of a K-geometric integral VHS over an open of P^1. A direct arXiv HTML fetch of v2 was inaccessible; this audit has not checked the complete proof or the newest version. The statement remains conditional on that external preprint. The rational z-family is smooth projective on z!=0,1,infinity by the finite etale sixth-root change, so the geometric-VHS hypothesis is appropriate. The Tate-normalized invariant projector is a global Hodge endomorphism. The stage-82 five-derivative argument removes a generic invariant Hodge vector without needing the full arithmetic group or the spin comparison. Therefore the density-one conclusion of stage 96 is an application of an external result, not a pointwise test. The congruence-union density 55/17329 follows immediately from inclusion-exclusion. No particular rational index, including the two original fibers, is certified by density one.

## 5. Status of the proof chain

- Reviewed with direct proof in this stage: all-character coverage, essential two-quotient Chow-support mechanism, its boundary factorization, and the local discriminant implication.
- Recomputed in the independent JS audit: six point-count traces, three unique reciprocal quartics, all their possible extra cyclotomic factors, and the square classes at 53 and 193.
- Still needs separate audit: the entire historical special-fiber Hodge rank census, full connected arithmetic/geometric monodromy finite certificates, candidate spin and motivated comparisons, and the latest external density preprint proof. No previous CI result is asserted.
- Unresolved: existence of a nonzero rational invariant Hodge vector on either specific test fiber. Neither the repeated finite checks nor the generic density result connects that vector to an algebraic cycle or a potentially invariant l-adic class. The arithmetic obstruction makes this gap essential, rather than a matter of computational precision.

The scope of this handoff is a targeted audit, not an independently refereed proof. The general Hodge conjecture remains open. Next substantive work should verify the historical rank computations and the full monodromy certificate, then determine whether any genuinely new pointwise Betti theorem is available. If not, stop adding equivalent criteria as if they were proof progress.
