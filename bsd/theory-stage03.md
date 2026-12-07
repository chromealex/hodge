# BSD theory stage 03 — no deep ordinary norms in the even-sign CM tower, and reduction to a primitive elliptic-unit direction

## Scope and references

Continue theory-stage02.md. No new point search or numerical rank computation. The previous Stage 50 analytic batch added by parallel work is preserved and is not consolidated or counted here. The following are deductions from established CM Iwasawa theory, not a new general converse or a claim of research priority.

Sources inspected:
* F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://web.math.ucsb.edu/~castella/Kato-Schoen.pdf, §5.1, Definition 6.1.2, Lemma 6.1.3, Theorem 6.3.1.
* A. Agboola and B. Howard, with appendix by K. Rubin, Anticyclotomic Iwasawa theory of CM elliptic curves, Ann. Inst. Fourier 56 (2006), 1001–1048, https://doi.org/10.5802/aif.2206, author copy https://web.math.ucsb.edu/~agboola/papers/cm1-final.pdf. In particular Lemma 1.1.2, Lemma 1.2.1, Proposition 2.4.4, Theorem 2.4.17(1), and the control theorem in Proposition A.5.
* H. Darmon and V. Rotger, Diagonal cycles and Euler systems II, JAMS 30 (2017), https://doi.org/10.1090/jams/861; their Elliptic curves of rank two and generalised Kato classes, https://doi.org/10.1186/s40687-016-0074-9, Conjecture 3.12.

We specialize the arithmetic discussion to E/Q with CM by the maximal order of the class-number-one imaginary quadratic field K, good split ordinary p>=5, and root number +1. This includes the congruent-number curves with K=Q(i) in the earlier subfamily at good split p. The additional hypotheses for Castella's nonvanishing theorem are retained. Theorem 6.3.1 does not by itself prove global-point origin. Here the symbol T denotes the full p-adic Tate module when discussing integral Selmer lattices, and T_psi denotes a chosen CM rank-one component. All integral arguments can be applied componentwise, or after a fixed finite coefficient extension and a single common scaling to clear denominators.

## 1. The tower in the diagonal construction

At S_1=S_2, Definition 6.1.2 projects the big diagonal class into the reversed Selmer group over K with coefficients T_psi tensor the anticyclotomic character Psi_S^(c-1). Its augmentation gives the chosen component of kappa_p. In the pro-p anticyclotomic direction c acts by inversion, so the exponent c-1 corresponds to -2, a unit for odd p. Reparametrizing the Iwasawa algebra by this automorphism, and using Iwasawa Shapiro, write the projected integral class as a system c_i in H^1(K_i,T_psi) with cor(c_{i+1})=c_i, where K_i/K is the degree p^i layer of the anticyclotomic Z_p-extension K_infty. The bottom c_0 corresponds to kappa_p, up to fixed coefficient normalization.

The reversed local conditions impose zero at one p-adic place, allow all cohomology at the other, and impose the stated conditions away from p. They are NOT the ordinary finite Bloch–Kato local conditions. Lemma 6.1.3 supplies additional vanishing at the bottom when L(E,1)=0. It does not assert that every finite-layer c_i satisfies the ordinary conditions.

## 2. Integral lattice stabilization

Write H_i=H^1(K_i,T), and let S_i be the inverse image of the rational ordinary Bloch–Kato Selmer space Sel(K_i,V) in H_i, with V=T tensor Q_p. Let M_i be the image of the p-adic completion of E(K_i) in H_i. Both M_i and S_i are saturated with respect to multiplication by p: for M_i this follows from the inverse-limit global Kummer sequence with quotient T_p H^1(K_i,E) torsion-free; for S_i it follows from its definition as the preimage of a Q_p-vector subspace. In particular H_i/M_i is p-torsion-free.

There is no nonzero E[p](K_i). Indeed the CM components have mod-p characters with values in F_p^*, each nontrivial already on the decomposition group at its connected prime (Lemma 1.1.2, Agboola–Howard). The p-power extension K_i/K cannot kill a nontrivial prime-to-p character. Consequently E[p^infty](K_i)=0, and H_i has no p-torsion. Cohomology with T is identified with the compatible system of finite-level cohomology classes (the possible inverse-limit H^0 term vanishes here). In particular H_i is p-adically separated: an element divisible by every p^m has all its finite reductions zero.

By Agboola–Howard's even-sign theorem, the dual of the p-primary ordinary Selmer group over K_infty is finitely generated torsion over Lambda=Z_p[[Gal(K_infty/K)]]. This holds for both CM components. The control theorem implies uniformly bounded dimensions of the rational finite-layer ordinary Selmer groups: the coranks of the corresponding discrete Selmer groups are bounded by the degree of the distinguished polynomial in the Iwasawa structure theorem, up to finite control errors. Restriction over a finite extension is injective on rational cohomology by cor res=[L:k], and preserves the finite local conditions. Hence the dimensions stabilize at some N. For all i>=N, restriction identifies the rational Selmer spaces at K_N and K_i.

**Lemma.** For i>=N, restriction identifies the integral ordinary lattices S_N and S_i. In these coordinates corestriction is multiplication by p^(i-N).

**Proof.** An element x of S_i is rationally a restriction from K_N. Every element of Gal(K_i/K_N) therefore fixes it rationally, hence integrally because H_i has no p-torsion. Inflation–restriction for T identifies H_N with H_i^Gal(K_i/K_N), since T has no invariants over K_i. Thus x has an integral preimage in H_N. It belongs to S_N because cor(x) belongs to S_N and equals p^(i-N) times the preimage, and S_N is saturated. The norm formula is cor res=p^(i-N). This proves the lemma.

The same argument applies to M_i once the Mordell–Weil ranks stabilize (they are bounded by the ordinary Selmer dimensions). Alternatively, at that point every point at a higher level is fixed modulo torsion by Gal(K_i/K_N); multiplying it by the prime-to-p order of the finite torsion subgroup makes it fixed integrally. Thus the p-adic Mordell–Weil lattices identify under restriction. Increase N if needed so that both stabilize. The split CM idempotents act integrally on these lattices, because O_K tensor Z_p is the product of two copies of Z_p.

## 3. A bound on the depth at which an integral norm class can be ordinary

**Proposition.** Let (c_i) be any integral corestriction-compatible family in the fixed Tate representation, with c_0 nonzero. Let N be as in §2. Put h=max{j>=0 : c_N belongs to p^j H_N}, finite by p-adic separation. For any i>N+h, c_i does not belong to Sel(K_i,V) under the natural inclusion H_i -> H_i tensor Q_p. In particular it cannot come from global points over K_i, nor become a rational Kummer class over any further finite extension of K_i.

**Proof.** If c_i is ordinary rationally, it is in S_i by definition. Thus c_i=res(x) for x in S_N. Compatibility gives c_N=cor(c_i)=p^(i-N)x, contradicting i-N>h. If a rational Kummer realization exists over a finite extension H/K_i, then applying corestriction and dividing by [H:K_i] proves a rational Kummer realization already over K_i (the trace lemma from stage 01). The same descent argument for finite local conditions shows even rational ordinary membership cannot be repaired by finite extension.

The conclusion applies to the actual projected Kato tower by §1, if its bottom is nonzero. It also recovers the classical vanishing of the inverse limit of ordinary integral Selmer groups in Theorem 2.4.17(1)(a); the extra assertion is the finite bound for isolated ordinary layers of an arbitrary compatible relaxed family. For the reversed class the failure must occur at an allowed local condition (in particular at p, since the finite conditions away from p agree rationally). We do not infer that the bottom is non-rational. A genuine rank-two curve also has this obstruction for its nonzero relaxed norm class. An isolated early finite layer could still be ordinary; the proposition excludes arbitrarily deep layers, not every layer.

## 4. Quantitative version for finite-level approximations

The degree/defect lemma of theory-stage02.md applies to the BOTTOM integral Selmer class. The following separate result concerns attempts to realize the HIGHER classes c_i modulo p^m and then trace them down.

Suppose c_i is approximated modulo p^m by global Kummer classes over an arbitrary finite extension H/K_i with defect b>=0, meaning that p^b times its restricted reduction in H^1(H,E[p^m]) is a Kummer image of an element of E(H)/p^m E(H). Let a=v_p([H:K_i]) and k=a+b. Assume m>k. Corestriction and inversion of the prime-to-p degree part give

p^k c_i in M_i + p^m H_i.

This uses the exact reduction sequence from T to E[p^m], whose kernel on H^1 is p^m H_i; the finite global point lifts to the completed Mordell–Weil group. Since H_i/M_i is p-torsion-free, one can cancel p^k in this quotient to obtain

c_i in M_i + p^(m-a-b) H_i.

Taking the norm to K_N for i>=N and using Mordell–Weil lattice stabilization gives

c_N in p^(i-N) M_N + p^(m-a-b) H_N.

It follows that

min(i-N, m-a-b) <= h.

Thus an approximation scheme that simultaneously sends i to infinity and makes the effective precision m-v_p([H:K_i])-b unbounded cannot succeed. This is stronger than merely observing that an extension has degree p^i. It also excludes arbitrary auxiliary fields under the stated precision condition. It is an obstruction to THIS higher-layer approach, not to the bottom-class criterion or all possible geometric constructions.

### An independent critical-degree obstruction to naive untwisting

At the connected ordinary CM prime, the action of inertia on the corresponding one-dimensional Tate module is cyclotomic up to an unramified twist. Equivalently, the connected formal group is a height-one Lubin–Tate group; see the proof of Agboola–Howard Lemma 1.1.2 and ordinary CM local theory. Its mod-p^r inertia image is (Z/p^r)^*, of order (p-1)p^(r-1). Any number field H/K trivializing this CM constituent modulo p^r contains its division field, so v_p([H:K])>=r-1. The conclusion only needs the inertia lower bound, not a global class-field degree formula.

For a proposed bottom-class comparison modulo p^m that loses b digits and untwists the entire CM representation to precision r=m-b>=1 by passing to such a field H, the effective precision satisfies

m - v_p([H:K]) - b <= 1.

It cannot meet the unbounded-gain criterion of stage 02 by that method alone. The field of definition of an underlying geometric diagonal or unit is not automatically a field trivializing the cohomology obstruction; conversely, trivializing the representation is not required for every possible rational-origin construction. No assertion is made that every splitting field of the actual bottom-class torsor must contain this division field.

## 5. A constructive simplification: primitive twisted elliptic units determine the bottom direction

The preceding obstruction suggests replacing the triple-product tower by a simpler arithmetic object at the augmentation itself.

Let R be the relaxed CM Iwasawa cohomology module S_rel(K_infty,T_psi). Agboola–Howard Proposition 2.4.4 gives that R is torsion-free of rank one over Lambda and contains nonzero twisted elliptic-unit Euler system classes (constructed in §2.3). The reversed diagonal class maps into R since its additional strict condition is stronger than the relaxed ones. Let s=gamma-1 denote an augmentation parameter (the automorphism in §1 is harmless), and localize at the height-one prime (s). The local ring A=Lambda_(s) is a DVR with residue field Q_p; with a finite coefficient extension, use the corresponding DVR and residue field. The finitely generated torsion-free rank-one module R_A is free of rank one.

Specialization at the bottom defines an A-linear map with the target acted on through A/(s): denominators outside (s) have nonzero augmentation and so act invertibly on rational cohomology. Write sp:R_A/s R_A -> H^1(K,V_psi). Suppose the diagonal bottom c_0 is nonzero. Then the localized projected diagonal class c is not in s R_A, hence is a basis of R_A. In particular the image of sp is the single line Q_p c_0.

Now take any nonzero twisted elliptic-unit class u in R (or its finite coefficient extension). There is a unique integer j>=0 such that u lies in s^j R_A but not s^(j+1) R_A. Define u_prim=s^(-j)u in R_A. Its specialization is nonzero, and

Q_p sp(u_prim) = Q_p c_0.

Proof: write u=f c with f in A, and f=s^j times a unit. Reducing the unit modulo s gives a nonzero scalar. No division by a vanishing scalar in the target is performed: the division is in the rank-one cohomology lattice before specialization.

This provides a route to the direction of kappa_p in a fixed representation using ordinary CM elliptic-unit Iwasawa cohomology, rather than a new triple-product interpolation. It is conditional on nonzero c_0 (for example via Castella's hypotheses with Selmer dimension two and nonzero localization). The exponent j is the order in R_A, NOT automatically the order of the Katz p-adic L-function. The latter is a local regulator value and can have additional vanishing.

For precision, in the even-sign situation the localization of R to the missing local condition is injective with torsion cokernel (Agboola–Howard Proposition 2.4.4). At the augmentation, where local control identifies the rational specialized local module with the bottom local cohomology (see Lemma 2.3.3 and Proposition 2.3.4), localize at (s). Both source and local target are free rank one over A. If b is the length of the localized cokernel, the scalar describing localization is s^b times a unit. Therefore the valuation of the local image of u equals j+b in a basis of the local lattice. When the bottom c_0 is ordinary and its relevant local restriction vanishes, b>=1. This separates the actual order of divisibility of a global Iwasawa class from the extra zero of its local regulator. We do not compute j or b for any curve, nor infer either solely from the analytic rank.

The primitive bottom class has rational origin if and only if kappa_p does (scalar multiplication does not change membership in the global Mordell–Weil subspace). This is a genuine simplification of the object to study, not a construction of rational points. It does not assume or prove that twisted units are points on E, or that their cohomological derivatives have such origin. In particular taking a logarithmic derivative of a Katz function alone only supplies a local scalar; it cannot establish membership in the global Kummer space.

## 6. Next research task

Work at the augmentation in the fixed CM representation. Identify the saturation exponent j and the integral cohomological realization of the primitive twisted elliptic-unit specialization, and distinguish its global class from its local regulator. A proposed comparison with algebraic points must not require either deep ordinary norms (excluded by §§3–4) or full representation trivialization at increasing precision (critical-degree obstruction in §4). Investigate exceptional-zero/derived elliptic-unit formulas and whether they admit a global Kummer comparison, rather than repeating the equivalence of Selmer dimensions. If using a geometric realization in fixed weight, explain the comparison map and all p-adic periods explicitly.

No bound sufficient to apply theory-stage02's bottom-class degree/defect criterion has been established from actual diagonal geometry. No rational-origin theorem, complex rank-two converse, new empirical count, or proof of general BSD is claimed. The arguments above are written proofs and cited inputs, not machine-verified or a new numerical test suite.
