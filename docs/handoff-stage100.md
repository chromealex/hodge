# HODGE — stages 99–100: independent monodromy and character-census replay; spin comparison audit

Base: 68dffe10db3c85e81f7d82a23df4227cdb9b18cb.

Scope: this audit completes the missing finite monodromy checks listed at stage 98 and independently reconstructs the full character dimension census. It reviews the rational spin comparison proof, but does not independently reconstruct its relative algebraic geometry or re-execute all old symbolic certificates. No new special-fiber rational Hodge rank is claimed.

## 1. Stage 99: independent geometric monodromy certificate

For the fifth-order invariant period equation, the numerator exponents are 1/6,...,5/6 and denominator exponents are all 1. The sets are disjoint modulo integers, so Levelt's companion-matrix theorem applies to the two monic polynomials f(T)=1+T+...+T^5 and g(T)=(T-1)^5. See Beukers–Heckman, Monodromy for the hypergeometric function nFn-1, Invent. Math. 95 (1989), Proposition 3.2 and Theorem 3.5; the indexed primary-source text of these statements was checked at https://math.uchicago.edu/~drinfeld/Hypergeometric_motives/Beukers-Heckman.pdf. The identification of this equation with the rank-five geometric system remains a historical geometric input (the invariant residue argument supplies cyclicity). A finite dominant etale parameter change preserves connected monodromy.

The exact finite calculation can be certified by a modular rank lower bound, rather than another rational elimination. The companion matrices A,B have integer entries. A^6=I, (B-I)^5=0 over Q by Cayley–Hamilton. Consequently 12 log B is an integer matrix, with coefficients 12,-6,4,-3 on successive powers of B-I. The six conjugates A^i(12 log B) A^(6-i), 0<=i<=5, and their pairwise commutators belong to the rational Lie algebra of the connected algebraic monodromy group. Indeed the powers of B are dense in its one-parameter unipotent subgroup, and the connected group is normal in the full closure. The logarithm is scaled by a nonzero constant, which does not alter the rank.

The new script constructs the matrices from the two polynomials and computes ranks over F_101, independently of the earlier SymPy rational matrix elimination. The six logarithms have rank six and the collection including commutators has rank ten. A rank-ten matrix modulo a prime certifies a nonzero integral minor over Q, hence a rank lower bound of ten in characteristic zero. The actual group preserves the nondegenerate cup form by geometric monodromy, so the upper bound is dim so(5)=10. This proves equality of the connected group with SO(5) under the period-system identification. The script additionally checks the previously displayed symmetric form modulo 101; this modular check is not a proof of the form's exact invariance over Q, nor needed for the upper bound from geometric polarization.

## 2. Stage 99: arithmetic monodromy replay

The independent stage-98 audit recovered the traces, the unique purity-compatible Frobenius polynomials and the local complement discriminants. For the common p=31 reduction the quartic is x^4+a x^3+b x^2+a n^2 x+n^4 with n=961,a=-126,b=-258695. Its reduction modulo 53, with coefficients in ascending order, is [16,27,51,33,1]. We independently check division by every monic linear and monic quadratic polynomial over F_53 (53 and 2809 possibilities). There are no factors. A reducible quartic must have a factor of degree one or two, so this is a complete exact irreducibility certificate, not a heuristic search. Monic irreducible reduction proves irreducibility over Q_53 and Q, and the local splitting action contains a four-cycle. The mod-53 roots are distinct by irreducibility over a finite field.

BigInt factorization independently gives square classes 2109706 and 193 for the two discriminant quantities Delta=a^2-4(b-2n^2) and N=(2n^2+2an+b)(2n^2-2an+b). They are distinct nontrivial square classes, hence independent. The reciprocal quartic splitting group is a subgroup of the signed permutations D4; the four-cycle and the two independent quadratic subfields exclude all proper transitive subgroups. The multiplicative relation space of the two reciprocal root pairs modulo torsion is invariant under the order-four rotation, which has irreducible polynomial X^2+1 on Q^2. The normalized root sum 126/961 is not integral, so not all roots are torsion. Thus the relation space is zero and the Frobenius torus is maximal.

For the root argument, the four standard short-root matrices E_(i,0)-E_(0,-i) in a Witt basis and their pairwise brackets have rank ten over F_101; the same integral-minor argument gives rank ten in characteristic zero. The four-cycle at 53 acts transitively on the four short roots; the Lie algebra of a connected arithmetic subgroup containing the torus is a direct sum of its toral part and some root spaces. If no short root occurs the subgroup fixes the zero-weight line pointwise. That would give a potentially invariant line, excluded by the stage-98 discriminant comparison. If a short root occurs all four do, and their brackets span so(5), forcing equality. No semisimplicity conjecture is used. Combining the reviewed argument with stages 98 and 99 checks the finite witnesses used for the full connected arithmetic group at 53 for both original parameters and their two congruence families. It does not prove that the ordinary special-fiber Betti Hodge group equals that arithmetic group. The auxiliary-prime Chebotarev density and all auxiliary prime cases were not replayed.

## 3. Stage 100: independent dimension census

Instead of enumerating Fermat residue tuples first, generate each character of G once by taking the final entry zero and choosing four arbitrary residues modulo six. The fifth entry is determined by the sum condition. For each of these 1296 characters, add each of the six possible common shifts, discard tuples having a zero entry, and count the remaining tuples by their sum divided by six. This gives the five Hodge numbers by the standard Fermat Jacobian-ring description; character dimensions persist on the smooth family. The orbit key is the least sorted nonzero residue tuple over shifts and inversion, hence accounts for coordinate permutations and the Galois action.

The new census gives:

- primitive dimension 2605, Hodge vector (1,426,1751,426,1);
- 750 pure blocks in four orbits, dimension 1170;
- 546 mixed blocks in eight orbits, total middle capacity 581;
- the invariant block has vector (1,1,1,1,1) and capacity one.

The eight mixed orbit counts and middle capacities exactly match the historic table:

| representative | blocks | middle capacity |
|---|---:|---:|
| 111111 | 1 | 1 |
| 111135 | 30 | 30 |
| 111144 | 15 | 30 |
| 111225 | 120 | 120 |
| 111234 | 240 | 240 |
| 111333 | 20 | 40 |
| 112233 | 90 | 90 |
| 122223 | 30 | 30 |

This computation is a dimension census, not the construction of 1170 independent algebraic cycles. The reviewed noninvariant Chow-support argument of stage 97 supplies algebraicity for rational Hodge classes in the pure noninvariant part. It does not identify which mixed middle directions are rational on a specific fiber. In particular this census does NOT independently establish the historical special-fiber noninvariant ranks 1200 and 1290. Those numbers use the explicit special-cycle ranks, the rank-90 Shimura CM comparison and the mixed-block arithmetic/period exclusions in earlier stages. We inspected the statements in docs/exceptional-loci.md and docs/shimura-blocks.md, but did not replay the determinant reduction or the CM source tables in this pass. The conditional special-fiber rank intervals remain conditional. The census alone gives 1750 as the complex noninvariant middle capacity, not its rational rank.

## 4. Stage 100: spin comparison audit and proof boundaries

Reread docs/spin-operator.md and docs/handoff-stage62.md at the base commit. Distinguish the following steps:

1. The historical exact scalar identity maps the exterior square of the order-four solution system onto the order-five Dwork system, with a rank-five minor at x=1/2. If the order-five system is irreducible on the finite cover, this also proves irreducibility of the order-four system: a stable line or three-space gives a stable exterior-square subspace of dimension three, which cannot map into a one-dimensional kernel or onto the irreducible five-space. A stable two-plane gives a stable five-dimensional wedge-with-the-plane space containing a stable line. If its map onto the five-space is nonzero it is an isomorphism, contradicting irreducibility. The connected monodromy replay in section 1 supports the irreducibility input. The original scalar differential identities themselves were not recomputed here.

2. The rank-four parabolic system on a four-punctured projective line is the image of compactly supported cohomology of the tensor product of two rank-two elliptic local systems in ordinary cohomology. The local fixed dimensions are 2,0,0,2, so the Euler characteristic is -4 and the rank is four (the zero global invariant and coinvariant groups follow from a local monodromy without eigenvalue one). Weight-three purity is a standard parabolic cohomology theorem. To apply it uniformly as a VHS, the construction needs an actual algebraic parameter curve and control of the relative boundary; the candidate compactification and resolution of stages 62–64 were not rebuilt here.

3. The Hadamard contour integral must identify the full scalar solution space, not just match the normalized analytic series near r=0. The proposed argument uses a single-valued algebraic differential class whose local residues vanish, so the contour period lies in parabolic cohomology. Analytic continuations then span the irreducible scalar solution system, and equality of rank gives the local-system isomorphism. The earlier decay estimates and contour construction were read, but not independently derived in this audit. In particular a finite Taylor-coefficient identity by itself is insufficient.

4. Given the rational local-system isomorphism between the primitive exterior square (Tate-twisted) and V on a smooth algebraic curve, the fixed-part argument is valid: Hom is a polarizable pure weight-zero variation, the invariant rational subspace is one-dimensional by absolute irreducibility, and a one-dimensional rational weight-zero Hodge structure is of type (0,0). Thus the isomorphism is Hodge, not merely complex monodromy. This is a global statement about the variation, not a conclusion about extra Hodge endomorphisms at individual points.

5. The stronger motivated comparison requires the earlier invariant-cycle construction, motivated determinant triviality and the relative smooth projective realization. These are separate hypotheses. A rational Hodge comparison does not alone give a Betti–de Rham identification, potential Galois invariance of special tensors, or algebraic correspondences. For the spin period criteria in stages 91–94, the exact hypotheses must therefore remain explicit.

No logical contradiction was found in the conditional fixed-part and irreducibility arguments; this is not certification of every geometric premise. The proof of the rational VHS comparison and the stronger motivated comparison are still candidate historical constructions pending a complete reconstruction and expert review.

## 5. Execution and next obligation

The new dependency-free audit was executed in the JavaScript tool runtime, with the same function committed in audit/stage100-monodromy.mjs. Output status PASS, log rank 6, Lie rank 10, short-root Lie rank 10, no linear or quadratic mod-53 factors, exact square classes, and the census above. Reproduce from repository root:

    node audit/stage98-reductions.mjs
    node audit/stage100-monodromy.mjs

No complete checkout, historical suite, or remote CI run is claimed. Stage 98 was executed in the previous turn, not rerun here. No new period-height search or special-value theorem. The concrete gap is still the absence or existence of a rational invariant Hodge vector at either specified parameter. Neither exact monodromy, nor a comparison of global VHS, nor the density-one result gives the necessary pointwise ordinary Hodge statement. The next audit should independently reconstruct the special-cycle ranks and mixed-block/CM exclusions; a complete general proof cannot be inferred from those checks.

Files: audit/stage100-monodromy.mjs, this handoff, README. No claim of priority or an external referee report.
