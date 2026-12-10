# Quadratic-field search for Ramanujan-type 1/pi^2 series

Goal: find z0 in Q(sqrt d) with sum b_n (a+bn+cn^2) z0^n = r/pi^2, a,b,c in Q(sqrt d).

Literature (2026-12-10): Almkvist-Guillera 1201.5233 call Guillera's
z0 = ((5 sqrt5 - 11)/8)^3 (b_n = C(2n,n)^4 C(3n,n)) "the only known series with a
non-rational z0". DPVZ, GGKP 2612.08930, Zudilin notes, 2602.04128: rational points only.
No systematic quadratic search found.

Method: Zudilin supercongruence sum_{n<p} b_n(a+bn+cn^2) z0^n == 0 mod p^2 at split p,
sqrt d mod p^2 by Hensel; unknowns (a,b,c) in K^3 -> 6 integers; CRT over split p >= 29
with prod p^2 < 1e36; 6-dim LLL (fpylll). Score < 0.62 = hit.

Candidate shape: z0 = +-(num/den) * eps^-k * (1 or sqrt d), eps fundamental unit,
d <= 40 squarefree, k <= 30, num {2,3,5,7}-smooth <= 30, den smooth up to 1e9 with
num/den within 1e5 of the unit part.

Files: qsc.py (Python reference), calib_q.py (recovers Guillera sqrt5 point:
(-12,3,-81,9,-180,-20)), qlat.c (C scanner, EMIT mode), qlll.py (batch LLL),
qdrive.py (inputs), qbatch.py (runner, results qout/{op}_{d}.hits), qverify.py
(high-precision check).

Families scanned: hypergeometric 1.1-1.14 (C(2n,n) * CY3 HGM), CYDB #28 (2.62),
#182 (2.64), #205 (2.69), A*alpha (2.52), 7.18. About 5M tests per family.

Result: the only hit is Guillera's known sqrt5 point (1.5, d=5, k=15, factor 1/64).
Negative result within this shape. Limitation: points like the hat-operator
-1/[320(131+61 sqrt5)] need primes outside {2,3,5,7} in num/den (19 here).
