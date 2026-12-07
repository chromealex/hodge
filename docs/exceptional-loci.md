# Stages 21–22: exceptional Hodge ranks in the sextic Dwork pencil

## Scope

The preceding construction gives 1170 independent persistent primitive algebraic directions on every finite smooth fiber of the sextic Dwork pencil, subject to review of the earlier arguments. Here we recheck the character census and the Fermat rank of the three relative families, and construct 30 additional primitive algebraic directions on each of two special fibers. The exact full Hodge rank of those fibers is not determined.

## 1. Independent census and symmetry constraint

Let G be the product-one diagonal group mu_6^6 / diagonal mu_6 (with product-one condition before quotient). A primitive Fermat character a has 1 <= a_i <= 5 and sum(a_i)=0 mod 6. The restriction to G is encoded by (a_i-a_5 mod 6) for i=0,...,4. The Hodge type is (5-q,q-1) for q=sum(a_i)/6. At every smooth fiber the restricted-character Hodge dimensions remain constant, since G acts fiberwise on the variation of Hodge structure.

Enumerate these characters independently of hodge.py. There are 2605 primitive dimensions and 1296 G-character blocks. Permutations and Galois inversion (the character field is Q(zeta_6)) partition the blocks into twelve orbits. Four pure orbits account for 1170 persistent primitive dimensions. Eight mixed orbits have 546 blocks and 581 total (2,2) dimensions. These are potential additional Hodge directions, not necessarily rational Hodge classes on any given fiber.

The mixed orbit census is as follows. Hodge vectors are ordered (4,0),(3,1),(2,2),(1,3),(0,4); a representative is the smallest sorted valid Fermat tuple in the orbit, not necessarily a (2,2) tuple.

| Representative | Blocks | Hodge vector per block | Maximum extra rank |
|---|---:|---|---:|
| (1,1,1,1,1,1) | 1 | (1,1,1,1,1) | 1 |
| (1,1,1,1,3,5) | 30 | (0,1,1,1,0) | 30 |
| (1,1,1,1,4,4) | 15 | (0,1,2,1,0) | 30 |
| (1,1,1,2,2,5) | 120 | (0,1,1,1,0) | 120 |
| (1,1,1,2,3,4) | 240 | (0,1,1,0,0) or its conjugate, 120 each | 240 |
| (1,1,1,3,3,3) | 20 | (0,1,2,1,0) | 40 |
| (1,1,2,2,3,3) | 90 | (0,1,1,1,0) | 90 |
| (1,2,2,2,2,3) | 30 | (0,1,1,1,0) | 30 |

The rational Hodge subspace on a fixed fiber is invariant under the fiberwise algebraic automorphisms G and the permutations. Its complexification is a sum of G-eigenspaces within that subspace, and the dimensions of its character components agree under Galois conjugation. Thus the rational Hodge rank contribution of an orbit O is |O| k_O with integer 0 <= k_O <= h22_O. This is true for the rational algebraic subspace as well.

Using the 1170 algebraic persistent directions, the possible total primitive rational Hodge ranks satisfy

    rho_prim = 1170 + e + 30 a + 15 b + 120 c + 240 d + 20 f + 90 g + 30 h,

where e,a,c,d,g,h are 0 or 1 and b,f are 0,1,2. Enumerating this finite set gives 222 distinct possible values between 1170 and 1751. This is a necessary symmetry constraint only; it does not assert realization of all those values. In particular rho_prim modulo 5 is 0 or 1; residue 1 occurs precisely when the trivial G-character contributes a rational primitive Hodge direction. Rank 1172, for example, is excluded.

## 2. Repeat rank audit of the relative families

At t=0 we recompute the polynomial decomposition and determinant support of the two earlier families (degrees (2,2,3) and (1,3,2)) using their explicit factors, not their previously reported support sizes. The counts are 36 and 40, and the union of permutation multisets has 810 distinct ordered characters. The stage-20 family has 24 terms and a disjoint 360-dimensional orbit, so the combined Fermat rank is 1170.

The characteristic-zero identity of stage 20 can also be checked term by term: its first product is x^6-3t^2 U^2-(r^3-3t^2r)(yz)^3, the second is a^6+b^6+c^6-3V^2, and the third is (y^3+z^3)^2+3(V-tU)^2. The required sextic follows from the cubic cover. The regular-sequence argument uses the integral product of two rank-three quadric cones and the explicit point where the cubic is nonzero. No additional smoothness assumption on the surface is required for its fundamental cycle, with scheme multiplicities. This audit supports the previous flat-family argument, but is not an external peer review or a formalization.

## 3. Additional algebraic directions at two exceptional parameters

Use the explicit (1,2,3) complete-intersection surfaces from stages 13–16. Their six interleaved factors are restated in the new code and their exact sextic containment is checked in a number field. The surface dimension follows by eliminating w=L: the last-three-variable quadric is integral and the cubic is nonzero on it at x=1,y=0,z_i=0. Thus the complete-intersection cycle-class determinant formula applies (Villaflor Loyola, Periods of Complete Intersection Algebraic Cycles, arXiv:1812.03964).

Reduce the determinant in the degree-12 Jacobian quotient by weighted monomial edges. Here t is a positive real number greater than one, hence t^k=1 only for k=0. The independent graph reduction therefore computes the exact quotient on these two fibers: 1751 surviving roots. Transport the resulting class by each of the 720 coordinate permutations, then compute exact row-echelon rank separately in every restricted character. Fiberwise diagonal symmetries separate the blocks; the rational span of the actual orbit of primitive cycle classes has the same dimension as its complexification.

| Orbit representative | Rank at t^6=1331/8 | Rank at t^6=125/27 |
|---|---:|---:|
| (1,1,1,1,3,5) (mixed) | 30 | 30 |
| (1,1,3,3,5,5) (pure) | 30 | 60 |
| (1,1,3,4,4,5) (pure) | 180 | 360 |
| (1,2,3,3,4,5) (pure) | 360 | 360 |
| Total surface orbit rank | 600 | 810 |

All other orbits have zero rank for these individual surface orbits. In the mixed orbit (1,1,1,1,3,5), a direct determinant witness is the coefficient of the surviving graph root (0,0,0,0,2,10). In the indicated factor and root conventions it equals

    -9072 sqrt(6) i / 11   at t^6=1331/8,
     2016 sqrt(3) i / 5    at t^6=125/27.

Each is nonzero. All 30 character blocks of that orbit have Hodge numbers (0,1,1,1,0), so a nonzero direction in each saturates its entire possible (2,2) contribution. Galois and permutation stability give the rational rank 30. The mixed orbit is disjoint from the persistent subspace; the algebraic rank is therefore at least 1200 primitive (1201 including h^2) at each parameter. The same holds for all six choices of t with the indicated sixth power, by the base-rotation isomorphisms. No ranks from different fibers are added.

The rank 1200 is a lower bound, not a proof of the complete Hodge conjecture on either of those fibers. Other mixed orbits might also contain rational Hodge classes there. Since the pure part has rank 1170 and the mixed part contributes at least 30, these fibers are genuinely exceptional relative to the very general rank of the pencil.

## 4. Reproduction and next targets

    python3 exceptional_loci.py
    python3 -m unittest discover -s tests -p 'test_exceptional_loci.py' -v

Next: derive the period equations of the eight mixed orbits; determine their rational Hodge loci, especially the seven remaining mixed orbits at the two special parameters; seek independent geometric constructions. A complex (2,2) dimension bound or a rational numerical period approximation is not a proof of rational Hodge rank.

Prior literature: the Fermat sextic case was established by Braun, Fortin, Lopez Garcia and Villaflor Loyola, More on G-flux and General Hodge Cycles on the Fermat Sextic, JHEP 06 (2024) 046, arXiv:2401.00470. The present census and relative-cycle arguments still require a thorough literature comparison and independent expert review. No priority claim or general Hodge conjecture proof is made.
