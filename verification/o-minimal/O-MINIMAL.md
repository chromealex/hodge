# o-minimality and the structure of the Hodge locus of sextic fourfolds

Thread task: use the o-minimal / atypical-intersection theory (Bakker–Klingler–Tsimerman, Baldi–Klingler–Ullmo,
Khelifa–Urbanik, Baldi–Urbanik) to narrow down where Hodge classes of sextic fourfolds live, and to see whether the
atlas (123 monomial components + top layers 19/32/37/38 + TL-4 gap) can be proved to exhaust the Hodge locus.

Short answer.
- Everything o-minimality says *in general* about sextic fourfolds is already a published theorem (BKU 2024): every
  positive-dimensional Hodge-locus component is atypical, and there are finitely many maximal ones. The finiteness is
  ineffective. It **cannot** certify that our atlas is the complete list. Baldi–Urbanik (arXiv 2406.16628) give an
  algorithm in principle; it is far out of reach for a 426-dimensional period map.
- What we *can* do, and did, is apply the typical/atypical dichotomy **inside each atlas component**: split its VHS into
  eigen-pieces and decide, piece by piece, whether further Hodge classes appear on a **dense** set of members (typical
  pieces: these need a uniform geometric argument) or only on an **atypical** set (expected codimension larger than the
  dimension of the component: finitely many maximal positive-dimensional sub-loci, points conjecturally finite).
  `pieces.py`, output `pieces.txt`, `summary22.txt`. Cross-check with the Dwork README: the 580 non-invariant mixed
  (2,2)-directions are reproduced exactly.

## 1. Literature (checked Dec 2026)

| result | statement used here |
|---|---|
| Bakker–Klingler–Tsimerman, JAMS 2020 (arXiv 1810.04801) | Hodge loci are algebraic (new proof of Cattani–Deligne–Kaplan, via R_an,exp-definability of period maps) |
| Baldi–Klingler–Ullmo, Invent. Math. 2024 (arXiv 2107.08838) | typical vs atypical; level >= 3 => typical locus empty; geometric Zilber–Pink: HL_pos,atyp is a finite union of maximal atypical special subvarieties; Cor.: for degree-d hypersurfaces in P^{n+1}, n >= 3, d >= 5, (n,d) != (4,5), HL_pos is algebraic |
| Khelifa–Urbanik, arXiv 2303.16179 | if (M, D_M) is V-admissible (dim Phi(S) + dim D_M - dim D >= 0, factorwise) then HL(S, V, M) is analytically dense; strict => typical part dense |
| Baldi–Urbanik, arXiv 2406.16628 | effective geometric ZP: finitely many families of maximal monodromically atypical subvarieties, with an algorithm and a priori degree bounds |
| Griffiths, arXiv 2510.01155 | expository account of BKU; hypersurfaces have g^{-3,3} != 0 via Macaulay |
| Baldi–Binyamini–Urbanik, arXiv 2606.08882 | already used in the repo (stages 95–312, cm-points/) for the invariant Dwork block |

## 2. The global statement for sextic fourfolds (KNOWN)

Hodge numbers of H^4_prim (checked by `pieces.py` from Fermat characters): (1, 426, 1751, 426, 1). Moduli dimension 426.

- A single new Hodge class lambda is Hodge iff lambda ⊥ F^3: 1 + 426 = 427 conditions > 426 = dim moduli. So no
  component of the Noether–Lefschetz-type locus has its expected dimension; all of them are "excess".
- BKU: the generic Mumford–Tate algebra is so(H^4_prim) (big monodromy, Beauville), its level is 3 (the element
  (4,0) ∧ (3,1) of Λ²H ≅ so(H) has type (-3,3); (4,0) ∧ (4,0) = 0 since h^{4,0} = 1). So the typical Hodge locus is
  empty, every positive-dimensional special subvariety is atypical, and HL_pos is a finite union of maximal special
  subvarieties Z_1, ..., Z_N.

Consequence for HC (standard): HC for all smooth sextic fourfolds <=> for every special subvariety Z (= component of
HL(lambda) for a rational class lambda), lambda is algebraic on the very general member of Z (a class algebraic on the
very general member of a family is algebraic on every member: relative Hilbert scheme + properness). Positive-dimensional Z
lie in the finite list Z_i, recursively; zero-dimensional ones (isolated points) are not controlled by BKU at all.

**Why this does not prove the atlas complete.** N and the Z_i are not computable from BKU (the proof uses o-minimal
cell decomposition and is ineffective). The atlas lists components *through the Fermat point*; a maximal Z_i need not pass
through it. Baldi–Urbanik give an algorithm (monodromic atypicality, degree bounds via definable-cell counts) but the
input is the algebraic Gauss–Manin connection on a 2605-dimensional bundle over a 426-dimensional base: hopeless in
practice. Nothing in the o-minimal toolbox gives a *numerical* codimension bound at a point of the kind TL-4 gives.

## 3. Piece-wise typical/atypical analysis inside atlas components (NEW computation)

Setting. A monomial component Z = GL.Phi_S, Phi_S = {sum x_i^6 + sum_{m in S} s_m x^m}, dim Z = |S|. The group
G_S = {g in mu_6^6 : g^m = 1 for m in S}/diag acts on every member, so H^4_prim splits into G_S-eigenspaces
V = (a + <S>) ∩ {Fermat characters}. These are sub-VHS over Z, defined over Q(zeta_6), with constant Hodge numbers read
off at Fermat (type of character a: q = |a|/6 - 1). The Q-sub-VHS are W = V + conj(V), conj(a) = 6 - a.

**Expected codimension.** A rational class in W is Hodge at q iff lambda ⊥ F^3 W_q. With c(W) := dim F^3 W
(= h40+h31+h13+h04 of V if V != conj V, = h40+h31 if V = conj V), the locus where W acquires a new Q(zeta_6)-line of
Hodge classes has expected codimension c(W) in Z.

**Lemma OM-2 (Green's density criterion, weight 4).** Let W be a Q-sub-VHS over a connected smooth Z with F^4 W = 0.
For a real lambda in W^{2,2}_p let mu_lambda : T_p Z -> (F^3 W_p)^*, v -> (omega -> Q(∇_v omega, lambda)). If mu_lambda is
surjective for some (p, lambda), then the set of q in Z at which W_q contains a nonzero rational Hodge class is dense in
Z, and near (p, lambda) its components have codimension exactly c(W).

*Proof.* Voisin, Hodge Theory and Complex Algebraic Geometry II, Prop. 5.20, verbatim with H^{2,0} replaced by F^3 W (the
hypothesis F^4 W = 0 is exactly what makes "lambda ⊥ F^3" a first-order condition: for a (4,0)-form omega, Q(∇omega, lambda)
= 0 automatically, so the criterion can never hold when h40(W) > 0). The map (q, mu) -> mu from the real-analytic bundle
{mu in W_R : mu ⊥ F^3 W_q} to W_R (flat trivialisation) is a submersion at (p, lambda), so its image contains an open set,
hence rational points. Density in all of Z: the maximal rank of mu_lambda over lambda in W^{2,2}_p (complex lambda suffices,
the real points of W^{2,2}_p are Zariski dense in it) is the generic rank of a holomorphic matrix family, so it drops only
on a proper analytic subset. □

**At the Fermat point** (all inputs exact): omega_a = Res(x^{a-1} Omega / F^2) for (3,1)-characters a,
∇_{s_m} omega_a ≡ -2 Res(x^{a-1+m} Omega / F^3) mod F^3, which is the character a + m if a + m <= 5 componentwise and 0
otherwise (Jacobian ideal), and Q pairs character b only with 6 - b, with a non-zero constant. So mu_lambda is the matrix
[a, m] -> const(a) · lambda_{6-(a+m)}. `pieces.py` computes its rank for random lambda (exact zero pattern; random
complex values for the coordinates, an independent real-form check is not needed by the Zariski-density remark).

**Classification of the pieces W with h22(W) > 0** (`pieces.py`):

- *persistent*: c(W) = 0, W is pure (2,2): these are exactly the persistent classes P(S) of the atlas (assert passes for
  all 123 components);
- *typical*: h40(W) = 0 and rank mu = c(W) at Fermat: by OM-2, new Hodge classes in W on a **dense** countable union of
  codimension-c(W) subvarieties of Z;
- *atypical*: c(W) > dim Z: every component of the jump locus, points included, has more than the expected dimension.
  If moreover the generic Mumford–Tate group of Z acts on W through the full unitary/orthogonal group of the piece, every
  positive-dimensional such component is atypical in the sense of BKU, so (geometric Zilber–Pink, BKU) they lie in
  finitely many maximal ones; zero-dimensional ones are finite by the Zilber–Pink **conjecture** only;
- *undecided at Fermat*: c(W) <= dim Z but the Fermat test fails (h40(W) > 0, or rank < c). Could still be typical at a
  generic point.
- *flat at Fermat*: c(W) > 0 but no m in S acts on W at Fermat. (A lower bound only: the Higgs field may be non-zero at
  other points.)

### Dwork pencil (S = {x0...x5}, dim 1): exact split of the 1751 (2,2)-directions

| kind | pieces | (2,2)-directions |
|---|---|---|
| persistent | 375 | 1170 |
| typical (U(1,1)-type: V of type (3,1)+(2,2), 120 pairs; K3-type self-conjugate (3,1)+(2,2)^2+(1,3), 15) | 135 | 270 |
| atypical non-invariant (c = 2) | 130 | 280 |
| atypical invariant block (1,1,1,1,1), c = 2 | 1 | 1 |
| flat at Fermat (c = 2 > 1, so also atypical) | 15 | 30 |

Check: 270 + 280 + 30 = 580 = the "580 possible non-invariant mixed (2,2) directions" of README stages 31–32, and the
invariant block contributes the one remaining direction. Reading:

- 270 directions jump on a **dense** set of Dwork parameters (rank-2 hypergeometric pieces, i.e. Shimura-curve type; the
  jump points are their CM points). This is consistent with, and explains, why the repo needed a *uniform* geometric
  argument (Hesse elliptic / K3 quotients, stages 31–76) for the non-invariant part rather than a point-by-point one.
- The invariant block is atypical (c = 2 > 1). Zilber–Pink predicts finitely many z with an invariant Hodge class; this
  is the same expectation that the stage 78/96/250 and cm-points/EFFECTIVE.md results address. o-minimality gives no
  new information on points beyond BBU, which the repo already uses.

### All 123 components (`summary22.txt`)

- **4 components are "all typical"**: every non-persistent (2,2)-direction lies in a typical piece. Example: the
  binary-block family Fermat + s x0^3 x1^3 (1337 persistent, 414 typical, nothing atypical) and the 2-dim family
  S = {x0^4x1^2, x0^2x1^4} (1201 persistent, 550 typical). For these, beyond the very general member, HC needs a uniform
  argument on a dense family of jump loci (join/curve structure: these are the Deligne–Mostow-type cyclic-cover pieces).
- **3 components have no typical piece at all** (dims 7, 8, 9, |P| = 432, 637, 605; all S start with x0^4x1^2, x0^3x1^3,
  x0^2x1^4). For the dim-9 one (|P| = 605) *every* non-persistent piece is atypical (c > 9). So, granting big monodromy on
  each piece, every Hodge class that is not generic on this component appears only on finitely many maximal
  positive-dimensional sub-loci (BKU) and on isolated points (finitely many under Zilber–Pink). This is the cleanest case
  in which the o-minimal theory reduces "HC on all members of a component" to finitely many sub-families plus points.
- 120 components have at least one typical piece; 107 have undecided pieces, 118 have atypical pieces.

## 4. Honest limits

- The piece decomposition and Green ranks are exact combinatorics at Fermat; "atypical in BKU's sense" additionally needs
  the generic Mumford–Tate group of Z on each piece (big monodromy). For the Dwork pieces this is the Beukers–Heckman
  computation for hypergeometric monodromy (rank-2: SL2-type, the invariant block: SO(5), repo stage 136); for
  multi-parameter components it is not computed.
- "Flat at Fermat" and "undecided" are Fermat-point verdicts, not generic ones.
- Nothing here bounds zero-dimensional Hodge loci; that is Zilber–Pink for points (open) or BBU-type G-function bounds.
- Non-monomial components (planes, quadrics, cubic surfaces of TOP-LAYERS) have no symmetry splitting: there the piece
  containing H^{4,0} has c = 427 - (number of new classes) > dim, i.e. everything beyond the generic classes is atypical,
  which is just §2 again.
