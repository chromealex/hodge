# Hilbert modular form of weight (2,4), level (8) over Q(sqrt19) — Dembélé's method in PARI/GP

Used in `../bloch-kato-5-3/PROOFS.md` BK-16..18 (modularity of U at psi = 5/3 via Faltings–Serre).

- `quat.gp` core (B = (-1,-1)_K, maximal order, ideals, isomorphism test), `classes*.gp` neighbours/class sets,
  `eichler.gp` Eichler order of level p2^6, `weight.gp` weight (2,4) representation, `hecke.gp` Hecke setup.
- `run_e8.gp` -> `classesE8.txt` (152 classes, mass checked); `run_h8.gp` -> `hecke8_s{1,2}.txt`
  (T_P, N P = 3,3,5,5,17,17 on the 456-dim spaces; 24 MB, not committed — regenerate, ~10 min; copy in
  project files `bloch-kato-5-3/hecke8.tar.xz`).
- `kervec.py` common kernel of T_P5, T_P5' (double); `refine*.gp` 55-digit refinement + eigenvalues;
  `certT2.gp`, `certT3.gp` exact a_P via integer quartics; `eig8.gp`, `run_eig*.gp` eigenvalues (12 digits).
- `uq.gp`, `wq.py`, `wq.gp`, `cmp.py`, `chi.gp`: identification of the twist chi = chi_{eps*sqrt19}.
