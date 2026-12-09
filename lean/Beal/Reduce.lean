import Beal.Tables

/-!
# Reduction of a power relation modulo `m` and untwisting by `2^k`

If `θ^{dj+s} - A = σ · c · β^p` holds in `ℤ[T]/(T^d - 2)` and `w · 2^{j/p}`-type
normalisation `w^p · 2^j = 1` holds in `ZMod m`, then modulo `m`
`θ^s - w^p A = c · ((σ w) β)^p`.
-/

namespace Beal

theorem reduce_rel {d p m : ℕ} (hd : 0 < d) (hp : Odd p) (c β : Fin d → ℤ) (σ A : ℤ)
    (hσ : σ = 1 ∨ σ = -1) (j s : ℕ) (w : ZMod m) (hw : w ^ p * 2 ^ j = 1)
    (h : monoC d (d * j + s) - constC A = σ • mulC c (powC β p)) :
    monoC d s - constC (w ^ p * (A : ZMod m)) =
      mulC (castV m c) (powC (((σ : ZMod m) * w) • castV m β) p) := by
  set f := Int.castRingHom (ZMod m)
  have hσp : (f σ) ^ p = f σ := by
    rcases hσ with rfl | rfl
    · simp
    · simp [hp.neg_one_pow]
  rw [powC_smul, mulC_smul_right]
  funext k
  have hk := congrArg f (congrFun h k)
  simp only [Pi.sub_apply, Pi.smul_apply, smul_eq_mul, map_sub, map_mul] at hk
  have e1 : f (monoC d (d * j + s) k) = monoC d (d * j + s) k := congrFun (map_monoC f _) k
  have e2 : f (constC A k) = constC (f A) k := congrFun (map_constC f A) k
  have e3 : f (mulC c (powC β p) k) = mulC (castV m c) (powC (castV m β) p) k := by
    have := congrFun (map_mulC f c (powC β p)) k
    rw [this, map_powC]; rfl
  rw [e1, e2, e3, monoC_shift j s hd] at hk
  simp only [Pi.sub_apply, Pi.smul_apply, smul_eq_mul] at hk ⊢
  have eC : constC (w ^ p * (A : ZMod m)) k = w ^ p * constC (f A) k := by
    rw [constC_mul]; rfl
  rw [eC]
  linear_combination w ^ p * hk - (monoC d s k : ZMod m) * hw
    - w ^ p * mulC (castV m c) (powC (castV m β) p) k * hσp

end Beal
