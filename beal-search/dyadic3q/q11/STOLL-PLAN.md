# q=11 via Stoll, "Chabauty without the Mordell-Weil group" (arXiv 1506.04286), Thm 2.1 + Remark 2.2 (isogeny phi=1-zeta3)

Goal: every P in C(Q), C: x^3+y^11=2, satisfies i(P) in saturation of Gamma=<P0=(1,1), D> (D = quartic divisor).
Then the 2-adic Chabauty of chab11.py (reviewer-checked) closes the disc at infinity and the disc of P0 => A^3+B^11=2^r has no solutions.

Setting: K=Q(zeta3), v | 3, sigma: Sel^phi(J/K) -> J(K_v)/phi J(K_v) (dim 12), Sel dim 4 (local image at 3 full 12/12, conditions at 2, 11).

Step 1 (done, stoll11.py, stoll11b.txt):
- Condition 1: ker sigma = 0 (rank of loc3 on Sel = 4 = dim Sel).
- pi(Gamma) (images of P0, D) is 2-dim and lies in im sigma.
- Q3-points y in a*3^k (|a|<=729, k in {0,3,-3,6}): every class delta_v(x) is either outside im sigma (disc has no rational point)
  or inside pi(Gamma). No class in im sigma minus pi(Gamma).
  TODO: rigorous local constancy radius of delta_v on y-discs, full residue coverage incl. infinity.

Step 2 (open, main work): condition 2 for discs with class in pi(Gamma): need the classes q(i(x)-gamma0) of phi-division points in J(K_v).
  Options: (a) 3-adic logs of P0, D (Coleman integration at bad reduction / after potentially good reduction), then work in the formal
  group where phi-division = division of logs by (1-zeta); (b) Jacobian arithmetic on the C_{3,11} curve (ideal arithmetic in Q[y,z]/(z^3-f))
  to move N*(class) into the formal group and use tiny integrals; (c) local second descent (phi^2-Kummer map) at v.

## 2026-12-10 progress
- Stoll's proof of Thm 2.1 is group-theoretic; any set of places can be used (sigma and q at those places).
- Condition 1 at good primes: localisation of Sel (dim 4) is already injective at {7,13,31,37} (stoll11c.txt).
- #J~(F_l) via Jacobi sums (sieve/jac.c + jorder2.py, validated: l=331 agrees with direct formula).
- OBSTRUCTION for good places: for every good l checked (scan3.py, l<4000 with l^f<2e5, plus 7,31,37) the 3-primary part of J~(F_l)
  equals J~[phi](F_l) (v3(#J) = #factors(x^11-2 mod l) - 1). Hence J~/phi = J~[phi] and phi-division classes are totally ambiguous:
  q-sets at good places are everything once E is in phi J. Good places give no information beyond the first (Selmer-set) step.
  => condition 2 must be checked at v | 3 (as in Stoll's setting), which needs 3-adic logs (formal group) of P0-inf and D-4inf.
- Stable reduction at 3 (MCLF): genus-0 (inseparable) component over |y|>=1 and genus-10 Artin-Schreier component over v(y)>=3/22,
  splitting field of degree 66. P0 and inf lie over the genus-0 part; the naive parameters T=y^7/z^2 and s=z/y^4 have radius 1 and
  do not reach P0 (|T|=|s|=1), so a better disc coordinate (from the semistable model) is needed for the tiny integral inf->P0.
