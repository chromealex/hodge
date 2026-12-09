# BSD — strict isogeny descent at every division level and the local Weber obstruction

Base 003ca8d86c1aa68d822b9c5aaf79afcad5c9e91f. The objective was to use the two rational points to obtain a new uniform upper bound for the faithful class group. We obtain a structural all-level theorem and an obstruction to a naive local unit test, not that upper bound. No new prime of Sha is eliminated. The theorem below concerns a twisted *quotient* of a class group, not the entire class group, and assumes the inherited actual rank and basis of E34, not BSD or finite Sha.

## 1. Setup and exact higher-level theorem

Let E:y^2=x^3-1156x, K=Q(i), p>=5 a good split prime (p=1 mod4, p!=17), (p)=(pi)(bar pi). Put R_k=Z/p^k, V_k=E[pi^k], L_k=K(V_k), G_k=Gal(L_k/K), rho_k:G_k->R_k^* the scalar action, using the canonical identification O_K/(pi^k) with R_k. Let A_k=Cl(L_k)/p^k Cl(L_k) and define

    Q_k=A_k / sum_(g in G_k) (g-rho_k(g)) A_k,
    C_k=Hom_Gk(Cl(L_k),V_k)=Hom_Rk(Q_k,V_k).

All statements of abstract group structure below hold equally for Q_k and C_k, since a finite R_k-module and its R_k-dual have the same elementary divisors. We do not identify their actions or claim a canonical isomorphism between them.

Let N=#E(F_p), P1=(-16,120), P2=(-2,48), and define

    t_p=min_i v_p(log_E([N]P_i)/p),

using the formal log of the minimal good-reduction equation at p, normalized with derivative 1 in the parameter T=-x/y. N is a p-unit: a_p even by full rational 2-torsion, Hasse excludes a_p=1 mod p for p>=13, and direct counting at p=5 gives N=8. Both [N]P_i are formal points and non-torsion; the log is an isomorphism E_1(Q_p)->p Z_p, so t_p is finite and nonnegative. At either split completion, rational coordinates give the same log values. Inherited P1,P2 form an integral rational free basis. Over K the free lattice after p-localization is generated over O_K by them: use the plus/minus projections under complex conjugation (2 is a unit) and multiplication by i interchanging the two lattices.

**Theorem.** For each k>=1, writing S_k=Sha(E/Q)[p^k], there exists an integer b_k satisfying 0<=b_k<=min(k,t_p) such that

    |Q_k|=p^(k+b_k) |S_k|.                         (1)

If t_p=0, then more strongly as finite abelian groups,

    Q_k ~= C_k ~= Z/p^k direct sum S_k.           (2)

The splittings need not be canonical. In particular for t_p=0 a cyclic Q_k is equivalent to S_k=0, and rank and all elementary divisors beyond the compulsory cyclic factor detect the actual primary group. This holds simultaneously at every k for a fixed good split p. It does NOT prove t_p=0 at every p, or that Q_k is cyclic at every p.

### Proof: remove the higher-level inflation-restriction issue

The CM representation on V_k is scalar, hence its image G_k is abelian. At pi the ordinary connected formal pi-adic constituent has full inertia image R_k^*: the dual bar-pi constituent is unramified at pi, and the determinant of E[p^k] is the cyclotomic character by the Weil pairing. Its inertia image over K_pi=Q_p is R_k^*. Thus G_k=R_k^*, and contains a central scalar c nontrivial modulo p. A central element acts trivially on group cohomology under its module action (equivalently the inner conjugation cochain map is homotopic to the identity). Since c-1 is invertible on V_k, this implies H^j(G_k,V_k)=0 for all j, including j=1,2. This is the standard central-element argument often called Sah's lemma in degree one. It is important here: p divides [L_k:K] for k>1, so a prime-to-p degree argument would be wrong.

Inflation-restriction now gives

    H^1(K,V_k) ~= Hom(G_(L_k),V_k)^Gk.

The everywhere unramified condition descends as well as ascends. For inertia at a place v of K, the kernel of restriction to inertia over L_k is H^1(image inertia,V_k). At pi the image contains c as above; at 2 and 17 the inherited mod-p conductor has nontrivial inertia image, so it again contains a scalar with c-1 a unit (no assumption that the higher-level inertia order is prime to p). At other places the image inertia is trivial, including bar pi, where this ordinary constituent is etale. In each case that H^1 vanishes. Thus unramified homomorphisms on G_(L_k) correspond exactly to unramified classes on G_K, and ordinary global class field theory identifies them with C_k. K has no real places.

### Proof: precise local conditions and the point contribution

At pi, H^0(K_pi,V_k)=0 by full inertia. The Tate dual is the bar-pi constituent, etale with mod-p Frobenius a_p !=1 mod p, so H^0 of the dual is zero as well. Local Tate duality and the Euler characteristic give |H^1(K_pi,V_k)|=p^k. The Kummer image has that order: [pi^k] acts invertibly on the reduction group of order N prime to p, and by the scalar pi^k on the formal log lattice p Z_p. Thus the local Kummer image equals all H^1. Its unramified subgroup is zero because V_k has no inertia invariants. At bar pi the roles of the two constituents reverse, H^0 of both is zero, the Kummer condition is zero because [pi^k] is a local unit on the formal log and invertible on the reduction group, and the unramified subgroup is zero since Frob-1 is invertible on V_k. At 2,17 both residual characters are nontrivial on inertia by the previously verified CM character; local H^0 and H^2 vanish, so local H^1 vanishes by the prime-to-residue-characteristic Euler characteristic. At all other finite places use the standard prime-to-residue-characteristic good-reduction Kummer condition equal to the unramified subgroup. Consequently

    0 -> C_k -> Sel_(pi^k)(E/K) -> H^1(K_pi,V_k)

is exact, with no assertion of surjectivity yet.

The global Kummer sequence identifies the kernel of Sel_(pi^k)->Sha(E/K)[pi^k] with E(K)/pi^k E(K)=R_k^2, because the pi-primary rational torsion is zero. Complex conjugation exchanges the two CM constituents of Sha(E/K)[p^k]. Degree-two restriction identifies Sha(E/Q)[p^k] with the invariants of Sha(E/K)[p^k]; projection to one constituent is an isomorphism of groups (the invariant pairs are (x,cx)). This holds without assuming finite Sha; restriction/corestriction and local restriction give the prime-to-2 descent. Thus the last Sha group is S_k.

Via multiplication by N (a unit mod p^k) and the formal logarithm, the image of the two global basis points in the local Kummer quotient is the image of the row

    (log_E([N]P1)/p, log_E([N]P2)/p) mod p^k,

up to the common p-unit induced by the local embedding of pi^k/p^k. Its size is p^(k-min(k,t_p)). The image of the whole Selmer group contains this point image and has order <=p^k. Defining b_k by |im Selmer|=p^(k-b_k) and taking orders gives (1).

If t_p=0 the global points already surject locally. For any x in S_k lift x to Selmer, then subtract a global point Kummer class with the same localization. This gives a lift in C_k. The kernel consists of the global point classes locally zero; the kernel of a primitive linear functional R_k^2->R_k is free of rank one. Thus

    0 -> R_k -> C_k -> S_k -> 0.

The sequence splits as abstract R_k-modules: C_k is killed by p^k, and the image of a generator of R_k has order p^k. In a cyclic elementary-divisor decomposition of C_k at least one summand of order p^k has unit coordinate for this element; projection and unit rescaling provide a retraction. This proves (2). No semisimplicity assumption for G_k is needed.

For general t_p, the point correction in (1) is bounded independently of k (at each fixed p). Since the p-primary Sha group is cofinitely generated (finite p-Selmer), it is a direct sum of a divisible group of corank r_p and a finite p-group, noncanonically. Equation (1) implies

    lim_(k->infinity) (log_p |Q_k|)/k = 1+r_p.

This is a way to distinguish infinite divisible Sha from a finite primary group using growth of an explicit twisted quotient, not an upper bound on that growth. For t_p=0 equation (2) also distinguishes high exponent in the compulsory point factor from actual additional generators. It does not show that Rubin's finite-level prime-to-p Gras theorem applies integrally to G_k at higher levels.

## 2. Level-one parity and a genuine local obstruction for the unit strategy

Write d=dim_Fp Q_1, delta_S=rank of localization of Sel_pi at pi (0 or 1), delta_M=rank of localization of global points, so delta_M<=delta_S. From the preceding exact sequence

    dim Sha(E/Q)[p]=d+delta_S-2.

The inherited p-infinity parity theorem over Q and Cassels–Tate alternating pairing on the finite quotient imply this dimension is even, without assuming Sha finite. Thus delta_S equals d mod2, and d=1,2 gives vanishing, d=3,4 gives dimension 2, etc. This exact level-one consequence is already closely covered by De–Majumdar–Mondal's published relative-class-group/Selmer theorem (see literature below). It is not a new uniform bound.

There is an additional obstruction to trying to detect the faithful unit index using only the local p-th-power test at the prime above p. Set F=K(E[p]) (different from the ray field in the Weber construction); Gal(F/K)=F_p^* x F_p^* by the inherited split CM image. Write alpha=rho_1 for the pi-character, beta for the bar-pi character; alpha beta is the cyclotomic character. For the F_p-vector space V(F) of global virtual units (a in F^*/F^{*p} with all finite valuations divisible by p), ordinary Kummer theory gives

    0 -> O_F^*/O_F^{*p} -> V(F) -> Cl(F)[p] -> 0.

Take the beta-component. Dirichlet's logarithmic representation is the regular representation of Gal(F/K) minus the trivial character (all embeddings over the single complex place of K); the p-torsion roots of unity have character alpha beta, distinct from beta. Thus the beta-unit rank is one. Norm and extension of ideal classes identify the beta part of Cl(F)[p] with the corresponding part over K(E[bar pi]) since the extension degree p-1 is a unit; conjugation gives dimension d. Hence dim V(F)_beta=d+1.

The Kummer identification H^1(K,E[pi]) ~= (F^*/F^{*p})_beta follows from restriction (prime-to-p degree) and Weil pairing. We claim Sel_pi is exactly the kernel of the localization map on V(F)_beta at bar pi, interpreted in H^1(K_bar pi,E[pi]). Away from p, unramified classes over F are equivalent to valuations divisible by p, and unramified descent holds as above. At primes above pi the beta-eigenspace in the divisor permutation module is zero: beta is nontrivial on the decomposition group because beta(Frob)=a_p!=1. At primes above bar pi it is zero because beta is nontrivial on inertia. Thus the beta-projection forces valuations divisible by p at *both* p-places automatically; it does not impose an extra condition on the unrestricted local Kummer image at pi. Local conditions from Section 1 then prove the claim. In particular, if epsilon is the dimension of that localization image,

    d+1-epsilon = dim Sel_pi=d+delta_S,
    epsilon=1-delta_S.

If delta_M=1 (in particular t_p=0), then delta_S=1 and epsilon=0. **Every beta virtual unit, including a representative of a primitive beta-global-unit generator, is a local p-th power at every place of F above bar pi.** The same is true after descent to the bar-pi division field for beta-unit classes coming from it, by local restriction/norm of degree dividing p-1. Thus even a generator of the full primitive global unit lattice can be invisible in that local p-th-power test. Swapping the two CM characters gives the analogous statement for the faithful Weber unit and the prime where its own constituent is ramified. This prevents using that single local mod-p Kummer test to prove the required p-saturation or a rank-two bound just from the two rational points. It does not exclude higher-order local information or the auxiliary-prime residue test of the previous stage. This is a specialized reflection/virtual-unit consequence, not a proof of a new general reflection theorem.

## 3. Executed rational-point witnesses

The companion exact Node script counts E(F_p) by the Legendre criterion and computes [N]P_i using exact BigInt rational arithmetic (affine group law over Q, checking every resulting point on the curve). It reduces the exact formal parameter T=-x/y modulo p^2 using a verified denominator inverse. The reduction of log_E(T)/p modulo p equals T/p modulo p because the integral formal differential has constant coefficient 1, all log terms of degree >=2 have p-adic valuation >=2 for T in p Z_p and p>=5. It checks primality, good split condition and N a p-unit. No numerical p-adic regulator or division-field class-group calculation. The results are:

- p=5, N=8, log residues=1,1, delta_M=1, nonzero global unramified Kummer kernel vector mod p=1,4.
- p=13, N=20, log residues=5,0, delta_M=1, nonzero global unramified Kummer kernel vector mod p=0,8.
- p=29, N=40, log residues=14,20, delta_M=1, nonzero global unramified Kummer kernel vector mod p=20,15.
- p=61, N=72, log residues=11,51, delta_M=1, nonzero global unramified Kummer kernel vector mod p=51,50.

Thus t_p=0 at these four primes, independently of any Sha computation. For each k, the all-level theorem applies. At 5,13,29 the preceding Weber certificates, and at 61 the earlier census certificate (including its published-theorem/PARI height inputs), give S_k=0. RETAINING those earlier vanishing inputs, Q_k is cyclic of exact order p^k for every k at each of these four primes. This is a deduction about all higher division fields, not a new independent vanishing certificate at 61. The actual field class groups at k>1 were not computed. The displayed kernel vectors explicitly construct the nonzero unramified degree-p Kummer quotient using a rational point combination; they prove a lower bound, not an upper bound on d.

Run node bsd/heat-weber-point-local-check.mjs. Exact check executed in the connector JavaScript runtime. No full repository test suite or proof assistant; no new GP job. The theorem itself uses the standard local duality and formal-group facts plus the inherited rank and mod-p conductor, not an extrapolation from the numerical cases.

## 4. Prior art, handoff and limitations

Actual source searches on 2026-12-09:
- De, Majumdar, Mondal, Relative p-class groups and p-Selmer groups, JPAA 230 (2026) 108222, DOI 10.1016/j.jpaa.2026.108222, indexed publisher abstract, introduction, Theorem A description and section excerpts retrieved. Preprint arXiv:2412.13022 HTML was inaccessible. Their result and cited earlier work already determine level-one Selmer dimension from character class rank and root number. No claim of priority for the level-one formula.
- Lim and Sujatha, On the Structure of Fine Selmer Groups and Selmer Groups of CM Elliptic Curves, RMS-Lecture Notes Series 26 (2020), 235–256, indexed abstract retrieved; specifically addresses pi-power and p-power division fields. Lim, Wang, Yan, Fine Selmer groups of CM elliptic curves, JNT 278 (2026), 669–693, DOI 10.1016/j.jnt.2025.05.012, publisher abstract and indexed main-conjecture setup retrieved; related established work. Do not equate every finite-level strict Selmer convention with the fine Selmer convention used there.
- Effective Kummer theory for elliptic curves, indexed Proposition 7.4 and discussion of Sah's lemma; Sharifi group and Galois cohomology notes, chapter 2, indexed Kummer and inflation-restriction statements. Standard central-element cohomology argument, local Tate duality and class field theory are prior art. No external PDF opened as a document. No full literature audit of whether the exact finite-level split (2) or the stated local virtual-unit obstruction appears in these papers. No worldwide novelty claim.

The new specialized deduction is the all-level elementary-divisor separation with explicit local saturation condition and bounded correction (1), and the reason a primitive local Weber-unit mod-p test fails. It does not furnish a uniform bound on the number of generators of Q_1, nor on the growth of Q_k as p varies. The known primes remain those already certified in the branch. All-prime Sha finiteness, the complex rank-two leading-term formula and full BSD remain open. Next genuine target: use information independent of the total class number to bound extra generators of the twisted quotient; the point Kummer map supplies only its compulsory factor. Do not report either (1) or (2) as closing that target.
