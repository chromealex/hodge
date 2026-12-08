# HODGE — stages 79–80: classify the linear cycles and reduce constructive algebraicity to divisor defects

Base: e09c82280eda884b2367f3a66b713d1f8ae71a04.

Proof-first policy. This stage proves elementary geometric statements about the whole smooth sextic Dwork pencil and gives a general reduction of the constructive algebraic-cycle problem for projective hypersurface fourfolds. It does not assert a proof of the remaining Hodge conjecture, nor does it introduce a numerical search. The equality E_Hodge=E_alg remains open.

## 1. Independence of small sets of powers

Lemma. Let L_1,...,L_r be nonzero pairwise nonproportional linear forms on a complex vector space of dimension at least two. If r <= d+1, the homogeneous polynomials L_i^d are linearly independent.

Proof. Choose a general two-dimensional linear subspace on which the restrictions of the forms are nonzero and pairwise nonproportional. Such subspaces exist: each condition fails on a proper closed subset, since any pair of nonproportional forms admits a two-plane on which it is linearly independent. On the chosen two-plane choose coordinates so that none of the forms has zero coefficient of the first variable. After rescaling, the forms are u+lambda_i v with distinct lambda_i. Compare coefficients of u^(d-j)v^j for j=0,...,r-1 in a linear relation. The nonzero binomial coefficients can be divided out, leaving an invertible Vandermonde matrix. This proves the lemma.

## 2. A small projective line arrangement lemma

Lemma. A nonempty arrangement of at most six distinct lines in P^2_C in which no point lies on exactly two arrangement lines is a pencil (all lines pass through one point; for a single line choose any point of it).

Proof. If the lines are not concurrent, each line has at least two distinct intersection points with the other lines. At each such point it meets at least two other lines. For r <= 4 this is impossible, since each line meets only r-1 <= 3 other lines. For r=5, the four other lines must be grouped into two groups of size two. Every line therefore has exactly two triple points and no other intersection points. The number of incidences of lines with triple points would be 5*2=10, but it is divisible by 3. Contradiction. For r=6, the five other lines must be grouped into sizes two and three. Every line has one triple and one quadruple point. The number of incidences with quadruple points is 6, but is divisible by 4. Contradiction. This exhausts the possibilities. The lemma is specific to the small arrangement size; it is not an assertion about arbitrary complex line arrangements.

## 3. All planes on the sextic Dwork pencil

Theorem. For the hypersurface

    X_t: sum_(i=0)^5 x_i^6 = 6t product_(i=0)^5 x_i

in P^5_C, there are no projective linear planes P^2 in X_t when t is nonzero. When t=0 the planes are exactly the 3240 standard paired-coordinate planes.

Proof. Suppose P^2 is a linear plane on X_t. Write the six restricted coordinate functions as linear forms l_i in three homogeneous coordinates u,v,w on the plane. They span a vector space of dimension three, since the map to P^5 is a linear embedding.

If a coordinate vanishes identically, then the equation on the plane is sum_i l_i^6=0, with at most five nonzero forms. Group the nonzero forms into proportionality classes, write each class as nonzero scalar multiples of a chosen L_j, and sum the sixth powers within the class to obtain a coefficient A_j. Lemma 1 implies that all A_j=0. Thus each nonzero class contains at least two forms. There are at most two such classes, which cannot span three dimensions. Consequently all six l_i are nonzero.

If t=0, the same independence forces every A_j=0. There are at least three proportionality classes because the six forms span dimension three, and at most three because each class contains at least two forms. Hence there are exactly three classes, each containing exactly two forms. The representatives are linearly independent, and within each pair the ratio of the two forms has sixth power -1. Conversely such a paired-coordinate plane is visibly contained in X_0. There are 15 unordered partitions of the six coordinate indices into pairs and six choices of ratio for each pair, giving 15*6^3=3240 distinct planes. Distinctness follows from the unique partition into proportionality classes and the unique ratio for a fixed order within each pair. The paired-coordinate construction is classical; no priority claim for the Fermat count.

Now suppose t != 0. Keep all the proportionality classes, and call L_j active if A_j !=0. The polynomial identity becomes

    sum_(active j) A_j L_j^6 = c product_j L_j^(m_j),

where c !=0 and m_j is the number of forms in class j. There is at least one active form since the right side is a nonzero polynomial. On the line L_i=0 for an active i, the right side vanishes. The restrictions of the other active forms are nonzero binary linear forms. Group them into proportionality classes on that line; such a class is exactly the set of other active lines meeting L_i at one specified point. Distinct binary sixth powers are independent by Lemma 1, since at most five other active forms occur. Thus each class must have zero aggregate coefficient. A class consisting of a single other active form cannot have zero aggregate coefficient. Therefore the active line arrangement has no point incident to exactly two active lines.

By Lemma 2 all active lines form a pencil. Equivalently their defining forms span a space of dimension at most two. Choose coordinates so that the left side belongs to C[u,v] and has no w dependence. The nonzero right side is a product of the linear forms L_j, including inactive ones. Viewed as a polynomial in w over the integral domain C[u,v], its degree is the sum of the w degrees of the nonzero factors, counted with their multiplicities. Therefore every L_j is independent of w. This contradicts the rank-three condition on the original six forms. This proves the theorem, including for all nonzero smooth parameters and, set-theoretically, the nonzero singular parameters as well.

This is an exact algebraic argument, not an enumeration of possible coefficients of planes. The result restricts a particular constructive strategy: no linear plane can supply an invariant algebraic class at either non-Fermat special fiber, or at any other nonzero parameter. It does not prohibit higher-degree surfaces.

## 4. The relative scheme of planes is reduced and supported at Fermat

Let S=A^1_C minus {t^6=1}. The relative scheme of planes is the closed subscheme of Gr(3,6) x S defined by vanishing of the restriction of the sextic equation to the universal three-dimensional subspace. By section 3 its closed points are exactly the 3240 planes over t=0.

We show that its Zariski tangent space at every one of these points is zero. Permute coordinates and write the plane as

    x0=eta1*u, x1=u, x2=eta2*v, x3=v, x4=eta3*w, x5=w,
    eta_i^6=-1.

In a Grassmannian chart an infinitesimal deformation of the plane replaces x0,x2,x4 by eta1*u+epsilon*l1, eta2*v+epsilon*l2, eta3*w+epsilon*l3, where l_i are arbitrary linear forms in u,v,w and epsilon^2=0. The other coordinates are unchanged. Simultaneously deform the parameter to epsilon*tau. The coefficient of epsilon in the restricted sextic is

    6*(eta1^5*u^5*l1 + eta2^5*v^5*l2 + eta3^5*w^5*l3
       - tau*eta1*eta2*eta3*u^2*v^2*w^2).

The nine monomials in the three products u^5*l1,v^5*l2,w^5*l3 and the single monomial u^2*v^2*w^2 are all distinct. Their coefficients must all vanish, so l1=l2=l3=0 and tau=0.

Since the relative scheme is finite type and has a finite set of closed points, it is zero dimensional. At each local ring, the maximal ideal modulo its square is zero by this tangent computation; Nakayama's lemma implies that the maximal ideal is zero. Hence the scheme is precisely a disjoint union of 3240 reduced points over C, all at t=0. In particular the plane orbit cycle from stage 77 has no continuation by a flat family of planes over a nonconstant parameter, even infinitesimally. This strengthens the earlier period argument specifically for the actual plane cycles. The tangent calculation does not exclude other Hilbert polynomials or other kinds of cycles.

## 5. A divisor-class-group reduction for primitive algebraic classes

The following constructive reduction works for any smooth projective complex hypersurface fourfold X in P^5 of degree e, not just Dwork. Let h be its hyperplane class. By weak Lefschetz and the exponential sequence, Pic(X)=Z[O_X(1)]. Write prim for projection of H^4(X,Q) onto the orthogonal complement of h^2:

    prim(v)=v-((v.h^2)/e)*h^2.

For Dwork one may compose prim with diagonal averaging to obtain the primitive invariant projector.

### A. Every irreducible surface lies in an integral normal ample divisor

Let Z be an irreducible closed reduced surface in X. For m sufficiently large, I_Z(m) is globally generated. Consider its complete linear system of sections. Outside Z the system is base-point-free, so a general member D is smooth there by Bertini in characteristic zero. At a smooth point p of Z, the conormal fiber I_Z/(I_Z^2) at p has dimension two, and global generation of I_Z(m) gives a surjection of sections onto this fiber, up to the one-dimensional twisting fiber. A section with nonzero conormal value at p cuts out a divisor smooth at p. The condition is a nonempty Zariski open condition on sections. Choose a section both smooth outside Z and smooth at some such p. Then the singular locus of D is contained in a proper closed subset of Z and has dimension at most one.

The divisor D is an effective Cartier divisor of class m*h in the smooth integral X, hence Cohen-Macaulay and pure of dimension three. It is regular in codimension one (its nonsmooth locus has codimension at least two). Serre's R1+S2 normality criterion gives normality. It is connected: the sequence O_X(-m)->O_X->O_D gives H^0(O_D)=C, because H^0(O_X(-m))=0 and H^1(O_X(-m))=0. The latter follows from the ambient hypersurface exact sequence and intermediate cohomology vanishing of line bundles on projective space. A connected normal scheme is integral here, since normal irreducible components are disjoint. Thus D is integral, normal and ample. The surface Z is a prime Weil divisor on D.

### B. Cartier divisors contribute only the ambient class

For any integral normal ample divisor D in X, Pic(X)->Pic(D) is an isomorphism by Grothendieck-Lefschetz (SGA 2, Expose XII, Corollaire 3.6). In our hypersurface setting the relevant negative line bundle vanishings can also be checked directly: D is a complete intersection of two positive-degree hypersurfaces in P^5 because restriction of degree m polynomials is surjective, and the Koszul resolution gives H^1(D,O_D(-l*m))=H^2(D,O_D(-l*m))=0 for l>0. The ambient X is smooth, so the local complete intersection hypothesis of the cited Picard restriction form holds. This theorem concerns Picard groups, not equality of class groups for every special singular D. Do not apply a theorem on a general hyperplane to arbitrary members of a system with prescribed base locus.

Write Cl(D) for the group of Weil divisors modulo rational equivalence, equivalently CH_2(D) for the integral normal threefold. The closed immersion i:D->X pushes these classes to CH^2(X). Every Cartier class on D is the restriction of a multiple of O_X(1). If D has degree m as a divisor on X, pushing such a class forward gives an integer multiple of m*h^2, by the projection formula. It follows that the map

    Cl(D)_Q -> H^4(X,Q)_prim,
    z -> prim(cl_X(i_*z))

kills Pic(D)_Q and factors through the quotient Cl(D)_Q/Pic(D)_Q, the rational failure of factoriality. The same holds after diagonal averaging on Dwork, even if D itself is not G-invariant.

Combining A and B proves that the primitive algebraic subspace of H^4(X,Q) is precisely the sum of the images of these quotient groups over integral normal ample divisors D. Indeed every surface gives such a Weil divisor by A, and conversely every element of a quotient maps to an algebraic class after primitive projection (the ambient class is algebraic). For Dwork the invariant primitive algebraic subspace is the sum of the projected images. In particular if D is Q-factorial its contribution is zero. Non-Q-factoriality is necessary for a nonzero contribution but not sufficient: the image can vanish in cohomology or after the diagonal projector. One must compute the actual pushforward.

### C. Explicit geometric example and remaining obligation

At Fermat take D cut out by x0=eta*x1. It is the projective cone, with vertex in the x1 direction, over the smooth Fermat sextic surface in the remaining four coordinates. It is integral and normal, being a hypersurface with its only singular point at the vertex. It contains the plane L of stage 77 as the cone over a line on that surface. Its Weil divisor L cannot be Q-Cartier: otherwise by B its pushforward would be ambient, whereas its primitive invariant projection is the nonzero alpha calculated in stage 77. This gives an explicit example of the defect construction.

At any smooth Dwork parameter the invariant (2,2) space is one dimensional over C. Therefore producing even one Weil divisor in one integral normal ample threefold D whose pushforward has nonzero primitive invariant projection would prove algebraicity of all invariant rational Hodge classes on that fiber. Conversely a fiber with an invariant algebraic class has such a divisor. This is a constructive reformulation, not an argument proving that a rational Hodge class must arise from one of the quotient groups. The latter implication is exactly the missing step. At the two arithmetic test fibers, the earlier no-algebraic-class result, if correct, says all these projected images vanish; it still does not determine the ordinary rational Hodge rank.

## 6. Status and next proof-first task

The line arrangement and polynomial arguments are self-contained, and the tangent calculation determines the entire relative plane scheme. The class-group reduction uses standard Bertini, Serre normality, Lefschetz and cycle functoriality, with the hypotheses spelled out. It gives a concrete constructive target for higher-degree geometry and rules out the plane mechanism without searching candidates.

No new period or lattice-height computations were performed. No program or regression suite was needed for these algebraic proofs, and no numerical test outcome or CI pass is claimed. The earlier conditional Chow-projector proof and the two arithmetic fibers were not independently reverified. Independent mathematical review of this proof is still necessary; no novelty or priority claim.

Next: investigate explicit singular threefold sections whose Weil divisor classes can be described geometrically, and whether their projected cycle classes account for all ordinary invariant Hodge points, rather than only constructing isolated examples. Do not assume the reverse inclusion E_Hodge subset E_alg or the absoluteness of isolated Hodge classes.

References:
- Classical Grothendieck-Lefschetz Picard restriction, SGA 2, Expose XII, Corollaire 3.6. A stated version with negative line bundle vanishings is Lemma 5.7 in the article at https://arxiv.org/abs/2010.05884 ; relevant indexed excerpt checked, not the entire article.
- G. V. Ravindra and V. Srinivas, The Grothendieck-Lefschetz theorem for normal projective varieties, J. Algebraic Geom. 15 (2006), 563–590. Its class-group theorem concerns a general member of a base-point-free ample system, not all singular members containing a prescribed surface.
- More on G-flux and general Hodge cycles on the Fermat sextic, JHEP 06 (2024) 046, DOI 10.1007/JHEP06(2024)046. The earlier Fermat linear-cycle construction is known.
- C. Voisin, Hodge loci and absolute Hodge classes, Compos. Math. 143 (2007), 945–958, DOI 10.1112/S0010437X07002837. The abstract and indexed excerpts do not supply a theorem making all isolated Hodge points absolute; no such inference is made here.
