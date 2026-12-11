# Family A^3 + B^11 = D^s Z^3 (s = 1, 2): which curves T_(D,j) remain (2026-12-11)

Goal: extend the D=5 result (AR144–147: A^3+B^11=5^s Z^3 has no primitive nonzero solutions,
conditional on T_(5,4)(Q)={P} and its lemmas) to other cube-free cores D.
Status: **computational pre-filter, NOT reviewed.** Levels were found by sampling Tate's algorithm,
not by a written local proof (AR67-style proof still to be written for each D).

## Pipeline (this directory)
- `levels.py D` — conductor exponents of the Frey curve y^2=x^3-3dAZx+tau*d(dZ^3+A^3) at p | 6d
  over sampled p-adic classes (both signs tau), after level lowering mod 11. Levels used:
  D=5: 1350 (B even) / 10800 (B odd) [= AR67]; D=2: 1728 (d=2), 432 (d=4); D=3: 486 (B even) / 3888 (B odd).
- `sieve.py d N` — plain Frey trace sieve mod 11 over all newform orbits (PARI mfeigenbasis).
- `jsieve.py D s N 11 lmax` — joint sieve: trace of E_(a,z) mod l AND order-11 characters of
  alpha = Z X^s - A = ±eps^j beta^11 at every prime of E=Q(D^(1/3)) over l, exact (no scaling).
  Control: reproduces AR66's 67-sets for D=3,5.
- `padic11.py D s eps` — 11-adic filter L(alpha)=j L(eps) for 11∤B; reproduces AR66 §3 j-sets.
  (11|B forces j=0 by the AR66 §2 argument.)
- `tpoints.py D eps H [j-list]` — rational points of T_(D,j): Tr(eps^j (u+vX+wX^2)^11)=0, |u|,|v|,|w|<=H.

## Results (primes l <= 2500 in the joint sieve)
| D | h_E | eps | j allowed at 11 | joint sieve survivors | known points on T_(D,j) (H<=12/30) |
|---|---|---|---|---|---|
| 3 | 1 | X^2-2 | 0,1,3,4,6,9 | N=486: none (both s). N=3888: j=0 (2 CM forms), j=1 (2 forms) | j=1: z=X (from 2^3+1^11=9); j=0 monomials only |
| 2 | 1 | 1-X | all | d=2,N=1728: j=0,10 (CM), j=1,7,8 (rational, non-CM). d=4,N=432: j=0,10 (CM), j=8 | j=1: z=X^2 (1+1=2); j=7: (4,2,1); j=8: (2,1,2); j=10: (4,2,1) |
| 5 | 1 | 1-4X+2X^2 | 0,4,5,6,10 | N=1350: j=4 only (4 rational forms) [N=10800 running] | j=4: (10,5,4) = AR81 point P |

Observation: apart from CM forms at j=0/10, the surviving unit classes are exactly those j for which
T_(D,j) has a small rational point (norm-±3 elements like 2^3-5=3, 5^3-2*4^3=-3, and trivial
solutions 1+1=2, 8+1=9). So the modular sieve cannot go further; each such curve needs the
AR146-type classification T(Q) = {known points}.

## Consequence for D=3 (candidate, conditional)
j=0 is excluded by AR64 (needs AR63 Coleman certificate; both radical coefficients of alpha are nonzero).
So, given the level computations, every primitive nonzero solution of A^3+B^11=3^s Z^3 (s=1,2)
has B odd and gives a rational point on the single curve T_(3,1), which contains the point z=X
coming from 2^3+1^11=9. **Target theorem:** T_(3,1)(Q) = {[0:1:0]} would give: the only primitive
nonzero solutions of A^3+B^11=3Z^3 / =9Z^3 are ±(2,1,1) for 9 (none for 3).
This is the exact analogue of (D=5, j=4, P) and the next curve to port AR86–146 to.

D=2 needs four curves (j=1,7,8,10) plus the CM forms at j=0,10 — second priority.

## D=3 closed (candidate, 2026-12-11): D3-1 + D3-2 + D3-3
T_(3,1)(Q)={P} via the AR146 functional (f(c)=5); A^3+B^11=3Z^3 has no primitive nonzero solutions,
A^3+B^11=9Z^3 only ±(2,1,1). Retains AR64 and the D-independent structural lemmas (D3-3 §5). Not reviewed.
T31/verifyT.py is D-general (D=5 control reproduces AR144–146 exactly) — ready for the D=2 curves.
