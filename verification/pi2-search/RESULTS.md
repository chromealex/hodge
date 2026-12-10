# New Ramanujan-type series for 1/π² from Calabi–Yau operators (2026-12-10)

Status: numerical discovery. Every formula below has been checked to 60–93 digits and against p-adic
supercongruences. **None is proved.** Novelty has been checked against the literature listed in §5;
this is not an exhaustive search.

## 1. Method (new for this project)

A Ramanujan–Guillera identity
  Σ_{n≥0} b_n (a + b n + c n²) z0ⁿ = r/π²    (r ∈ Q or Q√D)
comes, in every known case, with the Zudilin supercongruence
  Σ_{n<p} b_n (a + b n + c n²) z0ⁿ ≡ a·χ(p)·p²  (mod p³).
In particular the truncated sums S_k(p) = Σ_{n<p} n^k b_n z0ⁿ satisfy a·S0 + b·S1 + c·S2 ≡ 0 (mod p²) for one
fixed integer vector (a,b,c) and every good prime p. For each candidate z0 we intersect these congruence
lattices over 8 primes (29…59) and run 3-dimensional LLL. A Guillera point shows up as an abnormally short
vector: score = log|v| / log(N^{1/3}) < 0.6. A random point gives a score of about 1.
* No high precision is needed, and divergent or boundary points are also detected.
* The 1/π³ version uses mod p³, a degree-3 polynomial and 4-dimensional LLL (`sclatg.c -DDEG=3 -DEXP=3`).
* Calibration (blind, `calib.py`, `sc3.py`): all of these are recovered: Guillera (1/2)⁵ at −1/4 and −1/2¹⁰,
  A*α (Sun), A*θ, the sextic at −1/80³, and G7 √7. Gourevitch's 1/π³ series is recovered among 2.2·10⁶ candidates.
  Control points give a score of about 1.

## 2. Search space

* All 615 fourth-order operators of the Calabi–Yau operator database (CYDB v3, cydb.mathematik.uni-mainz.de,
  JSON export in `cydb_ops.json`). a_n is the holomorphic period, rescaled to integers where needed.
* 1/π²: b_n = C(2n,n)·a_n. This is the "(1/2)-twist", the same shape as all 14 hypergeometric Guillera families
  and as the Almkvist–Guillera A*α type. It gives 5th-order orthogonal operators.
* 1/π³: b_n = C(2n,n)³·a_n.
* z0 = ±u/v with u a 13-smooth number ≤ 1000, v a 13-smooth number ≤ 10¹² (10¹¹ for 1/π³), and r·10⁻⁶ ≤ |z0| ≤ r,
  where r is the radius of convergence. This is about 1.4–2.2·10⁶ points per operator, 10⁹ tests in total.
  Run on Mac Studio (20 cores) and in the cloud.

## 3. Results

### 3.1 1/π² — hypergeometric and known (recovered blind)
1.3 (−1/2¹², −1/2²⁰), 1.5, 1.6, 1.7, 1.8 (−1/2¹⁸, 1/10⁶, −1/(2¹⁸3⁶5³)), 1.11, 1.12; 2.52 = A*α at −1/2⁸ (Sun).
Boundary artefacts (z0 = singular point, linear relation): the hat-operators 2.40, 2.41, 2.46, 2.47, 2.50, 2.51.

### 3.2 1/π² — found by the scan. **Correction (reviewer, main 5ae0cca): #1–#10 are KNOWN.**
They are in Almkvist–Guillera, "Ramanujan–Sato-like series", arXiv:1201.5233 (Springer 2013), Table 2. Their 5th-order
operators #189, #355 and #356 are exactly C(2n,n)⋆#28, C(2n,n)⋆#182 and C(2n,n)⋆#205.
Only #11 (CYDB 7.18, √3) is not found there. The scan also missed some AG entries (#189 rows 4–5 and #355 at
z0/z_c = −1/324), so the completeness claim of the method (PI2-5) needs qualifying.

The sequences are defined by the CYDB operators θ⁴ − x·P1(θ) + x²·P2(θ), that is
n⁴ a_n = P1(n−1) a_{n−1} − P2(n−2) a_{n−2}, with a_0 = 1:

| op (AESZ) | P1(θ) | P2(θ) | a_n |
|---|---|---|---|
| 2.62 (#28, X(1⁶) ⊂ G(3,6), H³=42) | 65θ⁴+130θ³+105θ²+40θ+6 | 4(4θ+3)(θ+1)²(4θ+5) | 1, 6, 126, 3948, 149310, … |
| 2.64 (#182) | 43θ⁴+86θ³+77θ²+34θ+6 | 12(θ+1)²(6θ+5)(6θ+7) | 1, 6, 66, 924, 14850, … |
| 2.69 (#205) | 59θ⁴+118θ³+105θ²+46θ+8 | 96(θ+1)²(3θ+2)(3θ+4) | 1, 8, 120, 2240, 46840, … |

With b_n = C(2n,n) a_n:

| # | op | z0 | polynomial | value | digits | supercongruence mod p³ |
|---|---|---|---|---|---|---|
| 1 | #28 | 1/324 | 85n²+41n+6 | 1701/(8π²) | 93 | ≡ 6p², p<300 |
| 2 | #28 | −1/1296 | 12610n²+5750n+843 | 6804/π² | 93 | ≡ 843p² |
| 3 | #28 | 1/2304 | 1840n²+710n+87 | 1008/π² | 93 | ≡ 87p² |
| 4 | #182 | 1/144 | 30n²+12n+1 | 132/π² | 93 | ≡ p² |
| 5 | #182 | −1/192 | 20n²+14n+3 | 44/(3π²) | 93 | ≡ 3p² |
| 6 | #182 | 1/784 | 390n²+164n+21 | 308/π² | 93 | ≡ 21p² |
| 7 | #182 | 1/11664 | 93090n²+29860n+3119 | 32076/π² | 93 | ≡ 3119p² |
| 8 | #205 | 1/256 | 74n²+27n+2 | 160/π² | 93 | ≡ 2p² |
| 9 | #205 | −1/2048 | 2618n²+1113n+158 | 1280/π² | 93 | ≡ 158p² |
| 10 | #205 | 1/6400 | 2002n²+679n+74 | 800/π² | 93 | ≡ 74p² |
| 11 | CYDB 7.18 | −1/3072 | 16n²−1 | 12√3/π² | 93 | only ≡ 0 mod p² |

Example: Σ_{n≥0} C(2n,n)·a_n^{(#205)}·(74n²+27n+2)/256ⁿ = 160/π².

* For #1–#10 the supercongruence Σ_{n<p} ≡ a·p² (mod p³) holds for every prime 5 ≤ p < 300 not dividing z0,
  with trivial character. This matches the rational value (no √D).
* Not "squares of 1/π formulas": for C(2n,n)⋆(#28, #182, #205), 2B0B2 − B1² ≠ 0, where B0, B1, B2 are the
  Frobenius coefficients of b(ε). So K ≠ 1 and the operator is not Sym⁴ of a second-order operator.
  These are genuine Calabi–Yau-type identities (`symtest.py`).
* They are not translations of the hypergeometric 5F4 families either. The exponents of C(2n,n)⋆#28 at ∞ are
  {1/2, 3/4, 1, 5/4, 3/2}. They do not have the form {1/2} ∪ S, or twice such a set, for any Guillera family
  (`guessop.py`). Recurrence of b_n for #28:
  n⁵ b_n = 2(2n−1)(65n⁴−130n³+105n²−40n+6) b_{n−1} − 16(n−1)(2n−3)(2n−1)(4n−5)(4n−3) b_{n−2}.
* Unit-root test (`unitroot.py`): Σ_{n<p} b_n z0ⁿ mod p does not vanish on a quadratic set of primes,
  so there is no CM pattern.

### 3.3 1/π³
C(2n,n)³·a_n over 613 operators: only Gourevitch, Σ C(2n,n)⁷(168n³+76n²+14n+1)/2²⁰ⁿ = 32/π³.
Negative result within the search space of §2.

## 4. Arithmetic interpretation (conjectural)
At a Guillera point the weight-4 rank-5 motive V of the 5th-order operator splits as Q(−2) ⊕ V′, and the
1/π² series is the period of the rational (2,2)-class. A trivial supercongruence character (D=1) means the class
is defined over Q with trivial Galois action. V′ has Hodge numbers (1,1,0,1,1). By analogy with BKSZ at
X_{2,2,2,2}, z=−1, the natural guess is V′ ≅ f₃ ⊗ f₂ (a weight-3 form tensored with a weight-2 form). Not checked.

## 5. Literature checked
Almkvist–Guillera 1009.5202 (Hadamard types A*α…D*θ, hat-transformations, #77; no 3-term Zagier-type
operators #28/#182/#205), Zudilin math/0509465 and 0712.1332, Cohen–Guillera 2101.12592, 2603.29973
(conjectures 5.13–5.27), 2604.03327, Sun 1102.5649 (partial machine search: no match for these denominators
and values), Guillera's publication list 2020–2026. Still to check: the complete Sun list, Chan–Zudilin and
Cooper (level-n sequences), Almkvist's "CY, Ramanujan, Guillera" survey papers, and Wei et al. 2023–2026.

## 6. Files
`sclat.c`/`sclatg.c` (scanner), `drive.py`/`mkinputs*.py` (inputs), `runall*.sh`, `verify2.py` (PSLQ, mpmath),
`supercong.py`, `symtest.py`, `guessop.py`, `unitroot.py`, `verify100.txt` (93-digit check), `hits_deg2_mac.txt`.

## 7. Candidate #11 (CYDB 7.18) — follow-up (19:40 UTC)
* Coordinate-invariant check (`yukinv.py`): Y(q) = θ_t²(y2/y0) = 1 + c1 q + …, with invariants (c2/c1², c3/c1³).
  For C(2n,n)⋆7.18: c1 = 32, invariants (−82201/32, −38781797/64). This matches none of the other 614
  C(2n,n)⋆CYDB operators, including all 14 hypergeometric Guillera families. So the formula is not a
  translation, by a change of the base coordinate, of any series in this set. It is not of Sym⁴ type (c1 ≠ 0).
* Hint at structure: Sun 1102.5649 (2.22), conjectural: Σ (14k+3) C(2k,k) S_k^{(2)}(64)/(−3072)^k = 6/π, at the same z0 = −1/3072.
  Our b_n is not the Cauchy square of u_k = C(2k,k)S_k^{(2)}(64). The link is unexplained.
* AG 1201.5233 entries missed by the scan: the lattice test at #355, z0 = −1/(108·324), gives no relation
  (score 0.998). Either that table row was garbled in our reading of the source, or the series there has another
  form. Unresolved.

## 8. Quadratic fields (2026-12-10, quad/)
Systematic search for z0 in Q(sqrt d), d<=40, z0 = +-(S-unit)*eps^-k*(1|sqrt d), k<=30,
in 14 hypergeometric families + #28, #182, #205, A*alpha, 7.18 (~5M tests each, 6-dim
supercongruence LLL). Only hit: Guillera's known sqrt5 point. Negative within this shape.
Literature: AG 1201.5233 says it is the only known non-rational z0. See quad/README.md.
