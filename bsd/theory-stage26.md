# BSD theory stage 26 — proof audit, structural countermodel, and a stop rule for computation

## Decision and scope

The user explicitly requests a proof, not an endless census of curves or optimization of the Katz arithmetic evaluator. Freeze the planned degree-33120 field construction from stage25. Preserve previous arithmetic artifacts for later verification, but do not count them as progress on a universal theorem unless they discharge a proved necessary dependency.

The goal of this stage is an honest mathematical audit. It proves an abstract insufficiency theorem for the Iwasawa conditions pursued in stages19–25 and gives a precise formulation of the remaining geometric target. It neither proves BSD nor proves a new rank equality for a particular curve. No computation, large-field factorization, numerical test suite, or proof-assistant verification is claimed.

Work on E_n/Q:y^2=x^3-n^2*x, n positive squarefree, CM by Z[i] over K=Q(i), and good split p>=5. In the actual rank-two converse problem assume even root number, L(E,1)=0, rational p-Selmer dimension two, at least one rational point of infinite order, and any auxiliary hypotheses needed for the nonzero generalized Kato class. The complex analytic order being exactly two is a separate hypothesis or goal. These assumptions are not a statement about every elliptic curve over Q.

## 1. Primary sources and what they really give

1. Francesc Castella, Generalised Kato classes on CM elliptic curves of rank 2, arXiv:2204.09608, https://arxiv.org/abs/2204.09608 . The HTML revision dated March 22, 2026, introduction §§1.2–1.3, was checked in this stage. Theorem A and the more general Theorem 6.3.2 concern nonvanishing of the generalized Kato class in the fine Selmer group under the rank-two Selmer and localization assumptions. Theorem B's derived-elliptic-unit basis explicitly assumes finite p-primary Sha; it is not a theorem establishing that finiteness. Earlier repo stages03–05 proposed a separate conditional identification of the primitive twisted elliptic-unit direction. Its auxiliary Iwasawa-module identifications and minimal-order assumptions cannot be replaced by an appeal to Theorem B. That identification is not needed for the elementary reduction below.
2. Burungale–Tian, rank-zero p-converse, Ann. Math. 203 (2026), 1–13, DOI 10.4007/annals.2026.203.1.1, https://annals.math.princeton.edu/2026/203-1/p01 . The published abstract establishes the rank-zero Selmer-to-analytic implication for CM curves over Q. The rank-one p-converse, Invent. Math. 220 (2020), 621–645, is also recalled in Castella's introduction. Neither extends by formal analogy to rank two.
3. Poonen–Stoll, The Cassels–Tate pairing on polarized abelian varieties, Ann. Math. 150 (1999), 1109–1149, DOI 10.2307/121064, https://eref.uni-bayreuth.de/id/eprint/7145/ . The pairing is nondegenerate only on the quotient by the maximal divisible subgroup; for elliptic curves it is alternating. This is precisely why it does not detect the Tate-module obstruction.
4. Dokchitser–Dokchitser, On the Birch–Swinnerton-Dyer conjecture modulo squares, Ann. Math. 172 (2010), 567–596, https://annals.math.princeton.edu/2010/172-1/p11 ; distinguish their algebraic-rank parity formulation from p-infinity-Selmer parity. Do not insert finiteness of Sha to deduce algebraic parity while trying to prove that finiteness. For CM defined over the ground field, see p-infinity-Selmer ranks of CM abelian varieties, Bull. London Math. Soc., DOI 10.1112/blms.13094, https://doi.org/10.1112/blms.13094 (Theorem 1 and Corollary 2). The result over the CM field does not say that the rank of the rational curve over Q is even.
5. The earlier conditional Iwasawa arguments refer to Agboola–Howard, Ann. Inst. Fourier 56 (2006), 1001–1048, DOI 10.5802/aif.2206. This stage does not re-prove their arithmetic hypotheses or verify the absolute Katz normalization. The countermodel below grants even the strongest structural conclusions pursued in stages19–25, so those normalization questions are not prerequisites for the insufficiency theorem.

## 2. Minimal logical target

Write S=Sel(Q,V_p E), W=E(Q) tensor Q_p, D=T_p Sha(E/Q) tensor Q_p, with the exact Kummer sequence

    0 -> W -> S -> D -> 0.

Write loc:S->E(Q_p) completed tensor Q_p and F=ker(loc). Let P be a rational point of infinite order. Its localization is nonzero: a nonzero multiple lies in the formal group and the local elliptic logarithm there is injective on a sufficiently small open subgroup; the kernel on rational points is torsion. Hence loc has rank one. If dim S=2, then F is a line. By Castella under the stated assumptions the nonzero generalized Kato class kappa spans F.

There are exactly two possibilities:

    rank W=1, W=Q_p P, F maps isomorphically to D, dim D=1;
    rank W=2, W=S, F maps to zero, dim D=0.

Indeed S=W+F since loc(W)=loc(S), and W intersect F has dimension rank W-1. Thus F/(F intersect W) is canonically D.

In this setting the following are equivalent:

(A) kappa belongs to W;
(B) rank E(Q)=2;
(C) Sha(E/Q)[p^infinity] is finite;
(D) rank E(Q) is even.

The equivalence of (B) and (C) uses cofinitely generated p-primary Sha: a cofinitely generated p-primary torsion group is the direct sum of its divisible part (Q_p/Z_p)^d and a finite group. Its Tate module has rank d. The evenness in (D) is ALgebraic Mordell–Weil parity, not Selmer parity (the latter already follows from dim S=2). None of these equivalent formulations is proved by restating another one.

If separately ord_(s=1)L(E,s)=2, (B) proves the rank equality for this curve. Without this separate analytic assertion, a Selmer dimension of two is not a proof of the complex order of vanishing. The full leading-coefficient formula and all curves and all ranks are beyond this reduction.

## 3. Why the tower computation cannot finish this implication: an explicit universal countermodel to the formal inference

**Proposition (formal insufficiency).** A torsion two-variable Iwasawa module with no nonzero pseudo-null submodule, unit anisotropic quadratic characteristic form, semisimple cyclotomic augmentation, two-dimensional base rational Selmer data, constant finite-character rational support and a nonzero fine class does not, at the level of these algebraic conditions, determine the dimension of a specified Mordell–Weil subspace. This does not exhibit an elliptic curve with infinite Sha. It disproves only a proposed inference using the listed formal conditions alone.

Proof. Let p be any odd prime, d in Z_p^* with nonsquare residue, R=Z_p[[X,Y]], B=Z_p[[Y]]. Take M=B^2 and let X act by Y times the matrix

    J = [[0,d],[1,0]].

Equivalently M is presented over R by the matrix X I - Y J. Put O=Z_p[sqrt(d)], the ring of integers of the unramified quadratic extension. Identify M with O[[Y]] as a B-module; X acts as sqrt(d)*Y. This is a well-defined continuous action since X acts topologically nilpotently in the Y-adic topology. The kernel of the substitution R -> O[[Y]], X -> sqrt(d)*Y, Y -> Y, is the ideal (f) where f=X^2-dY^2. By Weierstrass division in X over B, every remainder is a(Y)+X b(Y); substitution gives a(Y)+sqrt(d)Y b(Y), whose vanishing forces a=b=0 by the B-basis 1,sqrt(d) of O[[Y]]. Since O[[Y]] is a domain, (f) is a height-one prime and every nonzero element of M has annihilator exactly (f). In particular no nonzero submodule is pseudo-null.

The square presentation can be justified directly by the same division: modulo the relations X I=Y J, every power of X reduces to a matrix multiple of a power of Y and yields a unique B^2 vector. Its determinant is f and gives the characteristic ideal, by localization at height-one primes. In particular f is an actual annihilator.

The quadratic form f is anisotropic modulo p by the choice of d. For any nontrivial finite-order character of Gamma=Z_p^2 with maximal conductor p^n, choose a primitive root zeta and exponents a,b with at least one p-unit. With t=zeta-1 the coefficient of t^2 in f(zeta^a-1,zeta^b-1) is a^2-d b^2, nonzero modulo p, and higher terms have valuation at least three. Thus there are no nontrivial finite-character zeros. The cyclotomic specialization M/YM is (Z_p[[X]]/(X))^2, so the augmentation is semisimple and its characteristic generator is X^2. The base coinvariants M/(X,Y)M are Z_p^2. All finite-layer rational coinvariants have dimension two, supported at the trivial character: a nontrivial character would have to be a zero of f, and the trivial component has dimension two. This includes the precise algebraic consequences sought in stages19–22.

At the base let S=Q_p^2 with loc(x,y)=x, known point symbol P=(1,0), fine symbol kappa=(0,1). Consider two possible Kummer decompositions of this very same S:

    Model A: W=S, D=0.
    Model B: W=Q_p P, D=Q_p.

Both have the same characteristic module, localization, fine class, rational tower support and Selmer parity. The two decompositions are not asserted to be realizable by actual elliptic curves. They show that the formal Iwasawa conditions do not themselves specify W. In particular an anisotropic Katz quadratic term, even if obtained exactly for every curve in a family, does not complete the missing rational-origin proof by these arguments. Additional geometric or arithmetic information about the Kummer map is indispensable.

The extra conclusion of stage21, injective restriction on p-primary H^1 of a curve in a tower with no Mordell–Weil growth and no p-primary torsion, is also logically compatible with nonzero divisible Sha. Injectivity prevents existing classes from capitulating there; it does not say they do capitulate or that they did not exist. One cannot infer vanishing of a fine obstruction merely from having a tower in which capitulation is impossible. End of proof and scope qualification.

## 4. A second obstruction: why Cassels–Tate and more finite levels alone cannot detect the missing class

Let A be any p-primary Sha group and A_div its maximal divisible subgroup. The Cassels–Tate pairing factors through A/A_div on both sides. More generally, if h:A->A' is any homomorphism, h(A_div) is divisible (division of x by a positive integer in A_div supplies division of h(x)), so h(A_div) is contained in A'_div. This applies to restriction, corestriction, and maps on Sha induced by isogenies or abelian-variety homomorphisms. Therefore pairing the transported class with any class in the target Sha is still zero whenever the original class is divisible.

For an actual integral Kato representative z in the inverse limit of finite Selmer groups, its obstruction is a compatible family xi_m in Sha[p^m]. Every xi_m belongs to A_div, since all its compatible higher p-power roots exist in the family. Consequently no nonzero Cassels–Tate pairing with xi_m, including after any such functorial transport, can detect a nonzero coherent obstruction. This does not say that the pairing on finite Selmer groups has no other uses: it can identify the reduced obstruction and constrain finite lifts. It cannot remove the infinitely divisible part simply by its nondegeneracy on the reduced quotient.

An exact illustrative finite-level model makes the issue explicit. Fix a finite alternating group C=(Z/p^h)^2 with pairing (a,b),(c,d) -> (ad-bc)/p^h mod Z. In both cases take abstract discrete Selmer group (Q_p/Z_p)^2 plus C and take its p^m-torsion as the finite Selmer data (here residual rational torsion is omitted). Use the same pairing pulled back from C. In case A declare both cofree coordinates to be Mordell–Weil and the Sha group C. In case B declare only the first coordinate to be Mordell–Weil and the Sha group (Q_p/Z_p) plus C. The finite groups, pairing matrices, compatible transition maps, Selmer corank and known-point coordinate coincide for every m. The Kummer images that one would need to distinguish do not coincide. Again these are abstract groups, not constructed arithmetic Sha groups. The model extends the preceding rational countermodel with the finite alternating quotient. It pinpoints the erroneous inference from square-order Cassels–Tate results to even corank of the *divisible* part over Q.

Over K=Q(i), the rank of E_n(K) is twice the rank over Q because E_n is Q-isomorphic to its -1 twist. Indeed restriction to K splits rational points into invariant and anti-invariant subspaces, identified with E_n(Q) and E_n^(-1)(Q) after twisting. Thus both potential rational ranks 1 and 2 give even ranks over K (2 and 4). CM evenness over K, or Selmer parity over Q, cannot distinguish them. Proving divisibility of rank E_n(K) by four under these hypotheses would suffice, but is equivalent to the missing algebraic parity, not a consequence of CM alone.

## 5. Reject several shortcuts, with exact reasons

* Height determinants: stage20 uses a rank-two Mordell–Weil height pencil and finite p-primary Sha as input on a solved control. Nondegeneracy on S or an initial-form calculation cannot be silently promoted to nondegeneracy on a rational-point basis that has not been constructed.
* Auxiliary Kato classes at the same prime: Castella's fine line is one-dimensional in this setup; changing auxiliary choices does not create an independent class in that line. A second independent Selmer class not known to be of rational origin cannot prove rank two.
* Reduction to the rank-zero or rank-one p-converse by finite base change: restriction S(E/Q)->S(E/L) is injective over Q_p because cor res=[L:Q]. Thus the whole base-changed E has Selmer dimension at least two. In a quadratic base change the invariant summand is the original S and the anti-invariant summand is the twist Selmer group; a rank-one theorem for the latter need not say anything about the original fine class. This does not exclude using auxiliary geometry with an actual cross-constituent comparison, but such a comparison must be proved.
* Rank-one parity: an algebraic rank of one with a one-dimensional divisible Sha part gives the same even Selmer corank as rank two with finite Sha. The parity theorem for the Selmer group is not an algebraic rank parity theorem in disguise.
* Merely solving the large Katz trace: the formal insufficiency proposition shows why finishing stages23–25 is not a sufficient proof strategy. Do not resume that work without specifying a further theorem connecting it to the Kummer image.
* A direct map from a fixed auxiliary abelian variety with finite Sha: if a nonzero homomorphism A->E is defined over the relevant number field, Poincare reducibility gives E as an isogeny factor of A. Finiteness of its p-primary Sha is invariant under isogeny (maps in both directions have compositions killed by a fixed integer; on Tate modules after tensoring Q_p they are inverses up to a nonzero scalar). Assuming finite p-primary Sha for the whole A already implies finite p-primary Sha for E. A theorem about an auxiliary variety only helps if its finiteness is established independently with hypotheses that do not presuppose the conclusion, or if it gives a cycle-level comparison rather than that assumption.

## 6. A non-circular constructive research target and an acceptance rule

Keep the target class kappa itself rather than replacing it by a scalar L-value. The degree/defect criterion of stage02 is a rigorous sufficient route. Choose one fixed integral scaling z of kappa, let xi_m be its compatible Sha images, and seek actual finite extensions L_m/Q and global Kummer representatives of p^b_m res(z_m), with

    m - v_p([L_m:Q]) - b_m -> infinity along an unbounded subsequence.

Then cor res kills xi_m by p^(v_p([L_m:Q])+b_m). A nonzero coherent obstruction would have order p^(m-j+1) for a fixed first nonzero index j, contradicting this inequality. The tower improvement of stage19 can replace the degree term by a fixed bound if its hypotheses are established and the comparison occurs in that particular tower. Neither option constructs the representative.

A more direct version using geometry at fixed coefficients is also sufficient: over any fixed finite L/Q, construct an identity

    res(kappa) = sum_j c_j delta(P_j) in H^1(L,V_p E),

where P_j are genuine global points, c_j in Q_p (or a finite p-adic coefficient extension), delta is Kummer, and the identity is established without a Mordell–Weil rank assumption. Corestriction and division by [L:Q] give kappa in W. The coefficients cannot in general be replaced by algebraic numbers times a common scalar (see stage02's analytic subgroup obstruction for a nonzero fine class). A p-adic limit of geometric classes in varying representations does not provide the identity unless a fixed-representation comparison is proved.

This is not a new unconditional proof of either version. It is the exact acceptance specification for a proposed geometric result. The next research action should be to inspect the actual diagonal-cycle interpolation and specialization construction and identify a specific correspondence or a controlled congruence in the fixed Tate representation that yields one of these identities. The arithmetic comparison must identify the target Kummer class, not merely its localization or image in a characteristic ideal. A different approach may attack algebraic rank parity directly, but must explicitly avoid using finite Sha. If the geometry does not yield such an identity, record the obstruction and pivot rather than declare another numerical milestone.

## 7. Dependency graph and stop rule

    complex analytic order 2  [separate input, not proved for every curve]
    + dimension of p-adic Selmer 2  [input; some arithmetic criteria]
    + one non-torsion rational point  [input]
    + Castella auxiliary hypotheses
        |
        v
    nonzero fine line spanned by kappa  [published theorem]
        |
        |  MISSING: global Kummer comparison or another independent
        |           theorem excluding divisible p-primary Sha
        v
    rank 2 and finite selected p-primary Sha  [Kummer exactness]
        |
        v
    rank equality if the complex analytic order is independently 2

The Iwasawa/Katz computation is a side branch leading to possible uniform descent loss bounds; it does not fill the missing arrow. The full BSD leading coefficient requires further independent results, even after this arrow is proved. All previous scripts remain in the repository, but no additional enumeration should be started simply to increase a count of passed curves. A stage is considered a theoretical advance only if it establishes a new valid implication, rules out a precise invalid approach, or supplies an actual missing arithmetic-geometric input. The formal countermodels are not counterexamples to BSD. No originality in the mathematical literature, new rank equality, or universal proof is claimed.
