# BSD heat — absorption of the marked reduction lattice and the universal pair

Continuation of 70f3da31 (integral Frobenius blocks) and d970c4ac (original-proof candidate register). This stage answers a concrete question about the proposed cross-prime integral invariant: what survives if all local cokernels are assembled into a compact group and the individual prime labels are forgotten? We prove an absorption result even for an arbitrary topologically finitely generated closed subgroup. Under the earlier full marked Kummer-image hypotheses we also give a constructive normal form of the pair consisting of the ambient product and its embedded rank-two lattice. The statements are about algebraic/topological data, not complex L-functions. They give a restriction on the proposed method, not a proof of BSD.

## 1. Literature and hypotheses

Let E=E_D:y^2=x^3-D^2*x over Q, D positive squarefree, and K=Q(i). Fix an auxiliary prime p>=5, p=1 mod4, p not dividing 2D. All products indexed by ell below use rational primes of good reduction different from p; omitting any fixed finite further set does not affect the results.

Use the earlier rank-independent split CM torsion image in theory-rank-two-adelic-kummer-independence.md, Section 2:
    Gal(K(E[p^n])/K) = ((Z/p^n)^*)^2.
The proof there uses good ordinary inertia in the two split CM lines at the two primes above p; it does not require independent rational points. We reuse this established project input rather than claiming a new CM open-image theorem. For the marked results only, additionally assume P,Q independent modulo p in E(Q)/pE(Q), with the full affine image in that note, Sections 1–2. In particular the previously certified pairs E34,p=5 and E210,p=13 satisfy those hypotheses according to the earlier certificates. We do not rerun their saturation calculations.

Priority checks in this turn:
- A. Angelakis and P. Stevenhagen, Adelic point groups of elliptic curves, Acta Arithmetica 199 (2021), 221–236, DOI 10.4064/aa171025-27-3, publisher abstract at https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/199/3/114247/adelic-point-groups-of-elliptic-curves . Universal topological types of adelic point groups are already a subject of the literature. Our group is the different product of primary groups of *finite reductions*, and the extra question is the quotient by and position of a marked closed subgroup. No novelty is claimed for universal adelic group types.
- The classical second Prüfer theorem is explicitly stated as Theorem 2.9 in Generically computable Abelian groups and isomorphisms, Journal of Logic and Computation, DOI 10.1093/logcom/exaf044, https://doi.org/10.1093/logcom/exaf044 (retrieved theorem text). A countable abelian p-group with no elements of infinite height is a direct sum of finite cyclic p-groups. We use this established theorem and standard Pontryagin duality.
- B. Creutz and S. (Victor) Lu, The local-global principle for divisibility in CM elliptic curves, J. Number Theory 250 (2023), 139–154, publisher abstract https://www.sciencedirect.com/science/article/abs/pii/S0022314X23000719 ; F. Campagna and P. Stevenhagen, Cyclic reduction densities for elliptic curves, Res. Number Theory 9 (2023), article 61, https://doi.org/10.1007/s40993-023-00463-9 (abstract and Theorem 1.2 retrieved). These are relevant established local-global and reduction-density topics. We do not identify their conclusions with our universal marked-pair statement.
- Search phrases included "elliptic curve adelic point group topological structure universal product cyclic groups quotient closure Mordell Weil", "elliptic curve product reduction groups quotient closure Mordell Weil profinite torsion group", and "compact abelian pro p group product cyclic quotient finitely generated subgroup absorption Pontryagin dual". Only a preliminary overlap check was performed. No full paper or PDF was analyzed, no specialist priority review, and no claim that this result is absent from all earlier literature.

## 2. Infinitely many exact blocks of every exponent

Define A_p(E)=prod_ell G_ell with G_ell=E(F_ell)[p^infinity], with its compact product topology.

For every n>=1 there are infinitely many ell with G_ell isomorphic to (Z/p^n)^2. In fact impose splitness in K and require the two CM components of Frobenius modulo p^(n+1) to lie in
    1+p^n*(Z/p)^*.
There are (p-1)^2 such diagonal pairs among phi(p^(n+1))^2 possible pairs over K, and this condition is stable under interchange of the lines by complex conjugation. Chebotarev over Q therefore gives natural density
    (1/2)*(p-1)^2/phi(p^(n+1))^2 = 1/(2*p^(2n)).
For these primes the two p-adic valuations of F-I are precisely n. The identity
    E(F_ell)[p^infinity] = ker(F-I on T_p(E) tensor Q_p/Z_p)
gives the claimed exact primary group, not just its reduction modulo p^n. This is a sufficient Frobenius condition; we do NOT need to characterize all primes with this group structure. Its positive density persists on deletion of any finite set.

Each G_ell is a finite abelian p-group, a sum of at most two cyclic groups, and there are countably many primes. Decomposing all the factors into cyclic factors, the preceding witnesses show that every cyclic order p^n occurs countably infinitely often. Consequently there is a noncanonical topological isomorphism
    A_p(E) ~= U_p := prod_(n>=1) (Z/p^n)^(N).
Here N denotes countably many copies, with the product topology, not a direct sum. This conclusion requires no Mordell–Weil rank assumption, no Selmer computation and no BSD.

## 3. Absorption theorem for any finitely generated closed subgroup

Theorem. For the A_p(E) just defined, and ANY closed topologically finitely generated subgroup H of A_p(E),
    A_p(E)/H ~= U_p ~= A_p(E)
as compact topological groups. In particular this applies to the closure of the primary diagonal reductions of any finitely generated subgroup of E(Q), including the zero subgroup.

Proof. Choose topological generators h_1,...,h_r of H. For each n use infinitely many distinct factors G_ell isomorphic to (Z/p^n)^2 supplied by Section 2, choosing an arbitrary identification of each with this finite group. The chosen n-sets are disjoint because they have different group exponents. The ordered r-tuple of images of h_i takes only finitely many values in the fixed group. Choose an infinite subsequence where it is constant, and pair those factors disjointly into countably many pairs. On each pair apply the continuous group automorphism (x,y)->(x,y-x), identifying the two factors by the chosen coordinates. For every generator the new second coordinate is zero. The same holds for all H by continuity, since the generators topologically generate H. Taking the product of these coordinatewise automorphisms, for all n simultaneously, is a continuous automorphism with continuous inverse. The product of second coordinates gives a direct factor B isomorphic to U_p, on which the transformed H is identically zero. Write the transformed ambient group as B times A', where A' is still a countable product of finite abelian p-groups, and transformed H lies in A'.

Thus the quotient is B times (A'/H). The dual of A' is a countable direct sum of finite cyclic p-groups. By exactness of Pontryagin duality for a closed subgroup of a compact abelian group, the dual of A'/H is a subgroup of this countable discrete group. No nonzero element can have infinite p-height in that subgroup: its image in the ambient direct sum has some nonzero finite coordinate, and hence is not in the intersection of p^k times the ambient group for all k. The second Prüfer theorem therefore makes the dual of A'/H a countable direct sum of finite cyclic p-groups. Dually A'/H is a countable product of finite cyclic p-groups. Multiplying it by B changes none of B's countably infinite multiplicities of cyclic orders. Rearrangement of the countable product coordinates gives the desired topological isomorphism. QED.

The result is stronger than an abstract equality of cardinalities, and does not rely on any independence of marked Frobenius translations. It concerns a single auxiliary prime p at a time; we do not assert this for a bad, inert, or dyadic auxiliary prime, or identify the full adelic quotient in the Angelakis–Stevenhagen paper. It also does not identify any preferred isomorphism, preserve prime labels, or preserve norm/height filtrations. A topological invariant of the unlabelled quotient alone cannot even distinguish the zero marked subgroup from a nonzero finitely generated one.

## 4. Constructive normal form of the embedded rank-two lattice

Now assume the full marked rank-two affine image from Section 1. At level n+1 impose the two exact Frobenius valuation conditions of Section 2, and additionally require the two marked translation columns modulo p^n to form an invertible matrix over Z/p^n. Conditional on the specified linear component, the two columns are uniform independent vectors modulo p^n because the entire translation subgroup is present. Invertibility is equivalent to invertibility mod p, whose fraction is (1-p^(-1))*(1-p^(-2)). The combined event is stable under affine conjugation: changing division points adds (F-I) times the changing vectors, which vanishes modulo p^n under this Frobenius condition, and changing the torsion basis preserves invertibility. It is also stable under complex conjugation. Chebotarev therefore gives the positive density
    (1-p^(-1))*(1-p^(-2))/(2*p^(2n)).
For each such ell the group G_ell is exactly (Z/p^n)^2 and the primary components of the reductions of P,Q form a basis. Indeed the finite-field Kummer criterion identifies E(F_ell)/p^n with E[p^n]/(F-I)E[p^n], and the exact exponent condition makes the natural map from G_ell onto this quotient an isomorphism. The marked columns are the images of the two generators under this isomorphism.

Write j:Z_p^2->A_p(E) for the continuous homomorphism taking (x,y) to the primary components of xP+yQ in every finite reduction. Each coordinate map is defined on Z_p^2 because the target is a finite p-group. The image is exactly the closure H_p of the integer-span images, by density of Z^2 and compactness. For every n choose one distinct witness ell_n from the event above. On this coordinate use the isomorphism from (Z/p^n)^2 that sends the standard basis to the two marked primary points. Thus with
    W=prod_(n>=1) (Z/p^n)^2,     B=prod_(ell not among ell_n) G_ell,
the ambient group becomes W times B and j(x)=(J(x), b(x)), where J(x)_n=x mod p^n. B is still isomorphic to U_p since for each n we removed only one of infinitely many exact-exponent witnesses. J is injective, so H_p is isomorphic to Z_p^2.

For each remaining ell choose an exponent p^m_ell annihilating G_ell (take m_ell=1 if it is trivial). Its coordinate of b factors through reduction modulo p^m_ell by a homomorphism f_ell:(Z/p^m_ell)^2->G_ell. Define the continuous homomorphism S:W->B by
    S(w)_ell=f_ell(w_(m_ell)).
It is continuous coordinate by coordinate and S(J(x))=b(x). The shear automorphism
    (w,z)->(w,z-S(w))
therefore carries H_p exactly to J(Z_p^2) times zero. Its inverse adds S(w). We have the explicit topological normal form of pairs
    (A_p(E),H_p) ~= (W times U_p, J(Z_p^2) times {0}).
This result is uniform in D and the chosen independent p-saturated pair subject to the stated image hypotheses. It is a noncanonical normal form, not a comparison of the original Frobenius-labelled systems. In particular even the unlabelled pair retains no curve-specific information within these hypotheses beyond its abstract rank-two structure.

For this saturated situation the quotient can also be exhibited without Prüfer's theorem. Define the continuous difference map
    Delta:W->W,   Delta(w)_n=w_n-(w_(n+1) mod p^n).
Its kernel is the compatible inverse limit J(Z_p^2). It is surjective: choose w_1 arbitrarily, then recursively choose w_(n+1) lifting w_n minus the prescribed Delta(w)_n. Since W is compact and Hausdorff, the induced bijection W/J(Z_p^2)->W is a homeomorphism. Combined with the shear it gives the explicit quotient A_p(E)/H_p ~= W times B ~= A_p(E). This uses the stronger marked witnesses but no abstract classification of arbitrary subgroups.

There are two further precise structural facts. H_p is pure in A_p(E), in the sense H_p intersect p^n A_p(E)=p^n H_p for every n: in the witness coordinate of exponent n, any j(x) in p^n A_p(E) has x=0 mod p^n. Conversely all p^n H_p lies in the intersection. Nevertheless the short exact sequence
    0 -> H_p -> A_p(E) -> A_p(E)/H_p -> 0
does NOT split in the category of compact topological abelian groups. A continuous retraction onto H_p~=Z_p^2 would vanish on the dense subgroup of finite-support elements of A_p(E), because those elements have finite order while H_p is torsion-free. Continuity would force that retraction to be zero everywhere, a contradiction. Thus purity and quotient absorption do not trivialize the embedding as a split extension. The rank remains detectable from the embedded lattice; it is erased only when forgetting that embedding, and its embedding normal form is universal in the sense above.

## 5. Exact finite anchor elimination

The same construction has a finite statement that may be useful for avoiding spurious cross-prime statistics. Let S be any nonempty finite set of good reduction primes different from p, and suppose p^m annihilates all their primary factors, with m>=1. Choose a marked exact-exponent witness ell outside S at level m, as in Section 4. Put A_S=prod_(v in S) G_v, and b_S:Z_p^2->A_S the marked map. It factors through f_S:(Z/p^m)^2->A_S. After identifying G_ell with (Z/p^m)^2 by the marked basis, the simultaneous image in A_S times G_ell is exactly {(f_S(x),x):x in (Z/p^m)^2}. The homomorphism
    (a,x)->a-f_S(x)
is surjective onto A_S and has precisely that graph as kernel. Hence
    (A_S times G_ell)/H_(S union {ell}) ~= A_S.
This is an exact elimination identity, not an independence approximation. It shows that even the finite unlabelled stationary quotient can be changed to any prescribed earlier ambient block by adding a single appropriately chosen reduction prime. The witness exists with positive density, but no bound on its least size relative to S or m has been proved here. The statement says nothing about the order-sensitive Euler product when the prime label of that additional witness is retained.

## 6. Handoff and limits

- Reused the earlier split CM linear and affine image theorems with their exact hypotheses. Derived the sufficient exact-exponent witness densities, proved the general quotient absorption theorem using duplicate finite coordinates and the classical Prüfer theorem, and gave the explicit marked-pair shear, difference-map quotient, purity, nonsplitting, and finite-anchor elimination.
- These results are independent of complex rank or full Sha finiteness. They require a good split auxiliary prime; the marked-pair parts additionally require the earlier p-saturation/full affine image. The quotient theorem requires only finite topological generation of H.
- Theoretical stage: no new numerical experiment, actual witness-prime search, full repository test suite, CAS verification or formal proof audit. The finite witness sets have positive Chebotarev density but there is no uniform effective estimate with n growing.
- Preliminary literature overlap recorded; universal adelic groups and countable p-group classification are already known. The candidate contribution is the specific absorption and marked-pair/anchor deduction for the labelled reduction system when labels are forgotten; its priority is unverified. It is not a new general theorem in Kummer theory or a claim that no earlier related result exists.
- Next: keep the actual prime labels and the norm filtration when investigating a global invariant, for example study a cutoff-dependent extension or weighted reduction character sum. Abstract primary-group isomorphism, finite-anchor elimination and characteristic-zero traces cannot supply the needed curve-dependent analytic estimate alone. No complex rank-two converse, bound on the central Euler product, or proof of BSD.
