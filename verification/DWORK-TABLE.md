# Persistent Hodge census for generalized Dwork pencils

Produced by `dwork_census.py` (regenerate: `python3 dwork_census.py d w1 ... wn`).

X_t : sum x_i^d - d t x^W = 0 in P^(n-1), with n = 4 (surfaces) and n = 6 (fourfolds). Columns:

- mid = dim of the primitive middle (k,k) part at the Fermat point;
- persistent = classes that are Hodge on the very general fiber (pure blocks, irreducibility by Katz);
- pair-dec. = how many of those are Fermat characters that split into pairs summing to d (linear-cycle type, the analogue of types A, B, D);
- other = persistent minus pair-dec. (the analogue of type C, which needs new cycle constructions);
- not rational = characters in pure blocks that have a non-pure Galois conjugate (u*a, u in (Z/d)^*). They cannot lie in a rational persistent subspace. This only matters for d not in {2,3,4,6}, where (Z/d)^* has more than 2 elements; an earlier version of this table wrongly counted them as persistent;
- unresolved = middle-type classes in blocks where the irreducibility test fails (Kummer-induced or overlapping lists). They are not counted as persistent and need a separate argument.

For surfaces (n = 4) the Lefschetz (1,1) theorem already gives the Hodge conjecture. There, persistent + 1 is the Picard rank of the very general fiber. Regression check: the quartic K3 gives 18 + 1 = 19, as is known. Sextic fourfold: 1170, of which 810 pair-decomposable and 360 type C, which matches the repository.

| n | d | W | mid | persistent | pair-dec. | other | not rational | unresolved |
|---|---|---|---|---|---|---|---|---|
| 4 | 4 | (1,1,1,1) | 19 | 18 | 18 | 0 | 0 | 0 |
| 4 | 5 | (2,1,1,1) | 44 | 24 | 24 | 0 | 12 | 0 |
| 4 | 6 | (3,1,1,1) | 85 | 54 | 36 | 18 | 0 | 0 |
| 4 | 6 | (2,2,1,1) | 85 | 54 | 34 | 20 | 0 | 0 |
| 4 | 7 | (4,1,1,1) | 146 | 36 | 36 | 0 | 48 | 0 |
| 4 | 7 | (3,2,1,1) | 146 | 0 | 0 | 0 | 56 | 0 |
| 4 | 7 | (2,2,2,1) | 146 | 36 | 36 | 0 | 48 | 0 |
| 4 | 8 | (5,1,1,1) | 231 | 78 | 54 | 24 | 30 | 0 |
| 4 | 8 | (4,2,1,1) | 231 | 23 | 15 | 8 | 40 | 20 |
| 4 | 8 | (3,3,1,1) | 231 | 60 | 44 | 16 | 40 | 0 |
| 4 | 8 | (3,2,2,1) | 231 | 26 | 18 | 8 | 32 | 0 |
| 4 | 9 | (6,1,1,1) | 344 | 12 | 0 | 12 | 120 | 0 |
| 4 | 9 | (5,2,1,1) | 344 | 12 | 12 | 0 | 76 | 0 |
| 4 | 9 | (4,3,1,1) | 344 | 16 | 4 | 12 | 32 | 0 |
| 4 | 9 | (4,2,2,1) | 344 | 12 | 12 | 0 | 76 | 0 |
| 4 | 9 | (3,3,2,1) | 344 | 16 | 16 | 0 | 36 | 0 |
| 4 | 9 | (3,2,2,2) | 344 | 12 | 0 | 12 | 120 | 0 |
| 4 | 10 | (7,1,1,1) | 489 | 0 | 0 | 0 | 156 | 0 |
| 4 | 10 | (6,2,1,1) | 489 | 32 | 8 | 24 | 76 | 24 |
| 4 | 10 | (5,3,1,1) | 489 | 20 | 4 | 16 | 22 | 0 |
| 4 | 10 | (5,2,2,1) | 489 | 20 | 4 | 16 | 42 | 0 |
| 4 | 10 | (4,4,1,1) | 489 | 48 | 32 | 16 | 80 | 40 |
| 4 | 10 | (4,3,2,1) | 489 | 0 | 0 | 0 | 30 | 0 |
| 4 | 10 | (3,3,3,1) | 489 | 0 | 0 | 0 | 156 | 0 |
| 4 | 10 | (3,3,2,2) | 489 | 48 | 32 | 16 | 80 | 40 |
| 4 | 11 | (8,1,1,1) | 670 | 0 | 0 | 0 | 180 | 0 |
| 4 | 11 | (7,2,1,1) | 670 | 0 | 0 | 0 | 120 | 0 |
| 4 | 11 | (6,3,1,1) | 670 | 0 | 0 | 0 | 84 | 0 |
| 4 | 11 | (6,2,2,1) | 670 | 0 | 0 | 0 | 84 | 0 |
| 4 | 11 | (5,4,1,1) | 670 | 0 | 0 | 0 | 0 | 0 |
| 4 | 11 | (5,3,2,1) | 670 | 0 | 0 | 0 | 0 | 0 |
| 4 | 11 | (5,2,2,2) | 670 | 0 | 0 | 0 | 180 | 0 |
| 4 | 11 | (4,4,2,1) | 670 | 0 | 0 | 0 | 84 | 0 |
| 4 | 11 | (4,3,3,1) | 670 | 0 | 0 | 0 | 0 | 0 |
| 4 | 11 | (4,3,2,2) | 670 | 0 | 0 | 0 | 120 | 0 |
| 4 | 11 | (3,3,3,2) | 670 | 0 | 0 | 0 | 180 | 0 |
| 4 | 12 | (9,1,1,1) | 891 | 60 | 12 | 48 | 150 | 0 |
| 4 | 12 | (8,2,1,1) | 891 | 44 | 12 | 32 | 80 | 54 |
| 4 | 12 | (7,3,1,1) | 891 | 28 | 4 | 24 | 24 | 0 |
| 4 | 12 | (7,2,2,1) | 891 | 62 | 30 | 32 | 0 | 0 |
| 4 | 12 | (6,4,1,1) | 891 | 42 | 22 | 20 | 32 | 64 |
| 4 | 12 | (6,3,2,1) | 891 | 21 | 13 | 8 | 0 | 0 |
| 4 | 12 | (5,5,1,1) | 891 | 116 | 68 | 48 | 72 | 0 |
| 4 | 12 | (5,4,2,1) | 891 | 20 | 6 | 14 | 12 | 0 |
| 4 | 12 | (5,3,3,1) | 891 | 38 | 22 | 16 | 0 | 0 |
| 4 | 12 | (5,3,2,2) | 891 | 22 | 10 | 12 | 24 | 0 |
| 4 | 12 | (4,4,3,1) | 891 | 34 | 22 | 12 | 20 | 0 |
| 4 | 12 | (4,3,3,2) | 891 | 62 | 26 | 36 | 16 | 52 |
| 6 | 6 | (1,1,1,1,1,1) | 1751 | 1170 | 810 | 360 | 0 | 0 |
| 6 | 7 | (2,1,1,1,1,1) | 4332 | 720 | 720 | 0 | 1380 | 0 |
| 6 | 8 | (3,1,1,1,1,1) | 9331 | 1800 | 1080 | 720 | 1560 | 0 |
| 6 | 8 | (2,2,1,1,1,1) | 9331 | 1176 | 588 | 588 | 1956 | 102 |
| 6 | 9 | (4,1,1,1,1,1) | 18152 | 960 | 720 | 240 | 4080 | 0 |
| 6 | 9 | (3,2,1,1,1,1) | 18152 | 456 | 0 | 456 | 2856 | 0 |
| 6 | 9 | (2,2,2,1,1,1) | 18152 | 72 | 72 | 0 | 4536 | 0 |
| 6 | 10 | (5,1,1,1,1,1) | 32661 | 1200 | 480 | 720 | 4530 | 0 |
| 6 | 10 | (4,2,1,1,1,1) | 32661 | 984 | 96 | 888 | 4092 | 816 |
| 6 | 10 | (3,3,1,1,1,1) | 32661 | 768 | 384 | 384 | 5232 | 0 |
| 6 | 10 | (3,2,2,1,1,1) | 32661 | 504 | 120 | 384 | 3144 | 0 |
| 6 | 10 | (2,2,2,2,1,1) | 32661 | 2040 | 696 | 1344 | 3888 | 2448 |

## Reading the table for fourfolds

- (6; 1^6): solved by families I, II, C (verification/CYCLE-SPAN.md).
- (7; 2,1^5): 720 persistent rational classes, **all pair-decomposable**, none unresolved. This is the closest analogue of the sextic types A, B, D, and the first target for cycle_engine.py.
- (9; 2,2,2,1,1,1): only 72 persistent classes, all pair-decomposable. A small target.
- (9; 3,2,1,1,1,1): 456 persistent classes, none pair-decomposable. These need type-C-like constructions.
- Rows with unresolved > 0 first need a finer monodromy argument.
