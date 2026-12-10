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

## 2026-12-10 (later): Step 2 done numerically -- condition 2 holds on all sampled Q3-points (stoll2/)
- Disc coordinate: C(K_v) (K_v=Q3(zeta3)) and C(Q3) lie in ONE residue disc of the stable model (the one containing inf, P0, D,
  and the z=0 points y^11=2). Parameter T=(z-a)/y^4, a=-2^(1/3) (a = 1-c, c Eisenstein). w=1/y solves w = T^3 + 3aT^2 w^4 + 3a^2 T w^8
  (Newton); omega_{i,j} = y^i dy/z^j (j=1: i<=2; j=2: i<=6) become power series in T with coefficients in Z[a]; observed
  v(c_n) >= (n+1)/22 + 0.13 (disc radius 3^(1/22), matches MCLF genus-10 component at v(y)=3/22). tser.py, logs11.py.
- Checks: log(W - inf) = 0 to 3^-34 for the 3-torsion points W=(theta,0) (all 11 at once, algebra Q[a][theta]/(theta^11-2));
  log(P0-inf), log(D-4inf) in Q3^10 (a-components vanish to 3^-34); log(zeta P) = zeta^-j log P (chk_tors.py, kvlogs.py).
- C(Q3) = {z in Z3, z = 0,2 mod 3} u {z = r^-11, r in 3Z3} u {inf} (y = (z^3+2)^(1/11) unique); no Q3/K_v-points with v(y)>0.
- Lambda = log J(K_v) (twisted so zeta acts linearly): O-span of logs of 89 explicit elements (K_v-points, near-inf points,
  traces of points over deg 2/3 extensions: extpts.py, extinf.py). Their delta-images span an 11-dim subspace My of the 12-dim
  local image; My contains im(sigma) (4-dim) and pi(Gamma). Missing direction irrelevant: im sigma in My.
- rho: J(K_v)/phi -> Lambda/phi Lambda (F3^10) computed on My, consistent on all generators; rank 10, ker rho|My 1-dim,
  ker rho ∩ im sigma = 0.
- cond2.py: for each Q3-point x: class delta(x) either outside im sigma (all z = 0 mod 3) or in pi(Gamma); then iterate
  phi-division of log(i(x)+gamma) in Lambda, choosing gamma in <P0,D> at each level. Result: every sampled x != P0 ends at a
  level m with class outside rho(im sigma) => q(i(x)+Gamma) ∩ im sigma ⊆ pi(Gamma). Levels: z=-1+3^k u and r with v(r)=k end at
  level 2k-1 (Lemma 3.7 pattern); generic points at level 1, 3 or 5. 61 ok, 26 excluded, P0 itself deep (as it must).
- => Stoll Thm 2.1 (phi = 1-zeta3, Remark 2.2) gives i(C(Q)) ⊆ saturation of Gamma, hence (complex conjugation) in Q-span of
  P0, D; then chab11.py (2-adic Chabauty, reviewer-checked) closes q=11 WITHOUT rank assumption -- pending rigor:
  TODO R1: prove the disc statement / convergence of T-series on the whole disc (or use explicit coefficient bounds);
  TODO R2: local constancy radii (Cor 3.2 / Lemma 3.7 for phi) to pass from samples to all of C(Q3), incl. neighbourhoods
           of inf and P0 (linear term of log at inf/P0 decides level-(2k-1) class);
  TODO R3: exactness of Lambda (index 3^8..3^9 vs precision 3^37) and of rho.

## 2026-12-10 evening: R1-R3 closed, see stoll2/STOLL-RIGOR.md
- The "Step 2 done numerically" lattice was incomplete (index 3; rho nonzero on J(K_v)[phi]). Fixed with a 12th generator over K_v(2^(1/3)).
- Condition 2 now proved for all of C(Q3) (regions z in 3Z3, z in -1+3Z3, near infinity; no sampling needed).
- Only remaining dependency: Cl(L), L = Q(zeta3, 2^(1/11)) (degree 22), currently under GRH; bnfcertify on the Mac.
