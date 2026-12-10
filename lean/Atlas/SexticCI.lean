import Atlas.Sextic
import Atlas.SexticCIData
import Mathlib.Data.List.Sections

/-!
# Sextic sixfolds: persistent classes covered by complete-intersection supports

`verification/semiregularity/sixfolds` (main) covers persistent characters of the sextic atlas by
supports of complete-intersection threefolds in the Fermat sextic built from *blocks* on disjoint
sets of variables:

* pair block `{i, j}`: `A = ∏_{z ∈ T}(x_i − z x_j)`; its local support is `{(b, 6−b) : b ∈ pattern}`
  for one of the 5 patterns `{3}, {2,4}, {1,3,5}, {1,2,4,5}, {1,…,5}`;
* quadruple blocks AS1, AS2, H (4 variables, local supports of 4, 8, 6 characters, Singular);
* the Hesse block HH on 6 variables (36 characters).

A *design* is a partition of the 8 variables into blocks; its support is the set of characters
obtained by choosing one local tuple per block (`List.sections`).  That the support of the CI
threefold is this product, and that a CI whose support is persistent deforms over the whole
component (Kloosterman), are the external inputs; here we certify the combinatorics:

`sextic_ci_cover`: for every component `c` there is a list of persistent characters, of the
length recorded below, each lying in the support of a design whose whole support is persistent;
in total `2135365` classes.
-/

namespace Sextic

/-! ## Blocks and designs -/

def PATS : List (List ℕ) := [[3], [2, 4], [1, 3, 5], [1, 2, 4, 5], [1, 2, 3, 4, 5]]
def QAS1 : List (List ℕ) := [[2, 2, 5, 3], [2, 5, 2, 3], [4, 1, 4, 3], [4, 4, 1, 3]]
def QAS2 : List (List ℕ) := [[1, 2, 5, 4], [1, 5, 2, 4], [2, 1, 4, 5], [2, 4, 1, 5],
  [4, 2, 5, 1], [4, 5, 2, 1], [5, 1, 4, 2], [5, 4, 1, 2]]
def QH : List (List ℕ) := [[1, 3, 5, 3], [1, 5, 3, 3], [3, 1, 5, 3], [3, 5, 1, 3],
  [5, 1, 3, 3], [5, 3, 1, 3]]
/-- HH: both triples run over the permutations of `(1, 3, 5)` (36 characters). -/
def HL6 : List (List ℕ) :=
  let T := [[1, 3, 5], [1, 5, 3], [3, 1, 5], [3, 5, 1], [5, 1, 3], [5, 3, 1]]
  T.flatMap fun u => T.map fun v => u ++ v

/-- kind `0..4` = pair with pattern `kind`; `5, 6, 7` = AS1, AS2, H; `8` = HH. -/
structure Block where
  kind : ℕ
  vars : List ℕ
deriving DecidableEq, Repr

def locSupp (b : Block) : List (List ℕ) :=
  if b.kind < 5 then (PATS.getD b.kind []).map fun x => [x, 6 - x]
  else if b.kind = 5 then QAS1 else if b.kind = 6 then QAS2 else if b.kind = 7 then QH else HL6

def blockLen (k : ℕ) : ℕ := if k < 5 then 2 else if k < 8 then 4 else 6

def ValidDesign (ds : List Block) : Prop :=
  (∀ b ∈ ds, b.kind < 9 ∧ b.vars.length = blockLen b.kind) ∧
    (ds.flatMap Block.vars).Perm (List.range 8)

instance (ds : List Block) : Decidable (ValidDesign ds) := by unfold ValidDesign; infer_instance

/-- code of the character with local tuples `t` placed at the blocks' variables -/
def codeOf : List Block → List (List ℕ) → ℕ
  | b :: bs, t :: ts => ((b.vars.zip t).map fun p => p.2 * 6 ^ p.1).sum + codeOf bs ts
  | _, _ => 0

/-- the support of a design: one local tuple per block -/
def boxCodes (ds : List Block) : List ℕ := ((ds.map locSupp).sections).map (codeOf ds)

/-! ## Certificates (untrusted data, `Atlas/SexticCIData.lean`) -/

/-- decode a design: base-9 digits, per block its kind followed by its variables -/
def decD : ℕ → ℕ → List Block
  | 0, _ => []
  | fuel + 1, n =>
    if n = 0 then [] else
      let k := n % 9
      let len := blockLen k
      ⟨k, (List.range len).map fun i => n / 9 ^ (i + 1) % 9⟩ :: decD fuel (n / 9 ^ (len + 1))

structure CICert where
  U : Array (List Block)
  wit : Array ℕ

/-- witness table: for each covered code, the index of a design whose support contains it -/
def fillWit (U : Array (List Block)) : CICert := Id.run do
  let mut wit : Array ℕ := Array.replicate NN NN
  for k in [0:U.size] do
    for y in boxCodes U[k]! do
      if y < NN then
        if wit[y]! == NN then wit := wit.set! y k
  return ⟨U, wit⟩

/-! ## The check -/

def restr (x : ℕ) (b : Block) : List ℕ := b.vars.map (dig x)

/-- Boolean version of `List.Forall₂ (· ∈ ·)`. -/
def memAll {α : Type} [DecidableEq α] : List α → List (List α) → Bool
  | [], [] => true
  | a :: l, s :: L => decide (a ∈ s) && memAll l L
  | _, _ => false

theorem memAll_iff {α : Type} [DecidableEq α] : ∀ (l : List α) (L : List (List α)),
    memAll l L = true ↔ List.Forall₂ (· ∈ ·) l L
  | [], [] => by simp [memAll]
  | [], _ :: _ => by simp [memAll]
  | _ :: _, [] => by simp [memAll]
  | a :: l, s :: L => by simp [memAll, memAll_iff l L]

def CIOK (D : Cert) (C : CICert) : Prop :=
  (∀ k < C.U.size, ValidDesign C.U[k]! ∧
    ∀ t ∈ (C.U[k]!.map locSupp).sections, codeOf C.U[k]! t < NN ∧ persB D (codeOf C.U[k]! t) = true) ∧
  (∀ j < midChars.size, C.wit[midChars[j]!]! ≠ NN →
    C.wit[midChars[j]!]! < C.U.size ∧
    memAll (C.U[C.wit[midChars[j]!]!]!.map (restr midChars[j]!))
      (C.U[C.wit[midChars[j]!]!]!.map locSupp) = true ∧
    midChars[j]! = codeOf C.U[C.wit[midChars[j]!]!]! (C.U[C.wit[midChars[j]!]!]!.map (restr midChars[j]!)))

instance (D : Cert) (C : CICert) : Decidable (CIOK D C) := by unfold CIOK; infer_instance

def covList (C : CICert) : List ℕ := midChars.toList.filter fun x => C.wit[x]! != NN

def ciCert (c : ℕ) : CICert := fillWit ((ciU[c]!).map (decD 12))

def CICompOK (c : ℕ) : Prop :=
  CIOK (mkCert atlasS[c]!) (ciCert c) ∧ (covList (ciCert c)).length = ciCount[c]!

instance (c : ℕ) : Decidable (CICompOK c) := by unfold CICompOK; infer_instance

/-- **The certificate check** for all 771 components. -/
theorem all_ci : ∀ c < atlasS.size, CICompOK c := by native_decide

theorem ci_sizes : ciCount.size = 771 ∧ ciCount.toList.sum = 2135365 ∧
    ((List.range 771).filter fun c => ciCount[c]! = recorded[c]!).length = 34 := by
  native_decide

/-! ## Soundness -/

/-- The CI design property of a code `x` on component `S`. -/
def CICovered (S : Array ℕ) (x : ℕ) : Prop :=
  ∃ ds : List Block, ValidDesign ds ∧ x ∈ boxCodes ds ∧ ∀ y ∈ boxCodes ds, Persistent S (decA y)

theorem ci_sound {c : ℕ} (hc : c < atlasS.size) {C : CICert} (h : CIOK (mkCert atlasS[c]!) C)
    {x : ℕ} (hx : x ∈ covList C) : x < NN ∧ CICovered atlasS[c]! x := by
  unfold covList at hx
  rw [List.mem_filter] at hx
  obtain ⟨hm, hw⟩ := hx
  have : ∃ j < midChars.size, midChars[j]! = x := by
    obtain ⟨j, hj, he⟩ := List.getElem_of_mem hm
    have hj' : j < midChars.size := by simpa using hj
    exact ⟨j, hj', by rw [getElem!_pos midChars j hj']; simpa using he⟩
  obtain ⟨j, hj, rfl⟩ := this
  have hw' : C.wit[midChars[j]!]! ≠ NN := by simpa using hw
  obtain ⟨hk, hmem, hcode⟩ := h.2 j hj hw'
  generalize C.wit[midChars[j]!]! = k at hk hmem hcode
  obtain ⟨hv, hall⟩ := h.1 k hk
  refine ⟨(midChars_ok.2.1 j hj).1, C.U[k]!, hv, ?_, ?_⟩
  · unfold boxCodes
    rw [List.mem_map]
    exact ⟨_, List.mem_sections.2 ((memAll_iff _ _).1 hmem), hcode.symm⟩
  · intro y hy
    unfold boxCodes at hy
    rw [List.mem_map] at hy
    obtain ⟨t, ht, rfl⟩ := hy
    obtain ⟨hlt, hp⟩ := hall t ht
    exact (persistent_iff_B (all_valid c hc).1 hlt).2 hp

/-- **CI cover.** On each of the 771 components there is a duplicate-free list of `ciCount[c]`
codes of characters (`< 6^8`), each lying in the support of a valid block design whose whole
support is persistent; in total `2135365` classes, and on `34` components all persistent classes. -/
theorem sextic_ci_cover :
    atlasS.size = 771 ∧
    (∀ c < atlasS.size, ∃ l : List ℕ, l.Nodup ∧ l.length = ciCount[c]! ∧
      ∀ x ∈ l, x < NN ∧ CICovered atlasS[c]! x) ∧
    ciCount.toList.sum = 2135365 ∧
    ((List.range 771).filter fun c => ciCount[c]! = recorded[c]!).length = 34 :=
  ⟨sizes.1, fun c hc => ⟨covList (ciCert c), midChars_nodup.filter _, (all_ci c hc).2,
    fun _ hx => ci_sound hc (all_ci c hc).1 hx⟩, ci_sizes.2.1, ci_sizes.2.2⟩

end Sextic

#print axioms Sextic.sextic_ci_cover
