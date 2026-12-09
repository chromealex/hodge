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

**Warning (found in §5 below).** The *atypical* verdict "c(W) > dim Z" is only valid when the generic Mumford–Tate group
acts on W through the full unitary/orthogonal group of the piece. When the piece is self-dual up to a twist, or a tensor
product (joins, Thom–Sebastiani), the jump locus has much smaller codimension than c(W) and is often typical and dense.
The Green "typical" verdicts are rigorous (Lemma OM-2); the "atypical" column of `pieces.txt` / `summary22.txt` is an
upper bound only. §5 redoes the two cases that matter with the actual monodromy.

### All 123 components (`summary22.txt`, Fermat-point counts)

- **4 components are "all typical"** at Fermat: every non-persistent (2,2)-direction lies in a Green-typical piece.
  Example: the binary-block family Fermat + s x0^3 x1^3 (1337 persistent, 414 typical) and S = {x0^4x1^2, x0^2x1^4}
  (1201, 550).
- 3 components (dims 7, 8, 9) have no Green-typical piece. This is **not** evidence of atypicality: see §5.2, the dim-9
  one is a product of three ball quotients and its Hodge locus is dense.

## 5. Actual monodromy (answering "remove the big-monodromy condition")

### 5.1 Dwork pencil: Katz + Beukers–Heckman (`dwork_hyper.py`, `dwork_hyper.txt`)

Katz (Another look at the Dwork family, §5): the eigen-piece of the class of a (mod (1,...,1)) is hypergeometric with
alpha = {r/6 : r not in {a_i - 1}}, beta = multiset {(a_i - 1)/6} minus one copy of each distinct value; rank =
6 - #{distinct a_i} = chain length (asserted for every piece). A varying piece is primitive with infinite monodromy, so by
Beukers–Heckman G^0 = SL (unitary over Q(zeta_6)) unless alpha and beta are both symmetric under x -> s - x for one s,
in which case G^0 = SO/Sp. Codimension of the jump locus in the period domain of that group: h40 + h31 of V in the
self-dual case, c(W) otherwise; on a curve, typical iff <= 1. (2,2)-directions:

| piece | group | jump codim | (2,2)-dirs | verdict |
|---|---|---|---|---|
| rank 2, (3,1)+(2,2) | U(1,1) | 1 | 240 | typical, dense (CM points of a Shimura curve) |
| rank 4 real, (3,1)+(2,2)^2+(1,3) | SO(2,2) | 1 | 30 | typical, dense |
| rank 3, (3,1)+(2,2)+(1,3), self-dual up to twist | SO(2,1) | 1 | 120 | **typical, dense** (was "atypical" in §3) |
| rank 3, (3,1)+(2,2)+(1,3), 10 pairs (2,2)^2 | SO, self-dual | 1 | 40 | **typical, dense** |
| rank 3, (3,1)+(2,2)+(1,3), not self-dual | U(2,1) | 2 | 120 | atypical (Zilber–Pink: finitely many z) |
| invariant rank 5, (1,1,1,1,1) | SO(5) (repo stage 136) | 2 | 1 | atypical |
| rank 3 with alpha, beta interlacing (R = {1,3,5}) | finite | — | 30 | isotrivial, no jumps |
| persistent | — | — | 1170 | — |

Total 430 + 121 + 30 = 581 = 580 non-invariant + 1 invariant (matches README stages 31–32). So **430 of the 580
non-invariant directions jump on a dense set of z**, 120 only atypically. The README/stage 76 proof (reviewed) makes all
non-invariant Hodge classes algebraic on every smooth fiber anyway, so this is a structural explanation, not a new result.
The 120 SL3-type pieces are the only non-invariant ones where Zilber–Pink would predict finitely many jump points.

### 5.2 The dim-9 component Z_605: a product of three ball quotients (OM-4 RETRACTED)

S = {x^4y^2, x^3y^3, x^2y^4} on the three blocks (x0,x1), (x2,x5), (x3,x4): Z_605 is the triple join
F = f(x0,x1) + g(x2,x5) + h(x3,x4) of three binary sextics, each with 3 = dim M_{0,6} moduli. By Thom–Sebastiani
H^4_prim(X) = sum over (j1,j2,j3), j1+j2+j3 = 0 mod 6, of H~(f)_{j1} ⊗ H~(g)_{j2} ⊗ H~(h)_{j3}, where H~(f)_j is the
j-eigenspace of H^1 of the cyclic cover C_f : z^6 = f (j != 0, dim 4) or the Tate space H^0_prim(f = 0) (j = 0, dim 5).
The pieces of `pieces.py` are exactly these (block sums a0+a1 mod 6).

- j = 2, 4: H^1(z^3 = f), six branch points of weight 1/3: Deligne–Mostow, period map M_{0,6} -> B^3 is a local
  isomorphism, lattice arithmetic (INT holds). j = 3: genus-2 curves y^2 = f, Sp4. j = 1, 5: h^{1,0} = 0, constant.
- So the generic Mumford–Tate algebra of Z_605 is (su(1,3) + sp4)^3 (Goursat: non-isomorphic simple factors) plus
  centre: **level 1**, not >= 3. BKU's "typical locus empty" does not apply inside Z_605.
- Example of a dense typical family: the piece (0,2,4) carries a Hodge class iff H^1(C_g)_2 and H^1(C_h)_2 are isogenous
  (Q(zeta_3)-Hodge structures). In B^3 x B^3 this is a Hecke translate of the diagonal, codim 3; Z_605 -> B^3_g x B^3_h is
  a local isomorphism, so the jump locus has codim 3 in Z_605 = codim in the period domain: **typical**, with infinitely
  many components (Hecke translates), dense. So OM-4 ("everything atypical, finitely many maximal sub-loci") is false;
  the c(W) = 60 count was wrong because the group on that piece is U(1,3) x U(3,1) acting on a tensor product, not
  U(V).

**What is true instead (OM-7).** Split the 1146 non-persistent (2,2)-directions of Z_605 by the number of zero blocks:

| pieces (up to conj) | (2,2)-dirs | Hodge classes there are |
|---|---|---|
| one zero block: (0,2,4), (0,3,3) | 420 | H^0_prim(f = 0) ⊗ H^{1,1}-type classes of the sextic surface {g + h = 0} ⊂ P^3: cones p * D over curves D (Lefschetz (1,1)) — **algebraic on every smooth member** |
| no zero block: (1,2,3), (2,2,2), (2,5,5), (3,4,5) | 726 | via Shioda–Katsura, Hodge classes in H^1(C_f) ⊗ H^1(C_g) ⊗ H^1(C_h) ⊗ H^1(F_6) on a product of four curves (F_6 the Fermat sextic curve) |

So HC on *all* members of Z_605 reduces to HC for degree-4 Hodge classes on products C_f x C_g x C_h x F_6 of
mu_6-curves (abelian-variety Hodge classes, including Weil-type ones; cf. the abelian6 thread). The first row needs the
cone description of the j = 0 pieces (as in JOIN-BLOCKS.md) to be surjective onto those characters: standard for joins,
to be checked by the reviewer.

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
