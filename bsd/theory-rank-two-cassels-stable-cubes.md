# BSD — arbitrary Cassels-stable binary cubes and an explicit degree-32 governing field

Follow-up to theory-rank-two-binary-selmer-cubes.md at bbb0847a. The former construction preserved the finite pure 2-Selmer dimension but did not preserve rank. We now preserve the Cassels pairing on all vertices using Smith's governing-field theorem, and construct an explicit six-dimensional example for D=210. We do not preserve the full infinite Selmer corank, prove new complex rank equality, or establish BSD.

## 1. Common representatives, avoiding an identification by dimension alone

Let D be positive even squarefree, D=2 mod 8, with s_2=dim Sel_2(E_D)-2=2, where E_D:y^2=x^3-D^2*x. Assume rank E_D(Q)=2 and Sha(E_D)[2]=0 (as for the earlier exact-rank family). Use rational full 2-torsion and identify the twist modules E_{D d}[2] with E_D[2]. In classical Kummer coordinates (x,x-D,x+D) modulo squares, the product is one. Classes are unramified outside S containing 2, the primes of D and infinity. At T0=(0,0), TD=(D,0), the first two squareclasses are respectively (-1,-D), (D,2), using the limiting values at torsion. Their 2-adic valuation vectors mod 2 are (0,1), (1,1), so are independent. Thus each pure class has a unique representative with both coordinates of even 2-valuation, and these representatives form a two-dimensional vector space W supported on odd primes of D and the sign.

Choose the primes of the previous cube construction: 5 mod 8, mutual quadratic symbols +1 and symbols +1 with all odd primes of D, and pair them into packets. For every twist vertex d given by a product of packets, d is a square at all places in S. At each newly ramified prime p every squareclass of W is a square, by the chosen symbols and p=1 mod 4. At any remaining finite prime outside S and not dividing d, W is unramified and the curve has good reduction away from 2; the unramified subgroup equals the local 2-Kummer image. Therefore W lies in Sel_2(E_{D d}) with the actual same cohomology representatives, not merely isomorphic dimensions. It remains independent of the torsion classes by their 2-adic valuation vectors. The direct-sum Monsky formula of the preceding note proves that pure Selmer dimension is two, so W together with the torsion image exhausts Sel_2 at every vertex.

The local identification at the places in S is legitimate: scaling x by a local square d, y by its square root cubed, preserves the three squareclasses under the canonical twist identification. No rational point is transported through a nonsquare twist globally.

## 2. Governing fields and a selection argument without a compatibility assumption

Source: Alexander Smith, Governing fields and statistics for 4-Selmer groups and 8-class groups, arXiv:1607.07860v1, https://arxiv.org/pdf/1607.07860, Theorem 3.2, printed pp.13–14 (PDF indices 12,13 visually inspected); Section 3.1 equation (3.4), printed p.18 (PDF index 17 visually inspected). Also the published specialization quoted as Theorem 4.1 in Matija Kazalicki, Quadratic twists of genus one curves and Diophantine quintuples, https://web.math.pmf.unizg.hr/~mkazal/reprints/twists.pdf . We apply the stated governing-field theorem, not Smith's conditional statistical results.

For each pair of fixed classes in W the theorem compares the Cassels–Tate pairing on the twists. Its hypotheses hold by Section 1 and the fact that Q has trivial class group: S contains all required places, the twist ratios are local squares there, and both classes are in both Selmer groups. If the cup product is alternating in Smith's cochain sense, the pairing does not change. Otherwise a fixed quadratic extension L/K of their common multiquadratic field determines the change by the Artin symbol of an ideal whose rational norm has squareclass d. The field is unramified away from S. We distinguish this cochain condition from alternation of the Cassels pairing itself.

Each newly chosen prime splits in K, since every representative squareclass is odd and supported in S. For every such prime choose an ideal above it and record its Artin sign in each of the finitely many governing fields. There is no need to assert that a prime 5 mod 8 splits completely in all the fields: this might be incompatible with their quadratic subfields. Instead, first choose arbitrarily many primes with all the mutual and old-prime symbol constraints via the Dirichlet/CRT induction of the previous note. Each prime has one of finitely many sign vectors. By the pigeonhole principle, choosing at least 2b times the number of possible vectors gives 2b primes of a common vector. Pair them. For every vertex the product of the chosen ideals has norm d and Artin symbol trivial in each governing field because each packet has two equal signs. Smith's theorem now proves equality of the pairings on the common W. In dimension two only one off-diagonal entry is needed, since the elliptic Cassels pairing is alternating and torsion Kummer classes are always in its radical.

On the base, Sha[2]=0 so every class comes from points, hence the pairing is zero. Therefore the pairing is zero at all 2^b vertices. Its radical is the image of Sel_4 -> Sel_2 induced by [2] on E[4], by the standard Cassels theorem (e.g. T. Fisher and R. Newton, Computing the Cassels–Tate pairing on the 3-Selmer group of an elliptic curve, introduction, https://www.dpmms.cam.ac.uk/~taf1000/papers/ctp3.pdf, retrieved statement). Thus the map is surjective at every vertex. This proves an arbitrary-dimensional existence theorem for every base satisfying the hypotheses. The finite-field governing result and Dirichlet require no GRH for this existence construction.

## 3. Explicit governing field at D=210

Use the previously certified rank-two points
    P=(-735/4,11025/8), Q=(490,9800).
Their Kummer triples are respectively (-15,-7,105) and (10,70,7). Add the TD Kummer class (210,2,105) to the second; the resulting pure representative is (21,35,15). Write the two triples a=(-15,-7,105), a'=(21,35,15). Their first two squareclasses are independent in Q*/Q*2 as a set of four (checked in the basis -1,3,5,7); hence K=Q(sqrt(-15),sqrt(-7),sqrt(21),sqrt(35)) has degree 16. In particular it contains sqrt(105), and equals Q(i,sqrt(3),sqrt(5),sqrt(7)).

Smith's equation (3.4) applies because K has degree 16. Take the common rational factor b0=35 and the following nonzero solutions of x_j^2-a_j*y_j^2=b0*a'_j*z_j^2:
    (x,y,z)=(-105,-49,8), (35,105,8), (105,10,1).
All three identities hold by exact substitution. The factors x+y*sqrt(a) are nonzero. The first is 7*sqrt(-15)*(1+sqrt(-15))^2, and the second is 35*(3+sqrt(-7))^2. The integer triples used above scale by 8 the rational norm-one modifications of (0,7,1),(35,0,1); the displayed identities themselves suffice. Hence the product of these factors has the same squareclass as
    u=5*sqrt(-15)*(105+10*sqrt(105)).
(The removed factor from 7*35=245 is 49.) All factor norms have support only at 2,3,5,7, so the resulting quadratic extension L=K(sqrt(u)) is unramified away from S: at every odd prime outside S the radicand is a unit. Smith's formula therefore gives the governing field without any additional scaling. It is degree 32 over Q by that theorem. The sign of the local square root choices does not affect the Artin sign at the selected primes: -1 is square there, and (105+10 sqrt105)(105-10 sqrt105)=525=25*21 is square there. Thus the sign is simply the Legendre symbol of u reduced at any prime over p.

The twelve old primes from the previous note have signs
    + : 109,1381,1429,532501,602221,2110021
    - : 421,6661,21589,79549,181981,1864549.
In particular the old packet (109,421) had opposite signs, consistent with the previously proved rank-drop and nontrivial pairing. Re-pair them as
    (109,1381), (1429,532501), (602221,2110021),
    (421,6661), (21589,79549), (181981,1864549).
Every vertex has unchanged pure dimension two and zero Artin product, hence zero Cassels pairing by the theorem. This is an explicit six-dimensional cube, not merely an existence proof. It is not asserted that every vertex has rank two.

The JS certificate directly checks the rational point equations, squareclasses, independence defining K, the three norm equations, prime and pairwise symbol conditions, both square-root signs in each of the two radicals of u, and the Monsky direct-sum matrices of all 64 vertices. It checks all 64 Artin products. Arithmetic uses exact BigInt or safe small integers. The theorem supplies the global Cassels conclusion; the script does not independently compute all 64 Cassels pairings by descent.

## 4. What preservation of 4-Selmer does and does not prove

For these even twists E(Q)[2] injects into E(Q)/2E(Q), by the two valuation vectors above, so no rational point has order 4. The cohomology exact sequence of 0->E[2]->E[4]->E[2]->0 and compatibility of local Kummer conditions give
    0 -> E(Q)[2] -> Sel_2 -> Sel_4 -> Sel_2 -> 0
when the last map is surjective. Here the first arrow is the connecting map, the second is induced by inclusion, and the final one by multiplication by 2. Consequently |Sel_2|=16 and |Sel_4|=16*16/4=64 for all vertices of the new cube. Equivalently Sha[2]=2 Sha[4] (by the commutative Kummer exact sequences). These identities do not require finiteness of Sha.

If a vertex has rank zero and finite Sha, its Sha[2] is two-dimensional, and both of these independent order-two classes lift to order-four classes. Thus its 2-primary Sha contains a subgroup isomorphic to (Z/4)^2, and its order is divisible by 16. This is a conditional consequence at such vertices, not a certified rank-zero example in the new cube. Higher-order finite groups with perfect alternating pairings can have arbitrarily large exponents: for example (Z/2^m)^2 with its standard symplectic pairing. For every j<=m, the image of its 2^j-torsion in its 2-torsion by multiplication by 2^(j-1) is the entire two-dimensional space, just as for (Q_2/Z_2)^2. Yet the former has corank zero and the latter corank two. Thus no fixed finite number of successful lifts alone can prove infinite corank two without an independent exponent bound or compatible lifts at all levels on the SAME twists. Taking b or the lift depth to infinity while changing the curves does not establish that assertion.

## 5. Handoff

- Proven arbitrary-dimensional Cassels-stable cube theorem for the stated even rank-two bases; the proof uses the fixed common representatives and paired Artin signs, avoiding any assumption about simultaneous complete splitting.
- Explicit degree-32 governing field for E_210 and 64-vertex cube. Exact arithmetic test executed; 22272 Monsky matrix entry comparisons and 64 Artin products pass. This uses Smith's theorem for the actual global pairing rather than a separate 4-descent implementation.
- Proven finite Selmer orders 16 and 64 and explicit limitation of fixed-depth lifting. No full corank-two preservation, no computed higher Selmer groups or Mordell-Weil ranks of nonbase vertices, no new analytic nonvanishing, no integral second-derivative coordinate.
- Next: investigate whether a higher pairing can be held fixed on the same kind of cubes and, critically, whether an independent geometric or arithmetic construction supplies rank-two points on their vertices. A sequence of finite-depth statements alone will not solve the full-corank obstruction. No full repository test suite or formal proof assistant was run. No priority claim or general BSD proof.
