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
