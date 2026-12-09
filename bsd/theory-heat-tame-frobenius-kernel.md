# BSD heat — rational-point kernel product and the tame pairing

Continuation of 34588ea0f105cfadf45806ac86084c2c6a03a3e8. Goal: eliminate the degree-N^2 division polynomial from the fixed-q pairing and expose an explicit product over the finite-field rational points. This does not establish uniform nonvanishing or Sha finiteness.

## 1. Exact derivative identity

Let E/F_q be the reduction of E34:y^2=x^3-1156x at a good rational prime q>=5, N=#E(F_q), and z=-x/y at O. All three nonzero 2-torsion points are rational, so 4 divides N. Also q does not divide N: for q>=7 Hasse gives 0<N<2q and N cannot be q since N is even; for q=5 the count is 8. Write D for the derivation dual to dx/(2y); Dx=2y, Dy=3x^2-1156.

Define the monic polynomial
    H_q(X)=product_(u in F_q, u^3-1156u a nonzero square)(X-u)
and F=-y H_q(x). There are (N-4)/2 roots. Its divisor is the sum of all nonidentity rational points minus (N-1)(O), each zero simple: at y!=0, x is a parameter and H_q has a simple root; at y=0, y is a parameter and H_q does not vanish. Its leading Laurent coefficient at O is +1 since x=z^-2+..., y=-z^-3+....

Let alpha=Fr_q-1 and beta=dual(alpha). Then beta alpha=[N] since alpha is separable with kernel E(F_q) and degree N. Both alpha and beta are separable since q does not divide N. The full E[2] is in ker alpha; alpha factors through [2] by the quotient property of this isogeny, and dualizing gives beta divisible by [2] as well. Hence ker beta contains the full E[2]. In particular the sum of its geometric kernel points is O (pair inverse points, and sum the 2-torsion). By the divisor criterion on a genus-one curve there is a rational function G with divisor beta^*(O)-N(O), normalized to leading Laurent coefficient 1 at O. It may be chosen over the algebraic closure, which suffices for the identity; its normalized divisor also descends it to F_q.

The product (G composed with alpha) F^N has divisor [N]^*(O)-N^2(O). Indeed pull back the divisor of G and add N times the divisor of F. Since alpha^* omega = a omega for a=-1 in F_q (Frobenius pulls back regular differentials to zero), the product has leading Laurent coefficient a^(1-N) at O. The classical division polynomial Psi_N in the convention Psi_2=2y has leading Laurent coefficient -N since N is even. Equality of divisors and leading coefficients therefore gives
    Psi_N = -N a^(N-1) (G composed with alpha) F^N.

For any R in E(F_q) minus O, use the local parameter w=z(P-R); its invariant derivative at R is 1. As P tends to R, F(P)=DF(R) w+O(w^2), while z(alpha P)=a w+O(w^2). Thus G(alpha P)= (a w)^(1-N)(1+O(w)). Substitution and cancellation prove the exact formula
    D Psi_N(R) = -N (D F(R))^N.                     (1)

This proof uses only the elementary isogeny divisor and differential identities, and does not rely on complex multiplication, an assumed leading term of BSD or an unverified theta comparison. The sign was retained in the finite-field checks.

## 2. Formula for the marked points

Retain the previous fixed-q stage and HEAT-033, with X=Xplus or Xminus a nontorsion Gaussian point, d_X its denominator generator, lambda a split place above q, and p>=5 a good prime with p dividing (q-1)/2 and not dividing N. Define a finite-field unit V_q(X) by
    V_q(X)= 1/(D F(R) * bar(d_X)^N)    if R=red_lambda X != O,
    V_q(X)= overline((z(X)/d_X)^N)     if R=O.
The second branch uses a local unit, as v_lambda(z(X))=v_lambda(d_X). The first branch is nonzero by the simple-zero proof. Explicitly
    DF(R)=-2 y(R)^2 H'_q(x(R))          if y(R)!=0,
    DF(R)=-(3 x(R)^2-1156) H_q(x(R))    if y(R)=0.
The previous local unit W_q(X)=z([N]X)/(Psi_N(X)d_X^(N^2)) reduces to -V_q(X)^N in BOTH branches: in the affine branch use (1) and the previous N/D Psi_N(R) formula; in the formal branch use the leading coefficients N of z([N]X) and -N of Psi_N. In the ratio for Xplus and Xminus the signs cancel exactly. Set V_q=V_q(Xplus)/V_q(Xminus). The previous identity 4 N^2 j_(q,p)=log_g W_q mod p then yields, since p does not divide N,
    4 N j_(q,p) = log_g V_q mod p.                   (2)

Thus the previously derived *target*, not established by this note, is reduced to
    16 N (34/q) S_q + (log_g V_q)^2 = 0 mod p.       (3)
It follows by substituting (2) in the conjectural normalized comparison M_2=(34/q)S_q/2=-(1/2)N*j^2. The quaternion-to-actual-theta identity and uniform comparison are not assumed as verified. Formula (3) eliminates two powers of N from the earlier fixed-q congruence and replaces the division polynomial of degree about N^2/2 with a product of degree (N-4)/2. No asymptotic runtime advantage is claimed over the existing O(log N) recurrence at a single point; the benefit is the simpler algebraic structure.

Equivalently H_q=gcd(X^q-X, (X^3-1156X)^((q-1)/2)-1) with monic gcd, by the finite-field square criterion. This offers an explicit polynomial object for a future comparison against the quaternion weights. Changing a denominator generator by a Gaussian unit does not alter (2) modulo p, since its order divides four. No statement about nonvanishing of V_q modulo p-th powers is deduced.

## 3. Literature and scope

Actual source consulted 2026-12-09: Katherine E. Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, https://link.springer.com/article/10.1007/s40993-026-00741-2 , abstract, introduction, Section 7 examples, and indexed arXiv/ePrint introduction concerning generalized divisors and normalizations. This explicitly establishes generalized isogeny division polynomials and chain rules, following Mazur–Tate and Satoh. Andrew Snowden, Lecture 3: Abelian varieties, https://public.websites.umich.edu/~asnowden/teaching/2013/679/L03.html , retrieved explanation of the separability of 1-Fr and its rational-point kernel. No external PDF opened as a document. The general isogeny theory, product factorization up to scalar, and derivative technique are not claimed original; the specialized rational-point formula for this tame pairing and its application to (3) are candidate deductions, priority pending. No exhaustive novelty or independent specialist audit. The prior fixed-q pairing identity is inherited, not a new verification of the full definition in Jaswal.

## 4. Executed tests and handoff

The companion checker was executed in the connector JavaScript runtime using exact BigInt dual-number arithmetic. For all nonidentity rational points at 17 listed good primes it constructs F independently as a product, computes D Psi_N using the normalized division-polynomial recurrence, and verifies the exact signed identity (1), the nonzero derivative and the reduced unit identity. Results: {"status":"PASS","checks":10658,"points":3547,"rows":[{"q":5,"N":8,"roots":2,"points":7,"two":3},{"q":13,"N":20,"roots":8,"points":19,"two":3},{"q":29,"N":40,"roots":18,"points":39,"two":3},{"q":41,"N":52,"roots":24,"points":51,"two":3},{"q":53,"N":68,"roots":32,"points":67,"two":3},{"q":61,"N":72,"roots":34,"points":71,"two":3},{"q":89,"N":80,"roots":38,"points":79,"two":3},{"q":113,"N":100,"roots":48,"points":99,"two":3},{"q":157,"N":180,"roots":88,"points":179,"two":3},{"q":197,"N":200,"roots":98,"points":199,"two":3},{"q":241,"N":212,"roots":104,"points":211,"two":3},{"q":281,"N":272,"roots":134,"points":271,"two":3},{"q":353,"N":320,"roots":158,"points":319,"two":3},{"q":401,"N":404,"roots":200,"points":403,"two":3},{"q":421,"N":452,"roots":224,"points":451,"two":3},{"q":521,"N":500,"roots":248,"points":499,"two":3},{"q":541,"N":584,"roots":290,"points":583,"two":3}]}. This includes 51 two-torsion points; the affine denominator and the q-adic formal branch of (2) are mathematical deductions, not independently tested here at the marked Gaussian points. No actual theta or quaternion evaluation, no whole-repository test suite, no proof-assistant verification. The checker file is generated from the same executed function.

Changed files: this note, heat-tame-frobenius-kernel-check.mjs, ORIGINAL-PROOFS.md. Next concrete question: relate the logarithmic square of this explicit finite-field kernel product evaluated at the two fixed rational Gaussian points to the quaternion-weighted log-square sum in (3). There is no proof of that congruence, no new unconditional primary vanishing, no closure of the bad-17 computation, and no proof of finiteness of Sha. A fixed-q reformulation is not a single nonzero characteristic-zero object uniform in q and p.
