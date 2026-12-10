# Build log (cloud, Lean v4.36.0, 4 cores), 2026-12-09

`lake build`: Build completed successfully (2536 jobs), Beal.X3Yq 1703 s, no `sorry`.

```
info: Beal/X3Yq.lean:249:0: 'Beal.x3_y5_ne_pow_two' depends on axioms: [propext,
 Beal.bruin_335,
 Beal.chabauty_q5,
 Beal.descent_cubic,
 Beal.poonen_553,
 Classical.choice,
 Quot.sound,
 Beal.T25_ok._native.native_decide.ax_1_1,
 Beal.T31_ok._native.native_decide.ax_1_1,
 Beal.sieve5._native.native_decide.ax_1_1]
info: Beal/X3Yq.lean:250:0: 'Beal.x3_y7_ne_pow_two' depends on axioms: [propext,
 Beal.bbf_337,
 Beal.chabauty_q7,
 Beal.darmon_merel_773,
 Beal.descent_cubic,
 Classical.choice,
 Quot.sound,
 Beal.T43_ok._native.native_decide.ax_1_1,
 Beal.T49_ok._native.native_decide.ax_1_1,
 Beal.sieve7._native.native_decide.ax_1_1]
✔ [2534/2536] Built Beal (1.2s)
Build completed successfully (2536 jobs).
```

## Atlas (2026-12-09)

`lake build Atlas`: success, Atlas.Basic ~17 min (all 183 certificates), no `sorry`.
```
info: Atlas/Basic.lean:324:0: 'Atlas.atlas_cover' depends on axioms: [propext,
 Classical.choice,
 Quot.sound,
 Atlas.all_valid._native.native_decide.ax_1_1,
 Atlas.decA_encV_all._native.native_decide.ax_1_1,
 Atlas.encV_lt_all._native.native_decide.ax_1_1,
 Atlas.imgs_ok._native.native_decide.ax_1_1]
info: Atlas/Basic.lean:325:0: 'Atlas.persistent_iff' depends on axioms: [propext,
 Classical.choice,
 Quot.sound,
 Atlas.all_valid._native.native_decide.ax_1_1,
 Atlas.decA_encV_all._native.native_decide.ax_1_1,
 Atlas.encV_lt_all._native.native_decide.ax_1_1]
✖ [2528/2530] Building Atlas (128ms)
trace: .> LEAN_PATH=/home/user/hodge/lean/.lake/packages/Cli/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/batteries/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/Qq/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/aesop/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/proofwidgets/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/importGraph/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/LeanSearchClient/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/plausible/.lake/build/lib/lean:/home/user/hodge/lean/.lake/packages/mathlib/.lake/build/lib/lean:/home/user/hodge/lean/.lake/build/lib/lean /tmp/leantc/lean-4.36.0-linux/bin/lean /home/user/hodge/lean/Atlas.lean -o /home/user/hodge/lean/.lake/build/lib/lean/Atlas.olean -i /home/user/hodge/lean/.lake/build/lib/lean/Atlas.ilean -c /home/user/hodge/lean/.lake/build/ir/Atlas.c --setup /home/user/hodge/lean/.lake/build/ir/Atlas.setup.json --json
'Atlas.atlas_count' depends on axioms: [propext, Classical.choice, Quot.sound, all_valid, decA_encV_all, encV_decA_all, encV_lt_all (native_decide)]
```

## Sextic atlas (2026-12-09)

`lake build Atlas`: success in 21 min (cloud, one core), no `sorry`.
```
info: Atlas/Sextic.lean:448:0: 'Sextic.sextic_count' depends on axioms: [propext,
 Classical.choice,
 Quot.sound,
 Sextic.all_valid._native.native_decide.ax_1_1,
 Sextic.decA_encV_all._native.native_decide.ax_1_1,
 Sextic.encV_decA_all._native.native_decide.ax_1_1,
 Sextic.encV_lt_all._native.native_decide.ax_1_1,
 Sextic.midChars_ok._native.native_decide.ax_1_1,
 Sextic.sizes._native.native_decide.ax_1_1]
info: Atlas/Sextic.lean:449:0: 'Sextic.persistent_iff' depends on axioms: [propext,
```

## Sextic CI cover (2026-12-10)

`lake build Atlas.SexticCI`: success in 12 min 46 s (cloud, one core; `Atlas.Sextic` replayed), no `sorry`.
Certificates: `tools/gen_sextic_ci.py /path/to/main-checkout` (~10 min, 4 processes), 100525 designs.
```
info: Atlas/SexticCI.lean:181:0: 'Sextic.sextic_ci_cover' depends on axioms: [propext,
 Classical.choice,
 Quot.sound,
 Sextic.all_ci._native.native_decide.ax_1_1,
 Sextic.all_valid._native.native_decide.ax_1_1,
 Sextic.ci_sizes._native.native_decide.ax_1_1,
 Sextic.decA_encV_all._native.native_decide.ax_1_1,
 Sextic.encV_lt_all._native.native_decide.ax_1_1,
 Sextic.midChars_ok._native.native_decide.ax_1_1,
 Sextic.sizes._native.native_decide.ax_1_1]
```
