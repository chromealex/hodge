# Stages 57–58 — scalar spin operator and a rational elliptic parabolic model

## Status and scope

This stage verifies a second, known differential construction of the rank-four spin system of the sextic Dwork fourfold. The Yifan Yang pullback of the fifth-order hypergeometric operator with parameters (1/6,1/3,1/2,2/3,5/6) is the specialization of equation (3.11) of Almkvist–van Straten–Zudilin (2011) and appears as AESZ 95 in Doran–Malmendier, Table 23. We verify its entire exterior-square equation, its quadratic transformation to a Hadamard product, and exact elliptic Picard–Fuchs identities. These are reproductions and specializations of established differential methods, not a novelty claim.

An additional argument identifies a candidate rational weight-three variation from the parabolic cohomology of two explicit elliptic families. On a common quadratic parameter cover its primitive exterior square, Tate twisted by one, should be isomorphic to the invariant Dwork variation as a **rational variation of Hodge structure**. The argument uses the earlier irreducible rank-five monodromy result, the period realization described below, parabolic purity and the theorem of the fixed part. It is not a constructed algebraic or motivated correspondence; the geometric and Hodge-theoretic steps require independent expert review. In particular it does not show that the ordinary rational Hodge endomorphisms of a special fiber are absolute or motivated.

The original invariant Betti Hodge rank remains unknown (zero or one). Neither special-fiber rank bound changes. We have not proved the general Hodge conjecture or the conjecture for these two fibers.

## 1. Exact scalar exterior square

Let z=t^6, x=1/z, and theta=x*d/dx. The rational z-model residue period in stage 54 obeys the operator

    L5 = theta^5 - x product_(j=1)^5(theta+j/6).

The known Yifan Yang pullback for this specialization is

    L4 = (1-x)^2 theta^4 + 4x(x-1) theta^3
         + (427 x^2-337 x)/72 theta^2
         + (278 x^2-193 x)/72 theta
         + 715 x^2/768 - 755 x/1296.

Here coefficients are written on the left of the powers of theta. Let y_i,y_j be solutions of L4. For any local branch of the indicated algebraic factor,

    g_ij = (1-x)^(3/2) (y_i theta y_j-y_j theta y_i)

is a solution of L5. These six exterior products span the five-dimensional solution space of L5.

Proof by exact differential-module computation: the monic theta companion connection A of L4 acts on the four normalized jet coordinates (y,theta y,theta^2 y,theta^3 y). On their pairwise antisymmetric products the induced 6x6 connection B is obtained by the Leibniz rule, verified independently in a test. Starting with the row e=(1,0,0,0,0,0), form the six rows e_0,...,e_5 by

    e_0=e,
    e_(k+1)=theta(e_k)+e_k B + [3x/(2(x-1))] e_k.

The last term is the logarithmic theta derivative of (1-x)^(3/2). The program verifies the exact rational identity sum_(k=0)^5 L5[k] e_k=0, where L5[k] is the left coefficient of theta^k. A five-row minor at x=1/2 equals -247/18 (columns 0 through 4), proving that the scalar period map has rank five. The proof does not rely on fitting finite Taylor coefficients.

Work on the double cover x=-4r/(1-r)^2 with r outside {0,1,-1,infinity}. This is finite etale over x outside {0,1,infinity}; the two critical values 1 and infinity are removed. Since 1-x=(1+r)^2/(1-r)^2, the scalar gauge is single-valued and rational after choosing its sign on this cover. The rank-five solution local system remains irreducible after this cover by the earlier full connected monodromy. The rank-four local system must then be irreducible: if it has an invariant subspace of dimension 1 or 3, its exterior square has an invariant subspace of dimension 3 (respectively the wedge with the line or the exterior square of the 3-space), which can neither fit inside the one-dimensional kernel nor surject onto the irreducible rank-five quotient. If it has an invariant two-plane, its wedge with the whole space has dimension 5 and contains its invariant exterior-square line. If that 5-space surjected onto the rank-five quotient, the restriction would be an isomorphism carrying the invariant line to an invariant line, a contradiction. Otherwise it maps to zero, also impossible. This avoids inferring rank-four irreducibility merely from its scalar equation's order.

## 2. Hadamard product and all-order recurrence

For a in {1/6,1/3} put

    G_a(q) = 2F1(a,1-a;1;q),
    f_a(v) = (1-v)^(-1) G_a(v/(v-1)).

Let H(r) be the Hadamard product of f_(1/6) and f_(1/3), meaning the coefficientwise product of their Taylor series at zero. With x=-4r/(1-r)^2, the complete operator comparison in spin_operator.py proves that

    H(r) = (1+r)/(1-r)^2 * y(x)

for the normalized analytic solution y of L4. This is the known quadratic Hadamard transformation from Theorem 5.1 of Almkvist–van Straten–Zudilin, using the r coordinate in the proof (p. 284). In order to avoid a parameter-normalization ambiguity in the printed formulas, the program verifies the transformed operator directly. The four jet rows have determinant (1+r)^6/(1-r)^6.

For completeness the Hadamard relation is also certified at every Taylor order. Write s=a(1-a)+b(1-b), p=a(1-a)b(1-b) with a=1/6,b=1/3. The Hadamard operator Lh is the degree-six polynomial in r with coefficients in theta_r explicitly given in operators(). The individual Legendrian series satisfy the second-order operator

    theta_v^2-v(2 theta_v^2+2 theta_v+1-a(1-a))
                  +v^2(theta_v+1)^2.

Its coefficient recurrence is

    n^2 f_n=(2n^2-2n+1-a(1-a)) f_(n-1)-(n-1)^2 f_(n-2).

To prove the Hadamard recurrence, tensor the two 2x2 recurrence matrices after clearing the denominator n^2 in each. Propagate the tensor state from index n-6 through n. Substitute these rows, with all common denominators cleared, into the Lh recurrence. The four coefficients of the resulting row are identically zero as polynomials in n. This proves the recurrence for n>=7; orders 0 through 6 are checked separately, and the analytic solution normalized at zero is unique by its nonzero n^4 coefficient. This provides an all-order proof, not a finite numerical check. Tests independently verify the full two Gauss pullbacks and the first 51 Hadamard coefficients. For example H_1=217/324.

The two special parameters give

| z | x | quadratic equation for r | field |
|---|---|---|---|
| 1331/8 | 8/1331 | 4 r^2+2654 r+4=0 | Q(sqrt(33)) |
| 125/27 | 27/125 | 27 r^2+446 r+27=0 | Q(sqrt(10)) |

The roots are nonzero and reciprocal. The two real quadratic fields here are parameter fields of the double cover; they are NOT fields of Hodge endomorphisms of the spin motive.

## 3. Two explicit elliptic families

Take the smooth projective completions of the following Weierstrass curves over q outside {0,1,infinity}:

    E1(q): y^2 = u^3-3u+2-4q,
    E2(q): y^2 = u^3+(u+q/27)^2/4.

Their cubic discriminants are respectively -432q(q-1) and -q^3(q-1)/314928. Their periods of du/y solve the Gauss equations with a=1/6 and 1/3, respectively. Here is an exact verification. For each curve let P(u,q) denote its cubic. With omega=du/y, the numerator over P^(5/2) of

    q(1-q) d_q^2 omega+(1-2q) d_q omega-a(1-a)omega

equals R_u P-(3/2)R P_u, where the certificate gives the following polynomials:

    R1=5u^4/18-7u^2/6+(2/9-4q/9)u+2/3,
    R2=4u^4/9+4u^3/27+(q/243+1/108)u^2
                       +(-q^2/13122+q/2916)u.

Thus the expression is the exact differential d_u(R/P^(3/2)). This proves the period equations after integration along flat closed cycles. Near q=0 a cycle around the colliding pair of roots has a finite nonzero analytic period: the local double-root limit of du/y has a nonzero residue on the normalization, and the contour around the two roots gives that residue in the limit. The regular analytic Gauss solution normalized at zero is unique, so this period is a nonzero constant times G_a(q). The Gauss system is irreducible, by the disjoint hypergeometric parameters (the lower parameters are 1,1); the analytic continuations of the nonzero period span the full rank-two solution space. In particular the period comparison gives the actual local monodromies, not just one formal series.

Pull back each curve by q=v/(v-1), and use the relative one-form

    omega_a(v) = (1-v)^(-1) du/y.

The normalized local analytic period is f_a(v). The relative H^1 local systems L_a are rational polarizable weight-one variations on P^1 minus {0,1,infinity}. At v=0 and infinity their monodromies are nontrivial unipotents of rank two; at v=1 the eigenvalues are exp(2*pi*i*a), exp(2*pi*i*(1-a)) up to inversion. In particular neither eigenvalue is 1. These assertions follow from the Gauss local exponents, the nontrivial repeated-exponent logarithmic solutions at q=0 and 1, and the rational variable/gauge transformation.

## 4. A rank-four pure rational variation from parabolic cohomology

For r outside {0,1,infinity}, set

    B_r=P^1_v minus {0,1,r,infinity},
    L=L_(1/6)(v) tensor L_(1/3)(r/v),
    W_r=H^1(P^1_v, j_* L).

Equivalently W_r is the image of H_c^1(B_r,L) in H^1(B_r,L). The tensor variation L is polarizable of weight two, realized on the fiber product of the two elliptic families over B_r. Parabolic cohomology is pure of weight three and polarized by the standard theorem of Zucker (or the intermediate extension and proper direct image of pure Hodge modules). In the relative situation over the r-line, the same construction gives a rational polarizable variation on the smooth configuration locus: the four punctures are disjoint sections, the local monodromy types are constant and the intermediate extensions restrict fiberwise. One may formulate this using the smooth open of the proper Hodge-module direct image, with the local configuration trivializations to ensure no extra singular parameter on that locus. The needed standard purity and variation assertion is part of the mathematical proof, not a unit-test output.

The rank is exact. The local invariant dimensions at v=0,1,r,infinity are 2,0,0,2. At 0 and infinity both factors have a nontrivial 2x2 unipotent Jordan block (possibly inverse), whose tensor product has a 2-dimensional fixed space. The other two local monodromies have no invariant vector, since precisely one factor has finite monodromy with no eigenvalue 1. Thus H^0(P^1,j_*L)=0 and H^2=0 by duality. The Euler characteristic of the middle extension is

    (2-4)*4+2+0+0+2=-4.

Consequently W has rank four.

The Hadamard period is realized in W. On B_r consider the differential form with values in the de Rham tensor local system

    omega_(1/6)(v) tensor omega_(1/3)(r/v) * dv/v.

It defines a class in H^1(B_r,L_C), as the base is a complex curve and the form is holomorphic there. Its restriction to local H^1 at every deleted point is zero. At 1 and r the local H^1 is the cokernel of monodromy minus the identity, which is zero. At 0, pair the form with arbitrary local flat tensor cycles: the first period grows at most logarithmically, and the second grows as O(v log(v)) (because its argument tends to infinity and its Legendrian gauge contributes one inverse power). Including dv/v, the integral around a shrinking loop paired with an invariant dual cycle tends to zero, bounded by O(epsilon*(1+|log epsilon|)^2). This proves zero in the local H^1 by its perfect pairing with invariant dual cycles. At infinity use 1/v as the coordinate and interchange the two factors, with the same estimate. By the parabolic restriction sequence the class belongs to W_C.

For |r| small choose a circle |r|<|v|<1. Use the two analytic-period cycles of the elliptic families on this circle. They are invariant under the respective unipotent monodromies, so their tensor supplies a closed coefficient cycle along the circle. Equivalently it is the product of the two elliptic one-cycles transported around the circle in the threefold. Pairing with the class just described gives, up to a constant nonzero factor,

    (1/(2*pi*i)) integral f_(1/6)(v) f_(1/3)(r/v) dv/v = H(r).

Termwise integration is justified by uniform convergence on a fixed circle strictly between the two radii; it extracts equal exponents. The algebraic differential class is a single-valued relative de Rham section on the smooth open, and these period functions continue as periods of that section on flat cycles.

The analytic continuations of H(r) span the rank-four solution space of Lh, because Lh is the quadratic pullback and gauge of the irreducible L4 on the common cover established in sections 1–2. All these continuations are periods of W. Since W has rank four, the map from its dual flat system to the scalar solution system is a complex local-system isomorphism. This identifies the parabolic geometric system with the scalar differential spin system, not merely its holomorphic solution. The period map, local restriction argument, and relative Hodge purity deserve independent review; this is a proof candidate rather than a certified computational theorem.

## 5. Rational Hodge comparison via the fixed part

On the common quadratic cover let V be the rank-five invariant primitive rational variation of the Dwork fourfold, of weight four. The scalar period comparison above gives a surjective complex local-system map from the exterior square of the dual of W to the dual of V. The scalar gauge is single-valued on the cover, and its kernel has rank one. The polarization of W supplies the flat exterior-square Tate line; this line must map to zero since the target is irreducible of rank five. Thus the induced complex isomorphism is between the primitive exterior square of W and V (with the matching dual convention). In cohomology the correct weight-four object is

    P = (Lambda^2 W)_prim(1).

The notation prim here means the kernel of the symplectic contraction, equivalently the complement to the polarization line; both are rational subvariations. A Tate twist by one reduces weight six to four.

Both P and V are rational local systems. The complex space of flat intertwiners has dimension one by irreducibility, so the same space of rational intertwiners has dimension one: it is the kernel of linear equations over Q, and base extension commutes with the kernel (one can use finitely many monodromy generators). Its nonzero rational element is invertible. This statement does not require the scalar period normalization to be rational.

Now apply the theorem of the fixed part to the polarizable pure variation Hom(P,V) on the smooth algebraic parameter curve. Its weight is zero. The space of global flat sections is a rational Hodge structure, with Hodge decompositions compatible with evaluation at each fiber. By the preceding paragraph it has dimension one over Q. A one-dimensional rational Hodge structure of weight zero necessarily has type (0,0), by complex conjugation. Hence the rational intertwiner is a morphism of variations of Hodge structure, and is an isomorphism. This is the proposed rational VHS comparison; it uses the standard fixed-part theorem, not an assumption that all Hodge tensors are absolute. If the construction of W as a variation or its scalar period identification is restricted initially to a smaller smooth algebraic open, an isomorphism of local systems and filtrations extends over points where both variations extend by analytic continuation; the target special r values lie in the good configuration locus.

It follows from the Hodge vector of V that W has weight-three Hodge types (3,0),(2,1),(1,2),(0,3), each of dimension one. To see it, the four p-indices of W occur in two pairs summing to 3, and the two largest sum to 5 because the top p-index of (Lambda^2 W)_prim(1) is 4. This forces the two largest to be 3 and 2, and the other two to be 0 and 1.

Through this comparison, the two endomorphism cases of stage 54 may be posed on the geometric parabolic Hodge structure itself. Its primitive exterior square corresponds to trace-free symplectically self-adjoint endomorphisms after weight normalization. A nonzero rational (2,2) vector would yield a trace-zero self-adjoint Hodge endomorphism whose square is a positive rational multiple of the identity. The split case gives a rank-two Hodge substructure of type (2,1)+(1,2); after a Tate twist this is the H^1 of an elliptic curve up to isogeny. Its inclusion into W remains an ordinary Hodge morphism, not automatically a motivated correspondence. The other case is real quadratic multiplication with the two different pairs of Hodge types at the two real embeddings. Neither case is excluded here.

## 6. What remains, and references

The distinction between the global fixed-part argument for a one-dimensional space of intertwiners of variations and the **special-fiber** Hodge endomorphisms is essential. The former does not prove that the comparison is algebraic, motivated, or compatible with the arithmetic realizations. In particular it does not give a new inclusion of the special-fiber Betti Mumford–Tate group or exclude ordinary rational Hodge endomorphisms. Being constructed from elliptic families by taking base cohomology is not the same as belonging to the tensor category generated by H^1 of fixed abelian varieties; the stage-54 obstruction to a motivated abelian-type description is not contradicted.

The previous arithmetic obstruction therefore still needs the missing theorem on ordinary Hodge classes. The exact geometric endomorphism question is better specified, but no rational vector of unrestricted height has been excluded by this stage.

References:

- G. Almkvist, D. van Straten, W. Zudilin, Generalizations of Clausen's Formula and Algebraic Transformations of Calabi–Yau Differential Equations, Proc. Edinburgh Math. Soc. 54 (2011), 273–295, DOI 10.1017/S0013091509000959, equations (3.11), (4.7) and Theorem 5.1 with the parameter transformation in its proof. The primary article and page images were inspected.
- C. Doran, A. Malmendier, Calabi-Yau Manifolds Realizing Symplectically Rigid Monodromy Tuples, arXiv:1503.07500v3, section 8.3, Table 23 (AESZ 95). The table was inspected in the author-hosted PDF. No claim that this paper directly constructs the needed threefold in the odd case.
- S. Zucker, Hodge theory with degenerating coefficients: L2 cohomology in the Poincare metric, Ann. of Math. 109 (1979), 415–476; standard parabolic purity and intersection cohomology of polarizable variations on curves. For a discussion see Doran et al., Calabi–Yau threefolds fibred by high rank lattice polarized K3 surfaces, DOI 10.1007/s00209-019-02279-9.
- W. Schmid, Variation of Hodge Structure: The Singularities of the Period Mapping, Invent. Math. 22 (1973), 211–319, theorem of the fixed part (7.22); C. Peters, Monodromy of Variations of Hodge Structure, Acta Appl. Math. 75 (2003), 183–194.
- The original Patrikis PDF was again inaccessible through the browser; this independent route does not use his lift theorem.

Reproduce:

    python3 spin_operator.py
    python3 -m unittest discover -s tests -p test_spin_operator.py -v

The tests certify rational-function identities, ranks of differential maps, exact recurrence relations, elliptic differential identities and finite local linear algebra. They do not prove the standard Hodge theory theorems or independently verify the whole geometric comparison. No proof of the general Hodge conjecture or of either special fiber is claimed.
