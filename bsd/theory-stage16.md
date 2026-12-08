# BSD theory stage 16 — actual modular fibers and exact projective Galois certificates

## Scope and result

Continue theory-stage15.md. Work with the previously solved control E_34 at p=5, the old/new construction with level-raising prime ell=19, and the degree-20 forgetting map d_1:X_0(608)->X_0(32). The goal is to find smaller closed-point orbits inside its fibers over the known points of the quadratic twist. Such orbits might yield useful rational divisor classes in the degeneracy image without computing the entire Mordell–Weil group of the twisted genus-73 Jacobian.

We actually compute six algebraic points on X_0(32), exact good reductions of the underlying elliptic moduli j-invariants, and two kinds of Frobenius certificates. Every one of these six fibers is irreducible of degree 20 over F=Q(i,sqrt(34)), with projective splitting-field group PGL_2(F_19). The degree remains 20 over the pro-5 cyclotomic and anticyclotomic towers. Thus this particular constructive attempt does not provide smaller trace divisors. We do not infer irreducibility for every rational point of the twist, or a full global-image computation. No new rank equality or proof of general BSD is claimed.

Sources:
- Ye Tian, Cambridge Journal of Mathematics 2 (2014), Proposition 2.1, https://www.intlpress.com/site/pub/files/_fulltext/journals/cjm/2014/0002/0001/CJM-2014-0002-0001-a004.pdf : the model X_0(32) with infinity as identity and its rational cusp (2,4).
- Leonardo Colo, PhD thesis, appendix A, printed pp. 235–238 (PDF pages 253–256), https://www.leonardocolo.com/documents/thesis/PhD_Thesis.pdf : explicit eta-quotient coordinates and forgetting maps. These four pages were visually inspected in this stage. We use the generalized Weierstrass equation and its rational maps, not an unexplained scaling of a short Weierstrass model.
- Standard modular interpretation of X_0(N), good-reduction Frobenius characteristic polynomial on prime-to-residue-characteristic torsion, and the Hecke correspondence from stage 12. The elementary group-theoretic argument is proved below.

## 1. Actual modular points and j-map

Let P=(153/4,867/8) and Q=(289/4,4335/8) on E_34:y^2=x^3-1156x. Use the same degree-two isogeny from stage 14:

    f(x,y)=(x-1156/x, y(1+1156/x^2))

to D_34:y^2=x^3+4*34^2*x.

Over F=Q(i,sqrt(34)), put s=sqrt(34). Untwist D_34 to D_1=X_0(32) by

    (x_D,y_D) -> (X,Y)=(x_D/34, y_D/(34*s)).
    Y^2=X^3+4X.

Write Y=Y_0*s with Y_0 in Q, so Y_0=y_D/34^2. The exact arithmetic runner checks the source equation, isogeny equation and twist identity 34*Y_0^2=X^3+4X at each selected point. For example f(P) untwists to (17/72,(145/864)s); f(Q) to (225/136,(5295/9248)s). Six coefficient pairs are used: (1,0),(0,1),(1,1),(1,-1),(3,3),(4,4). The last two include the target and the half-target coefficients of stage 15 at q=5 (using integer representatives). We do not enumerate a census of new curves.

In the thesis's generalized coordinates x,y the equation is

    y^2+4xy+8y=x^3+2x^2.

Completing the square gives X=x+2, Y=y+2x+4, and hence the forgetting map to the eta-quotient coordinate t_16 is

    t_16=y/(x+2)=Y/X-2.

The successive first forgetting maps to levels 8 and 4, and the j-invariant on level 4, are

    t_8=t_16^2/(t_16+2),
    t_4=t_8^2/(t_8+4),
    j=(t_4^2+256*t_4+4096)^3/(t_4^4*(t_4+16)).

These formulas use the choice of origin at the infinity cusp. The sign of Y is fixed by the displayed coordinate change. At the selected residue primes the code excludes zero denominators and j=0,1728, so the reductions used in the certificates are genuine noncuspidal moduli points without extra automorphisms. Since the exact modular points have good finite j-specializations different from 0,1728, they also have j different from those two values in characteristic zero.

## 2. Frobenius determines the fiber orbit without constructing the modular polynomial

For a noncuspidal point R=(A,C_32) of X_0(32) with j(A) different from 0 and 1728, the geometric fiber of d_1 over R parametrizes the cyclic subgroups of order 19 of A. There are exactly 20, naturally the projective lines in A[19]. The automorphism group of the underlying elliptic curve is {+1,-1}, which acts trivially on these lines. Over F one may choose the model of A with the given j-invariant

    A_j: y^2=x^3+3k*x+2k,  k=j/(1728-j).

Indeed its invariant is j; changing to any quadratic twist changes the linear Galois representation by a scalar character and leaves the projective action unchanged. The rational point of the coarse level-32 moduli curve determines the invariant cyclic subgroup, and adding the prime-to-32 subgroup of order 19 gives the stated fiber. This avoids any assumption that the coordinate j of the quotient curve distinguishes all isogenies.

Choose a rational prime r splitting completely in F, with r not 2 or 19 and with the above good j-reduction. The code checks primality, r=1 mod 4, and a square root s_r of 34 modulo r. This specifies a residue place of F of degree one (either square root of -1 may be used, since the base coordinates are in Q(s)). It computes the finite-field model A_j and its point count N_r, hence a_r=r+1-N_r.

The characteristic polynomial of geometric point Frobenius (raising coordinates to the r-th power) on 19-torsion is U^2-a_r U+r modulo 19. If its discriminant is a nonsquare, it is conjugate to the companion matrix [[0,-r],[1,a_r]]. The induced map on the projective line, with coordinate x=v_1/v_2 and infinity for v_2=0, is

    x -> -r/(x+a_r), infinity -> 0.

A single cycle of length 20 proves that the global Galois action is transitive, hence the finite etale fiber over F is the spectrum of a degree-20 field. This is a rigorous irreducibility certificate, not a heuristic based on the factorization of a few modular polynomial values. The code explicitly verifies nonsquare discriminant, the full cycle, and all 20 distinct labels.

Executed certificates:

| combination | prime r | sqrt34 mod r | X mod r | Y mod r | j mod r | #A_j(F_r) | trace | projective cycles |
|---|---:|---:|---:|---:|---:|---:|---:|---|
|P|89|37|88|23|50|96|-6|20|
|Q|29|11|4|15|15|32|-2|20|
|P+Q|29|11|7|9|16|28|2|20|
|P-Q|29|11|7|20|18|32|-2|20|
|3P+3Q|29|11|16|10|27|28|2|20|
|4P+4Q|29|11|1|11|15|32|-2|20|

The exact rational coordinates, both square roots certifying the chosen residue fields, all intermediate model coefficients and the ordered permutations are saved in theory-stage16-results.json.

## 3. Full projective Galois groups, not just transitivity

A second exact certificate shows that each projective image contains a nonidentity unipotent element of order 19. Search split primes r=1 mod 19 and r=1 mod 4 with good j-reduction, such that a_r is 2 or -2 mod 19. The two eigenvalues on the chosen model are then both 1 or both -1. In the latter case take its quadratic twist, whose trace is -a_r. If the point count of the model with repeated eigenvalue 1 is divisible by 19 but NOT by 19^2, its Frobenius cannot be the identity matrix modulo 19: otherwise all 361 points of A[19] would be rational over F_r. Thus the original projective element is nonidentity unipotent, regardless of which sign was chosen. Its action has cycle type (1,19).

Executed second certificates:

| combination | prime r | j mod r | trace of selected model | sign for repeated +1 | signed group order |
|---|---:|---:|---:|---:|---:|
|P|15809|7073|-226|+1|16036|
|Q|2129|1108|78|+1|2052|
|P+Q|7297|1683|-2|-1|7296|
|P-Q|1901|1664|78|+1|1824|
|3P+3Q|10337|8273|2|+1|10336|
|4P+4Q|16189|15273|2|+1|16188|

Every signed group order is divisible by 19 but not 361. The supplementary runner independently enumerates pairs (x,y) to check the point count for each of the six initial and six supplementary reductions, rather than reuse the square-residue multiplicity count. All 12 comparisons pass. All integer products in the selected finite-field ranges are below the JS safe-integer bound. The supplementary saved report contains all field/model data and the two cycle lengths.

**Lemma.** A subgroup H of PGL_2(F_19) that contains a 20-cycle and a nonidentity unipotent is the entire PGL_2(F_19).

Proof. The 20-cycle makes H transitive on P^1. Conjugate coordinates so the fixed point of the unipotent is infinity. Its powers give the full upper unitriangular subgroup: the field is the PRIME field F_19, so the multiples of any nonzero translation coefficient exhaust the additive field. Conjugating this subgroup by an element of H taking infinity to zero gives the full lower unitriangular subgroup. These two groups generate PSL_2(F_19), by elementary row operations over the field. Each of their generators has odd order and acts by even permutations. Therefore every element of PSL_2 acts by an even permutation. The 20-cycle is odd and hence is outside PSL_2. Since PSL_2 has index two in PGL_2 for odd 19, H is the full group.

This proves the exact projective image for all six fibers. Its order is 19*(19^2-1)=6840. In particular we need neither an irreducibility assumption about a characteristic-zero modular form nor a general classification of subgroups of PGL_2.

## 4. Persistence under field extension

Let L/F be a finite Galois extension of 5-power degree, such as a compositum with a finite cyclotomic or anticyclotomic layer. The projective splitting field has Galois group PGL_2(F_19); its intersection with L would give a Galois quotient of that group of 5-power order.

Any homomorphism to a 5-group kills the two order-19 unitriangular generators and hence kills PSL_2. The remaining quotient has order dividing 2, so is killed as well. Therefore there is no nontrivial 5-group quotient, and the image over L is still the whole PGL_2. In particular each of the six degree-20 fibers remains irreducible throughout these pro-5 towers.

There is also a prime-to-5 extension result. For any finite extension L/F of degree prime to 5 (not necessarily Galois), the index of the restricted projective image divides [L:F]. It follows that its order is divisible by 5. By Cauchy's theorem it contains an element of order 5. Such an element has no fixed point on P^1(F_19): a projective transformation fixing a point lies in the affine Borel group of order 19*18, prime to 5. Thus the order-5 subgroup acts freely on all 20 lines, and every orbit of the restricted projective image has size divisible by 5. Consequently no divisor supported on such a fiber over L has degree prime to 5. This assertion is about the support on the specified finite fiber, not about all divisors on the modular curve.

These conclusions use full projective image, not merely the existence of an initial nonsplit Frobenius. The pro-5 conclusion applies to Galois layers of the towers, not to every conceivable degree-5 extension or an arbitrary auxiliary field.

## 5. Consequence for the proposed trace construction

Let D_R=d_1^*(R), the entire fiber divisor of degree 20 over one of the six selected modular points, and let D_O=d_1^*(O) at the infinity cusp (scheme-theoretic divisor, allowing cusp multiplicities). Under the two degeneracy pushforwards on the Jacobian,

    (d_1*,d_2*)[D_R-D_O] = (20 R, T_19[R-O]) = (20 R,0)

in D_1(F)^2, with the infinity cusp as group identity. The first equality is push-pull and the definition of the prime-to-level Hecke correspondence; the second holds because T_19 acts by a_19=0 on the genus-one J_0(32), as in stage 14. No claim about the class of D_R itself as a degree-zero divisor is needed.

Since each fiber is one closed orbit, every F-rational integral divisor supported on it is an integer multiple of D_R. A rational linear combination with denominators divisible by 5 would not be an actual divisor and cannot be used to manufacture a finite Kummer comparison. The same holds in the pro-5 towers above. The Atkin–Lehner involution exchanges the two degeneracy maps, giving the swapped vector. Taking differences between such full fiber divisors or integral sums of their classes also preserves divisibility by 5 of the target coordinates.

To turn the F-class into a K-rational point of the quadratic twist, take its anti-invariant part with respect to the nontrivial tau in Gal(F/K). Specifically V-tau V is a point in the anti-invariant subgroup, which corresponds to a K-point on the twist. For a known source S=aP+bQ the modular point R from untwisting f(S) satisfies tau R=-R. Therefore the degeneracy image of this anti-trace corresponds to (40 f(S),0) on the twist. The factor 2 can be inverted in the 5-adic completion, but the factor 5 cannot. Consequently the direct orbit-trace construction for these particular six points supplies only the already-known sublattice divisible by 5; it cannot establish membership of the nonzero stage-15 target residue (3,3) in the selected CM component.

We have not proved that the entire global image beta(J(K) tensor Z_5) is contained in this sublattice. Other rational divisor classes, other base points (including different representatives of the same residue modulo 5), or correspondences not supported on these six fibers might produce a new image. Nor does the irreducibility statement over prime-to-5 extensions alone specify the two pushforward images of every orbit; it only controls their degrees. No claim of global nonsaturation follows.

## 6. Reproducibility and precise limitations

Four artifacts were generated and executed in isolated JavaScript with pinned repository inputs:

    bsd/theory-stage16-check.mjs
    bsd/theory-stage16-results.json
    bsd/theory-stage16-galois.mjs
    bsd/theory-stage16-galois.json

The first runner performs exact BigInt rational group operations, the two-isogeny and untwisting checks, modular j-map evaluations, square-residue point counts and the 20-cycle certificates. The second runner consumes that report and finds the nontrivial unipotents with independent exhaustive finite-field point-count oracles. The twelve selected point counts and six full-group certificates have been executed; no actual polynomial of degree 20 was factored over F, since the Frobenius certificate proves the same irreducibility without it. No computation of an entire genus-73 Jacobian Mordell–Weil group, actual class group of the splitting field, or new rational point was made. The standalone Node CLI was assembled from executed functions, not separately run on the user's Mac.

Replay in the repository:

    node bsd/theory-stage16-check.mjs
    node bsd/theory-stage16-galois.mjs

## 7. Research decision

This is a genuine arithmetic negative result for a concrete attempt, rather than another reformulation of the goal. The standard degeneracy fibers over the two independent known points, their sum and difference, and the relevant target representatives have maximal projective image. Passing to the pro-5 towers does not change it. Taking their full traces cannot remove the factor 5.

The next possible constructive approach is to identify rational divisor classes of the high-genus modular curve not supported in these fixed fibers (e.g. through a different low-degree map or an independently computed Mordell–Weil image). Another option is to use the exact finite-field Frobenius machinery to design and certify exceptional fibers, if an arithmetic source of such points can be justified. Do not equate such a finite control with a general rank-two converse. The earlier visibility construction still has its exact critical retraction ideal, so even a successful control comparison would require a genuinely new arithmetic argument to prove global origin on an unknown-rank curve.

The general BSD conjecture remains open. No new equality of ranks has been proved in this stage, and no completion percentage is assigned to theoretical progress.
