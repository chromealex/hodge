# PROOFS / claims for review — thread "Найти новые формулы Рамануджана для 1/π²"

Nothing here is a proof of a series identity. These are the claims the reviewer should check independently.

## PI2-1 (numerical). Eleven 1/π² series — #1–#10 KNOWN (Almkvist–Guillera 1201.5233 Table 2), only #11 candidate-new
See RESULTS.md §3.2 (formulas #1–#11). Claim: each identity holds to ≥ 60 digits (#1–#10 to 93 digits,
`verify100.txt`). Reproduce with mpmath: a_n from the recurrence in RESULTS.md, b_n = C(2n,n)a_n.

## PI2-2 (numerical). Zudilin supercongruence
For #1–#10: Σ_{n<p} b_n(a+bn+cn²)z0ⁿ ≡ a p² (mod p³) for all primes 5 ≤ p < 300 with p ∤ den(z0)
(`supercong.py`). For #11 only ≡ 0 (mod p²); the quotient by p² is not ±a.

## PI2-3 (exact, finite check). Not of Sym⁴ type
For L5 = C(2n,n)⋆L(#28), L(#182), L(#205) the Frobenius coefficients satisfy 2B0B2 − B1² ≠ 0
(coefficient of z¹ = 60, 20, 28 respectively; `symtest.py`). Hence the normalized Yukawa coupling is not ≡ 1
and L5 is not the symmetric 4th power of a 2nd-order operator. The identities therefore do not come from
squaring Ramanujan's 1/π series (Zudilin's "second wind" mechanism).

## PI2-4 (exact). Not a hypergeometric pull-back at ∞
The recurrence of b_n for #28 (`guessop.py`, exact nullspace) gives exponents {1/2, 3/4, 1, 5/4, 3/2} at
z = ∞. For no Guillera family is this {1/2} ∪ S or 2·({1/2} ∪ S) mod Z. Caveat: this excludes only pull-backs that
send ∞ to ∞. The full "not a translation" statement is open.

## PI2-5 (method). Supercongruence-lattice scanner
Claim: the lattice test of RESULTS.md §1 recovers all known Guillera points that lie in the search space
(calibration in `calib.py`, `sc3.py`). The negative 1/π³ result (only Gourevitch) is relative to that space.
