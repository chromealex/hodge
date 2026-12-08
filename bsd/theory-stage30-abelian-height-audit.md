# BSD — canonical-height obstruction to compatible abelian splitting towers

Follow-up to theory-stage30-adelic-one-motive-audit.md at dd49a7af. We investigate canonical heights as an arithmetic input distinct from the ordinary Selmer-module identities. The result is a uniform positive lower bound on normalized heights of abelian-field points on nontrivial primary CM torsors, strengthened by the torsor period, and a consequent obstruction to compatible point towers over the maximal abelian extension. Neither the existence of the necessary small-height points nor the vanishing of the divisible part of Sha is established. No numerical experiment, proof-assistant verification, or claim of originality is made.

## 1. Published height theorem

Matthew H. Baker, Lower bounds for the canonical height on elliptic curves over abelian extensions, IMRN 2003, no.29, 1571–1589, DOI 10.1155/S1073792803212083, https://academic.oup.com/imrn/article-abstract/2003/29/1571/764194 and https://arxiv.org/abs/math/0212132 . The published abstract was checked. For a CM elliptic curve E over a number field K there is a constant c(E/K)>0 such that every nontorsion point in E(K^ab) has canonical height at least c(E/K).

Joseph H. Silverman, A lower bound for the canonical height on elliptic curves over abelian extensions, J. Number Theory 104 (2004), 353–372, DOI 10.1016/j.jnt.2003.07.001, https://arxiv.org/abs/math/0305041 . The abstract confirms the extension of this property to general elliptic curves. We only need Baker's CM case.

Jonathan Jenvrin, Explicit uniform lower bounds for the canonical height on elliptic curves over abelian extensions, arXiv:2511.19712 (24 November 2025), https://arxiv.org/abs/2511.19712 . The abstract states an explicit version depending on the degree of the base and the j-invariant. We have not independently verified the proof or used its numerical constant.

The following deduction uses the qualitative positive constant only. We distinguish the abelian field from an arbitrary algebraic extension. Over the algebraic closure, n-division points of any nontorsion point P have height hhat(P)/n^2, so no such positive lower bound exists there.

## 2. Vanishing of a torsion-coefficient obstruction over the abelian field

Fix E=E_n:y^2=x^3-n^2*x over K=Q(i), and a good split prime p>=5. Put F=K^ab and G=Gal(F/K). Write B=E(F)_tors and A=E(F)/B, discrete continuous G-modules. All torsion of E is in F because the Galois action commutes with the full CM ring, and the torsion modules have rank one over the corresponding CM residue rings. In particular E[p^infinity] splits into two cyclic-divisible CM constituents.

Each constituent has nontrivial residual action on its connected prime's inertia group: at the corresponding place of K above p the local field is Q_p, the ordinary unramified constituent is trivial on inertia, and the determinant is the cyclotomic character. The other constituent is therefore nontrivial mod p on some inertia element. This argument is also given in earlier stages; no full surjectivity of the global CM characters is needed.

For either constituent M of E[p^infinity], choose g in G whose scalar action differs from 1 by a p-adic unit. Since G is abelian, for any continuous 1-cocycle z on G, the cocycle identity for gh=hg gives
    (g-1) z(h) = (h-1) z(g).
Invert g-1 on M: this expresses z(h) as the coboundary of (g-1)^(-1)z(g). Applying the argument separately to the two constituents proves H^1(G,E[p^infinity])=0. This is the elementary central-element (Sah) argument, with the full cocycle identity supplied here.

Any continuous cocycle into B has finite image by compactness of G and discreteness of B. Project to its p-primary and prime-to-p parts. The former is a coboundary by the preceding argument; the latter has image killed by a fixed integer prime to p. Thus H^1(G,B) has no p-primary torsion, and its image in H^1(G,E(F)) has no nonzero p-primary element either (each of its elements has order prime to p).

Consequently the map
    H^1(G,E(F)) -> H^1(G,A)
is injective on its p-primary subgroup by exactness. This is not a vanishing assertion for H^1(G,E(F)) itself; A can have nontrivial Galois cohomology. We have not proved that every Sha torsor splits over F.

## 3. Uniform height inequality for abelian-field points of a torsor

**Proposition.** Let C/K be an E-torsor whose class xi has exact order N=p^m>1. Choose any K-morphism f:C->E equivariant for multiplication by N (one exists since N xi=0). If x belongs to C(F), then

    hhat_E(f(x)) >= c(E/K) * N*(N-1)/2.                 (1)

Here hhat_E uses the same normalization as Baker's constant. The conclusion is valid for every such f and every such x, without assuming local solubility or finite Sha.

Proof. Choose t in C(Kbar) with f(t)=O. Define the nonnegative normalized height
    h_C(y)=hhat_E(f(y))/N^2=hhat_E(y-t).
The difference y-t uses the torsor action of E. Different choices of t with f(t)=O differ by N-torsion, which leaves this height unchanged. A different K-map f may translate the height origin, but the bound is proved for every choice. For every g in G, h_C(gx)=h_C(x), because f is K-defined and the canonical height is Galois invariant.

The cocycle d(g)=gx-x in E(F) represents xi under inflation (up to a fixed sign, irrelevant for order). Since the torsor has an F-point, inflation identifies this cohomology class with the corresponding class over K. In particular it has exact order N. Its image in H^1(G,A) also has exact order N by section 2.

Let H={g in G: d(g) belongs to B}. The cocycle property shows this is a subgroup; it is open since d is continuous with finite image. Put r=[G:H]. The cocycle projected to A vanishes on H. Restriction/corestriction therefore gives r times its class zero in H^1(G,A), so N divides r. In particular r>=N. Equivalently r counts the distinct conjugates of x modulo torsion translation; the Galois orbit is finite and that equivalence relation is G-invariant.

Take one representative x_i of each of these r classes, and put P_i=x_i-t in E(Kbar). They all have canonical height h_C(x). For i!=j their difference P_i-P_j=x_i-x_j is a nontorsion point in E(F), so Baker's theorem gives height at least c(E/K). Summing the quadratic-height parallelogram identity, or its associated bilinear pairing, gives

    r(r-1)c(E/K) <= sum_(i,j) hhat_E(P_i-P_j)
        = 2r sum_i hhat_E(P_i) - 2 hhat_E(sum_i P_i)
        <= 2r^2 h_C(x).

The last step uses nonnegativity. Hence
    h_C(x) >= c(E/K)*(r-1)/(2r)
            >= c(E/K)*(N-1)/(2N).
Multiply by N^2 to prove (1).

This is a uniform positive gap for the normalized torsor height, not merely a gap for its Jacobian. In particular no point in C(F) can lie over a torsion point of E under f. There is no contradiction with the existence of preimages of torsion over Kbar: those points need not belong to F, and the proposition shows they do not in this situation. We have not proved existence of any point in C(F).

## 4. Consequence for a coherent primary Sha tower

Suppose D=Div(Sha(E/K)[p^infinity]) is nonzero. Its structure supplies compatible classes xi_j of exact order p^j with p xi_(j+1)=xi_j (choose a copy of Q_p/Z_p). Let C_j be the torsors and u_j:C_(j+1)->C_j the K-morphisms equivariant for [p], constructed by the pushout identity. All C_j are locally soluble. Fix a K-morphism f_1:C_1->E equivariant for [p] and recursively set f_(j+1)=f_j o u_j. Then f_j is equivariant for [p^j].

**Corollary.** There cannot be a compatible sequence x_j in C_j(F) satisfying u_j(x_(j+1))=x_j for all j.

Indeed f_j(x_j)=f_1(x_1) is one fixed algebraic point of E(F), of finite height. Inequality (1) would require that height to be at least c(E/K)*p^j*(p^j-1)/2 for every j. This is impossible as j grows.

The same conclusion could be obtained from the conjugate differences: each difference gx_1-x_1 would have successive p^j-division points over F, so the positive height gap forces the difference to be torsion. Section 2 then forces the p-primary torsor class to vanish. The quantitative inequality above is stronger at any individual finite level.

This conditional obstruction applies to the all-prime problem over Q by restriction to K, since for odd p the restriction has a left inverse after multiplying by the inverse of 2 on primary torsion. If a copy of Q/Z lies in Sha(E/Q), its p-primary summand maps injectively into Sha(E/K) for each odd p.

## 5. Exact missing arithmetic input and decision

For the particular tower, a sufficient independent input would be a construction of compatible abelian-field points x_j as above. More generally, it would suffice to find an unbounded sequence of j and individual x_j in C_j(F) with

    hhat_E(f_j(x_j)) = o(p^(2j)).

This contradicts (1). Neither the existence nor such a height bound follows from the hypothesis that the torsors are locally soluble, from the period-index equality, or from the available small-discriminant splitting-field results. The latter provide finite extensions but do not require them to be abelian and do not give the needed height bounds. Likewise the fact that multiplication preimages of a fixed point have small normalized height over Kbar cannot force them into F.

Local solubility of all C_j provides compatible local points by compactness of each proper local point space (see theory-stage30-anabelian-audit.md). The set C_j(F), however, is not such a compact local space. One cannot infer a compatible F-point system by the same argument, even from hypothetical nonemptiness at every level.

Thus canonical heights supply a genuinely arithmetic restriction on any proposed abelian splitting construction. They do not prove the missing existence of such a construction. We have no contradiction with a hypothetical divisible Sha class and no new rank equality. We retain the stop rule of theory-stage30.md: further equivalent formulations or computations on individual curves must not be called proof progress. General BSD and the restricted rank-two problem remain open in this work.
