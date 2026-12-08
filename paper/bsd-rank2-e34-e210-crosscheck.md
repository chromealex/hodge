# Cross-check of Calonge Fabregat Conj. 3.8 on E34 (p=5) and E210 (p=13)

Independent PARI/GP 2.19.1 replay (cypari2) of the rank-two quotients studied in
bsd/theory-rank-two-canonical-quotient.md and
bsd/theory-rank-two-global-basis-quotient-audit.md. Script:
paper/bsd_rank2_pari_crosscheck.py (about 40 s). No code from bsd/ is reused.

| curve | p | q_inf (60 digits) | prod c_v / tors^2 | q_p (PARI) | bsd/ result |
|---|---|---|---|---|---|
| E34: y^2=x^3-1156x, 18496.j3 | 5 | 1.000... | 16/16 = 1 | 1 + O(5^10) | 1 mod 5^3 |
| E210: y^2=x^3-44100x, N=705600 | 13 | 16.000... | 256/16 = 16 | 16 + O(13^6) | 3 mod 13 |

- Both agree with bsd/ (16 = 3 mod 13) and extend precision: E34 to 5^10, E210 to 13^6.
- q_inf values are numerical (60 digits), consistent with Sha_an = 1 for both curves.
- Normalization: PARI's modular symbol for these curves is 2 x the Neron-normalized one.
  This factor is calibrated on rank-zero quadratic twists (d = 29, 37, 41 for E34;
  d = 37, 41 for E210), where PARI's p-adic value equals 2 x L(E_d,1)/(Omega Tam/tors^2).
  Non-CM test curves (11a, 37a, 389a, 5077a) give factor 1. The factor is fixed per
  curve, not fitted to the rank-two answer.

## Novelty (checked 2026-12-08)

- Calonge Fabregat, arXiv:2611.09192, Sec. 1.3: Conj. 3.8 checked mod p^3 for 5941 pairs
  (E_D, p), p <= 41, conductors up to 3.9e12 (5520 pairs where Theorem A applies).
  Code/data: Zenodo 10.5281/zenodo.23982770. Conductors 18496 and 705600 are far inside
  that range and p = 5, 13 <= 41. The text available to us (through Sec. 8.1) does not
  list individual D, so inclusion of D = 1156, 44100 is not confirmed, only very likely.
- Chang–Xiao, arXiv:2611.38422 (27 Nov 2026): Sha[p^inf]=0 for y^2=x^3+39x for all p<30000;
  cites Coates–Liang–Sujatha for ordinary primes on other y^2=x^3-Dx curves.
- Conclusion: q_p = q_inf at these two pairs is a routine computation (PARI ellpadicbsd)
  and very likely already in the preprint's data set. Not enough for a standalone note.
