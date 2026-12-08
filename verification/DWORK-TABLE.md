# Persistent Hodge census for generalized Dwork pencils

Produced by `dwork_census.py` (regenerate: `python3 dwork_census.py d w1 ... wn`).

X_t : sum x_i^d - d t x^W = 0 in P^(n-1), with n = 4 (surfaces) and n = 6 (fourfolds). Columns:

- mid = dim of the primitive middle (k,k) part at the Fermat point;
- persistent = classes that are Hodge on the very general fiber (pure blocks, irreducibility by Katz);
- pair-dec. = how many of those are Fermat characters that split into pairs summing to d (linear-cycle type, the analogue of types A, B, D);
- other = persistent minus pair-dec. (the analogue of type C, which needs new cycle constructions);
- unresolved = middle-type classes in blocks where the irreducibility test fails (Kummer-induced or overlapping lists). They are not counted as persistent and need a separate argument.

For surfaces (n = 4) the Lefschetz (1,1) theorem already gives the Hodge conjecture. There, persistent + 1 is the Picard rank of the very general fiber. Regression check: the quartic K3 gives 18 + 1 = 19, as is known. Sextic fourfold: 1170, of which 810 pair-decomposable and 360 type C, which matches the repository.

| n | d | W | mid | persistent | pair-dec. | other | unresolved |
|---|---|---|---|---|---|---|---|
| 4 | 4 | (1,1,1,1) | 19 | 18 | 18 | 0 | 0 |
| 4 | 5 | (2,1,1,1) | 44 | 36 | 30 | 6 | 0 |
| 4 | 6 | (3,1,1,1) | 85 | 54 | 36 | 18 | 0 |
| 4 | 6 | (2,2,1,1) | 85 | 54 | 34 | 20 | 0 |
| 4 | 7 | (4,1,1,1) | 146 | 84 | 60 | 24 | 0 |
| 4 | 7 | (3,2,1,1) | 146 | 56 | 32 | 24 | 0 |
| 4 | 7 | (2,2,2,1) | 146 | 84 | 60 | 24 | 0 |
| 4 | 8 | (5,1,1,1) | 231 | 108 | 60 | 48 | 0 |
| 4 | 8 | (4,2,1,1) | 231 | 75 | 39 | 36 | 8 |
| 4 | 8 | (3,3,1,1) | 231 | 100 | 68 | 32 | 0 |
| 4 | 8 | (3,2,2,1) | 231 | 58 | 34 | 24 | 0 |
| 4 | 9 | (6,1,1,1) | 344 | 132 | 60 | 72 | 0 |
| 4 | 9 | (5,2,1,1) | 344 | 88 | 40 | 48 | 0 |
| 4 | 9 | (4,3,1,1) | 344 | 48 | 20 | 28 | 0 |
| 4 | 9 | (4,2,2,1) | 344 | 88 | 40 | 48 | 0 |
| 4 | 9 | (3,3,2,1) | 344 | 52 | 28 | 24 | 0 |
| 4 | 9 | (3,2,2,2) | 344 | 132 | 60 | 72 | 0 |
| 4 | 10 | (7,1,1,1) | 489 | 156 | 60 | 96 | 0 |
| 4 | 10 | (6,2,1,1) | 489 | 120 | 44 | 76 | 12 |
| 4 | 10 | (5,3,1,1) | 489 | 42 | 14 | 28 | 0 |
| 4 | 10 | (5,2,2,1) | 489 | 62 | 26 | 36 | 0 |
| 4 | 10 | (4,4,1,1) | 489 | 152 | 72 | 80 | 16 |
| 4 | 10 | (4,3,2,1) | 489 | 30 | 10 | 20 | 0 |
| 4 | 10 | (3,3,3,1) | 489 | 156 | 60 | 96 | 0 |
| 4 | 10 | (3,3,2,2) | 489 | 152 | 72 | 80 | 16 |
| 4 | 11 | (8,1,1,1) | 670 | 180 | 60 | 120 | 0 |
| 4 | 11 | (7,2,1,1) | 670 | 120 | 40 | 80 | 0 |
| 4 | 11 | (6,3,1,1) | 670 | 84 | 32 | 52 | 0 |
| 4 | 11 | (6,2,2,1) | 670 | 84 | 32 | 52 | 0 |
| 4 | 11 | (5,4,1,1) | 670 | 0 | 0 | 0 | 0 |
| 4 | 11 | (5,3,2,1) | 670 | 0 | 0 | 0 | 0 |
| 4 | 11 | (5,2,2,2) | 670 | 180 | 60 | 120 | 0 |
| 4 | 11 | (4,4,2,1) | 670 | 84 | 32 | 52 | 0 |
| 4 | 11 | (4,3,3,1) | 670 | 0 | 0 | 0 | 0 |
| 4 | 11 | (4,3,2,2) | 670 | 120 | 40 | 80 | 0 |
| 4 | 11 | (3,3,3,2) | 670 | 180 | 60 | 120 | 0 |
| 4 | 12 | (9,1,1,1) | 891 | 210 | 42 | 168 | 0 |
| 4 | 12 | (8,2,1,1) | 891 | 144 | 36 | 108 | 34 |
| 4 | 12 | (7,3,1,1) | 891 | 52 | 4 | 48 | 0 |
| 4 | 12 | (7,2,2,1) | 891 | 62 | 30 | 32 | 0 |
| 4 | 12 | (6,4,1,1) | 891 | 74 | 30 | 44 | 64 |
| 4 | 12 | (6,3,2,1) | 891 | 21 | 13 | 8 | 0 |
| 4 | 12 | (5,5,1,1) | 891 | 188 | 108 | 80 | 0 |
| 4 | 12 | (5,4,2,1) | 891 | 32 | 8 | 24 | 0 |
| 4 | 12 | (5,3,3,1) | 891 | 38 | 22 | 16 | 0 |
| 4 | 12 | (5,3,2,2) | 891 | 46 | 18 | 28 | 0 |
| 4 | 12 | (4,4,3,1) | 891 | 54 | 26 | 28 | 0 |
| 4 | 12 | (4,3,3,2) | 891 | 78 | 30 | 48 | 52 |
| 6 | 6 | (1,1,1,1,1,1) | 1751 | 1170 | 810 | 360 | 0 |
| 6 | 7 | (2,1,1,1,1,1) | 4332 | 2100 | 1140 | 960 | 0 |
| 6 | 8 | (3,1,1,1,1,1) | 9331 | 3360 | 1380 | 1980 | 0 |
| 6 | 8 | (2,2,1,1,1,1) | 9331 | 3168 | 1236 | 1932 | 66 |
| 6 | 9 | (4,1,1,1,1,1) | 18152 | 5040 | 1920 | 3120 | 0 |
| 6 | 9 | (3,2,1,1,1,1) | 18152 | 3312 | 768 | 2544 | 0 |
| 6 | 9 | (2,2,2,1,1,1) | 18152 | 4608 | 1548 | 3060 | 0 |
| 6 | 10 | (5,1,1,1,1,1) | 32661 | 5730 | 1590 | 4140 | 0 |
| 6 | 10 | (4,2,1,1,1,1) | 32661 | 5556 | 1260 | 4296 | 336 |
| 6 | 10 | (3,3,1,1,1,1) | 32661 | 6000 | 1488 | 4512 | 0 |
| 6 | 10 | (3,2,2,1,1,1) | 32661 | 3648 | 780 | 2868 | 0 |
| 6 | 10 | (2,2,2,2,1,1) | 32661 | 6936 | 1872 | 5064 | 1440 |

## Reading the table for fourfolds

- (d, W) = (6, 1^6): solved by families I, II, C (verification/CYCLE-SPAN.md).
- (7, 2 1^5) is the natural next target. The Fermat septic fourfold has prime degree, so the Hodge conjecture is known at t = 0 (Shioda, Ran). The pencil has 2100 persistent classes: 1140 pair-decomposable and 960 others, with no unresolved blocks. The task is to find flat complete-intersection families on the pencil whose Fermat torus-orbit support covers all 2100.
- Rows with unresolved > 0 first need a finer monodromy argument.
