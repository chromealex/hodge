# BSD — norm-compatible twisted class tower and its local defect

Base 91a597015d24b073f5a037d71c8031fb33c36033. This note strengthens the separate finite-level formulas of theory-heat-weber-higher-class-quotient.md and theory-heat-weber-inert-component.md into a norm-compatible theorem. It does NOT prove cyclicity uniformly in p, bound the base faithful class rank, prove finiteness of all of Sha, or establish the absolute BSD quotient. No new prime is closed. Retain the earlier CM representation, local Kummer and class-quotient identifications, rank-two basis of E34, and for the fixture conclusions the previous primary certificates.

## 1. Definitions

Fix an odd good prime p of E=E34:y^2=x^3-1156x, K=Q(i). In the split case choose a Gaussian prime pi|p and let R=Z_p, V_k=E[pi^k]. In the inert case let R=Z_p[i], V_k=E[p^k]. Let f_p be the residue degree of R (1 or 2), q=p^f_p and F_R=Frac(R). Put R_k=R/p^k, D=F_R/R, V_infty=union V_k, with a choice of compatible generators identifying V_infty with D as R-modules, with its scalar Galois action rho_infty. L_k=K(V_k), G_k=Gal(L_k/K). Write

    A_k=Cl(L_k)[p^infty] tensor_Zp R,
    Q_k=A_k/(p^k A_k + sum_g (g-rho_k(g))A_k),
    C_k=Hom_Gk(Cl(L_k),V_k)=Hom_R(Q_k,D).

The displayed dual uses the compatible identification of V_k with D[p^k]; in the ideal the character may be lifted arbitrarily modulo p^k. All actions are actual arithmetic Galois actions. In particular this is a quotient, not an assertion about the whole class group. Earlier notes identify C_k by restriction and unramified class field theory with the unramified classes in H^1(K,V_k). The same local computations show these classes are zero at p and at the bad places, and satisfy ordinary Kummer conditions elsewhere.

## 2. Exact finite-level control

For j<=k, use the coefficient injection V_j -> V_k. The exact sequence

    0 -> V_j -> V_k --p^j--> V_(k-j) -> 0

(where the last map is multiplication by p^j, with the natural identification of its image; for j=k the last group is zero) shows H^1(K,V_j) injects into H^1(K,V_k), because global torsion invariants vanish at every nonzero level by the nontrivial residual scalar image. Equivalently using 0->V_j->V_infty --p^j--> V_infty->0 identifies H^1(K,V_j) exactly with H^1(K,V_infty)[p^j]. The image of H^1(K,V_(k-j)) in H^1(K,V_k) is injective by the same reasoning, so the first injection has image precisely H^1(K,V_k)[p^j].

Check the unramified condition, not just the global H^1. At every finite place v the inertia invariants of V_k are either all V_k (inertia trivial) or zero (inertia contains a scalar with rho_1 != 1), by the earlier CM conductor and good-reduction calculations. These cases are compatible at every level: outside the conductor, the representation is unramified (in particular the etale split constituent at the opposite p-place); at the ramified p-place and 2,17 a nontrivial residual inertia scalar persists. Hence H^0(I_v,V_k)->H^0(I_v,V_(k-j)) is surjective in either case. The map H^1(I_v,V_j)->H^1(I_v,V_k) is injective. This proves that being unramified is both preserved and reflected by the global injection. Therefore

    C_j = C_k[p^j] (under coefficient inclusion),
    C_j = C_infty[p^j],   C_infty=colim C_k.

For j<=k, restrict a class first to G_(L_j) then to G_(L_k). Under unramified reciprocity, restriction of a homomorphism corresponds to precomposition with the class-group norm N_(L_k/L_j): Cl(L_k)->Cl(L_j). This is the norm, not extension of ideals (which corresponds to the transfer in the other direction). Coefficient inclusion is the compatible inclusion D[p^j]->D[p^k]. Equivariance and reduction of the character show that the norm descends to Q_k->Q_j. The R-linear D-dual on finite modules is exact and faithful. The preceding identification of C_j with the p^j-torsion of C_k therefore proves

    N_(k/j): Q_k/p^j Q_k -> Q_j is an isomorphism.       (1)

No need to assert the untwisted class-group norm is an isomorphism or to apply the prime-to-p Gras theorem at wild levels.

In particular the number d of R_k-generators of Q_k is independent of k and equals dim_Fq Q_1. Cyclicity of Q_1 implies cyclicity at every level. This is stronger than the previously separate order formulas, but does not bound d uniformly in p.

## 3. A compact specialization, without assuming an Iwasawa structure theorem

Define Q_infty=lim Q_k via the actual norms. It is the R-linear D-dual of C_infty. By (1), Q_infty/p^k Q_infty = Q_k, and Q_infty is finitely generated over R. For details, select d compatible lifts of an F_q-basis of Q_1 (the norm maps are surjective). Their reductions generate each Q_k by Nakayama over the finite local ring R_k. The continuous map R^d->Q_infty has closed image by compactness, and that image surjects to every level; hence it is all Q_infty. The quotient modulo p^k is exactly Q_k, either by dualizing C_infty[p^k] or by compactness and (1).

This is also a scalar specialization of the usual norm limit X=lim A_k. Let G_infty=Gal(union L_k/K), with scalar character rho_infty:G_infty->R^*. The image is a closed subgroup of R^*, a topologically finitely generated abelian group (finite prime-to-p part and a closed subgroup of a free Z_p-module of rank f_p, via the log on 1+pR). Choose finitely many topological generators g_1,...,g_s and write I=(g_i-rho_infty(g_i)) acting on X. The image I X=sum_i (g_i-rho_infty(g_i))X is closed because X is compact and s is finite. We claim

    X/I X ~= Q_infty.                                    (2)

Here no finite generation or torsion theorem for X over an Iwasawa algebra is required. At every finite level the scalar ideal plus p^k is generated by the indicated generators: modulo p^k, their images generate the finite scalar Galois group and g h-rho(g h)=g(h-rho(h))+rho(h)(g-rho(g)). To lift a compatible Q sequence, lift at any sufficiently high finite level to A_k and norm down; a finite compatible lift exists at every finite truncation. Compactness of the product of finite A_k gives a fully compatible lift, proving surjectivity X->Q_infty. For kernel, let x map to zero. At level k, x_k=p^k y_0+sum_i (g_i-rho_infty(g_i)) y_i for some y_i in A_k. Norm these to a fixed level j<=k, taking k large enough that p^k A_j=0. Thus one gets the desired finite compatible solution of x_j=sum_i(...)y_i at j, and at every level below j. Compactness again gives a solution with each y_i in X. This proves (2). Both compactness arguments are finite-intersection arguments; no implicit lift of a whole A_k tuple without compatibility is assumed.

## 4. Exact local defect even without primitive point logarithms

Let S=R tensor_Zp Sha(E/Q)[p^infty], interpreted in the selected constituent as in the preceding split and inert theorems (in the split case this is simply Sha(E/Q)[p^infty]). Put S^*=Hom_R(S,D), a finitely generated R-module by finite p-Selmer. Let N=#E(F_p), a p-unit for every good odd prime of this curve; in the inert case N=p+1 also annihilates the reductions of the rational points, even though the entire local reduction group over F_(p^2) has order (p+1)^2. Write

    l_i=log_E([N]P_i)/p in R,   t=min_i v_p(l_i).

Both l_i are nonzero since the points are non-torsion and formal log is injective on the formal subgroup. The global and local Kummer direct limits are D^2 and D, with point localization the row (l_1,l_2) up to a common unit. By an invertible R-linear basis change the row is (p^t,0) up to a unit. Multiplication by p^t is surjective on D, even when t>0. Thus the infinite point Kummer localization is always onto and its kernel K_loc is D direct sum D[p^t]. Passing to the limit of Selmer exact sequences (filtered colimits are exact), and subtracting an infinite point Kummer class from every local image, gives

    0 -> K_loc -> C_infty -> S -> 0.

Dualizing by the injective R-module D gives

    0 -> S^* -> Q_infty -> R direct sum R/p^t -> 0.      (3)

The free quotient R splits, so there is a noncanonical decomposition

    Q_infty ~= R direct sum B,
    0 -> S^* -> B -> R/p^t -> 0.                         (4)

For a fixed choice of row basis, the second extension is obtained as the kernel of projection onto the free quotient of K_loc^*. The canonical divisible submodule of K_loc is D; restriction to it gives a canonical rank-one free quotient up to choice of generator, and B is its kernel. This gives a precise meaning to the point correction. When t=0 it recovers the earlier direct-sum theorem, now simultaneously compatibly with norms. When t>0, the second extension need NOT split and the defect must not simply be counted as extra Sha.

Define b_k=length_R(Q_k)-k-length_R(S^*/p^k S^*) as in the preceding finite-order formula. The finite-index inclusion S^* in B gives

    b_k = length_R image(B[p^k] -> R/p^t).              (5)

Proof: the quotient p^k B/p^k S^* is isomorphic to (B/S^*)/image B[p^k] via multiplication by p^k, so its length is t minus the length of that image. Comparing the indices of p^k S^* in B and S^* gives (5). In particular b_k is nondecreasing, lies between 0 and min(k,t), and stabilizes at length of the image of the finite torsion of B. If S is finite, B is finite and b_k eventually equals t. If S has positive divisible corank, the extension can absorb some defect into a free summand. In every case

    rank_R Q_infty = 1 + corank_Zp Sha(E/Q)[p^infty].

If Sha[p^infty]=0 then Q_infty=R direct sum R/p^t and Q_k=R/p^k direct sum R/p^min(k,t) compatibly. Conversely this exact compact module structure implies Sha[p^infty]=0: (3) is a surjection between finitely generated R-modules of identical rank and torsion length, hence an isomorphism. Also d=1 forces t=0 and Sha[p^infty]=0 by the earlier level-one formula. Using the established parity result, d<=2 suffices; d=2 then forces t>0, and the only second factor is the local defect. These implications are deductions from the previous descent and parity, not a new bound on d.

## 5. Exact computation of compatible point classes to p^3

The script heat-weber-point-norm-check.mjs uses the earlier exact rational group law and computes T=-x/y of [N]P_i modulo p^4, not merely modulo p^2. The formal logarithm agrees with T modulo p^4 on pR: the automorphism [i] sends T to iT, and log_E(iT)=i log_E(T), so only powers of degree 1 mod4 occur; the invariant differential is integral and its constant coefficient is 1. For a term of degree m>=5, its coefficient has valuation >=-v_p(m), so at T in pR the term has valuation >=m-v_p(m)>=4 for every odd p. Therefore T/p mod p^3 is the exact normalized logarithm. This avoids an unproved approximation of p-adic logs.

For each of eight actual primes, the local row is primitive. Taking the first unit coordinate as pivot, compute a kernel generator with other coordinate 1, check its annihilation mod p^k for k=1,2,3, and check its reductions between levels. All 24 rows and all 16 transitions passed. The kernel generator at p^3 is:

- p=3, N=4, log row=20,17, kernel=14,1 mod 27.
- p=5, N=8, log row=66,61, kernel=54,1 mod 125.
- p=7, N=8, log row=264,253, kernel=242,1 mod 343.
- p=11, N=12, log row=152,766, kernel=713,1 mod 1331.
- p=13, N=20, log row=824,910, kernel=1508,1 mod 2197.
- p=19, N=20, log row=3044,2285, kernel=4801,1 mod 6859.
- p=29, N=40, log row=12107,12287, kernel=8363,1 mod 24389.
- p=61, N=72, log row=55155,140534, kernel=223394,1 mod 226981.

These are actual rational-point Kummer witnesses, not computed class groups. In the split case use the selected pi constituent and in the inert case extend coefficients to R_k. The normalized rational row determines the same kernel at each level, since multiplication by N and the chosen local uniformizer contribute only common units. The point combination attached to this kernel gives the rank-one unramified Kummer part by the previous local theorem; (1) is a cohomological result and is not inferred from these finite computations. Retaining the previously established primary vanishing at these primes, Q_infty is free of rank one and Q_k=R/p^k for every k. No new prime of Sha is eliminated.

Replay: node bsd/heat-weber-point-norm-check.mjs. Exact script ran twice in the connector JavaScript runtime. No full repository suite, no explicit high-degree class-group computation, no proof assistant, no independent expert review.

## 6. Prior art and decision

Actual source searches: Wuthrich, The fine Tate-Shafarevich group, indexed section 7 and Theorem 7.1, https://www.maths.nottingham.ac.uk/plp/pmzcw/download/fsha.pdf#page=9, explicitly treats the finite local defect in the fine Mordell-Weil group; we do not claim novelty for that defect. Lim–Sujatha, On the Structure of Fine Selmer Groups and Selmer Groups of CM Elliptic Curves (2020), indexed abstract and section 3, discusses pi-power and p-power division fields, https://pazuki.perso.math.cnrs.fr/index_fichiers/RMSLNS-Vol-26.pdf#page=255. Lim–Wang–Yan, Fine Selmer groups of CM elliptic curves, DOI 10.1016/j.jnt.2025.05.012, actual publisher abstract and introduction retrieved (ordinary and pseudo-nullity context). Only indexed excerpts of the PDF-linked sources were used, not complete PDF analyses. Standard duality, fine Selmer exact sequences, Nakayama, and class field norm functoriality are known. The finite-level control and compatible specialization are derived directly from the earlier explicit local invariants, not claimed unprecedented. No comprehensive literature or novelty audit.

This improves the *structure* of the arithmetic target but does not produce a uniform estimate on its mod-p dimension. The equality of elliptic-unit and class-group lengths from Gras still does not determine the number of generators of the class component. One cannot infer cyclicity from a rank-one unit lattice: an equality of orders is not an isomorphism of modules. Passing to higher levels by (1) does not bypass the missing first-level bound. The next genuine requirement is an independent bound on dim_Fq Q_1 as p varies, or a new uniform arithmetic annihilator. Further norm-limit restatements alone will not close that gap.
