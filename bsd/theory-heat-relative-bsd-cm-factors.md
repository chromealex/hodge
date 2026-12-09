# BSD heat — relative BSD by rank-zero CM factors, including other-primary Sha

Continuation of HEAT-026 at 507c60e3cc26f9cff3d160aba47ac565995cd121. This stage establishes the full relative leading-term identity for the two previously certified towers from the rank-zero CM BSD theorem of Burungale and Flach. This is a deduction from an existing theorem and inherited arithmetic certificates, not a proof of that theorem, a new general rank-two converse, or an absolute BSD formula. In particular no finiteness of the entire base Sha group is assumed.

## 1. Scope and source verification

Keep E_D:y^2=x^3-D^2*x, K=Q(i), (D,p)=(34,5),(210,13). Inherit the results of HEAT-018--026: rank and analytic order four over K and every finite L inside its two-variable pro-p tower K_infty; E(L)=E(K) as actual groups; base p-primary Sha zero, finite p-primary Sha at all finite layers, the exact primary order formula of HEAT-020 and the relative p-valuation identity of HEAT-021. Also inherit the relative cyclotomic products and period conventions in HEAT-026. These inputs are essential. This note does not independently re-establish the earlier height, main-conjecture, branch identification or control arguments.

Actual literature checked on 2026-12-09:
- Ashay A. Burungale and Matthias Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, Cambridge Journal of Mathematics 12 (2024), DOI 10.4310/CJM.2024.V12.N2.A2. Actual revised arXiv HTML https://arxiv.org/html/2206.09874v3, Theorem 1.2 and Corollaries 6--7 read. The theorem applies to a CM abelian variety over an imaginary quadratic field K with End_K(A) the maximal order O_M of a CM field M of degree 2 dim A, and the specified nonzero CM L-value. Corollary 6 states finiteness and the full rank-zero BSD formula over K. This theorem has no ordinary-prime or prime-to-discriminant restriction on the primary part being considered. In particular it covers inert 11, which is not an ordinary prime of our original E34. We use Theorem 1.2 for new rank-zero abelian factors, NOT Theorem 1.1 on the rank-four original elliptic curve over L. The publication record is also indexed at https://portal.mardi4nfdi.de/wiki/Item:Q6639654 (MaRDI search record identifying the DOI and date); the arXiv HTML is the theorem source.
- Matthias Flach and Daniel Siebel, Special values of the zeta function of an arithmetic surface, J. Inst. Math. Jussieu 21 (2022), 2043--2091, DOI 10.1017/S1474748021000104. Actual published PDF page indices 41--42 (pp.2084--2085) visually checked, Lemma 18. In the totally imaginary case its determinant-period convention equals the product of the complex volume integrals with the discriminant and integral differential-lattice corrections. This is the period convention cited by Burungale--Flach Corollary 6. The preprint arXiv:1909.07465, p.33, was also inspected; the published lemma contains the more explicit formula.
- Weil restriction of Neron models follows directly from the Neron mapping property and smoothness of Weil restriction along finite flat maps; see Bosch--Lutkebohmert--Raynaud, Neron Models, Ch. 7 and 10; the indexed statement of Proposition 2.2.11 in https://ngtriant.github.io/papers/Triantafillou-Thesis_Final.pdf#page=41 and the component-group discussion in https://webusers.imj-prg.fr/~anis.zidani/Brahm_Thesis.pdf#page=37 were retrieved. These are indexed excerpts, not a claimed fresh PDF audit of those books/theses. For Cassels--Tate, use the usual functoriality, alternation for elliptic curves and radical equal to the maximal divisible subgroup (e.g. the statement of Section 6 in Trihan--Wuthrich, Parity conjectures for elliptic curves over global fields of positive characteristic, indexed excerpt discussing Milne and the corrected proofs, and the Fisher reference in the earlier notes). We do not assume the whole base Sha is finite to use the radical statement.
- Standard Shapiro lemma, isogenies, cyclic characters, local Neron component theory and rank-zero BSD are established mathematics. The specialized deduction below and the application to these actual towers are recorded for reproducibility. No comprehensive literature or independent proof audit; priority pending. We make no claim that the relative argument is unprecedented.

## 2. Separate every nontrivial character block as an actual CM abelian variety

Let L/K be any finite subextension of K_infty, G=Gal(L/K) abelian of order d=p^h. Put B=Res_(L/K) E. Let C be its finite character group. For every nontrivial cyclic subgroup D of C of order m=p^j, let H_D be the common kernel of the characters in D, and F_D=L^(H_D). The extension F_D/K is cyclic of degree m. Let F_(D^p) be its unique subfield of degree m/p over K (K itself for j=1). Define the connected primitive factor
    A_D = ker(Res_(F_D/K) E -> Res_(F_(D^p)/K) E),
where the map is relative trace. Over an algebraic closure this is a product of the kernels of p-term addition maps on E; each such kernel is connected and isomorphic to E^(p-1). Thus dim A_D=phi(m), and its multiplicity representation is exactly the primitive part of the cyclic permutation representation. The map into B by repetition of coordinates on the appropriate fibers is a closed embedding after base change to the algebraic closure, hence an embedding over K.

We check the maximal-order hypothesis, rather than only asserting that A_D is geometrically a power of a CM curve. The geometric rational endomorphism algebra is Mat_(phi(m))(K). All endomorphisms of E are defined over K. Thus the rational endomorphisms of A_D defined over K are exactly the commutant of the primitive cyclic action. That primitive representation over K is K[Z]/(Phi_m(Z)), a field because K and Q(zeta_m) are disjoint (their discriminants have disjoint support). Its centralizer in the full matrix algebra is itself. Consequently
    End_K^0(A_D)=K(zeta_m)=:M_D.
The action of Z[i] and of the cyclic generator on A_D supplies the integral ring Z[i,zeta_m]. The generator satisfies Phi_m=0 on the kernel of the trace to the preceding cyclic layer; this is also immediate from its rational minimal polynomial, since the endomorphism group is torsion-free. The two constituent number fields have coprime discriminants, so their product order Z[i,zeta_m] is the full ring of integers of M_D. For example, locally at every rational prime at least one of the two integer algebras is unramified/etale and their tensor is integrally closed; hence the global order is maximal. M_D is a CM field and [M_D:Q]=2 phi(m). Since every endomorphism is integral over Z, the integral ring containing this maximal order is exactly O_(M_D). This is precisely the End_K hypothesis of Burungale--Flach Theorem 1.2.

For clarity, the rational central idempotents of K[G] or Q[G] in this decomposition can be written
    e_0 = d^(-1) sum_(g in G) g,
    e_D = |H_D|^(-1) sum_(g in H_D) g
           - |H_(D^p)|^(-1) sum_(g in H_(D^p)) g.
On the character group these are the indicators of the trivial character and the set of generators of D, respectively. Their sum is 1, they are pairwise orthogonal, and multiplying by d gives integral elements. Each e_D is self-adjoint under g->g^(-1), because each subgroup is inversion invariant. The corresponding abelian subvarieties of B are the embedded E (trivial diagonal) and the A_D above. The sum map
    Phi:E x product_D A_D -> B
is an isogeny. It admits a reverse morphism obtained from d times the integral-denominator projections onto each embedded subvariety. The two compositions equal [d], as follows from the idempotent identities; thus the isogeny has p-power degree. The product polarization on B obtained from the principal polarization of E is defined over K and principal. The restricted polarizations of the A_D have p-power degree: away from p, the isogeny identifies the Tate lattice with the direct sum of the self-adjoint orthogonal blocks, each therefore perfect for the polarization. Equivalently pull back the product polarization by Phi, which is block diagonal, and its total degree is a p-power.

Artin factorization gives
    L(A_D/K,s)= product_(chi generator of D) L(E/K,chi,s)
with both CM branches included for each character. All these central factors are nonzero by the inherited HEAT-018 rank/nonvanishing certificate. In particular the CM Serre--Tate L-value required by Theorem 1.2 is nonzero (the full L-function is its product over embeddings). By Burungale--Flach Corollary 6, for every D:
    A_D(K), A_D^t(K), Sha(A_D/K) are finite,
    L(A_D/K,1)/P_K(A_D)
       = #Sha(A_D/K) * c(A_D/K)
                    / (#A_D(K) * #A_D^t(K)).              (1)
Here P_K is the discriminant-normalized determinant-period, and c is the finite Tamagawa product; there are no real places of K. We use this published rank-zero theorem, not an assumed rank-two BSD statement. Moreover A_D(K)=0: by point rigidity every point of E(F_D) is from E(K), and trace to the preceding field on a base point is multiplication by p. There is no p-torsion over K. The prime-to-p torsion of A_D^t(K) is zero by the polarization of p-power degree. The weaker conclusion that both torsion orders are p-units at each ell != p is all that will be needed.

## 3. Integral relative identity away from p, with no finiteness assumption at the base

Use Sha(X/F) for the full, possibly infinite torsion Tate--Shafarevich group. For a prime ell != p, the above isogeny, which has a quasi-inverse up to [d], induces an isomorphism on ell-primary Sha. Shapiro identifies Sha(B/K) with Sha(E/L) by the same restriction-of-scalars identification globally and locally. Under that identification the trivial E-factor of Phi induces restriction. Therefore
    Sha(E/L)[ell^infinity]
        = res Sha(E/K)[ell^infinity] direct sum N_L[ell^infinity],
    N_L[ell^infinity] ~= direct sum_D Sha(A_D/K)[ell^infinity],
where N_L denotes the quotient by restriction. These statements can be made without supposing the base primary group finite: multiplication by d is an automorphism of any ell-primary torsion group, so restriction is split injective by corestriction. The complementary factor is ker cor and is finite by (1).

We record the period comparison explicitly to avoid applying isogeny invariance of the full BSD formula to positive-rank groups of unknown finiteness. For any abelian variety V over a totally imaginary field F, let P_F(V) denote the positive determinant of the real integration isomorphism from the direct sum of the integral homology lattices at one embedding from each complex pair to Lie of the Neron model, viewed as a Z-lattice in its real scalar extension. In the usual complex-period convention it equals
    P_F(V)=Omega_(V/F)/|Delta_F|^(dim(V)/2).
For the elliptic curves this is exactly the convention of HEAT-021: each complex integral is 2 times the ordinary complex area; the covolume of O_F in its complex embeddings is 2^(-r_2)*sqrt(|Delta_F|), and the determinant comparison includes any index of the invariant differential lattice. This agrees with the published Lemma 18 of Flach--Siebel. In our case HEAT-026 supplies a global minimal differential over K and all L; the abelian varieties over K also have free Lie/differential lattices because O_K is a PID.

The Neron model of B is the restriction of the Neron model of E/L along O_L/O_K: smoothness, separatedness and the mapping property follow by adjunction and finite flatness. Its Lie lattice, as a Z-module, is exactly the Lie lattice over O_L. The Betti lattice over K's complex embedding is the direct sum of those at the embeddings of L extending it, and integration is the same map. Therefore P_K(B)=P_L(E) exactly. Alternatively, in complex coordinates the invariant differential lattice of B is the trace-DUAL of the O_L Lie lattice, not the naive O_L lattice of scalars; its embedding determinant supplies the inverse relative discriminant factor. For the isogeny Phi the maps on Betti and Neron Lie lattices have finite cokernels killed by a power of p, since its reverse morphism composes to [d]. Consequently
    P_K(B)/(P_K(E) * product_D P_K(A_D))
is a positive rational power of p. This uses only lattice determinants, not any BSD conjecture.

Similarly c(B/K)=c(E/L). Away from p the local extensions are unramified and the restriction of the special fiber is over the residue extension, giving the product of rational component-group orders. At p, E has good reduction over L, and the Weil restriction of the smooth connected special fiber along the possibly ramified finite algebra is connected: reduction to its residue algebra has connected smooth kernels filtered by additive tangent groups, and the reduced restriction is connected. Thus the Tamagawa number is one at those places on both sides. The isogeny Phi and its reverse induce inverse isomorphisms after removing p-primary torsion on the finite geometric component groups and their residue-rational points, because their composition is multiplication by d. Therefore, for every ell != p,
    v_ell(c(E/L)/c(E/K)) = sum_D v_ell c(A_D/K).           (2)

Use the rank/order stability and E(L)=E(K) to compare the complex leading coefficients and regulators. With the relative heights of HEAT-021, the regulator over L equals d^4 times that over K. Artin factorization gives L^*(E/L,1)/L^*(E/K,1)=product_D L(A_D/K,1); all additional factors have rank zero. Hence the relative BSD-normalized quotient satisfies
    Q_L/Q_K
       = d^(-4) * product_D L(A_D/K,1) * P_K(E)/P_K(B).
By (1) and the determinant-period comparison, this is a positive rational number. This gives another rationality proof independent of the Eisenstein argument of HEAT-022. Its ell-valuation for ell != p is, by (1), (2) and prime-to-p torsion vanishing,
    v_ell(Q_L/Q_K)
       = log_ell #N_L[ell^infinity]
                + v_ell(c(E/L)/c(E/K)).                   (3)
Only finitely many of the prime-to-p complementary factors can be nontrivial, since the product of the actual finite Sha groups in (1) is finite. We have NOT taken a quotient of two unknown infinite cardinalities.

## 4. Include the already-established p-primary contribution

For ell=p, use HEAT-019's injective restriction and HEAT-020's finiteness at all finite layers with trivial base primary group. The inherited HEAT-021 proves
    v_p(Q_L/Q_K) = log_p #Sha(E/L)[p^infinity]
                = log_p #N_L[p^infinity].
All Tamagawa factors at finite places in these fixtures are p-units: the reduction is good or potentially good (integral j), with geometric component group order at most four, and p>=5. This is the only use of the earlier exact p-part calculation in the full relative comparison. Together with (3), it proves that restriction on full Sha is injective, N_L is finite, and the following equality of positive rational numbers holds by equality of all prime valuations:
    Q_L/Q_K = #N_L * c(E/L)/c(E/K).                       (4)
This is the full RELATIVE BSD identity for these finite subextensions, conditional on the inherited arithmetic certificates and known rank-zero theorem. It does not assert absolute BSD over K or finiteness of Sha(E/K). In particular even (4) at all finite layers leaves the absolute rank-four leading coefficient at K untouched. A hypothetical error in an inherited p-adic premise would need a separate audit; (3) and the finite prime-to-p result do not need that p-part valuation proof.

## 5. Actual first cyclotomic layers and the new 11-primary group

For this section write Q_1 for the degree-p cyclic real cyclotomic subfield of Q(zeta_(p^2)), and L=K Q_1. This is a cyclic, NOT full square, layer. Every bad finite prime of E over K is unramified in L. We check that it is inert in L/K. The Frobenius order is the order of the principal-unit part of its norm modulo p^2; it is p exactly when norm^(p-1) != 1 modulo p^2. The actual residue checks are
    E34, p=5: Nw=2,17, residues 16,21 mod25;
    E210, p=13: Nw=2,9,5,49, residues 40,40,14,66 mod169.
Here 2 is ramified in K, primes 3 and 7 are inert in K, and primes 5 and 17 split in K; the norms include all bad places (including repeated split places with the same norm). All residues differ from one. The local component groups have geometric order at most four. The residue Frobenius automorphism on such a group has order with prime divisors only 2,3. Raising it to the p-th power leaves its fixed subgroup unchanged. Thus an unramified degree-p extension at a bad place preserves its rational Tamagawa number, and inertness means there is no duplication of places. Good places contribute one. Consequently c(E/L)=c(E/K) for both actual first cyclic layers.

HEAT-026 obtained exact relative ratios on these layers, from the independently replayable exact modular-symbol norms and the Gaussian minimal period correction:
    E34: Q_L/Q_K=2^4 * 121^2=2^4*11^4=234256;
    E210: Q_L/Q_K=2^12*(6876568063755625)^2
                  =2^12*5^8*389^4*8527^4
                  =193688323422059665222777729600000000.
Hence (4) gives exactly these orders of N_L, with all other-primary contributions determined in size, not merely by an analytic Sha prediction. The underlying rank-zero theorem supplies the arithmetic equality; no direct higher-number-field descent was performed. In particular the 11-primary NEW subgroup for E34 over L has order 11^4. We emphasize that this does not assert that the entire 11-primary group of Sha(E/L) has that order; the base contribution is separate.

We can also identify the finite-group structure in these first layers. On every ell-primary relative kernel with ell != p the cyclic Galois group C_p has no nonzero fixed point: on invariants the norm acts as [p], which is invertible, while it vanishes on the kernel of corestriction. For ell=2, the space N_L[2] is a module over F_2[C_p] with no trivial summand. The multiplicative orders of 2 modulo 5 and 13 are 4 and 12, respectively, and the total order exponents of the relative 2-groups are exactly 4 and 12. A nonzero such module has dimension at least that order, so the whole group is elementary abelian.

For odd ell != p, use the commuting Galois involution of L/Q_1. Its plus/minus idempotents act on the ell-primary groups integrally, since 2 is invertible. Restriction identifies the plus eigenspace with the corresponding group over Q_1; the same holds at the base, and restriction/corestriction commute with this comparison. The endomorphism [i] anticommutes with the involution and is invertible; it gives an isomorphism from plus to minus. Hence the relative kernel over L is two copies of the relative kernel over Q_1/Q at odd ell. For E34 and ell=11, the latter group has order 11^2 and the restriction of the Cassels--Tate pairing is nondegenerate alternating: it is orthogonal to the invariant base summand by restriction/corestriction adjointness, and its intersection with the maximal divisible subgroup is zero because it is a finite direct summand. Its radical is therefore zero. A cyclic group of order 11^2 admits no nondegenerate alternating form. Thus the new 11-primary group over Q_1 is (Z/11)^2, and the new group over L is (Z/11)^4.

For E210 the odd new groups over Q_1/Q at 5,389,8527 have orders 5^4,389^2,8527^2. They have no trivial C_13 summand in their ell-torsion. The multiplicative orders of these primes modulo 13 are 4,2,2, respectively; every nontrivial simple F_ell[C_13]-module has that dimension. The exponents of the orders are exactly these minimal dimensions, so each group is elementary abelian, by the same argument as for ell=2 over K. Together, the two full new relative groups over K are
    E34: (Z/2)^4 direct sum (Z/11)^4;
    E210: (Z/2)^12 direct sum (Z/5)^8
          direct sum (Z/389)^4 direct sum (Z/8527)^4.
This is a finite-group conclusion from the known rank-zero formula, the inherited relative calculations and elementary module theory, not a point or torsor enumeration.

## 6. Checks, limits and handoff

The companion exact JavaScript check tests the integral multiples of the character projectors for cyclic and square finite groups at p=5 and 13, including the partition of unity and convolution orthogonality. It also checks the actual bad-prime Frobenius residues, prime factorizations, relative integer orders and the residual representation degrees in Section 5. All checks execute in exact safe-size integer or BigInt arithmetic. The tests do not themselves prove the published CM BSD theorem, the Neron-period comparison or the inherited arithmetic inputs.

- Registered HEAT-027 in ORIGINAL-PROOFS.md as candidate application, priority pending. No claim of novelty for the existing rank-zero theorem or ordinary isogeny theory.
- Actual order and group structure above concern the new quotient, not the entire Sha of the positive-rank base curve or its extensions. No independent direct 11-descent, no general-rank BSD proof, no full repository suite, no independent formal proof checking.
- The genuinely useful next target is now the absolute coefficient over K (or Q), not another formal relative-tower normalization. The relative formula alone cannot resolve the base rank-sensitive complex comparison or base full Sha finiteness. One can separately audit the other primary base groups or search for a rank-sensitive motivic reciprocity theorem.
