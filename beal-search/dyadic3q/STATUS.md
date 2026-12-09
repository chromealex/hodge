# A^3+B^q=2^r for q=11,13 — status 2026-12-09 (unreviewed)

Pipeline (generic in q): sieve3q2.py (exact tests mod 9 and q^2) + sieve3q.py (prime sieve), desc37.py ((1-zeta3)-descent,
local conditions at 3, 2, q), logsn.py (2-adic logs in the disc at infinity, generic n). Validated on q=5,7 (reproduces AR44/AR45/D37).

- q=11: h(Q(2^(1/11)))=1 (bnfcertify), unit rank 5. Sieve over 2673 labels: only s=1 survives (label of (1,1)), i.e. r=33k+1,
  point on C_11: x^3+y^11=2 (genus 10) with v_2(y^7/x^2)=k>=1. (sieve11.txt)
  3-descent over Q(zeta3,2^(1/11)) (deg 22, Cl trivial under GRH, not yet certified): local image at 3 full (12 = 2+10),
  conditions at 2 and 11 trivial images. Selmer bound 4 => rank J(C_11)(Q) <= 4 (GRH for class group). (run11b.txt)
  Known classes: P=(1,1)-O and quartic divisor from (y^3+y^2-y+2)^3+y^11-2 = (y^4-y^3+3y^2-2y+1)(deg 7); independent 2-adic logs.
  MISSING: two more independent classes (or a sharper rank bound) for Chabauty.
- q=13: h(Q(2^(1/13)))=1 (certify), unit rank 6. Sieve: only s=1 survives, r=39k+1, curve x^3+y^13=2 (genus 12).
  3-descent: local image at 3 found 14 of expected 16 (incomplete; bound not yet valid). No extra divisor found yet.
- Bug fixed: residue characters must use a fixed generator per prime (idealstar regenerated per call gave inconsistent logs).
