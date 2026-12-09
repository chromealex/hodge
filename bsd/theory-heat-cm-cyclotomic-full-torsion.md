# BSD — cyclotomic tame full-torsion criterion for E34 via rank-zero CM BSD

Continuation of e483fbd2c0f122df1bd5acc2c474a4a5d526ee89. Integrated onto branch snapshot bac1104dd18a361edcd9b9274767ee1d8073808b. The goal is to supply the CM Selmer-control implication missing in ML-001 KMT1, not to assume the non-CM Kurihara theorem applies. This note gives a sufficient criterion using **ordinary Dirichlet-twisted Mazur–Tate symbols**, with a proof based on published rank-zero CM BSD and the norm sequence. Neither the conjectural KMT1 comparison nor uniform nonvanishing is proved. The two exact example witnesses concern primes already covered by other methods. No heavy additional job for bad 17.

## 1. Precise statement and inputs

Let E=E34:y^2=x^3-1156x over Q, with K=Q(i), rank E(Q)=2, L(E,1)=0, and no odd rational torsion (the established rank, basis and central-vanishing inputs of HEAT-030/033/034/038). Fix a good p>=5 and a distinct good rational prime q with

    q=1 mod p,
    E(F_q)[p^infinity] = (Z/p)^2,

and suppose the reduction map E(Q)/p -> E(F_q)/p is surjective, for instance because the two marked points span the latter. The exact local selection result in theory-heat-kurihara-index-correction.md supplies infinitely many such q for each good p with p-saturated marked basis, even with q=1 mod p^k for fixed k>=2. No condition p not dividing #E(F_q) is imposed; indeed here that number has valuation exactly 2.

Let L/Q be the cyclic degree-p subfield of Q(mu_q), necessarily totally real, totally ramified at q and unramified at every other finite prime. Write G=Gal(L/Q). Take the usual even-character Mazur–Tate theta element Theta in Z_p[G], with Néron real period normalization, allowing multiplication by a fixed p-unit and inversion of the labeling. At nontrivial chi it satisfies Birch interpolation with the primitive Gauss sum times L(E,chi^{-1},1)/Omega_E (a convention-dependent factor 2 is a p-unit). The integral coefficients and normalization for E34 can equivalently be obtained from the level-32 table and the twist formula in HEAT-038. The augmentation is exactly zero, since the trivial-character Euler-factor relation multiplies L(E,1)=0. These statements concern the ordinary cyclotomic modular symbol, not the anticyclotomic theta element in Jaswal's preprint.

Suppose the reduction of Theta in F_p[G]=F_p[t]/(t^p), t=sigma-1, is nonzero of order r. Then

    r>=2,
    dim_Fp Sha(E/Q)[p] <= r-2.                         (1)

More precisely, if A=ker(Res_(L/Q) E -> E) is the connected trace kernel, then

    #Sha(A/Q)[p^infinity]=p^(r-2),
    Sha(A/Q)[p^infinity] ~= ker(cor:Sha(E/L)[p^infinity]->Sha(E/Q)[p^infinity]).
                                                               (2)

In particular r=2 implies Sha(E/Q)[p^infinity]=Sha(E/L)[p^infinity]=0. No hypothesis that Sha(E/Q) is finite. We prove the sufficient implication only; no converse for r or coefficient comparison is asserted.

## 2. Analytic valuations and application of the rank-zero theorem

For every nontrivial character of G, substitute t=zeta_p^a-1, a unit multiple of a uniformizer of Q_p(zeta_p). All coefficients below r are multiples of p, the coefficient of t^r is a unit, and the constant coefficient is exactly zero by the augmentation statement. Therefore every nontrivial value has valuation r/(p-1): earlier terms of positive degree have valuation strictly greater than r in the uniformizer normalization, even when r=p-1. The unique least term cannot cancel. In particular every twisted central value is nonzero. Gauss sums are p-units, since q!=p and the product of a primitive Gauss sum and its inverse-character Gauss sum is chi(-1)*q, with both algebraic integers. The interpolation identity thus gives

    v_p(product_(chi!=1) L(E,chi,1)/Omega_E^(p-1))=r.       (3)

Here the valuation of the normalized algebraic product is meant, in a fixed embedding of the algebraic coefficients into Qbar_p. No p-adic valuation of a transcendental real number is used.

The trace map B=Res_(L/Q) E -> E is addition on the geometric factors. Its kernel A is connected and over L is E^(p-1). The L-function of A/Q is the product over all nontrivial chi by Artin formalism. Over K the Galois action on the geometric rational endomorphism algebra Mat_(p-1)(K) is conjugation by the augmentation representation of G, since all endomorphisms of E are defined over K and K and L are disjoint. The commutant is K(zeta_p): the cyclotomic polynomial Phi_p is irreducible over K. The integral endomorphisms include Z[i] and the generator of G, hence Z[i,zeta_p], the maximal order (the two field discriminants are coprime). As endomorphisms of an abelian variety are integral over Z, this is precisely End_K(A). Over K the other quadratic twist of E is Q-isomorphic to E, so L(A/K,1)=L(A/Q,1)^2, also nonzero. Equivalently all Serre–Tate factors in the CM L-function are nonzero.

Burungale–Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, Cambridge J. Math. 12 (2024), DOI 10.4310/CJM.2024.V12.N2.A2, Theorem 1.2 and Corollaries 6–7, gives finiteness of A(K) and Sha(A/K) and the full rank-zero BSD formula over Q for A. Actual arXiv HTML https://arxiv.org/html/2206.09874v3 lines 239–271 inspected today, including the maximal-order hypothesis and Corollary 7; bibliographic publication verified through MaRDI. This is a published rank-zero result, not a rank-two conjecture. Since A(Q) is finite, the exact trace sequence and the inclusion E(Q) into E(L) give rank E(L)=2.

For p-primary torsion: E(L)[p]=0, since a nonzero F_p representation of the p-group G would have a nonzero invariant vector in E(Q)[p]. Both A and A^t are isomorphic to E^(p-1) over L, so the torsion orders in the rank-zero BSD denominator are p-units.

## 3. Period and finite-local factors

The rank-zero real period of A differs from Omega_E^(p-1) by an algebraic p-unit. Here is the lattice check rather than a comparison of arbitrary transcendental normalizations. Over Z_p the extension algebra O_L tensor Z_p is finite etale, and B has the abelian-scheme Weil restriction of the good E. The trace is smooth surjective with connected abelian-scheme kernel, by etale splitting as addition on p copies. Thus the exact sequence of Néron Lie lattices at p has no index divisible by p; dually the invariant forms sequence is exact. Choose Q-rational bases of these spaces which are bases of the Néron lattices at p; replacing them by global integral Néron bases changes their determinants only by rational p-units. For B use the trace-dual of an integral field basis of O_L (the trace discriminant is a p-unit); the embedding matrix at the p real embeddings of L has determinant, up to sign, sqrt(disc L) or its inverse for the dual basis, hence is algebraic and a p-unit. Since B(R)=E(R)^p, this gives its real period as Omega_E^p times an algebraic p-unit. At the real places the addition sequence splits on real Lie groups by the section into a single factor, and is exact on the real identity-component period lattices: the kernel of summation of p copies of the period lattice is free with basis the first p-1 coordinate differences. Components of real abelian varieties have 2-power order, which has no effect on a valuation at odd p. Taking determinants in the exact differential sequence and this real lattice sequence gives the asserted ratio for A. This is the ordinary real-period version of the trace determinant argument of HEAT-030/042; the only ramification here is at q != p. Consequently (3) is the valuation of L(A/Q,1)/Omega(A) in the published BSD formula.

At p, A has good reduction as above. At any finite place outside q,p the extension is unramified; after unramified splitting A is a power of E, so its geometric component group has order prime to p. Indeed E has integral j and hence potentially good reduction; the geometric component groups at bad primes have orders at most 4. Their rational subgroups likewise have order prime to p.

At q put M=L_w/Q_q, a totally ramified cyclic extension of degree p, and let E_1 denote the formal subgroup. The trace on reduction is multiplication by p since the residue fields coincide. The formal norm is surjective: every point in E_1(Q_q) is p times another such point because q!=p, and that multiple is its norm when viewed over M. It follows that

    E(Q_q)/N E(M) ~= E(F_q)/p E(F_q) ~= (Z/p)^2.          (4)

Likewise the reduction of A(Q_q)=ker(N:E(M)->E(Q_q)) maps onto E(F_q)[p]: lift a reduced p-torsion point arbitrarily, then correct its norm in E_1(Q_q) using formal norm surjectivity. The kernel of this reduction is a closed subgroup of the pro-q formal group E_1(M), thus pro-q.

To see that A^0(Q_q), the points reducing into the identity component of its Néron model, is contained in this kernel, extend A->B to Néron models. The Néron model of B is the Weil restriction of the good Néron model over O_M; reduction to E over the residue field is a group morphism. On the image of A its composition with multiplication by p is zero, since reduction of the trace is multiplication by p. This equality holds on geometric special fibers, for example lift points over the strict henselian local ring using smoothness and apply the trace identity to those lifts. The resulting image of the connected identity component in the finite etale group E[p] must be the identity. Thus A^0(Q_q) reduces to zero in E(F_q). Lang's theorem identifies A(Q_q)/A^0(Q_q) with the rational component group. Its quotient by the image of the formal kernel is E(F_q)[p], and the image of the pro-q group is a q-group. Therefore

    v_p(c_q(A))=2.                                      (5)

This argument includes the ramified-place Tamagawa correction that would be missed by treating q as a norm-surjective tame prime. For the standard Weil restriction compatibility of Néron models see Torsion and Tamagawa numbers, https://www.numdam.org/item/10.5802/aif.2664.pdf#page=35 , indexed statement referencing BLR 7.6/6; also Conrad's Néron models/BSD seminar notes indexed section 6. No PDF was opened as a document. The other local facts follow from good reduction, smoothness and formal-group reduction.

Rank-zero BSD for A/Q, (3), (5), and the p-unit torsion and other component groups give the first equality in (2). In particular r>=2.

## 4. Global norm and Sha control without assuming finiteness of the base

At every finite place other than q, local norms on E-points are surjective: split places are immediate; at unramified good places finite-field norms are surjective by Lang's theorem and formal norms by the residue-field trace on the successive formal quotients and completeness. This includes p. At the additive potentially good bad primes of E34, other than p by hypothesis, the nonsingular reduction group is additive and the component group has order at most 4; the formal group is residue-characteristic primary. Multiplication by p is an automorphism of E(Q_v) there, and its image is contained in the norm image. At the real place L is totally real and the norm is addition from the split product.

Because rank E(L)=rank E(Q)=2 and E(L) has no p-torsion, the action of G on its free lattice is trivial and the prime-to-p torsion has zero cohomology. The inclusion of the free lattices is an isomorphism after tensoring with Z_p: multiply a point by the prime-to-p order of E(L)_tors to make it invariant. Global norm contains p E(Q), so E(Q)/N E(L)=(Z/p)^2. The localization homomorphism

    E(Q)/N E(L) -> direct sum_v E(Q_v)/N E(L tensor Q_v)

is an isomorphism by (4) and the assumed spanning of the two rational reductions.

Apply the cohomology exact sequence of 0->A->B->E->0 and Shapiro. If x in Sha(E/L) is killed by corestriction, it has a global lift y in H^1(Q,A). The localization of y at every v lies in the image of the connecting map from E(Q_v), since x is locally trivial. The just-proved surjectivity of global-to-local norm quotients supplies a single global E(Q) point whose connecting class cancels these localizations. The corrected lift lies in Sha(A/Q), giving surjectivity onto the norm kernel. The kernel of this restricted lift map is the image of those global connecting classes which are locally zero, hence zero by injectivity of the same global-to-local norm map. This proves an isomorphism even before passing to the p-primary parts, and in particular the second equality in (2).

Restriction on Sha(E/Q) is injective, since H^1(G,E(L))=0: the torsion cohomology vanishes because the torsion has prime-to-p order, and H^1(G,Z^2)=Hom(G,Z^2)=0. The restriction of every element killed by p belongs to the kernel of corestriction because cor res=[p]. Thus its cardinality is bounded by p^(r-2), giving (1). When r=2, all p-torsion of the base Sha vanishes, and hence its full p-primary group vanishes (any nonzero primary torsion element has a nonzero multiple of order p). The corestriction kernel is zero too, so Sha(E/L)[p^infinity]=0. No base-finiteness assumption, p-adic regulator assumption, or reliance on an unreviewed rank-two theorem appears in this deduction.

## 5. Relation to KMT1 and precise limitation

ML-001 defines an ordinary cyclotomic square-log modular-symbol moment delta2, and a squared Weil-pairing regulator. The latter is nonzero when the two projected marked points span E(F_q)[p], by perfectness of the alternating Weil pairing and the exact p-primary group hypothesis. If the **actual** KMT1 congruence with a fixed nonzero rational constant were proved for all sufficiently large p and at the q selected by the earlier Chebotarev lemma, it would force nonzero delta2 (with zero first moment). Together with (1) it would give the missing CM implication independently of Kim and Jaswal. In our convention delta2=2*c2 when c1=0, so no sign or factor 2 ambiguity affects the sufficient nonvanishing criterion. The proof does not identify a cyclotomic and an anticyclotomic modular-symbol moment, does not prove KMT1 or assert that c2 is nonzero at some q for every p, and does not give a new uniform bound on the support of Sha. A fixed finite set of q can still treat only finitely many test primes.

Source check 2026-12-09: Mazur–Tate interpolation retrieved in Bullach's exposition https://dominikbullach.github.io/MazurTate.pdf#page=9 , indexed Remark 2.3(b)–(c) and Birch's formula (no PDF opened); see also https://www.math.uci.edu/~krubin/workshop_background.pdf#page=2 indexed definition. Jaswal's abstract and introduction actually retrieved at https://manvirjaswal.github.io/papers/congruent-rank-two/ explicitly require p not dividing #E(F_q) and use ring-class twists. The present cyclotomic full-torsion argument uses a different local regime and does not rely on any theorem from that preprint. The constituent CM BSD, norm and period machinery is standard; the specialized combination with the full-torsion modular-symbol witness is a project deduction, priority pending, no claim of worldwide originality or exhaustive literature audit.

## 6. Exact replay of two existing witnesses

Using the previously exported exact 768-entry level-32 Manin table and the twist of the symbol by chi_136 (as in HEAT-038), the companion checks continued-fraction determinants, table lookups, primality, exact point counts, p-primary projected points and independence, exact augmentation and the first and second moments of the actual symbol. The table is inherited, not newly generated by PARI; its normalization S1(0)=1 and the twist relation B=16 times the Néron-normalized symbol are from the preceding source-checked notes. The fixed factor 16 can also be understood from the quadratic Gauss sum sqrt(136)=2sqrt(34), the period scaling by sqrt(34), and the rank-zero E1 normalization L(E1,1)/Omega_E1=1/8; any choice of real identity-component versus full real period introduces only a 2-power. We use only the p-unit nature of the factor. The calculation does not rely on the quaternion model or the KMT1 prediction.

Executed exact connector JS replay: 1,599,268 assertions, PASS.

    p=5, q=101: N=100, m=N/p^2=4, g=2,
      mP1=(47,1), mP2=(13,20) independent; sum0=0, moment1=0,
      raw moment2=3, raw binomial coefficient=4 mod5.
    p=7, q=1009: N=980, m=20, g=11,
      mP1=(759,708), mP2=(109,151) independent; sum0=0, moment1=0,
      raw moment2=5, raw binomial coefficient=6 mod7.

Both witnesses satisfy r=2. The residues need not match the scale of the previous PARI logs, whose primitive symbol normalizations are different; nonvanishing is unchanged. The two base primes were already known to vanish by HEAT-038, so this is not a new unconditional prime in the census. It is an alternative sufficient criterion and certifies the corresponding cyclic-layer p-primary vanishing from the stated inherited inputs. The checker validates only the finite witness inputs, not the theorem of Burungale–Flach or the global argument mechanically. No full repository suite or proof assistant verification was run.

Handoff: close the CM control part of ML-001 KMT1 in the full p-primary reduction regime, without claiming the conjectural modular-symbol comparison. A proof of uniform quadratic nonvanishing or of KMT1 is still missing, as is the outstanding bad-17 unconditional certificate. Do not equate infinitely many available auxiliary q for each fixed p with nonzero theta values. Overall finiteness of Sha(E34/Q) and general BSD remain open.
