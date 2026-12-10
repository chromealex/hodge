# PROOF-AR114 — Actual first-order logarithm and augmented jet-space certificate

## Scope and theorem
Retain AR63–113 and their mathematical dependencies, including the conditional cubic descent and level lowering, AR99 rank bound r<=7, AR106 common finite Jacobian order, AR110 exact Frey-filtered regular census, and AR112 at most 46 occupied disks. In AR113's set T_F(Q) at p=980893, the number of rational points is at most **277**, improving 323. There are at most 276 distinct primitive reduced coefficient quadruples of the indicated D=5 family by AR113's reconstruction, since the known P belongs to T_F(Q) but cannot yield a primitive positive solution. This is not a classification, an exponent-labelled solution bound, or a full family exclusion. The unrestricted curve still has AR100's point bound 396. No new individual disk is proved empty.

## 1. An actual logarithm modulo p^2

Use p=980893 and the three p-adic roots of X^3=5 with residues 62776,108563,809554. The curve C has U^11=(epsilon/4)(1+3Y^2), epsilon=1-4X+2X^2. In each embedding put a=12/epsilon, x=aU, y=3a^5 Y, obtaining the integral monic model y^2=x^11-3a^10. The common finite Jacobian order from AR106 is N=910127612729241570710471880389. It is prime to p. Let D_P=[P-infinity], P=(1,-(X+2)/(X-2)), and let Lambda be the simultaneous abelian logarithm in the coordinates dual to U^j dU/Y, j=0..4, in the fixed embedding order. Since N kills all three finite Jacobians, ND_P belongs to their formal kernels. The vector
    ell = (Lambda(ND_P)/p) mod p
is well-defined and belongs to the reduction S of the saturated global logarithm space, as in AR113: Lambda(ND_P)/p belongs to the Q_p-span of the rational group and its integral lattice. We compute this vector, not the entire logarithm space.

Use translated scalar multiplication to avoid a degenerate Mumford representation at the identity. Choose five distinct finite affine residue points of the monic model with y_i nonzero and Hensel-lift them, forming the divisor class R=[sum R_i-5 infinity] with monic degree-five Mumford u and interpolation polynomial v. Both the initial and final translated representatives lie in this regular chart. Binary scalar multiplication maintains D=R+[prefix]D_P. For each bit compute 2D-R and add D_P if the bit is one. Thus the final D represents R+ND_P and has exactly the same reduction as R. This does not assume the intermediate translated representatives are generic: all successful paths explicitly require the degree-five chart and all required polynomial leading coefficients and inverses to be units. A nonunit pivot aborts that path. The calculation works in Z/p^2 by reducing the ordinary Cantor composition and reduction identities over Q_p along these unit-pivot paths, so the resulting coefficients are certified modulo p^2.

Specifically, for addition of disjoint reduced supports (u,v),(w,z), solve the CRT congruence with
    v_new=v+u*((z-v)*u^(-1) mod w)
and u_new=u*w. For doubling with 2v invertible modulo u, lift v modulo u^2 by
    v_new=v+u*((f-v^2)/u*(2v)^(-1) mod u).
Reduction replaces u by the monic normalization of (f-v_new^2)/u and v_new by its negative remainder, until deg u=5; the verifier checks divisibility and final degree. All modular inverses of scalar pivots require nonzero reduction. In these successful generic paths the Euclidean algorithm has unit leading terms, and the same exact composition/reduction steps are valid over Q_p and reduce to the calculated values. The Hensel lifts are simple roots since each selected point is non-Weierstrass and each selected x residue is distinct.

At the end, Hensel-lift each root of the reduced u_D to obtain x_i' congruent to x_i, and use v_D(x_i') for its y-coordinate. Check matching y reductions and the curve equation. In the formal group ND_P=D-R, the first-order abelian logarithm equals the sum of tiny integrals along these five pairs. For dx*x^j/y it is, modulo p^2,
    sum_i (x_i'-x_i)*x_i^j/y_i.
Indeed the differential is analytic in the x-coordinate of each non-Weierstrass disk, and all higher integral terms have valuation at least two. Converting to the invariant differential U^j dU/Y multiplies this by 3*a^(4-j), as follows directly from the monic model. Divide by p and reduce mod p. This uses the ordinary Abel-Jacobi logarithm, not a heuristic extraction of Mumford coefficients. The tiny-integral principle is classical; see Sage reference manual, Hyperelliptic curves over a p-adic field, tiny_integrals, https://sporadic.stanford.edu/reference/arithmetic_curves/sage/schemes/hyperelliptic_curves/hyperelliptic_padic_field.html (documentation checked).

## 2. Exact logarithm checks
The two choices of R in each embedding, from starting indices 1 and 21, yield identical respective five-coordinate vectors:
    (623692,198890,613083,902871,518971)
    (352631,112941,210279,773703,850259)
    (483007,419072,778849,98976,142549).
The concatenated ell is nonzero. The saved Python verifier also recomputes 2ND_P and verifies that the output doubles in each embedding. Finally move the local parameter from -2 to -2+p, Hensel-lifting the U root congruent to 1. The curve formula in AR93 gives the predicted first-order change of Lambda(ND_P)/p in each block as N times the common tangent coefficient 3 epsilon X/(11 (X-2)^2) modulo p; the five entries in each block have the same derivative because U(P)=1. This agrees with all three independently computed local shifts. The tangent residues are (47950,420547,512396). These are independent choices of auxiliary divisors and consistency tests in the same implementation, not separate computer algebra packages. The full displacement and log data are recorded in ar114-log.json.

## 3. Augmented jet-space incidence

Use AR113's normalized differential jet matrices M at all 1308 regular trace-passing parameters, with each of 121 norm-one branch scalings. All 15 jets are independent at every such parameter; the verifier repeats the independent differential recurrence check and finite ranks. For each disk B let E_j(B) be the F_p-span of its first j actual scaled jet rows, starting at order zero. The first seven are independent. Using the fixed 15-coordinate basis, test ell membership by elimination with the exact scaled seven-jet RREF. In all 158268 branches ell is outside E_7(B). Consequently if the common space S contained E_7(B), it would contain ell as well, forcing dimension at least eight, contrary to rank<=7.

Next compute the canonical RREF of E_6(B)+F_p ell. It has dimension exactly seven at every branch. The verifier obtains its entire pivot pattern and all nonpivot entries, and stores the full strings (not approximate hashes). All **158268** augmented spaces are distinct; maximum multiplicity is one. The script reuses the full AR113 input verification, the independent recurrence, the exact base norm-one triple checks, and direct RREF checks of seven jets. Arithmetic uses JavaScript exact integer operations with reduction between products, as in AR113. The two new finite claims are ell membership count zero and augmented-space distinctness, not a conclusion based only on the previous distinct seven-jet result.

## 4. Consequence for rational points

By the saturated annihilator and Strassmann argument of AR113, a disk with at least j+1 distinct rational points must have its first j derivative jets contained in S whenever j<=7: if an earlier jet lies outside S then an integral annihilator with a unit coefficient at index at most j-1 bounds the zeros by j. Thus no disk has eight points, since ell lies in S and E_7(B) cannot be contained in S. A disk with seven points must have E_6(B) in S, so its augmented seven-space equals S. Distinctness of all augmented spaces implies at most one disk has seven points. The other occupied disks contain at most six. AR112 gives
    #T_F(Q) <= 6*46+1 = 277.
This uses the actual known Mordell-Weil direction and does not assume rank exactly seven. In smaller rank there is no seven-point disk. Subtract the known nonprimitive P and use AR113's injective reconstruction to obtain at most 276 distinct reduced coefficient quadruples. No claim of 276 exponent-labelled solutions, actual occupation of every permitted disk, or any particular additional disk exclusion. No proof of novelty or independent comprehensive review of the prior mathematical dependencies.

## 5. Reproduction

The Python/SymPy logarithm and standalone Node jet verifier were actually executed in this session and both returned PASS, including a final replay with doubled scalars and parameter-shift checks. Reuse AR108/110's saved base, filtered base and identical direct/accelerated trace logs; these are checked by the jet verifier, not regenerated in this stage. From repository root, after reproducing the prerequisite AR108/110/112 results:
    python3 beal-search/verifyAR114-log.py > /tmp/ar114-log.json
    node --max-old-space-size=4096 beal-search/verifyAR114-jets.mjs
See ar114-log.json and ar114-result.json. The Python script requires SymPy. Classical Cantor arithmetic, abelian logarithms, Hensel and restriction-of-scalars Chabauty are not new; the particular explicit vector and augmented-space bound have PRIORITY UNRESOLVED. Next compute first-order logarithmic offsets of other local branch centers, and investigate additional rational divisor classes or actual annihilators; one known direction does not determine the rank or global space. No full classification or Beal family closure.
