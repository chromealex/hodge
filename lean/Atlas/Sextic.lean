import Beal.Prelude
import Atlas.SexticData

/-!
# The sextic-sixfold atlas: persistent characters, certified

Same setting as `Atlas/Basic.lean`, with `d = 6`: characters of the Fermat sextic sixfold are
vectors `a ∈ (ℤ/6)⁸` with all `aᵢ ≠ 0`; type `(3,3)` means `∑ aᵢ = 24` (`aᵢ ∈ {1,…,5}`).
For a component with monomials `S`, `L = ⟨S⟩ ≤ (ℤ/6)⁸`, and `a` is persistent iff every
character of `a + L` and of `5a + L` has type `(3,3)` (`(ℤ/6)^× = {1, 5}`).

We prove for each of the 771 components: `persistent_iff` (persistence = certified finite
check) and `sextic_count`: `2793771` persistent characters in total, each component matching
the count recorded in the data.

The certificate per component: a BFS spanning tree of `L` with closure under the generators
(so the list `E` is exactly `L`), a list of coset representatives `R` with, for every middle
character `x`, an expression `x = R[k] + E[w]`, and for every representative either a full
purity check of its coset or a witness of impurity.
-/

namespace Sextic

set_option maxRecDepth 100000

open Finset

abbrev V := Fin 8 → ZMod 6

/-- `6^8` -/
def NN : ℕ := 1679616

/-! ## Mathematical definitions -/

def dig (x i : ℕ) : ℕ := x / 6 ^ i % 6

def decA (x : ℕ) : V := fun i => ((dig x i : ℕ) : ZMod 6)

def IsChar (a : V) : Prop := ∀ i, a i ≠ 0

def deg (a : V) : ℕ := ∑ i, (a i).val

def LV (S : Array ℕ) : AddSubgroup V := AddSubgroup.closure {v | ∃ m ∈ S.toList, decA m = v}

def Pure (S : Array ℕ) (a : V) : Prop := ∀ v ∈ LV S, IsChar (a + v) → deg (a + v) = 24

def Persistent (S : Array ℕ) (a : V) : Prop := IsChar a ∧ Pure S a ∧ Pure S (5 • a)

/-! ## Codes and fast arithmetic -/

def encV (v : V) : ℕ := ∑ i : Fin 8, (v i).val * 6 ^ (i : ℕ)

theorem decA_encV_all : ∀ v : V, decA (encV v) = v := by native_decide

@[simp] theorem decA_encV (v : V) : decA (encV v) = v := decA_encV_all v

theorem encV_lt_all : ∀ v : V, encV v < NN := by native_decide

theorem dig_lt (x i : ℕ) : dig x i < 6 := Nat.mod_lt _ (by norm_num)

theorem val_decA (x : ℕ) (i : Fin 8) : (decA x i).val = dig x i := by
  simp [decA, ZMod.val_natCast, Nat.mod_eq_of_lt (dig_lt x i)]

def addC (x y : ℕ) : ℕ := ∑ i : Fin 8, ((dig x i + dig y i) % 6) * 6 ^ (i : ℕ)

def addCF (x y : ℕ) : ℕ :=
  (x % 6 + y % 6) % 6 + (x / 6 % 6 + y / 6 % 6) % 6 * 6 +
  (x / 36 % 6 + y / 36 % 6) % 6 * 36 + (x / 216 % 6 + y / 216 % 6) % 6 * 216 +
  (x / 1296 % 6 + y / 1296 % 6) % 6 * 1296 + (x / 7776 % 6 + y / 7776 % 6) % 6 * 7776 +
  (x / 46656 % 6 + y / 46656 % 6) % 6 * 46656 + (x / 279936 % 6 + y / 279936 % 6) % 6 * 279936

@[csimp] theorem addC_eq_F : @addC = @addCF := by
  funext x y; simp [addC, addCF, Fin.sum_univ_eight, dig]

theorem addC_eq (x y : ℕ) : addC x y = encV (decA x + decA y) := by
  unfold addC encV
  refine Finset.sum_congr rfl fun i _ => ?_
  congr 1
  simp only [Pi.add_apply, decA, ← Nat.cast_add, ZMod.val_natCast]

theorem decA_addC (x y : ℕ) : decA (addC x y) = decA x + decA y := by
  rw [addC_eq, decA_encV]

def mul5C (x : ℕ) : ℕ := ∑ i : Fin 8, (5 * dig x i % 6) * 6 ^ (i : ℕ)

def mul5F (x : ℕ) : ℕ :=
  5 * (x % 6) % 6 + 5 * (x / 6 % 6) % 6 * 6 + 5 * (x / 36 % 6) % 6 * 36 +
  5 * (x / 216 % 6) % 6 * 216 + 5 * (x / 1296 % 6) % 6 * 1296 +
  5 * (x / 7776 % 6) % 6 * 7776 + 5 * (x / 46656 % 6) % 6 * 46656 +
  5 * (x / 279936 % 6) % 6 * 279936

@[csimp] theorem mul5C_eq_F : @mul5C = @mul5F := by
  funext x; simp [mul5C, mul5F, Fin.sum_univ_eight, dig]

theorem mul5C_eq (x : ℕ) : mul5C x = encV (5 • decA x) := by
  unfold mul5C encV
  refine Finset.sum_congr rfl fun i _ => ?_
  congr 1
  simp only [Pi.smul_apply, decA, nsmul_eq_mul]
  rw [← Nat.cast_mul, ZMod.val_natCast]

theorem decA_mul5C (x : ℕ) : decA (mul5C x) = 5 • decA x := by
  rw [mul5C_eq, decA_encV]

theorem decA_zero : decA 0 = 0 := by funext i; simp [decA, dig]

def degC (x : ℕ) : ℕ := ∑ i : Fin 8, dig x i

def degF (x : ℕ) : ℕ :=
  x % 6 + x / 6 % 6 + x / 36 % 6 + x / 216 % 6 + x / 1296 % 6 + x / 7776 % 6 +
  x / 46656 % 6 + x / 279936 % 6

@[csimp] theorem degC_eq_F : @degC = @degF := by
  funext x; simp [degC, degF, Fin.sum_univ_eight, dig]

theorem deg_decA (x : ℕ) : deg (decA x) = degC x := by
  unfold deg degC; simp [val_decA]

def isCharC (x : ℕ) : Prop := ∀ i : Fin 8, dig x i ≠ 0

def isCharB (x : ℕ) : Bool :=
  x % 6 != 0 && x / 6 % 6 != 0 && x / 36 % 6 != 0 && x / 216 % 6 != 0 &&
  x / 1296 % 6 != 0 && x / 7776 % 6 != 0 && x / 46656 % 6 != 0 && x / 279936 % 6 != 0

theorem isCharB_iff (x : ℕ) : isCharB x = true ↔ isCharC x := by
  simp [isCharB, isCharC, Fin.forall_fin_succ, dig, and_assoc]

instance (x : ℕ) : Decidable (isCharC x) := decidable_of_iff _ (isCharB_iff x)

theorem isChar_decA (x : ℕ) : IsChar (decA x) ↔ isCharC x := by
  unfold IsChar isCharC
  refine forall_congr' fun i => ?_
  rw [decA, Ne, ZMod.natCast_eq_zero_iff (dig x i) 6]
  have := dig_lt x i
  omega

/-! ## Middle characters -/

def midB (x : ℕ) : Bool := isCharB x && degF x == 24

/-- all middle characters, increasing (untrusted enumeration, checked below) -/
def midChars : Array ℕ := ((List.range NN).filter midB).toArray

def midPos : Array ℕ := Id.run do
  let mut p := Array.replicate NN 0
  for j in [0:midChars.size] do
    p := p.set! midChars[j]! j
  return p

attribute [irreducible] midChars midPos

theorem midChars_ok : (∀ x < NN, midB x = true → midPos[x]! < midChars.size ∧
    midChars[midPos[x]!]! = x) ∧ (∀ j < midChars.size, midChars[j]! < NN ∧ midB midChars[j]! = true) ∧
    midChars.toList.IsChain (· < ·) := by native_decide

theorem midB_iff (x : ℕ) : midB x = true ↔ isCharC x ∧ degC x = 24 := by
  simp [midB, isCharB_iff, degC_eq_F]

/-! ## Certificates -/

def TreeOK (S E par gen : Array ℕ) : Prop :=
  0 < E.size ∧ E[0]! = 0 ∧
  ∀ i < E.size, 0 < i → par[i]! < i ∧ gen[i]! < S.size ∧ E[i]! = addC E[par[i]!]! S[gen[i]!]!

def ClosedOK (S E idx : Array ℕ) : Prop :=
  ∀ i < E.size, ∀ j < S.size,
    idx[addC E[i]! S[j]!]! < E.size ∧ E[idx[addC E[i]! S[j]!]!]! = addC E[i]! S[j]!

theorem mem_of_lt {S : Array ℕ} {j : ℕ} (hj : j < S.size) : S[j]! ∈ S.toList := by
  rw [getElem!_pos S j hj]; exact Array.getElem_mem_toList hj

theorem tree_mem {S E par gen : Array ℕ} (h : TreeOK S E par gen) :
    ∀ i < E.size, decA E[i]! ∈ LV S := by
  intro i
  induction i using Nat.strong_induction_on with
  | _ i ih =>
    intro hi
    rcases Nat.eq_zero_or_pos i with rfl | hpos
    · rw [h.2.1, decA_zero]; exact zero_mem _
    · obtain ⟨hp, hg, he⟩ := h.2.2 i hi hpos
      rw [he, decA_addC]
      exact add_mem (ih _ hp (by omega))
        (AddSubgroup.subset_closure ⟨_, mem_of_lt hg, rfl⟩)

theorem neg_eq_five (y : V) : -y = y + y + y + y + y := by
  have key : ∀ z : ZMod 6, -z = z + z + z + z + z := by decide
  funext i; exact key (y i)

theorem closed_cover {S E par gen idx : Array ℕ} (ht : TreeOK S E par gen)
    (hc : ClosedOK S E idx) : ∀ v ∈ LV S, ∃ i < E.size, decA E[i]! = v := by
  let T : Set V := {v | ∃ i < E.size, decA E[i]! = v}
  have step : ∀ v ∈ T, ∀ m ∈ S.toList, v + decA m ∈ T := by
    rintro v ⟨i, hi, rfl⟩ m hm
    obtain ⟨j, hj, rfl⟩ := List.getElem_of_mem hm
    have hj' : j < S.size := by simpa using hj
    obtain ⟨h1, h2⟩ := hc i hi j hj'
    refine ⟨_, h1, ?_⟩
    rw [h2, decA_addC, getElem!_pos S j hj']; rfl
  let H : AddSubgroup V :=
    { carrier := {y | ∀ v ∈ T, v + y ∈ T}
      zero_mem' := by intro v hv; simpa using hv
      add_mem' := by
        intro a b ha hb v hv; rw [← add_assoc]; exact hb _ (ha v hv)
      neg_mem' := by
        intro y hy v hv
        rw [neg_eq_five, ← add_assoc, ← add_assoc, ← add_assoc, ← add_assoc]
        exact hy _ (hy _ (hy _ (hy _ (hy v hv)))) }
  have hle : LV S ≤ H := by
    rw [LV, AddSubgroup.closure_le]
    rintro _ ⟨m, hm, rfl⟩ v hv
    exact step v hv m hm
  intro v hv
  have h0 : (0 : V) ∈ T := ⟨0, ht.1, by rw [ht.2.1, decA_zero]⟩
  have h := hle hv 0 h0
  rw [zero_add] at h
  exact h

/-- purity is constant on cosets of `L` -/
theorem pure_add {S : Array ℕ} {a l : V} (hl : l ∈ LV S) : Pure S (a + l) ↔ Pure S a := by
  constructor
  · intro h v hv
    have := h (v - l) (sub_mem hv hl)
    rwa [add_add_sub_cancel] at this
  · intro h v hv
    rw [add_assoc]; exact h _ (add_mem hl hv)

structure Cert where
  E : Array ℕ
  par : Array ℕ
  gen : Array ℕ
  idx : Array ℕ
  R : Array ℕ
  pk : Array Bool
  nw : Array ℕ
  ci : Array ℕ
  w : Array ℕ

/-- representatives: pure ones fully checked, impure ones with a witness -/
def RepOK (D : Cert) : Prop :=
  ∀ k < D.R.size,
    (D.pk[k]! = true → ∀ i < D.E.size,
      isCharC (addC D.R[k]! D.E[i]!) → degC (addC D.R[k]! D.E[i]!) = 24) ∧
    (D.pk[k]! = false → D.nw[k]! < D.E.size ∧ isCharC (addC D.R[k]! D.E[D.nw[k]!]!) ∧
      degC (addC D.R[k]! D.E[D.nw[k]!]!) ≠ 24)

/-- every middle character is `R[ci x] + E[w x]` -/
def CosOK (D : Cert) : Prop :=
  ∀ j < midChars.size, D.ci[midChars[j]!]! < D.R.size ∧ D.w[midChars[j]!]! < D.E.size ∧
    midChars[j]! = addC D.R[D.ci[midChars[j]!]!]! D.E[D.w[midChars[j]!]!]!

instance (S E par gen : Array ℕ) : Decidable (TreeOK S E par gen) := by
  unfold TreeOK; infer_instance
instance (S E idx : Array ℕ) : Decidable (ClosedOK S E idx) := by
  unfold ClosedOK; infer_instance
instance (D : Cert) : Decidable (RepOK D) := by unfold RepOK; infer_instance
instance (D : Cert) : Decidable (CosOK D) := by unfold CosOK; infer_instance

def Valid (S : Array ℕ) (D : Cert) : Prop :=
  TreeOK S D.E D.par D.gen ∧ ClosedOK S D.E D.idx ∧ RepOK D ∧ CosOK D

instance (S : Array ℕ) (D : Cert) : Decidable (Valid S D) := by unfold Valid; infer_instance

/-- the decision for a code `x` -/
def persB (D : Cert) (x : ℕ) : Bool := midB x && D.pk[D.ci[x]!]! && D.pk[D.ci[mul5C x]!]!

theorem pure_rep {S : Array ℕ} {D : Cert} (h : Valid S D) {k : ℕ} (hk : k < D.R.size) :
    Pure S (decA D.R[k]!) ↔ D.pk[k]! = true := by
  obtain ⟨ht, hc, hr, -⟩ := h
  constructor
  · intro hp
    by_contra hf
    have hf' : D.pk[k]! = false := by simpa using hf
    obtain ⟨hn, hch, hdeg⟩ := (hr k hk).2 hf'
    have := hp _ (tree_mem ht _ hn)
    rw [← decA_addC, isChar_decA, deg_decA] at this
    exact hdeg (this hch)
  · intro hpk v hv hch
    obtain ⟨i, hi, rfl⟩ := closed_cover ht hc v hv
    rw [← decA_addC, isChar_decA] at hch
    rw [← decA_addC, deg_decA]
    exact (hr k hk).1 hpk i hi hch

theorem midChars_mem {x : ℕ} (hx : x < NN) (hm : midB x = true) :
    ∃ j < midChars.size, midChars[j]! = x :=
  ⟨_, (midChars_ok.1 x hx hm).1, (midChars_ok.1 x hx hm).2⟩

theorem pure_mid {S : Array ℕ} {D : Cert} (h : Valid S D) {x : ℕ} (hx : x < NN)
    (hm : midB x = true) : Pure S (decA x) ↔ D.pk[D.ci[x]!]! = true := by
  obtain ⟨j, hj, rfl⟩ := midChars_mem hx hm
  obtain ⟨h1, h2, h3⟩ := h.2.2.2 j hj
  rw [← pure_rep h h1]
  conv_lhs => rw [h3, decA_addC]
  exact pure_add (tree_mem h.1 _ h2)

theorem mid_of_pers {S : Array ℕ} {x : ℕ} (hp : Persistent S (decA x)) : midB x = true := by
  rw [midB_iff, ← isChar_decA, ← deg_decA]
  refine ⟨hp.1, ?_⟩
  have := hp.2.1 0 (zero_mem _) (by rw [add_zero]; exact hp.1)
  rwa [add_zero] at this

theorem mul5_lt (x : ℕ) : mul5C x < NN := by rw [mul5C_eq]; exact encV_lt_all _

theorem isChar_five {a : V} (h : IsChar a) : IsChar (5 • a) := by
  have key : ∀ z : ZMod 6, z ≠ 0 → 5 • z ≠ 0 := by decide
  intro i; exact key _ (h i)

theorem deg_five {a : V} (h : IsChar a) (hd : deg a = 24) : deg (5 • a) = 24 := by
  have key : ∀ z : ZMod 6, z ≠ 0 → (5 • z).val + z.val = 6 := by decide
  have hs : deg (5 • a) + deg a = 48 := by
    unfold deg
    rw [← Finset.sum_add_distrib]
    rw [Finset.sum_congr rfl fun i _ =>
      (by simpa [Pi.smul_apply] using key _ (h i) : ((5 • a) i).val + (a i).val = 6)]
    simp
  omega

theorem mid5 {x : ℕ} (hm : midB x = true) : midB (mul5C x) = true := by
  rw [midB_iff, ← isChar_decA, ← deg_decA, decA_mul5C] at *
  exact ⟨isChar_five hm.1, deg_five hm.1 hm.2⟩

theorem persistent_iff_B {S : Array ℕ} {D : Cert} (h : Valid S D) {x : ℕ} (hx : x < NN) :
    Persistent S (decA x) ↔ persB D x = true := by
  constructor
  · intro hp
    have hm := mid_of_pers hp
    simp only [persB, hm, Bool.true_and, Bool.and_eq_true]
    refine ⟨(pure_mid h hx hm).1 hp.2.1, ?_⟩
    rw [← pure_mid h (mul5_lt x) (mid5 hm), decA_mul5C]
    exact hp.2.2
  · intro hb
    simp only [persB, Bool.and_eq_true] at hb
    obtain ⟨⟨hm, h1⟩, h2⟩ := hb
    refine ⟨(isChar_decA x).2 ((midB_iff x).1 hm).1, (pure_mid h hx hm).2 h1, ?_⟩
    rw [← decA_mul5C]
    exact (pure_mid h (mul5_lt x) (mid5 hm)).2 h2

/-! ## Untrusted certificate generation -/

def bfs (S : Array ℕ) : Array ℕ × Array ℕ × Array ℕ × Array ℕ := Id.run do
  let mut E : Array ℕ := #[0]
  let mut par : Array ℕ := #[0]
  let mut gen : Array ℕ := #[0]
  let mut idx : Array ℕ := (Array.replicate NN NN).set! 0 0
  let mut p := 0
  for _ in [0:NN] do
    if p ≥ E.size then break
    let x := E[p]!
    for j in [0:S.size] do
      let y := addC x S[j]!
      if idx[y]! == NN then
        idx := idx.set! y E.size
        E := E.push y
        par := par.push p
        gen := gen.push j
    p := p + 1
  return (E, par, gen, idx)

def mkCert (S : Array ℕ) : Cert := Id.run do
  let (E, par, gen, idx) := bfs S
  let mut R : Array ℕ := #[]
  let mut pk : Array Bool := #[]
  let mut nw : Array ℕ := #[]
  let mut ci : Array ℕ := Array.replicate NN NN
  let mut w : Array ℕ := Array.replicate NN 0
  for x in midChars do
    if ci[x]! == NN then
      let k := R.size
      let mut pure := true
      let mut wit := 0
      for i in [0:E.size] do
        let y := addC x E[i]!
        if isCharB y then
          if degF y == 24 then
            ci := ci.set! y k
            w := w.set! y i
          else if pure then
            pure := false
            wit := i
      R := R.push x
      pk := pk.push pure
      nw := nw.push wit
  return ⟨E, par, gen, idx, R, pk, nw, ci, w⟩

def countB (D : Cert) : ℕ := (midChars.toList.filter (persB D)).length

def CompOK (c : ℕ) : Prop :=
  Valid atlasS[c]! (mkCert atlasS[c]!) ∧ countB (mkCert atlasS[c]!) = recorded[c]!

instance (c : ℕ) : Decidable (CompOK c) := by unfold CompOK; infer_instance

/-- **The certificate check** for all 771 components. -/
theorem all_valid : ∀ c < atlasS.size, CompOK c := by native_decide

theorem sizes : atlasS.size = 771 ∧ recorded.size = 771 ∧ recorded.toList.sum = 2793771 := by
  native_decide

theorem encV_decA_all : ∀ x < NN, encV (decA x) = x := by native_decide

/-! ## Main theorems -/

theorem persistent_iff (c : ℕ) (hc : c < atlasS.size) (a : V) :
    Persistent atlasS[c]! a ↔ persB (mkCert atlasS[c]!) (encV a) = true := by
  rw [← persistent_iff_B (all_valid c hc).1 (encV_lt_all a), decA_encV]

theorem midChars_nodup : midChars.toList.Nodup :=
  (List.isChain_iff_pairwise.1 midChars_ok.2.2).imp (fun h => Nat.ne_of_lt h)

theorem card_eq_countB (c : ℕ) (hc : c < atlasS.size) :
    Nat.card {a : V // Persistent atlasS[c]! a} = countB (mkCert atlasS[c]!) := by
  rw [Nat.card_congr (Equiv.subtypeEquivRight (persistent_iff c hc)),
    Nat.card_eq_fintype_card, Fintype.card_subtype]
  generalize mkCert atlasS[c]! = D
  unfold countB
  rw [← List.toFinset_card_of_nodup (midChars_nodup.filter _)]
  rw [← Finset.card_image_of_injective _ (fun a b hab => by
    simpa using congrArg decA hab : Function.Injective encV)]
  refine congrArg Finset.card ?_
  ext y
  simp only [Finset.mem_image, Finset.mem_filter, Finset.mem_univ, true_and,
    List.mem_toFinset, List.mem_filter]
  constructor
  · rintro ⟨a, ha, rfl⟩
    refine ⟨?_, ha⟩
    have hm : midB (encV a) = true := by
      simp only [persB, Bool.and_eq_true] at ha; exact ha.1.1
    obtain ⟨j, hj, he⟩ := midChars_mem (encV_lt_all a) hm
    rw [← he, getElem!_pos midChars j hj]
    exact Array.getElem_mem_toList hj
  · rintro ⟨hy, hp⟩
    obtain ⟨j, hj, rfl⟩ := List.getElem_of_mem hy
    have hj' : j < midChars.size := by simpa using hj
    have hlt := (midChars_ok.2.1 j hj').1
    have hlt' : midChars[j] < NN := by rw [← getElem!_pos midChars j hj']; exact hlt
    refine ⟨decA midChars[j], ?_, ?_⟩
    · rw [encV_decA_all _ hlt']; simpa using hp
    · rw [encV_decA_all _ hlt']; simp

/-- **Count**: on each of the 771 components the number of persistent characters equals the
recorded one, and they total `2793771`. -/
theorem sextic_count :
    atlasS.size = 771 ∧
    (∀ c < atlasS.size, Nat.card {a : V // Persistent atlasS[c]! a} = recorded[c]!) ∧
    recorded.toList.sum = 2793771 :=
  ⟨sizes.1, fun c hc => (card_eq_countB c hc).trans (all_valid c hc).2, sizes.2.2⟩

end Sextic

#print axioms Sextic.sextic_count
#print axioms Sextic.persistent_iff
