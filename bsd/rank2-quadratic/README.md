# QK-001. Full BSD for 3899 explicit rank-2 curves over quadratic fields

**Status:** known/standard mechanism; the explicit census and the exact #Sha(E/K) values are new *data*, not a new method. Date: 2026-12-09.

## Statement

Let `(A, B, D)` be any of the 3899 rows of `pairs.txt`: `A`, `B` are Cremona isogeny classes of conductor < 5000, both of analytic rank 1, `D` a fundamental discriminant with `E_B ~ E_A^D` (quadratic twist, up to isogeny; 56 rows have `A = B`, the CM self-twists). Let `E = A1` (optimal curve) and `K = Q(sqrt D)` (2520 imaginary, 1379 real fields; 155 distinct `D`, `|D| <= 952`; 4113 distinct classes occur).

**Theorem.** For every row: `ord_{s=1} L(E/K,s) = rank E(K) = 2`, `Sha(E/K)` is finite, and the full BSD formula holds for `E/K`:

    L''(E/K,1)/2 = #Sha(E/K) * Omega_{E/K} * Reg(E/K) * prod_v c_v / #E(K)_tors^2

with `#Sha(E/K) = 1` in 3892 rows and `#Sha(E/K) = 4` in 7 rows:

| A | B | D | #Sha(E/Q) | #Sha(E^D/Q) | #Sha(E/K) |
|---|---|---|---|---|---|
| 800a | 3136t | -280 | 1 | 1 | 4 |
| 1440j | 4800a | -120 | 1 | 1 | 4 |
| 1600g | 2420e | -440 | 1 | 1 | 4 |
| 2420e | 2880ba | -264 | 1 | 1 | 4 |
| 2420e | 3600bh | -660 | 1 | 1 | 4 |
| 2880ba | 4900k | -840 | 1 | 1 | 4 |
| 4032bc | 4704v | -168 | 1 | 1 | 4 |

## Proof

1. `L(E/K,s) = L(E,s) L(E^D,s)` (Artin formalism). Both factors have a simple zero at `s=1` (Cremona's tables: root number -1 and `L'(1) != 0`, nonvanishing of `L'(1)` equivalently by Gross–Zagier from a non-torsion Heegner point, as used by Miller). So `ord L(E/K,1) = 2`.
2. Gross–Zagier + Kolyvagin: `rank E(Q) = rank E^D(Q) = 1`, `Sha(E/Q)`, `Sha(E^D/Q)` finite. `E(K) (x) Q = E(Q) (x) Q (+) E^D(Q) (x) Q`, so `rank E(K) = 2`.
3. `R = Res_{K/Q} E` is isogenous over Q to `E x E^D` (the map `(P,Q) -> P+Q` has kernel `E[2]`). Shapiro: `Sha(E/K) = Sha(R/Q)`; finiteness of Sha is isogeny invariant (Cassels–Tate/Milne), hence `Sha(E/K)` is finite.
4. BSD for `E/K` is equivalent to BSD for `R/Q` (Milne, *On the arithmetic of abelian varieties*, Invent. Math. 17 (1972), §1), which is equivalent to BSD for `E x E^D` (isogeny invariance of the full BSD formula: Cassels 1965 for elliptic curves, Tate/Milne for abelian varieties), i.e. to BSD for `E/Q` and `E^D/Q` (all terms are multiplicative in products; leading terms `L'(E)L'(E^D)`).
5. R. L. Miller, *Proving the BSD conjecture for specific elliptic curves of analytic rank zero and one*, LMS J. Comput. Math. 14 (2011), arXiv:1010.2431, Thm 1.2: BSD(E,p) holds for all p for every curve of analytic rank <= 1 and conductor < 5000, except 11 pairs in Table 9. All 11 exceptional classes (546f, 570l, 858k, 870i, 1050o, 1230k, 1938j, 1950y, 2370m, 2550be, 3270h) have rank 0, so none occurs here. Hence BSD holds for `E/Q` and `E^D/Q`, hence for `E/K`.
6. The values of `#Sha(E/K)`: computed by `census.py` from the proved formula: `L'(E)L'(E^D)` (Cremona `allbsd`), `Omega * prod c_v / tors^2` over K (PARI `ellbsd`, `ellglobalred`, `elltors` over K), and `Reg(E/K)` from an explicit basis of `E(K)/tors`: Cremona's generators of `E(Q)` and `E_B(Q)`, the second mapped into `E(K)` by an explicit Q-isomorphism `E_B -> E^D` and `E^D -> E` over K, then 2-saturated with `ellisdivisible` over K (odd primes cannot divide `[E(K) : E(Q)+E^D(Q)]`, since the index divides 2^k: `2R = (R+sigma R) + (R - sigma R)`). The ratio is an integer to `<= 1.3e-14` (precision of the 15-digit Cremona L-values) in every row, and is a square, as Cassels–Tate requires.

Cross-check (`lcheck.py`): for the 7 rows with `#Sha(E/K)=4` and 3 random rows, `L''(E/K,1)/2` computed directly by PARI `lfun` over K agrees with `L'(E)L'(E^D)` to 14–15 digits.

## Caveats
- Step 6 identifies an exact integer from a 15-digit numerical value; this is an identification, not an interval certificate. The theorem in steps 1–5 does not depend on it.
- Pairs were found by grouping rank-1 curves by j-invariant (all twists, any |D|) plus a direct twist search `|D| <= 400`; for j = 0, 1728 the j-grouping uses only one twisting parameter per pair, so a few CM pairs with |D|>400 could be missing (completeness of the list is not claimed for j = 0, 1728).
- 2-saturation over K uses PARI 2.19.1 (`ellisdivisible`, roots of the 2-division polynomial over K).

## Novelty (honest)
- The mechanism (factorisation of `L(E/K)` + Weil restriction + rank <= 1 BSD) is textbook; experts would call the theorem a corollary of Miller 2011. Searches on 2026-12-09 ("BSD rank 2 quadratic field Weil restriction", Miller, Banwait–Huang arXiv:2601.16044, Burungale–Flach arXiv:2206.09874, van Bommel arXiv:1805.05862) found no published *list* of rank-2 curves over number fields with full BSD; van Bommel 2018 cites no earlier full BSD verification over a number field other than Q, and his own example is an equivalence plus a numerical check, not a proof. So the explicit census is plausibly the largest stated list, but its mathematical content is low.
- `#Sha(E/K) = 4` with trivial Sha over Q is Kramer's 2-descent phenomenon (Kramer, *Arithmetic of elliptic curves upon quadratic extension*, TAMS 264 (1981)); the 7 examples are data.
- This route gives **nothing** for E34 (rank 2 over Q): over any K, `L(E34/K)` still contains `L(E34,s)` with its double zero, and `Sha(E34/Q)` injects into `Sha(E34/K)` up to 2-torsion. Finiteness of Sha for a curve whose rank 2 comes from a single L-factor remains open.

## Reproduce
Download Cremona's `allbsd/allbsd.00000-09999` and `allgens/allgens.00000-09999` from github.com/JohnCremona/ecdata into `DATA/`, `pip install cypari2`, then
`python3 pairs_by_j.py 5000 > p.txt` (plus `pairs_by_twist.py 5000`, union = `pairs.txt`), `python3 census.py pairs.txt 0 4000 > census.txt` (~40 s).
