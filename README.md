# HODGE

An independent experimental mathematics project investigating rational Hodge classes of Fermat fourfolds and the one-parameter sextic Dwork family.

**Research prototype, not a proof of the Hodge conjecture.** We classify flat Hodge directions by exact character arithmetic, then construct algebraic cycles realizing them.

## Current result (stages 1–46)

- 1170 persistent primitive rational Hodge directions in the smooth sextic Dwork pencil.
- Two explicit complete-intersection surface families whose symmetry orbits span 810 of those directions on smooth fibers.
- All remaining 360 directions (type C) isolated at the Fermat fiber by a signed combination of four known Aoki–Shioda surfaces and its symmetry orbit.
- An obstruction to deforming a single original Aoki–Shioda class along the pencil, and to representing the isolated class by a single projective complete-intersection surface at the Fermat point.
- Exact rank-two type-C period equation, radical solutions and an explicit six-sheeted genus-four cover trivializing type-C monodromy.
- The 216-node coordinate-pair hyperplane sections have defect 12; their primitive class images are exhausted by known pair surfaces and do not contribute type C.
- A finite flat degree-48 Fermat cover and Chow-group argument rule out the remaining isolated-vertex coordinate-pair sections. All hyperplanes involving at most two coordinates are excluded as sources of type C on nonzero smooth fibers (using the stage-08 nodal result).
- Three-coordinate hyperplane reduction to binary sextics and a nodal interpolation bound. The symmetric section has 108 nodes and defect 2 at t^6=1331/8; its deficient evaluation characters overlap type C.
- Complete classification of the binary cubic-square ansatz: only t^6=1331/8 or 125/27. Explicit degree-six surfaces and exact good-reduction Jacobian certificates prove a type-C algebraic rank of at least 180 on each of these special smooth fibers.
- Exact characteristic-zero orbit ranks: 180 type-C directions at t^6=1331/8 and all 360 at t^6=125/27, giving a constructed span of all 1170 persistent primitive directions on the latter special fiber. Both original surface classes fail the first-order Hodge condition in the Dwork direction; their type-C projections do not.
- Explicit rational projector onto all 360 type-C directions (936 nonzero group coefficients), with a rank-four rational character-pair target. A conditional one-seed criterion reduces generic algebraicity to one nonzero relative algebraic cycle using irreducible monodromy and coordinate symmetries.
- An explicit degree-432 finite torus quotient for the target pair, birational to an elliptic fibration over a three-dimensional torus. Surfaces whose image in this base is at most one-dimensional cannot contribute to that target pair, using the earlier pair-section exclusion.
- A third explicit relative complete-intersection family of degree 12 over the cubic cover r^3-3t^2r-2=0 realizes type C. Its Fermat symmetry orbit spans all 360 missing directions, and a symbolic rank-two minor independently certifies the rank on every nonzero finite smooth fiber.
- The constructed persistent primitive rank is now 1170/1170, subject to independent review of the cycle-class and earlier census arguments. This is a candidate proof for very general members of this particular sextic pencil, not the general Hodge conjecture or all extra Hodge classes on exceptional fibers. Novelty is not established.

- The independent full character census partitions 1296 blocks into twelve symmetry orbits, with eight mixed orbits and 581 additional possible (2,2) directions. Symmetry alone restricts the primitive rational Hodge rank to 222 possible integer values; realization of all values is not established.
- The full characteristic-zero orbit calculation for the two special surfaces finds 30 additional nonpersistent algebraic directions on each of the fibers t^6=1331/8 and t^6=125/27. The constructed primitive rank is at least 1200 on each; the exact full rational Hodge rank of those fibers is not known.

- Exact scalar period operators for all eight mixed character orbits; three full third-order equations are symmetric squares of Gauss equations. Two elliptic projective comparisons and four ordinary finite-field reductions yield a candidate rational-structure/Schneider argument excluding 270 possible additional directions at both special parameters.
- Conditional on review of that argument, each special fiber has primitive rational Hodge rank between 1200 and 1481, with 66 symmetry-compatible values. Five mixed orbits remain unresolved. No algebraic correspondence is inferred from period comparisons.

- The 90-block symmetric-square period equation admits an exact comparison with the discriminant-six quaternionic Shimura curve via s=-(z-1)^2/(4z), z=t^6. Rational involution and adjoint local-system descent give a candidate CM criterion. The primary-source fixed-point computation corrects a sign discrepancy in the secondary CM table: the first special parameter is not CM, while z=125/27 maps to the CM point of discriminant -120.
- Conditional primitive Hodge rank bounds are now 1200..1391 at z=1331/8 and 1290..1481 at z=125/27. The algebraic lower bound remains 1200 on both. Four mixed orbits (191 possible directions) remain unclassified on each; the 90 additional rational Hodge directions on the second fiber need algebraic representatives. No general Hodge conjecture proof is claimed.

- Independent arithmetic certificate: exact twisted counts at four good reductions, all 1296 character traces, and exhaustive rank-two/rank-three Frobenius polynomial candidates exclude Tate roots in the 120-block and 240-block mixed orbits on both special fibers. This excludes 360 potential algebraic directions, 120 of them newly excluded. Primitive algebraic rank is at most 1391 on either fiber using arithmetic and the Hodge-number census, and conditionally at most 1271 and 1361 respectively when combined with the earlier period/CM exclusions. The Hodge rank bounds themselves are unchanged: arithmetic alone does not exclude rational Hodge classes.

- Exact quadratic-extension point counts and a cube-class scaling algorithm extend the exhaustive Frobenius polynomial test to every mixed block of dimension 2 through 5. Six good reductions (p=13,31,37 on both fibers) exclude both rank-four orbits, another 70 possible algebraic directions. Independent arithmetic exclusions now total 430 directions per fiber, giving primitive algebraic rank at most 1321. Combining with the earlier conditional Hodge exclusions gives algebraic rank at most 1201 and 1291, respectively. If the Hodge conjecture holds on these fibers and the earlier period/CM arguments hold, the ranks must be 1200 or 1201, and 1290 or 1291, respectively. The Hodge rank bounds themselves have not improved; the rank-90 CM cycle construction and the rational Hodge ranks of the remaining four orbits are open.

- **New candidate geometric proof (stages 31–32):** three exact projective-torus quotients to Hesse elliptic curves and two families of K3 surfaces cover all 545 noninvariant mixed blocks (580 possible (2,2) directions). Using Deligne weights, fiberwise translation, relative divisor classes and the Lefschetz (1,1) theorem, the rational joint projector summands are supported on divisors. Subject to review, every noninvariant rational Hodge class is algebraic on every smooth finite fiber, and the 90 CM directions at z=125/27 admit algebraic representatives by existence, not yet explicit equations.
- This would convert the 430 prior arithmetic exclusions into Hodge exclusions without assuming the Hodge conjecture. Combining the earlier reviewed inputs gives noninvariant ranks 1200 and 1290 on the two special fibers, and primitive Hodge and algebraic ranks in [1200,1201] and [1290,1291]. Only the invariant rank-five block (one possible (2,2) direction) remains unresolved. The proof and earlier CM inputs still require independent mathematical review; this is not a proof of the general Hodge conjecture or a novelty claim.

- **Invariant block (stages 33–34):** independent quotient counts determine the exact rank-five Frobenius polynomials at good primes. Each chosen reduction has one potentially Tate line, but the discriminants of the complementary quadratic spaces are incompatible over Q_193 at two primes for each fiber. This excludes every potentially Tate vector in the characteristic-zero invariant block, hence its algebraic rank is zero. The independent arithmetic upper bound is now 1320 on either fiber. Combining the earlier geometric and CM inputs, conditional on review, gives exact primitive algebraic ranks 1200 and 1290. The rational Hodge rank of the invariant block is still unknown (zero or one); the full rational Hodge rank bounds remain 1200..1201 and 1290..1291. The invariant Betti Hodge locus has an exact double-zero period criterion, but no classification of its rational zeros is claimed. Stage 32's lowest-weight restriction identity has also been corrected without changing the argument's required lifting direction.

- **Certified invariant periods (stages 35–36):** an explicit rational basis of five projected Fermat cycles, exact gamma enclosures, and interval Taylor continuation give certified ratios for the remaining real Hodge line. Continued fractions and exact simultaneous lattice certificates exclude every nonzero integer vector of height at most 100489833687045723131 and 1723726728461758485592216 in the specified rational bases on the two special fibers, respectively. These are finite basis-dependent exclusions, not proofs of irrationality or unrestricted Hodge-rank improvements. The stage-34 potentially Tate obstruction also excludes full adelic absolute Hodge classes in the invariant block, but no theorem converting an ordinary rational Betti Hodge class into such a class has been established here. The invariant rational Hodge rank is still unknown.

- **Full connected monodromy (stages 37–40):** exact companion matrices give geometric SO(5) and the very general Betti Mumford–Tate group after Tate twist. A rank-two Frobenius torus at p=31, local quartic irreducibility and incompatible two-prime determinant classes give full connected l-adic SO(5) at l=53 for both special fibers; motivated-tensor comparison gives full connected geometric motivated group as well. The same arithmetic certificate applies to the infinite rational congruence families z=23 mod 31 and z=32 mod 43, or z=23 mod 31 and z=8 mod 13 (with good denominators). The corresponding integer classes have union density 55/17329. Chebotarev gives a positive-density set (1/16) of auxiliary primes satisfying both sufficient arithmetic tests. These results do NOT establish special-fiber ordinary Betti Mumford–Tate equality or unrestricted rational Hodge rank. The remaining invariant rational Hodge line is still unresolved; no conjecture proof or disproof is claimed.

- **Full sextic deformation obstructions (stages 41–42):** for a hypothetical nonzero invariant Hodge vector, multiplication by P^2 has rank 306 on the 426-dimensional full deformation space, with a 120-dimensional monomial tangent kernel. The common annihilator in the middle graded piece is just the invariant line, but Voisin's surjectivity hypothesis fails. Exact second-order period reduction gives 120 independent quadratics; verified leading-monomial matchings bound the dimension of the natural local Hodge scheme by 91, strictly below its tangent dimension. The full automorphism group for t^6 not in {0,1,15625} is the product-one diagonal group modulo scalars semidirect S_6 (order 933120), acting by scalar permutation sign on the whole invariant block. Automorphism projectors cannot isolate its Hodge line. These are geometric constraints, not a proof of absence or absoluteness of the remaining ordinary rational Hodge vector. Its unrestricted rational Hodge rank remains unknown.

- **Sixth-order symmetric deformation obstruction (stages 43–44):** each of the 120 tangent monomials has a five-dimensional character-fixed slice with four nondegenerate normal variables. Exact higher-pole reduction and equivariant normal elimination give a reduced scalar period beginning with kappa*u^6. Certified interval continuation proves kappa nonzero at both special parameters, so each restricted Hodge scheme has length five with isolated reduced point. Both stage-42 quadratic coefficients are also nonzero on the real Hodge lines. These are restricted-slice results; they do not exclude nonsymmetric arcs, improve the full dimension bound, or determine the unrestricted rational Hodge rank.

- **Multivariate quartic obstruction (stages 45–46):** exact elimination of 306 normal variables gives a cubic with 280 monomials and a corrected quartic with 7350 formally nonzero monomials in the 120 tangent variables. Euler's identity and five diagonal cubic symmetries supply quartic tangent-cone equations. A weighted leading-monomial matching of 35 disjoint pairs improves the full local dimension upper bound from 91 to 85. On 240 two-coordinate tangent planes the cubic gradient vanishes, but the corrected quartic is a certified nonzero multiple of the square of the coordinate product on both special fibers. Mixed tangent vectors supported exactly on those pairs are excluded even for nonsymmetric higher-order arcs. This does not exclude arbitrary tangent vectors, settle rationality of the initial Hodge line, or prove its absoluteness.

## Reproduce

Python 3.10+; SymPy 1.14.0 for the cycle computations and NumPy for exact integer extension-field counts.

```sh
python3 -m pip install -r requirements.txt
python3 hodge.py
python3 cycles.py
python3 aoki.py
python3 periods.py
python3 sections.py
python3 triple_sections.py
python3 cubic_squares.py
python3 special_orbits.py
python3 projectors.py
python3 type_c_family.py
python3 exceptional_loci.py
python3 mixed_periods.py
python3 shimura_blocks.py
python3 frobenius.py
python3 higher_frobenius.py
python3 coniveau.py
python3 invariant_block.py
python3 invariant_periods.py
python3 invariant_monodromy.py
python3 monodromy_families.py
python3 invariant_deformations.py
python3 invariant_prolongation.py
python3 invariant_multivariate.py
python3 -m unittest discover -s tests -v
```

The character census uses only the standard library. The cycle certificates use exact symbolic polynomials, Jacobian rings, and good-reduction finite-field witnesses, without floating-point periods.

See [multivariate quartic obstruction](docs/invariant-multivariate.md), the [stage 46 handoff](docs/handoff-stage46.md), [sixth-order symmetric prolongation](docs/invariant-prolongation.md), the [stage 44 handoff](docs/handoff-stage44.md), [full sextic deformation obstructions and symmetry](docs/invariant-deformations.md), the [stage 42 handoff](docs/handoff-stage42.md), [geometric and arithmetic monodromy, infinite congruence families](docs/monodromy-families.md), the [stage 40 handoff](docs/handoff-stage40.md), [certified invariant periods and finite-height exclusions](docs/invariant-periods.md), the [stage 36 handoff](docs/handoff-stage36.md), [invariant block and two-prime discriminant obstruction](docs/invariant-block.md), the [stage 34 handoff](docs/handoff-stage34.md), [geometric coniveau and Hesse/K3 quotients](docs/coniveau-quotients.md), the [stage 32 handoff](docs/handoff-stage32.md), [quadratic extension certificates and stage 30 handoff](docs/handoff-stage30.md), [arithmetic exclusion and stage 28 handoff](docs/handoff-stage28.md), [Shimura comparison and CM criterion](docs/shimura-blocks.md), the [stage 26 handoff](docs/handoff-stage26.md), [mixed period equations and conditional exclusions](docs/mixed-periods.md), the [stage 24 handoff](docs/handoff-stage24.md), [exceptional Hodge ranks](docs/exceptional-loci.md), the [stage 22 handoff](docs/handoff-stage22.md), [relative type-C construction and rank proof](docs/type-c-family.md), the [stage 20 handoff](docs/handoff-stage20.md), [character research notes](docs/research.md), [surface constructions](docs/cycle-constructions.md), [type-C projector and obstruction](docs/type-c-projector.md), [type-C periods and nodal sections](docs/type-c-periods.md), [coordinate-pair sections](docs/pair-sections.md), [three-coordinate sections](docs/triple-sections.md), [cubic-square classification and special cycles](docs/cubic-squares.md), [special orbit ranks and first-order obstructions](docs/special-orbits.md), [rational projectors and elliptic quotient](docs/projectors-elliptic-quotient.md), and the [stage 02](docs/handoff-stage02.md), [stage 04](docs/handoff-stage04.md), [stage 06](docs/handoff-stage06.md), [stage 08](docs/handoff-stage08.md), [stage 10](docs/handoff-stage10.md), [stage 12](docs/handoff-stage12.md), [stage 14](docs/handoff-stage14.md), [stage 16](docs/handoff-stage16.md), and [stage 18](docs/handoff-stage18.md) handoffs for definitions, justification, sources and limitations.
