# BSD — normalized Kurihara kernel-lattice regulator: exact reduction to Tate pairing

Continuation of cea7065fe0cc81d78b88775c22062a55d188b3d3, integrated on branch snapshot cea7065fe0cc81d78b88775c22062a55d188b3d3. The correction to HEAT-048 left two independent tasks: the normalized mixed-regulator nonvanishing, and a comparison of the raw modular-symbol moment at sufficient precision. This stage proves the first for a non-CM rank-two curve with the auxiliary primes of the corrected selection theorem, and identifies the normalization with the KMT2 Tate regulator in missing-lemma/README.md. It does NOT prove the second, KMT2, a uniform bound on Sha, or any new unconditional primary vanishing. E34 is CM and requires a different Selmer comparison.

## 1. Conventions and verified standard inputs

Let E/Q be given by a global minimal integral Weierstrass equation, A a free rank-two subgroup of rational points with nonsingular reduction at every bad prime. Work with actual point representatives in A (not independently chosen torsion corrections at different primes). Write t=-x/y at O and d(X)>0 for the square root of the reduced denominator of x(X). For every nonzero X in A and integer n>0, the classical denominator identity is

    d(nX) = +/- Psi_n(X) d(X)^(n^2).                 (1)

This is Proposition 5.2 of the paper available at https://wstein.org/papers/Heights/heegner_padic_height.pdf#page=14 , retrieved indexed text, which explicitly requires nonsingular reduction at bad places and class number one. We use it over Q only. In this stage no PDF was opened as a document. This identity is crucial: dropping bad-prime nonsingularity may introduce cancellations. Sign is immaterial for logs of odd order. Define h_q(Y)=d(Y)/t(Y) mod q when Y is nonzero and reduces to O at a good rational prime q. It is a nonzero residue; this is exactly the raw unit hm in HEAT-048's GP script, not a claim about a canonical height without further normalization.

Let p>=5 be an odd good prime, q!=p a good auxiliary prime with q=1 mod p^3 and v_p(#E(F_q))=1. Put N_q=p*m_q, p not dividing m_q, and C=E(F_q)[p], cyclic of order p. The usual Tate pairing t_p:C x E(F_q)/pE(F_q)->F_q^*/(F_q^*)^p is bilinear and perfect. Sources actually retrieved 2026-12-09: Magma Handbook, Pairings on Elliptic Curves, https://docs.magma-maths.org/ArithmeticGeometry/EllipticCurvesOverFiniteFields/pairings.html ; Stanford pairing notes https://crypto.stanford.edu/pbc/notes/elliptic/tate.html (Miller function evaluated on a divisor). For a point R in C and a divisor (S+R)-(S) disjoint from the support of a function f_R of divisor p(R)-p(O), t_p(R,R)=f_R(S+R)/f_R(S) modulo p-th powers. Since v_p(N_q)=1, the natural map C->E(F_q)/p is an isomorphism. In particular for every generator R, t_p(R,R) is nontrivial. Let log_q denote a discrete log with a fixed primitive root of F_q^*, reduced modulo p^3, or modulo p as explicitly indicated.

## 2. A local derivative and self-Tate identity

Over F_q define the monic kernel polynomial function

    F(P)= product over {U,-U} in C minus O of (x(P)-x(U)).

It has divisor sum_(U in C)(U)-p(O), leading Laurent coefficient one at O and is even. For nonzero R in C put D_R=(D F)(R), where D is the invariant derivative dual to the usual Weierstrass differential. The zeros are simple, so D_R!=0, and D_(-R)=-D_R.

Take the separable isogeny alpha:E->E/C with dual beta, so beta alpha=[p]. The kernel of beta has odd order and the sum of its geometric points is O; hence a function G on E/C of divisor beta^*(O)-p(O) exists, normalized to leading Laurent coefficient one at the identity. If the differential scalar of alpha is a!=0, the function (G composed with alpha) F^p has divisor [p]^*(O)-p^2(O) and leading Laurent coefficient a^(1-p). The classical odd p division polynomial has leading coefficient p. Thus

    Psi_p = p*a^(p-1)*(G composed with alpha)*F^p.

Near R use the translated parameter w=t(P-R); then F(P)=D_R*w+..., t(alpha P)=a*w+..., and G(alpha P)=(a*w)^(1-p)*(1+...). Therefore

    D Psi_p(R)=p*D_R^p.                              (2)

The divisor method works for generalized Weierstrass equations and all separable cyclic kernels of odd order; it is a specialization of the usual isogeny division-polynomial theory. Source: Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, actual publisher abstract and introduction retrieved at https://link.springer.com/article/10.1007/s40993-026-00741-2.

Next f_R(P)=F(P)/F(P-R) has divisor p(R)-p(O), by translation invariance of the sum of kernel points. Its evaluation on the translated degree-zero divisor gives

    f_R(S+R)/f_R(S)= F(S+R)F(S-R)/F(S)^2
                  = D_R D_(-R)/(x(S)-x(R))^p.         (3)

For the second equality compare divisors of rational functions in S: both have divisor p(2(O)-(R)-(-R)), and their leading coefficient at O agrees, since the numerator F(S+R)F(S-R) has leading coefficient D_R D_(-R) times t(S)^2. The sign D_(-R)=-D_R is a p-th power for odd p. Thus

    t_p(R,R)=D_R^2 mod (F_q^*)^p.                    (4)

There is no need to evaluate a Miller function at its zero or pole; one can use any S outside C, which exists at the large q under consideration, or the equivalent rational-function divisor statement.

## 3. Actual normalization of the raw height on the kernel lattice

Let X in A be nonzero with reduction R in C (including O). Then pX is formal at q. Using (1), and the fact that multiplication by p is etale over Z_q, for R!=O the reduction of the ratio Psi_p(X)/t(pX) is D Psi_p(R)/p. Indeed both functions vanish simply on the same unique p-torsion lift of R over the unramified local ring; the quotients extend as units and their linear coefficients in the invariant tangent coordinate are D Psi_p(R) and p. The same calculation can be carried out after unramified extension and descends. Consequently

    h_q(pX)= +/- d(X)^(p^2) D_R^p      in F_q^*.

When R=O, the Laurent expansion of Psi_p and t(pX)=p*t(X)*(1+...) instead gives

    h_q(pX)= +/- h_q(X)^(p^2)         in F_q^*.

All principal units reduce to one. Applying log_q, dividing by p (legitimate since p divides the result), and reducing modulo p proves the exact identity, with the trivial value understood when R=O,

    (2/p)*log_q h_q(pX) = log_q t_p(R,R) mod p.       (5)

Here the log on the left is computed modulo at least p^2 before division. On the right it means the log of the Tate pairing class, in F_p. Equation (5) is a proved relationship for the specific raw denominator/formal-coordinate height; it does not depend on the conjectural modular-symbol comparison or assume finite Sha.

## 4. Nonvanishing of the normalized mixed regulator

Take the two auxiliary primes q1,q2 from the corrected selection theorem, with exact v_p(N_i)=1, q_i=1 mod p^3, and independent local Kummer kernel lines for the two generators P1,P2 of A. Let A' be the exact joint reduction kernel of A in E(F_q1) x E(F_q2). By that selection theorem its index is I=p^2 I_0 with I_0 a p-unit. Since the joint reductions modulo p give an isomorphism F_p^2->F_p^2, A' is contained in pA. Choose a genuine Z-basis Q1,Q2 of A'; then Q_j=p X_j with X_j in A. The matrix U expressing X_j in the P basis has |det U|=I_0 and is invertible modulo p. Moreover the reduction of X_j at each q_i lies in C_i. The arguments also permit a compatible torsion-adjusted basis if its points are genuinely in the simultaneous kernel and the rational torsion is prime to p. Taking two separate quotient kernels modulo torsion without checking common lifts is not a valid replacement for the actual joint kernel.

For each i define the raw bilinear matrix H_i in Z/p^3 using the HEAT-048 convention:

    (H_i)_aa=2 log_qi h_qi(Q_a),
    (H_i)_12=log_qi h_qi(Q_1+Q_2)-log_qi h_qi(Q_1)-log_qi h_qi(Q_2).

Equation (5) shows that every entry is divisible by p, and after division

    H_i/p = ( log_qi t_p(red_i X_a,red_i X_b) )_(a,b) mod p.

For the off-diagonal entry use bilinearity and symmetry on the cyclic C_i, where the pairing is a scalar times the product of two coordinates. This follows directly by expanding the diagonal pairing of R_1+R_2. No global quadraticity assertion beyond the three explicit evaluations is needed. Each matrix H_i/p is a rank-one symmetric form kappa_i*l_i^t*l_i on F_p^2 with kappa_i a unit by (4) and perfectness of Tate pairing. The two linear forms l_i are independent since U is invertible and the selected reduction lines are independent.

Define the mixed regulator

    R_hat=H_1,11 H_2,22 + H_1,22 H_2,11 - 2 H_1,12 H_2,12 mod p^3.

Then

    R_hat/p^2 = kappa_1*kappa_2*det([l_1;l_2])^2 mod p != 0.      (6)

In particular v_p(R_hat)=2, for EVERY pair selected by the corrected local lemma, not merely for some numerical pair. This closes the second auxiliary hypothesis in Section 4 of the preceding index-correction note, for the explicit raw regulator on the actual joint lattice. The hypothetical precision-p^3 modular-symbol identity remains necessary.

## 5. Comparison to ML-001 KMT2 and exact cancellation

Let B_i be the matrix in ML-001 constructed from the P basis, B_i(P,Q)=log_qi t_p(m_i red_i P,red_i Q), where m_i=N_i/p. Write pi_i for projection of E(F_qi) to its p-primary subgroup (the complementary prime-to-p subgroup is killed in the second Tate argument). On C_i multiplication by m_i is invertible, so

    B_i(P,Q)=m_i*log_qi t_p(pi_i P,pi_i Q) mod p.

As X_j reduces into C_i, (5) yields H_i/p = m_i^(-1) U^t B_i U mod p. For the mixed determinant R_KMT of B_1,B_2 defined in ML-001,

    R_hat/p^2 = (I_0^2/(m_1 m_2))*R_KMT mod p.

Indeed the mixed determinant is the coefficient of XY in det(X B_1+Y B_2); simultaneous change of basis scales it by det(U)^2. With j=N_1 N_2/I=m_1 m_2/I_0 we obtain the exact normalized regulator relation

    (j/I_0)*(R_hat/p^2) = R_KMT mod p.                (7)

This is an independently derived explanation of the Tate regulator on the degenerate reduction kernel, rather than a new conjectural assertion of its nonvanishing. It also exposes a sign issue that must NOT be ignored: the lifted MT2_comp in the previous note was written with -c_E, while ML-001 reports +u_E in its normalization. Equation (7) has positive sign with the specific raw unit d/t and Tate divisor convention used here. If the former comparison held literally at precision p^3 in these same conventions, it would imply delta=-c_E R_KMT, not +c_E R_KMT. The symbols, basis index, Manin/period normalizations, orientation, and actual conjectural sign at the degenerate level must be reconciled before using either constant. This note does not assume that the higher-precision identity holds, even up to sign.

If KMT2 itself were established with a fixed nonzero rational constant and with the correct normalization of Kurihara numbers, (6)-(7) and the preceding auxiliary selection theorem would supply nonzero witnesses for every sufficiently large p for a fixed non-CM curve. Theorem 1.8 of Chan-Ho Kim, https://arxiv.org/html/2203.12159v6 (actual HTML and statement inspected today), under its residual-surjectivity, Manin constant and nonvanishing hypotheses, would then give the claimed Sha-primary vanishing as in the previous note. KMT2 remains unproved. E34 is outside the non-CM hypotheses and the cyclic local reduction assumption; the earlier KMT1 candidate and its required CM Selmer-control theorem are separate. No consequence for Sha(E34) at any new prime follows here.

## 6. Reproduction, sources and scope

The checker evaluates (2), (3) and (4) independently via dual-number classical division-polynomial recurrence, monic cyclic kernel product, and Miller line evaluation on a disjoint divisor for short Weierstrass finite-field fixtures. It uses exact BigInt field arithmetic. The exact executed result:
{
  "status": "PASS",
  "checks": 8464,
  "rows": [
    {
      "p": 5,
      "q": 251,
      "a": -4,
      "b": 4,
      "N": 265,
      "points": 4
    },
    {
      "p": 5,
      "q": 251,
      "a": -4,
      "b": 8,
      "N": 260,
      "points": 4
    },
    {
      "p": 5,
      "q": 251,
      "a": -3,
      "b": 4,
      "N": 270,
      "points": 4
    },
    {
      "p": 7,
      "q": 1373,
      "a": -3,
      "b": 3,
      "N": 1351,
      "points": 6
    },
    {
      "p": 7,
      "q": 1373,
      "a": -1,
      "b": 2,
      "N": 1365,
      "points": 6
    },
    {
      "p": 7,
      "q": 1373,
      "a": -1,
      "b": 6,
      "N": 1428,
      "points": 6
    },
    {
      "p": 11,
      "q": 2663,
      "a": -4,
      "b": 1,
      "N": 2717,
      "points": 10
    },
    {
      "p": 11,
      "q": 2663,
      "a": -3,
      "b": 7,
      "N": 2728,
      "points": 10
    },
    {
      "p": 11,
      "q": 2663,
      "a": -1,
      "b": 2,
      "N": 2717,
      "points": 10
    },
    {
      "p": 13,
      "q": 13183,
      "a": -3,
      "b": 1,
      "N": 13169,
      "points": 12
    },
    {
      "p": 13,
      "q": 13183,
      "a": 2,
      "b": 2,
      "N": 13156,
      "points": 12
    },
    {
      "p": 13,
      "q": 13183,
      "a": 2,
      "b": 7,
      "N": 13208,
      "points": 12
    }
  ]
}
It checks 12 finite-field configurations and every nonidentity point of their cyclic p-kernels. This is not a check of the global denominator theorem, the actual rational kernel lattices, the mixed modular-symbol congruence, or Sha. The file is generated from the same executed function. No full repository test suite or formal proof-assistant verification. No external PDF opened as a document. All standard isogeny, Tate pairing and denominator identities have established antecedents; the specialized normalization (5)-(7) and its use for the corrected rank-two local lemma are recorded as project deductions, priority not established. No exhaustive literature novelty audit. No unconditional global theorem claimed.

Handoff: no new heavy bad-17 job, no completion log available. For the non-CM conditional route the local auxiliary-prime existence and regulator unit condition are now established for the specified raw regulator. The remaining substantive input is the actual global comparison between modular symbols and the normalized Tate regulator (or a correctly signed comparison modulo p^3); neither local theory nor more finite tests supply it. For the original CM target E34, the global uniform-in-p problem and the exceptional 17 certificate remain open. No new unconditional primary component of Sha closed.
