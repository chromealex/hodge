# BSD theory stage 11 — exact divisor-class descent lattice and the affine CM lift obstruction

## Scope and status

Continue theory-stage10.md, without increasing the curve census or the precision of actual elliptic-unit evaluations. Work with E=E_n, K=Q(i), and a good split prime p>=5, p=pi*pi_bar in Z[i]. Let F/K be a number field, for example a layer of the anticyclotomic extension. Fix the integral class z_m in H^1(F,E[pi^m]) of the primitive derivative (subject to the earlier hypotheses identifying this derivative with the nonzero Kato direction). Its image xi in H^1(F,E) is locally trivial. Write C/F for the genus-one torsor underlying the isogeny cover beta:C->E, geometrically [pi^m]. We keep the assumptions of stages 03–10 where needed; no new arithmetic input guaranteeing the Kato nonvanishing hypotheses, minimal derivative order, or Sha finiteness is established here.

This stage classifies exactly which geometric divisor classes on products of C descend as actual line bundles over F, and gives necessary and sufficient conditions for lifting a CM endomorphism to a self-map of the cover. The results are structural consequences of standard algebraic geometry and Galois cohomology. They are not a claim of research priority, and do not supply a divisor of unexpectedly small degree for a curve of unknown rank.

References used:
- Claus Diem, A Study on Theoretical and Practical Aspects of Weil-Restrictions of Varieties (2001), §2.2, especially Lemmas 2.10–2.13 and Theorem 6. https://www.esaga.uni-due.de/f/ulrich.goertz/iem-archiv/dissertation_diem.pdf . Printed pp. 45, 46, 48 checked visually. These give the Hermitian description of the geometric Neron-Severi group and its determinant/Euler-characteristic formula on an elliptic product.
- A. Skorobogatov, The Brauer-Grothendieck group, §4, exact sequence (4.9), https://wwwf.imperial.ac.uk/~anskor/brauer.pdf . The relevant low-degree Hochschild–Serre sequence is stated and used below; the complete book was not independently reviewed.
- Pete L. Clark and Shahed Sharif, Period, index and potential, III, Algebra & Number Theory 4 (2010), 151–174, https://msp.org/ant/2010/4-2/ant-v4-n2-p.pdf . See stage 02 for the locally soluble genus-one period-index statement.
- Miller–Stoll, Explicit isogeny descent on elliptic curves, Math. Comp. 82 (2013), 513–529, https://arxiv.org/abs/1010.3334 . The radical model and normalized descent function conventions are those of stages 05, 06, 10.

## 1. Geometric numerical divisor classes of a torsor product

Let O=Z[i]. Since xi is killed by pi^m, its O-annihilator is (pi^a) for some 0<=a<=m. Its additive order is p^a: O/(pi^a) is canonically a cyclic ring of order p^a once the split embedding has been chosen. For the zero class use a=0, annihilator O, order one. This statement concerns the pi-primary component, not a simultaneous pair of independent pi- and pi_bar-primary obstructions.

Choose a geometric point of C and identify C_bar with E_bar. The identification equips C^r_bar with the abelian-variety coordinates of E^r_bar. The actual Galois action in these coordinates is the usual action followed by a translation by

v_sigma = (t_sigma,...,t_sigma),

where t_sigma is a cocycle representing xi (changing the overall sign convention will not change any annihilator below). Write 1 for the column vector of r ones.

All endomorphisms of E are defined over F. The standard principal polarization on E^r identifies NS(E^r_bar) with Herm_r(O), the additive lattice of r by r Hermitian matrices with integral real diagonal and conjugate off-diagonal entries. Here the involution is Gaussian conjugation, the Rosati involution, not a new Galois action over F. The rank of the lattice is r^2. The identification is independent of the chosen origin on C up to translation, which acts trivially on NS. The NS Galois action for C^r is trivial, but this alone says NOTHING about which numerical classes are represented by F-line bundles.

We use the convention that a pullback of O_E(0) by the map E^r->E with row of coefficients lambda has matrix lambda^* lambda. In particular a graph y=lambda*x on E^2 has matrix with diagonal N(lambda),1 and off-diagonal -lambda_bar,-lambda. One can see that every integral Hermitian matrix is represented by a line bundle defined over F on E^r, by taking the coordinate divisors and the difference of the graph divisors and their diagonal contributions. The two types of graphs using lambda=1 and lambda=i give the two off-diagonal generators for each pair of factors. Negative coefficients are allowed for line bundles.

Under the identification of Pic^0(E^r_bar) with E^r_bar by the degree-zero point divisors on the factors, translation PUSHFORWARD by w sends a line-bundle class of numerical type H to that class plus H w in Pic^0. This follows from the theorem of the square and the polarization homomorphism; for the chosen convention it can equally be checked first for a pullback by lambda, where it is lambda^* lambda w, and then for all integer combinations. Translation acts trivially on Pic^0 itself.

## 2. Exact description of the image of Pic(C^r)

**Theorem.** Under the preceding assumptions, the image of the group of actual F-line bundles on C^r in the geometric Neron-Severi lattice is exactly

L_xi(r) = { H in Herm_r(O) : H 1 is in (pi^a O)^r }.

In particular its index in Herm_r(O) is p^(a r), and its quotient is isomorphic as an additive group to (Z/p^a)^r.

**Proof.** First take a representative L_H over F on the untwisted E^r as above. In twisted coordinates, its Galois variation is the Pic^0-valued cocycle H v_sigma. The fiber of Pic->NS above H is a torsor under E^r. Its obstruction class is therefore H*(xi,...,xi) in H^1(F,E^r). It is zero precisely when every row sum of H annihilates xi, which is exactly the displayed congruence.

This proves necessity and sufficiency for existence of a Galois-invariant geometric LINE-BUNDLE CLASS. For sufficiency for an actual line bundle, there is one further step. For a smooth proper geometrically integral variety X the low-degree Hochschild–Serre sequence gives

0 -> Pic(X) -> Pic(X_bar)^G_F -> Br(F) -> Br(X).

For X=C^r, every completion F_v has a point on X, since xi is locally trivial. If a class in Br(F) maps to zero on X, restricting to F_v and evaluating at a local point shows that its image in Br(F_v) is zero at every place. The Brauer–Hasse–Noether injectivity theorem then makes the original class zero. Thus every invariant geometric line-bundle class is an actual line bundle on X. This is where the Sha, rather than a general Weil–Chatelet, hypothesis is essential. There could be a residual Brauer obstruction for a torsor without the local points.

Finally reduce a Gaussian integer modulo pi^a, choosing the compatible root u of u^2=-1 in R=Z/p^a. For each off-diagonal pair the Hermitian entries x+iy and x-iy reduce to x+uy and x-uy. As 2u is a unit, these two residues are freely prescribable; every diagonal residue is also freely prescribable. Hence the reduction Herm_r(O)->Mat_r(R) is surjective, even though its source is Hermitian: complex conjugation interchanges the two distinct primes above p. The kernel is p^a Herm_r(O). The row-sum map Mat_r(R)->R^r is surjective (diagonal matrices suffice). The claimed index and quotient follow. This argument also covers r=1, and is trivial when a=0.

This is an exact characterization, not an algorithm to compute L_xi(r) without knowing xi. In particular treating the Galois-invariant NS group as if every member descended would simply assume away the obstruction.

## 3. Determinants, sharpness and the asymptotic obstruction

For a line bundle L of type H on C^r, Riemann–Roch on the geometric elliptic product gives chi(C^r,L)=det(H). This is an integer because the determinant is fixed by Gaussian conjugation, and coherent Euler characteristic is preserved by scalar extension. The formula can also be obtained from the polarization degree det(H)^2 and the Riemann–Roch polynomial after tensoring by a sufficiently high positive multiple of the product polarization.

If L is defined over F, H 1=0 modulo pi^a, so det(H)=0 modulo pi^a: multiply H 1 by the adjugate matrix. As det(H) is an integer, p^a divides it. The adjugate argument works over the entire residue ring, not only over a field. In particular an actual line bundle with unimodular Hermitian matrix, or with Euler characteristic prime to p, would force a=0. The existence of a principal polarization on the Jacobian as an isogeny of abelian varieties does not by itself give such a line bundle on the torsor.

The bound is sharp, without a new finiteness hypothesis. There is an F-isomorphism

C^r -> C x E^(r-1), (x_1,...,x_r) -> (x_1,x_2-x_1,...,x_r-x_1).

Differences are well defined because C is an E-torsor. By the locally soluble period-index theorem C has a line bundle of degree p^a. Take its external tensor product with the degree-one bundles on each E factor and pull back by the isomorphism. The result is ample, with Euler characteristic exactly p^a. Its matrix is B^* diag(p^a,1,...,1) B, where B is the integer matrix of the displayed coordinate change. The row sums are (p^a,0,...,0), and its determinant is p^a. Thus the least positive Euler characteristic of an F-line bundle on C^r equals p^a. Increasing r by itself cannot reduce the index obstruction.

For compatible xi_m of a hypothetical nonzero Tate-module element, their orders grow as p^(m-h) at large m. Stage 09 proves a fixed bound p^N on kernels of restriction to all anticyclotomic layers. If the restriction to D_{r(m)} has order p^a_m, then a_m>=m-h-N at large m. Consequently the theorem above applied over that layer gives

[Herm_r(O):image Pic(C_m^r)] >= p^(r*(m-h-N)),

and every nonzero Euler characteristic of an actual line bundle on that product has valuation at least m-h-N. Here r in the product and r(m) in the field tower need not be the same. This is a more precise description of the obstruction than the sufficient Euler-characteristic criterion of stage 10. Finding an actual geometric divisor with a row sum of subcritical valuation would suffice to eliminate the Tate-module obstruction. No such divisor has been constructed for an unresolved curve.

## 4. Self-correspondences on C x C

For a divisor correspondence Gamma on C x C, let d_1 be its degree on a vertical fiber {x} x C and d_2 its degree on a horizontal fiber C x {y}, and let lambda in O be its induced endomorphism from the first Jacobian to the second (Picard correspondence, with the usual graph convention). For an arbitrary signed divisor these integers need not be positive. Its matrix is

H = [[d_2, -lambda_bar],[-lambda,d_1]].

The theorem shows that the EXACT necessary and sufficient conditions for this NUMERICAL TYPE to be represented by an F-line bundle are

(d_1-lambda) xi = 0,   (d_2-lambda_bar) xi = 0.

This does not assert existence of an effective correspondence of the prescribed type. In particular it applies to any actual F-divisor correspondence. The first equation also follows by interpreting the correspondence as a map from Pic^1(C) to Pic^{d_1}(C) with linear part lambda, the second from its transpose.

Its intersection number with the diagonal is

Gamma . Delta_C = d_1+d_2-Tr(lambda),

where Tr(lambda)=lambda+lambda_bar. One may compute this as the degree of the line bundle restricted to the diagonal, namely 1^* H 1. The equality holds for all divisor classes including the diagonal itself (whose self-intersection is zero); there is no need to assume proper intersection to get the line-bundle degree. This integer must be divisible by p^a. Either of the two separate Gaussian congruences can be more informative than the intersection number, since their sum can have accidental cancellation. If a correspondence yields a Gaussian row sum of pi-adic valuation b, it kills pi^b xi; for a nonzero row sum in the selected component, this also kills p^b xi.

For example, the numerical graph of negation has d_1=d_2=1, lambda=-1. Its row sums are 2, which are pi-units for p>=5. The graph of [i] has lambda=i and row sums 1-i and 1+i, also pi-units. Either graph numerical class descending as an actual F-line bundle would therefore trivialize the torsor. But the graph of the identity is the diagonal, always defined, with row sums zero. The CM endomorphisms of the Jacobian do NOT automatically provide graphs on the nontrivial torsor.

A genuine self-map g:C->C with linear part lambda exists over F if and only if (lambda-1)xi=0. To see this, write g(x)=lambda*x+R in geometric coordinates. Commuting with the twisted Galois action requires the difference cocycle (lambda-1)t_sigma to be the coboundary of R. Conversely such a coboundary gives the descended map. This is the usual torsor morphism criterion. For lambda=-1 or i and our pi-primary class, it is equivalent to triviality of C. If lambda is one of these units, a descended map has a fixed-point divisor of geometric degree N(1-lambda), equal to 4 or 2 respectively: in geometric coordinates the fixed points solve (1-lambda)x=R. Its degree is a p-unit. This provides a concrete geometric certificate IF the map can actually be constructed.

## 5. Why the standard available divisor operations cannot by themselves give the desired graph

There are always maps beta_j:C^r->E obtained by applying beta:C->E to an individual factor, and maps x_j-x_k:C^r->E. In geometric coordinates the former have coefficient pi^m on one factor (plus possibly a translation), the latter have coefficient sum zero. Composing with CM endomorphisms of E and adding these maps yields coefficient rows lambda with sum divisible by pi^m. Pulling back O_E(0) along such a map gives matrix lambda^*lambda, whose row-sum vector is divisible by pi^m. Algebraically trivial bundles contribute the zero matrix.

Consequently the sublattice generated by these pullbacks and algebraically trivial bundles is contained in the kernel of reduction of row sums modulo pi^m, regardless of the actual order of xi. Every determinant of a matrix in this sublattice is divisible by p^m, and every restriction to the diagonal has degree divisible by p^m. The congruence is preserved by tensor products, differences of divisor classes, and arbitrary integer linear combinations. The assertion is confined to this precisely specified family of operations; it does not cover every conceivable geometric correspondence.

This explains why combining the known degree-q isogeny cover and difference maps repeatedly cannot yield a subcritical-degree divisor. A genuinely new geometric class outside the known sublattice is necessary. The theorem does not prove that the entire image of Pic is generated by the known operations; making that assertion would generally be false, for instance on a split torsor.

## 6. Lifting a CM symmetry of the base of the isogeny cover

The cover carries more data than its underlying torsor. Fix the sign convention that a point c in C(F) gives delta(beta(c))=z_m, where delta is the connecting map for [pi^m]. In geometric coordinates take beta(x)=[pi^m]x and twisted action x -> sigma(x)-z_sigma, with z_sigma in E[pi^m] representing z_m.

**Affine lift criterion.** For u in O nonzero and B in E(F), a morphism g:C->C over F satisfying

beta o g = [u] o beta + B

exists if and only if

delta(B) = (1-u) z_m   in H^1(F,E[pi^m]).

Proof. In geometric coordinates any such morphism has form g(x)=[u]x+R with [pi^m]R=B: after subtracting [u]x its image lies in a fixed finite fiber of the isogeny, so is constant on the connected curve. Equivariance with twisted Galois action is exactly sigma(R)-R=(1-u)z_sigma. The existence of a division point R with this cocycle is equivalent to the claimed cohomological equality (adjust by an isogeny-kernel point to remove a coboundary). Conversely the equivariance descends g.

For u=-1 or i, multiplication by 1-u is invertible on E[pi^m]. Thus if B is allowed to be arbitrary, existence of a lift is equivalent to global-point origin of z_m over F, equivalently xi=0. But requiring B=0 is STRICTLY stronger: it is equivalent to z_m=0 itself, not just its Sha image vanishing. Nonzero global Kummer classes on genuine rank-two curves have nonzero z_m while xi=0. A nontrivial derivative cannot admit an unshifted lift of either unit, even if its rational origin is already known. If z_m=delta(P), the translation B=(1-u)P provides the needed correction.

In particular this criterion also applies over an anticyclotomic layer. If one could construct affine CM lifts there at arbitrarily large precision, or lifts of a class multiplied by p^b with m-b unbounded above, bounded capitulation would prove global origin of the bottom derivative. However finding the required B is exactly an isogeny Kummer comparison and has not been achieved without already knowing a suitable point.

## 7. Direct verification in the radical model: no hidden CM symmetry from the unit formula

Over a ray field J containing the relevant torsion, put q=p^m and A=A_(j,m), an actual weighted unit moment in J^*/J^{*q} from stage 06. Use the model Y^q=f(X)/A from stage 10, with f a normalized descent function of divisor q(T_dual)-q(O) and T_dual of exact order q. Normalize its Laurent leading coefficient at O to 1 in the parameter t=-x/y; f has pole of order q there. This is a normalization of f for the following function-field calculation. Any change by a scalar in the original comparison must be made consistently in A so as to preserve the same cover. The normalized Kummer convention can be chosen by this leading coefficient; it cancels scalar changes in degree-zero divisor evaluations.

Let u be a Gaussian unit and choose integer c congruent modulo q to the action of [u]^{-1} on the dual torsion generator, so [u]^{-1} T_dual=[c]T_dual. Then

D=([u]^{-1} T_dual)-(O)-c*((T_dual)-(O))

is a rational principal divisor on E/J: it has degree zero and trivial divisor class by the point description of Pic^0. Choose h with div(h)=D and Laurent leading coefficient 1 at O. Since [u] acts on the formal parameter with derivative u, comparing divisors and leading coefficients yields the exact identity

f([u]X) = u^(-q) h(X)^q f(X)^c.

If a self-map of the radical cover projects to the unshifted [u] on E, its new radical coordinate Y' must satisfy

(Y'/(u^(-1) h(X) Y^c))^q = A^(c-1).

The quotient is algebraic over J and lies in the function field of the geometrically integral cover; hence it is in J itself. Conversely if the right-hand side is a q-th power in J, this formula gives the rational lift, extending on the smooth proper curve. For u=-1 or i the integer c-1 is prime to p. Thus in these cases the lift exists exactly when A is a q-th power in J. This is a function-field proof of the unshifted special case in §6, independent of the cohomology calculation. If A is nontrivial, no such identity can hold even though the ordinary auxiliary theta function is invariant under the CM unit rotations. The Galois/CM symmetries of a torsion evaluation are not a substitute for the missing translation on the arithmetic cover.

The no-go statement uses nontriviality of the multiplicative moment in the NORMALIZED radical model, not an assertion that the underlying torsor is nontrivial. On the solved E_34 control, stages 07 and 08 give nonzero first moment residue logs at both q=5 and q=25. Under the earlier hypotheses identifying those moments with the derivative, this rules out the unshifted lifts in its actual Kummer cover. It is consistent with the previously proved rank two and rational origin.

## 8. Exact algebraic verification and reuse of the saved arithmetic controls

The companion theory-stage11-check.mjs was executed in isolated JavaScript with pinned Stage 07 and 08 JSON results. It does NOT re-evaluate any elliptic unit, compute a divisor on an unresolved torsor, or machine-prove the geometric theorems.

Finite surface classification: enumerate every Hermitian two-by-two matrix in the residue box, parameterized by d_1,d_2,x,y in Z/q and lambda=x+iy. For each matrix compute the two row sums using the chosen square root of -1 modulo q. Count every fiber of the row-sum map, independently test the determinant and diagonal intersection congruences on its kernel, and verify the split Gaussian norm identity for all matrices. Executed counts:

| p^a | all classes | kernel classes | index |
|---:|---:|---:|---:|
|5|625|25|25|
|25|390625|625|625|
|13|28561|169|169|

All 419811 residue-box matrices were checked. Each fiber has q^2 elements. There are 819 kernel determinant checks and 819 diagonal degree checks. In dimensions 2 through 5, for p=5,13,17 and exponents 1 through 3, 288 further exact Gaussian-integer determinant tests passed, with Hermitian lifts of prescribed zero-row-sum matrices. In the same range all 36 sharpness matrices B^*diag(q,1,...,1)B have the asserted determinant and row sums. These are finite algebra controls of the formulas, not data about the Neron-Severi image of an actual unresolved torsor.

The independent saved E_34 residue results from stages 07 and 08 were reused, without new curve search. For the conditional derivative comparison coefficients (2,2) mod 5 and (2,17) mod 25, calculate the predicted affine-lift translation coefficients of B=(1-u)P_eff, where P_eff denotes the corresponding finite Kummer combination of the two known points P,Q. Use the split component i->2 mod 5, i->7 mod 25. Results:

| q | u | translation coefficients in P,Q |
|---:|:---|:---|
|5|-1|(4,4)|
|5|i|(3,3)|
|5|-i|(1,1)|
|25|-1|(4,9)|
|25|i|(13,23)|
|25|-i|(16,11)|

All 36 comparisons of the predicted translation residues with (1-u) times the saved first-moment logs passed across the eight mod-5 and four mod-25 rows, including the obstruction to an unshifted lift for each unit. These are consistency checks by linearity on the already solved control, not new independent field-level Kummer equalities or actual graph constructions. In the conditional global interpretation from stages 07–08 one obtains lifts with those translations, but the control already has two known independent points; it cannot prove the desired unknown-rank implication.

Saved counts: 419811 surface classes, 1107 determinant checks (819+288), 819 diagonal checks, 36 sharp examples, 36 reused-residue checks. All PASS. The script and output are committed as theory-stage11-check.mjs and theory-stage11-results.json. Reproduce:

    node bsd/theory-stage11-check.mjs

The Node CLI was assembled from the functions actually run; no separate Mac execution or formal proof-assistant verification was performed.

## 9. Next research decision

The exact divisor lattice shows what an independent geometric argument must produce: an actual rational line bundle or correspondence whose Gaussian row-sum valuation is smaller than the critical scale of the cover. The naive pullback/difference sublattice cannot provide it, and an unshifted CM symmetry is obstructed even on the solved control. A shifted CM symmetry would suffice, but constructing its translation requires the same global arithmetic comparison as before.

A possible next approach is to inspect algebraic correspondences arising from auxiliary modular or Shimura curves, not just copies of the torsor. One must identify an actual map of Jacobians and its action on the torsor class, together with a rational divisor class of subcritical degree. Alternatively seek a genuinely new arithmetic comparison for the primitive elliptic-unit class. Merely computing the geometric NS group or manipulating its invariant classes cannot give a proof: the entire remaining obstruction is the descent of those classes. This stage establishes exact restrictions and certificates but has not provided the missing new class or a new rank equality. General BSD remains open. Do not assign a theoretical completion percentage or resume an expanding numerical census as a substitute.
