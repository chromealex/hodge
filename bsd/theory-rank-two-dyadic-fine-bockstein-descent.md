# Rank two: dyadic fine Bockstein via descent to good reduction

## Scope and dependencies

This note continues the dyadic computation in `20affa72`. Let
[
E_D:y^2=x^3-D^2x,quad D\in\{34,210\},\qquad V=V_2E_D.
]
Use the previously established rank-two and trivial 2-primary Sha certificates, and the rational CM Kato main-conjecture reduction recorded in `e4d95d17`: the localized second Iwasawa cohomology is cyclic of the form R/(T^e), with e >= 1, and its first global Bockstein is nonzero if and only if e=1. These earlier inputs are not reproved here. We prove a sufficient implication for the nonvanishing of that Bockstein; we do not assert a full comparison of bad-reduction height pairings.

## 1. A cochain criterion on the fine Selmer line

Write W=H^1_f(Q,V)=E(Q) tensor Q_2 and F=ker(log_E:W -> Q_2).
For q in F its local cohomology class is zero at every place. At 2 this follows from the Kummer identification and the injectivity of the logarithm on the rationalized local point group. At a finite place away from 2, the rational local Kummer group is zero; at the archimedean place rational cohomology vanishes by averaging.

Let eta denote the additive cyclotomic character, normalized by a fixed nonzero logarithm of a topological generator (the finite sign is killed by the logarithm). The first Bockstein of the cyclotomic deformation is, up to convention sign, cup product with eta. Indeed the action modulo T^2 is g -> (1+T eta(g))g. In particular beta(q)=0 implies eta cup q=0 in global cohomology. Restriction to any finite extension preserves this equality.

Let L be a number field over which E has good reduction at all places above 2. Denote the restricted q by x in H^1(L,V), and its image under the Weil pairing by y in H^1(L,V^*(1)). Both classes are locally zero. In the following use inhomogeneous continuous cochains with rational coefficients and enlarge the finite set of allowed ramification as needed.

The extension Y_y of V by Q_2(1) associated with y has underlying action
g(u,v)=(gu+y(g)(gv),gv).
The obstruction to lifting x to H^1(L,Y_y) is y cup x. It vanishes: all local restrictions vanish, and the global degree-two class with coefficients Q_2(1) is detected by its local restrictions (the rational Kummer sequence and Brauer--Hasse--Noether, with the finite class-group contribution killed). Thus there is a degree-one cochain a with da=-y cup x. The pair (a,x) represents a mixed extension.

At each place w choose a degree-zero cochain b_w with db_w=y_w. Then c_w=a_w+b_w cup x_w is a closed degree-one Q_2(1)-cochain. It is the projection of the local lifted class in the splitting of Y_y given by (u,v) -> u+b_w(v). Since x_w is zero in cohomology, the local mixed-extension height is simply the idelic logarithm applied to this Q_2(1)-class, up to the common overall sign convention. No choice of a Hodge complement can affect this value. This is the locally split case of Nekovar's construction, sections 4.6 and 4.8, and Besser's local construction, definitions 4.1 and 4.3.

Suppose beta(q)=0. By restriction and the Weil pairing, eta cup y is exact over L. Choose a degree-one cochain z with dz=eta cup y. The cochain
xi=eta cup a-z cup x
is closed: both terms have differential eta cup y cup x. Locally,
xi_w-eta_w cup c_w=-(z_w+eta_w cup b_w) cup x_w.
The first factor on the right is closed, because d(eta cup b_w)=-eta cup y_w. The second is exact, so their product is exact. Consequently the global reciprocity law gives
sum_w inv_w(eta_w cup c_w)=sum_w inv_w(xi_w)=0.
By local Tate reciprocity the left side equals the sum of the local idelic logarithms of c_w, up to the fixed nonzero normalization and sign. Use the logarithm on L obtained by composing the rational cyclotomic idelic character with the norm.

We have proved the implication
beta_Q(q)=0 => h_Nek,L(res q,res q)=0.
In particular a nonzero self-height of the restricted fine class disproves beta_Q(q)=0. This is a vanishing implication, not a formula identifying the complete Bockstein matrix with the height at an additive prime.

## 2. A good-reduction extension without ramification at the odd bad primes

Take L=Q(E_1[11],sqrt(2)), where E_1:y^2=x^3-x. Its torsion field is unramified outside 2 and 11. E_1 is potentially good at 2 because j=1728 is integral; over this torsion field the finite inertia image on T_11 lies in the torsion-free congruence subgroup 1+11 M_2(Z_11), hence is trivial. The Neron--Ogg--Shafarevich criterion therefore gives good reduction at 2.

For both D in question, D/2 is congruent to 1 modulo 8, hence is a square in Q_2. Since sqrt(2) belongs to L, E_D and E_1 are isomorphic over each L_w above 2. Thus E_D has good reduction at all such w. The odd bad primes of E_D are disjoint from {11}, so L is unramified at them. Their original minimal models stay minimal, and smooth reductions of the points used below persist. At the other odd primes good reduction persists under extension.

## 3. Identify the descended height in this specific computation

Use the original invariant differential omega=dx/(2y) even at the places where the model has become nonminimal. Over L choose the de Rham complement spanned by [x omega]. The good-reduction comparison theorem of Besser (math/0209006, theorem 1.1) identifies the Nekovar and Coleman--Gross heights with the same idelic character and Hodge complements. It applies over number fields with good reduction above p, not just over Q or at ordinary primes. The theorem on the Coleman--Gross local height in Balakrishnan--Besser (1201.6016, theorem 4.1) applies to an arbitrary such complement. In its cup convention the normalized second-kind differential for this complement is -x omega. With the tangent dual to omega, the local function on the formal disk is consequently -2 log sigma(t), where t=-x/y and sigma is the odd formal solution with leading term t and D_omega^2 log sigma=-x. The integration constants are fixed by symmetry and the tangent normalization. This argument uses the general theorem 4.1, not the ordinary unit-root corollary.

For clarity, the local identity can be used on the actual multiples in this certificate even if the original model becomes nonminimal over L_w. The original formal disk at O maps into the good-reduction disk by the map from the smooth locus to the Neron model. The good parameter divided by t is an analytic unit on the original open disk: the only point of the good disk at which its parameter is zero is O, and the generic-fiber map is the identity. Its logarithm, after removing the nonzero constant, is analytic on smaller closed disks, by the unit criterion for power series. Thus the local Coleman function plus 2 log t is analytic on the original formal disk; the second-kind differential has zero residue and the normalized double integral has just the indicated logarithmic singularity. Equality of analytic germs at O extends to the disk on which the explicit sigma-logarithm series converges. In particular it holds for v_2(t)>=3, where the direct coefficient estimates of `20affa72` give convergence. No analytic continuation to other residue disks is used.

For a rational R=8P,8Q,8(P+Q) write x(R)=a/d^2 in lowest terms with d>0. At an odd prime the local intersection calculation of Balakrishnan--Besser, corollary 4.3, gives the denominator contribution 2 log_2(d) after summing over rational odd primes. Under our extension this contribution at each odd rational prime is multiplied by [L:Q]: at odd bad primes the extension is unramified and the models remain minimal; at good primes minimality persists. More explicitly the intersection multiplicity scales by the ramification index and the norm-logarithm of a uniformizer by the residue degree. All points here reduce to nonsingular points at the odd bad primes. At 2 the chosen local logarithm is log_2 with log_2(2)=0 and the trace map to Q_2, so the rational value -2 log_2 sigma(t(R)) at w contributes [L_w:Q_2] times that value. Summing these local contributions gives
h_CG,L(R,R)=[L:Q] 2 log_2(d/sigma(t(R))).
The same identity for P,Q,P+Q follows by dividing by 64. By polarization and scalar extension it follows for every vector in their Q_2-span, including q, that its descended height equals [L:Q] times the previously computed Bernardi height, with the same normalization (or a common nonzero convention factor). In particular the computed fine self-height is sufficient for nonvanishing over L.

## 4. Independent arithmetic replay and conclusion

The companion script `rank-two-dyadic-fine-replay-check.mjs` recomputes the fine height modulo 2^20 using exact rational coordinates, verifies smooth reductions at odd bad primes and v_2(t)>=3, and uses just the first terms of the two analytic series:
log(sigma(t)/t)=-5D^2 t^4/12+O(2^25),
log_E(t)=t-2D^2 t^5/5+O(2^32).
The error bounds follow from the coefficient estimates in the preceding note. It compares all entries of the matrix and normalized logarithm with the preceding 40-bit calculation, and checks the self-height valuation independently. The initial comparison run had a transcription typo in one expected residue (E210's second normalized logarithm); after correction the actual old and new values agree.

Modulo 2^20:
| D | matrix H=-64 times height matrix | normalized logarithm l | q^t H q (q=(l2,-l1)) | v_2(h(q,q)) |
|---|---|---|---|---|
| 34 | [[941568,630528],[630528,488448]] | (864429,511343) | 325632 | 5 |
| 210 | [[713600,620032],[620032,430720]] | (334251,438579) | 483840 | 3 |

The exact script passed both cases. In each case q spans the fine line and has nonzero Bernardi self-height. By sections 1--3, beta_Q(q) cannot vanish. Therefore, subject to the earlier rank, Sha, and rational CM Iwasawa inputs,
H^2_Iw localized at (T) is R/(T), i.e. e=1, for E34 and E210 at p=2. The first global Bockstein has rank one. This completes the previously missing dyadic nonvanishing deduction, without assuming the good-ordinary/good-supersingular BKS comparison at an additive prime.

## Sources checked

- A. Besser, *The p-adic height pairings of Coleman--Gross and of Nekovar*, https://arxiv.org/abs/math/0209006, theorem 1.1 and definitions 4.1, 4.3.
- J. Balakrishnan and A. Besser, *Coleman--Gross height pairings and the p-adic sigma function*, https://arxiv.org/abs/1201.6016, theorem 4.1 and corollaries 4.2--4.3.
- J. Nekovar, *On p-adic height pairings*, https://webusers.imj-prg.fr/~jan.nekovar/pu/height.pdf, sections 4.6--4.8.
- BKS, https://kurihara.math.keio.ac.jp/bks4.pdf, lemma 5.8: its ordinary and good-supersingular proof is not used at the additive dyadic prime.

## Handoff

Added a self-contained rational cochain vanishing argument, an explicit choice of auxiliary good-reduction field, and a height descent argument specific to the two curves. Added and executed the lower-precision independent arithmetic replay (2/2 pass); the entire repository suite and formal proof checking were not run. The field is used by its proven local properties, not explicitly enumerated. The arithmetic nonvanishing does not identify this Bockstein or Kato class with the complex second derivative. The next step is the complex reciprocity/rank-two converse, not further numerical height precision. BSD in general remains open.
