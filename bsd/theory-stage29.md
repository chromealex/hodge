# BSD theory stage 29 — sharp isogeny splitting bounds and closure of the generic Brauer route

## Scope and research decision

Continue theory-stage28.md at 0a09c1ba. No curve enumeration, computation of Katz values, or new numerical experiments. We test whether the CM splitting of the Weil pairing really improves the generic splitting-degree budget. The main result is an exact classification of the p-primary cost for **every elliptic-curve isogeny** into the target, including isogenies with varying source. It rules out a natural class of geometric shortcuts. We do not construct a bounded-degree central simple algebra for the actual Kato obstruction, prove its vanishing, or claim a new rank equality. We do not claim priority for the elementary deductions.

Sources consulted during this stage:
- F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, https://arxiv.org/abs/2204.09608 (abstract checked), for the actual nonvanishing theorem in Selmer cohomology.
- H. Darmon and V. Rotger, Elliptic curves of rank two and generalised Kato classes, Res. Math. Sci. 3 (2016), 27, https://doi.org/10.1186/s40687-016-0074-9 (abstract and introduction checked), for the conjectural rational-point realization of generalized Kato classes, not an unconditional rank-two theorem.
- F. Castella and M.-L. Hsieh, On the nonvanishing of generalised Kato classes for elliptic curves of rank 2, Forum Math. Sigma 10 (2022), https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-nonvanishing-of-generalised-kato-classes-for-elliptic-curves-of-rank-2/72ED842AB428A7ED619B1B84287A6864 (HTML introduction checked). The theorem controls Selmer dimension, not the Mordell-Weil origin of the fine direction.
- M. Ciperiani and J. Stix, Weil–Chatelet divisible elements in Tate–Shafarevich groups I, Compositio Math. 149 (2013), 729–753, https://arxiv.org/pdf/1106.4255 (p.15, PDF index 14 visually checked, Theorem 18 and its proof's first steps). Its vanishing intersection theorem has an analytic-rank-zero hypothesis; its use of a rank-one auxiliary base change cannot simply be carried to rank two.
- The ordinary connected-etale sequence, the determinant of the Tate module being cyclotomic, and duality of isogenies on Picard varieties are standard elliptic-curve theory. The needed local character and Picard arguments are specified explicitly below.
- Stage28 supplies the Brauer identification and period/index proof. No source is cited for a new BSD theorem.

## 1. Brauer pullback is the dual isogeny on the obstruction

Let E/Q be E_n:y^2=x^3-n^2*x, with K=Q(i) and full CM by Z[i] over K. Take a good split prime p>=5, p=pi*pi_bar. For F=Q or K and a p-primary class xi in Sha(E/F), let beta_E(xi) be the odd-primary Brauer class normalized to vanish at the origin, constructed in stage28. Its order equals the order of xi. Its generic index equals its period because xi is locally soluble (stage28 section5). These assertions also hold for other elliptic curves over F.

Let f:C->E be an isogeny of elliptic curves over F (so C has a rational origin and f preserves it), of any positive degree. Let f^vee:E->C be the dual isogeny. By the Hochschild–Serre comparison in stage28, pullback on normalized odd-primary Brauer classes is the induced map on H^1(F,Pic^0). Under the origin-based principal polarizations Pic^0(E)=E and Pic^0(C)=C, pullback of a degree-zero line bundle is f^vee. Thus
    f^* beta_E(xi) = beta_C(f^vee_* xi).
This follows from functoriality and not from a guessed relation on scalar L-values. Since f^vee is a morphism of elliptic curves, its action preserves local triviality. In particular vanishing at the generic point of C is equivalent to f^vee_*xi=0, by injectivity of Br(C)->Br(F(C)).

Consequently any splitting isogeny f satisfies ord(xi) | deg(f): applying f_* to f^vee_*xi=0 gives [deg(f)]xi=0. This elementary bound works without CM; the next sections sharpen it exactly for this family.

## 2. Classification of p-primary isogeny kernels over K and Q

On E[p^infinity] over K the two Gaussian prime summands are both of abstract type Q_p/Z_p. The action of G_K on them is diagonal, since the CM endomorphisms are defined over K and Z_p[i]=Z_p x Z_p. Moreover their residual characters are distinct. At either split prime above p the local base field is Q_p. Good ordinary reduction gives an unramified one-dimensional quotient and a one-dimensional connected part whose residual inertia action is cyclotomic (by the determinant). On inertia the unramified character is trivial, whereas the mod-p cyclotomic character is nontrivial. Thus some g in G_K acts on the two Tate lines by units u,v with u-v a p-unit. No full-image theorem or arbitrary surjectivity of the global CM characters is needed.

Let H be any finite G_K-stable p-primary subgroup of E. Work in E[p^r] with r large enough. The projectors onto the two lines are polynomials in the single operator g:
    e_pi = (g-v)/(u-v),  e_pibar=(g-u)/(v-u)
after choosing the labeling of the eigenvalues. The denominators are p-units, and Z_p acts on the finite group through Z/p^r. Since H is stable under g and scalar multiplication, both projectors preserve it. Hence H is the direct sum of its intersections with the two lines. A cyclic group of order p^r has a unique subgroup of each possible order, so
    H=E[pi^a] + E[pibar^b] = E[pi^a*pibar^b]
for unique nonnegative integers a,b. Its order is p^(a+b). Conversely every such subgroup is defined over K.

If H is G_Q-stable, complex conjugation interchanges the two lines and therefore forces a=b=s. Then H=E[p^s], of order p^(2s). Conversely E[p^s] is defined over Q. This classification concerns every finite rationally defined p-primary subgroup of the fixed E, not just kernels of its endomorphisms. The source of a dual isogeny may be an arbitrary elliptic curve in the isogeny class.

## 3. Exact splitting criterion for a varying source isogeny

Write xi=xi_pi+xi_pibar in Sha(E/K)[p^infinity] using the two CM idempotents. Let their orders be p^h1 and p^h2, respectively, with exponent zero for the zero class. The same idempotents act on H^1: the Gaussian integer action extends to the p-primary torsion by reduction modulo a sufficiently large power of p. On the first component pi has p-adic valuation one and pibar is a unit; on the second component the roles reverse.

For an arbitrary K-isogeny f:C->E, apply section2 to the p-primary subgroup of ker(f^vee), since the latter is a kernel on the fixed E. Let its exponents be a,b. The endomorphism [alpha] with alpha=pi^a*pibar^b has precisely that kernel and degree p^(a+b). By the universal property of the quotient by its kernel, f^vee factors over K as
    f^vee = g o [alpha],   g:E->C,
where deg(g) is prime to p. The induced map g_* on p-primary H^1 is injective: the composition with its dual is multiplication by a p-unit. Therefore
    ord(f^vee_*xi) = p^max( max(0,h1-a), max(0,h2-b) ).
The equality holds because the two original summands are direct, and the subsequent g_* preserves the order of every p-primary class.

By section1 this is exactly the period of the pulled-back Brauer class on C and of its generic restriction. Its generic index is the same, by the local solubility and period/index argument of stage28 applied to C. In particular
    f splits beta_E(xi) iff a>=h1 and b>=h2.
The minimum possible p-adic degree exponent among all K-isogenies that split this class is h1+h2, not merely max(h1,h2). It is attained by the self-isogeny [pibar^h1*pi^h2], whose dual is [pi^h1*pibar^h2]. Allowing the source elliptic curve to vary does not improve the bound.

For an arbitrary Q-isogeny f:C->E the p-primary part of ker(f^vee) is E[p^s] by section2. Factor f^vee=g o [p^s] over Q with deg(g) prime to p. If xi in Sha(E/Q)[p^infinity] has order p^h, the resulting exact statement is
    ord(f^* beta_E(xi)) = p^max(0,h-s),
    v_p(deg f)=2s.
Its minimum splitting-isogeny degree exponent over Q is 2h, attained by [p^h]. The same formula holds for the generic index of the pullback. This is stronger than the general bound from restriction/corestriction.

## 4. The apparent CM saving disappears for a full rational class

Restriction from Q to K preserves the order p^h of a p-primary class: corestriction after restriction is multiplication by 2, which is invertible on this group. Its two CM components are interchanged by complex conjugation, since the restricted class is invariant and conjugation interchanges the idempotents. Their orders are therefore equal; their common order must be p^h because the order in a direct sum is the maximum of the component orders.

Thus even after base change to K, a full rational Sha class of order p^h requires an isogeny of p-adic degree exponent at least 2h. If one works instead only with the pi-component, the conjugate CM isogeny gives degree p^h, and this is optimal. The apparent factor-of-two saving is real for a single component, but not a subcritical estimate: by stage28 that component already has generic Brauer index p^h. For a compatible nonzero obstruction xi_m whose first nonzero term is j, h=m-j+1, the cost is exactly m-j+1 for one component and 2(m-j+1) for the full rational class. In neither case is m minus the degree exponent unbounded above.

The degree-p^h constant-field splitting extension for the full locally soluble torsor, from stage28, does attain the generic index; it is not an elliptic self-isogeny. There is no contradiction between these optimal degrees in different classes of covers.

For a central simple algebra A_m representing the generic class, deg(A_m) is a positive multiple of its index, by the matrix-algebra-over-division-algebra structure theorem. For an assumed nonzero coherent obstruction this means p^(m-j+1) divides its degree. A cyclic or tensor presentation, small number of symbolic generators, or sparse storage cannot reduce this divisibility. A genuinely bounded algebra degree would already prove that the obstruction is zero. No such model has been constructed from the actual diagonal classes or elliptic-unit system. The previous condition is an exact reformulation, not an independently established estimate.

This argument does not rule out a special non-isogeny cover, a new geometric identity for Kato's class, or any conceivable use of Brauer theory. It rules out the formal savings hoped for from changing the CM isogeny or its source and from compact representations of an algebra. All statements are uniform in n under the stated good split prime hypotheses; they are not results of testing many n.

## 5. Research decision: stop the chain of equivalent formulations

We examined another related route in the literature. Ciperiani–Stix Theorem18 excludes an intersection of the maximal divisible Weil–Chatelet group with the selected primary Sha for analytic-rank-zero curves under its stated residual hypotheses. This cannot be applied to an analytic-rank-two target: their proof uses the rank-zero assumption and an auxiliary quadratic extension where the total analytic rank is one. For a rank-two target a quadratic base change has
    L(E/L,s)=L(E/Q,s)*L(E^chi/Q,s),
so its analytic order is at least two by holomorphy of both factors. A rank-one auxiliary twist alone does not lower the original factor's order. No rank-zero theorem or claim of unconditional finiteness is imported from this source.

The actual arithmetic gap from stage26 is unchanged: under the known nonzero-localization and two-dimensional-Selmer hypotheses, a nonzero fine class is known, but its global Mordell-Weil origin has not been proved. A proof of a uniform bound on the index is equivalent to excluding its coherent Sha obstruction; no progress toward that bound was obtained from the generic reformulation. Continuing to introduce additional equivalent invariants is not a sufficient research strategy.

A distinct research direction, not claimed to be solved, is to construct a rank-two analogue of the Gross–Zagier implication directly from analytic data and genuine global algebraic cycles, independent of the Kato-to-Kummer transfer. To count as progress, it must supply a new arithmetic input, such as a regulator formula with a nonzero exterior product of actual global point classes, where existence of that product is established independently of rank two. A determinant in Selmer cohomology, or a conjectural regulator formula already assuming a rank-two Mordell-Weil basis, will not suffice. The Darmon–Rotger rational-point prediction is relevant motivation but assumes the relevant Mordell-Weil space has the prescribed dimension in its refined formulation, so must not be used circularly.

The appropriate next action is a literature-based feasibility audit of that direct analytic-geometric route: identify the actual geometric cycles and theorem hypotheses and decide whether there is an actionable gap smaller than the original conjecture. If there is none, report that we have not found a viable proof strategy rather than generate another series of formal stages or numerical milestones. General BSD remains open (Clay Mathematics Institute official status: https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/).

No new rank equality, proof of global Kummer origin, explicit generic splitting of subcritical degree, or independent proof of a published arithmetic theorem is claimed. These are written elementary proofs, not machine-verified proofs. No code or numerical tests were performed.
