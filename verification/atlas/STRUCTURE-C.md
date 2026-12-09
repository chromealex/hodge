Status: first pass, not independently reviewed (direction C, 2026-12-09; recount against origin/main 881e5c9).

# Structure of the atlas: inconsistent families, containment poset, components beyond the catalog

Labels: **[proved]** means exact combinatorics plus criteria already used in the project (Taylor criterion, Carlson–Griffiths, the S = T1 criterion of ATLAS.md, the coverage criteria as stated in their own files). **[numerical]** means floating-point linear algebra or formal series to finite order. **[conjectural]** means interpretation.

All scripts are in `verification/atlas/`, run from `verification/`. Their outputs are saved as `<script>.txt` next to them.

## 0. Recount of all monomial components (origin/main 881e5c9) — `recount_c.py` → `recount_c.txt`

`component_search.py` finds monomial components with the ATLAS test. For a monomial set N, let P = P(N) ≠ ∅ and T = T1(P). If P(T) ⊇ P, then S = T1 = T and GL·Phi_T is the smooth component of HL(P) through Fermat. The search is seeded with all S6-classes of 1- and 2-monomial sets, the 221 catalog families and the maximal families of §1. It then descends T → T + m until nothing new appears.

Result: **123 S6-classes of components** [proved that each is a component; the list is a lower bound]. They are the 55 classes of the 72 catalog components plus **68 new ones**, of dimension 1–15 modulo GL.

Coverage for each component, on the whole of Phi_T:
- **base** = pair_quotient ∪ hl_smooth roles (support ⊆ P) ∪ join_blocks binary blocks;
- **FQ** = fano-quotients F4 / J / J3 (`fano-quotients/census.classify`);
- **A** = direction A: join_quotient J, cubic quotient Q, and PPP roles of the 6 certified types.

| | value |
|---|---|
| persistent classes, summed over the 123 classes | 55428 |
| base | 48962 (50 components full) |
| base ∪ FQ | **54996**, **118 / 123 full** (all 55 catalog classes, 63 of 68 new) |
| A beyond base ∪ FQ | **0 classes** (J, Q and PPP are subsumed here) |
| total gap | **432 classes in 5 new components** |

**Recount at 2f6ce39 (QP3, QZ):** 55092 of 55428 covered, 118/123 full. Open 336: dim 4 (Dwork + three x^3y^3) 96 (was 192); the others unchanged (144, 16, 32, 48). Own argument needed: 4 components, 96 + 96 + 32 + 48 = 272 classes.

The five components that are not full (all new, none in the catalog; monomials written as exponent strings):

| dim | \|P\| | gap | T | relation |
|---|---|---|---|---|
| 4 | 360 | 192 | 000033 + 003300 + 111111 + 330000 (Dwork + three x^3y^3) | gap classes are new here |
| 5 | 582 | 144 | 001113 + 002220 + 240000 + 330000 + 420000 | 48 of its gap classes are carried by the dim-8 one |
| 5 | 574 | 16 | 001122 + 003300 + 240000 + 330000 + 420000 | all 16 carried by the dim-7 one |
| 7 | 432 | 32 | 000033 + 001122 + 002211 + 003300 + 240000 + 330000 + 420000 | maximal |
| 8 | 268 | 48 | 000033 + 001113 + 001140 + 002220 + 003300 + 240000 + 330000 + 420000 | maximal |

The minimal list that still needs the Hodge conjecture for the very general member is therefore 4 components:
- dim 4, 192 classes;
- dim 7, 32 classes;
- dim 8, 48 classes;
- dim 5 (582), 96 classes of its own (144 minus the 48 carried by the dim-8 one).

Total 368 classes that need their own argument, 432 counting the carried ones. The dim-4 component contains the Dwork monomial, like one of the two open catalog families in `fano-quotients/README.md`. Since the search is a lower bound, more components and gaps may exist.

## 1. The 5 inconsistent catalog families (P(S) ≠ P) — `inconsistent.py`, `cone2.py`, `order3_free.py`, `order3_generic.py`, `formal_free.py`

Notes:
- `run_formal.py` skips these 5 families (`if P2 != P: continue`), so it treats 144 families, not 149.
- F2 and F4 are S6-equivalent, so there are 4 distinct families [proved].
- Every character in P has a0 = 3. The conflicts in S come from the monomials x0^3·(cubic in x1..x5).

Columns: (a) = maximal N with M ⊆ N ⊆ S and P(N) = P. (b) = all maximal monomial families inside HL(P), i.e. N ⊆ S0 = {m : P({m}) ⊇ P}.

| | \|P\| | \|S\| | \|S0\| | \|T1\| | (a) dims | (b) count | C2 (second-order cone) |
|---|---|---|---|---|---|---|---|
| F1 | 24 | 16 | 40 | 106 | 13, 10, 10, 10 | 21 | no quadratic forms: C2 = T1 (106) |
| F2≅F4 | 30 | 18 | 26 | 106 | 13, 12, 10, 10 | 27 | two coordinate planes, dims 105 and 104 |
| F3 | 12 | 16 | 32 | 91 | 13, 11, 10 | 18 | two coordinate planes, dims 90 and 87 |
| F5 | 6 | 12 | 57 | 125 | 9, 7, 7, 7 | 46 | 125 forms with 1–3 terms, not decomposed |

1. **No maximal saturation is a whole component** [proved]. In each case |N| ≤ 13 < |T1|.
2. **C2 structure** [numerical].
   - F2/F4 have two distinct forms: t_{x1^3x2^3}·t_{x1x2x3x4^3} and t_{x1^3x2^3}·t_{x1x2x3^3x4}.
   - In F3 the forms make a star with centre x1x3^4x5, which is not in S0.
3. **Order 3.** `order3_free.py` solves with the T1 parts of t^(2) left free (`formal_curve.solve` fixes them to 0, so its nonzero residuals are only hints). A generic direction in every C2 component passes order 3 (residual ~1e-14) [numerical].
4. **Pairs of saturations.** For every pair N_i, N_j from (a), a generic direction in span(N_i ∪ N_j) gives a formal curve to **order 5** (residual ≤ 3e-15, `formal_free.py`). The flat families Phi_{N_i ∪ N_j} themselves do not keep P [numerical].
5. **Interpretation** [conjectural]. The non-uniqueness is not several monomial components crossing at Fermat.
   - All saturations of M lie in one branch of C2, and pairwise unions lie formally in one germ. So the saturations are monomial slices of one large curved component, of dimension ≤ 106 / 105 / 90.
   - A genuine second branch exists in F2–F4 (dims 104 and 87). It does not contain Phi_M, and in F2/F4 it contains 10 of the 27 families from (b).

## 2. Containment poset and recursion step (2) — `poset.py`, `poset_report.py`, `poset_extended.py`

- **Criterion** [proved]. As germs at Fermat, Z_A ⊆ g·Z_B for some g in Stab(Fermat) = S6 ⋉ torus iff σ(S_A) ⊆ S_B for some permutation σ. The classes P(A) \ σ⁻¹P(B) are new on Z_A. Covered classes pull back from B to A, by specialisation of cycles. Containments through a g that does not fix Fermat are not seen.
- **Duplicates** [proved]. The 72 catalog components are 55 classes up to S6. Duplicate groups (indices in `monomial_families(2)` order): {2,25}, {3,11,12,24}, {5,58}, {6,33}, {13,47}, {14,57}, {20,71}, {27,28,31,48}, {30,34,54}, {36,66}, {49,67}, {50,69}.
- **Catalog poset**: 202 containments, 114 covering relations, 5 minimal elements (x4^3x5^3, Dwork, x3^2x4^2x5^2, x1x2x3x4x5^2, and the 2-dim (2,4)-block).
- **All 123 classes**: 832 containments, 28 maximal components. 44 of the 55 catalog classes lie inside a new component.
- **Full components cover few of the classes on their sub-components.** Sub-components get hundreds of new classes. For example C47 (216 classes) contains 12 component classes with between +108 and +1121 new classes each. With the coverage at eef9d32, 22 of the 55 catalog classes carried open classes of their own. After 0049e9b and this recount, all catalog classes are full, and the work list is §0.
- Inheritance between components adds no coverage beyond what each component gets directly [proved for the criteria in §0]. Roles depend only on P, and the pair and block criteria are monotone.
- Two findings that hold at eef9d32 and are superseded by 0049e9b:
  - For the 11-dim class (S ≠ M), the pair criterion on all of Phi_S gave 132, not 140.
  - Now base ∪ FQ = 188, full.

## 3. Beyond the monomial ansatz — `nonmonomial.py`, `plane_in_components.py`

1. **No hidden components for the same P** [proved]. For every component with S = T1, HL(P) is smooth at Fermat, so GL·Phi_S is its only component through Fermat. For any P spanned by characters, the tangent space is monomial (T1(P)). Non-monomial components come from classes that are not spanned by characters.
2. **Plane locus** [proved; numerical rank 19 with a clear gap, singular values 0.56 vs 6e-16].
   - Π = {x0 = ζx1, x2 = ζx3, x4 = ζx5} with ζ^6 = −1, and P_Π = det Jac (Villaflor).
   - G ↦ G·P_Π, R_6 → R_18, has rank 19, so dim T(HL[Π]) = 407 = 426 − (28 − 9). This is the dimension of {X containing a plane}, so HL([Π]) is smooth at Fermat.
   - Only 57 monomials lie in the kernel: the locus is not torus-invariant and not monomial.
   - The support of [Π] is 125 characters, and Phi_{T1(support)} keeps no class.
3. **Single Galois pair {a, 6−a}** [numerical]. For all 14 S6-classes, P(Phi_{T1(a)}) = ∅, so HL(V_a) (|T1| = 231–388) is never a monomial family. For 7 of the 14, a generic rational class in V_a has a tangent space larger than T1.
4. **Non-monomial special subvarieties inside components.** Consider d = dim(span S_A ∩ ker ·P_Π) over the 15 pairings of the coordinates.
   - For 38 of the 55 catalog classes, d exceeds the number of monomials in that intersection [numerical, tangent level only].
   - Explicit example [proved by hand]: C07 = Fermat + s·x0²x1²x2² + t·x3²x4²x5². On x_i = ζx_{i+3}, F|Π = (t − s)·x3²x4²x5². So the line s = t consists of hypersurfaces containing a plane. Since d = 1, it is the component of Z_A ∩ HL([Π]): a special subvariety that is not torus-invariant.
   - Recursion step (2) must therefore include Hodge loci of classes that are not spanned by characters.

## Files

**Scripts and outputs (`verification/atlas/`):**
- data: `structure_data.py`
- §1: `inconsistent.py`, `inconsistent_formal.py`, `pair_union_formal.py`, `formal_free.py`, `order3_free.py`, `order3_generic.py`, `cone2.py`
- §2: `poset.py`, `poset_report.py`, `poset_extended.py`
- §0: `component_search.py`, `recount_c.py`
- §3: `nonmonomial.py`, `plane_in_components.py`
- each script's output is the matching `*.txt`

**Committed small pickles:** `component_search.pkl` (9 KB, the 123 components), `inconsistent.pkl` (8 KB), `poset_classes.pkl` (2 KB).

**Not committed, regenerable:**

| file | size | regenerate with |
|---|---|---|
| `structure_data.pkl` | 2.6 MB | `structure_data.py`, 2 min on 10 cores |
| `poset.pkl` | 0.3 MB | `poset.py` |
| `poset_extended.pkl` | 1.6 MB | `poset_extended.py` |
| `recount_c.pkl` | 1.6 MB | `recount_c.py`, about 3 min |

**Order of runs:** `structure_data` → `inconsistent` → `poset` → `poset_report` → `component_search` (~8 min, 6 cores) → `poset_extended` → `recount_c`.
