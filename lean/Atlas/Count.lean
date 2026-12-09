import Atlas.Basic

/-! # The total number of persistent characters: `52419` -/

namespace Atlas

theorem encV_decA_all : ∀ x < 65536, encV (decA x) = x := by native_decide

theorem card_eq_countC (c : ℕ) (hc : c < atlasS.size) :
    Nat.card {a : V // Persistent atlasS[c]! a} = countC (mkCert atlasS[c]!) := by
  set D := mkCert atlasS[c]!
  rw [Nat.card_congr (Equiv.subtypeEquivRight (persistent_iff c hc)),
    Nat.card_eq_fintype_card, Fintype.card_subtype]
  have hcount : countC D = ((Finset.range 65536).filter fun x => D.pers[x]! = true).card := by
    unfold countC
    rw [Finset.card_def, Finset.filter_val, Finset.range_val, Multiset.range,
      Multiset.filter_coe, Multiset.coe_card]
    simp
  rw [hcount]
  refine Finset.card_nbij' encV decA ?_ ?_ ?_ ?_
  · intro a ha
    simp only [Finset.coe_filter, Finset.mem_univ, true_and, Set.mem_ofPred_eq,
      Finset.mem_range] at ha ⊢
    exact ⟨encV_lt_all a, ha⟩
  · intro x hx
    simp only [Finset.coe_filter, Finset.mem_range, Set.mem_ofPred_eq, Finset.mem_univ,
      true_and] at hx ⊢
    rw [encV_decA_all x hx.1]; exact hx.2
  · intro a _; exact decA_encV a
  · intro x hx
    simp only [Finset.coe_filter, Finset.mem_range, Set.mem_ofPred_eq] at hx
    exact encV_decA_all x hx.1

set_option maxRecDepth 100000 in
/-- **Count**: the 183 components carry `52419` persistent characters in total. -/
theorem atlas_count :
    ((List.range atlasS.size).map fun c => Nat.card {a : V // Persistent atlasS[c]! a}).sum
      = 52419 := by
  have h := all_valid.2.2
  have e : ((List.range atlasS.size).map fun c => Nat.card {a : V // Persistent atlasS[c]! a}) =
      (List.range atlasS.size).map fun c => countC (mkCert atlasS[c]!) :=
    List.map_congr_left fun c hc => card_eq_countC c (List.mem_range.1 hc)
  rw [e]
  exact h

end Atlas

#print axioms Atlas.atlas_count
