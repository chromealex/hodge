# BSD heat — actual tame point-pairing arithmetic and a logarithm-free comparison

Continuation of HEAT-032 at f2ad9373fa0d6e3f9e990e5284fe8ee126346dad. This note develops a separate arithmetic computation of the point-pairing appearing in Jaswal's proposed comparison. It reproduces its predicted scalar for 22 configurations, including the large prime outside the paper's stated range. The comparison to the quaternion model remains conditional on its unverified theta identity. We do not prove the derived-height factorization, the uniform nonvanishing, or absolute BSD.

## 1. Scope and source verification

Use E=E34:y^2=x^3-1156*x, K=Q(i) and the two explicit rational points P1=(-16,120), P2=(-2,48), in the order used in Jaswal's example. Keep the inherited rank and central-vanishing certificates of HEAT-030 and the actual theta construction of HEAT-031/032. This note verifies the explicit point calculations; it does not redo the integral global Mordell--Weil basis proof.

Sources actually consulted 2026-12-09:
- Manvir Jaswal, Tame theta elements and the Tate--Shafarevich group of congruent number curves of rank two, https://hexagonmath.org/pdf/2612.00903v1 and https://manvirjaswal.github.io/papers/congruent-rank-two/. Direct PDF opening and HTML find failed. Indexed text of the introduction, Definition 4.1 on printed p.25, equation (4.1) on p.26, and the example on p.35 were retrieved through searches. We do not claim a fresh full-page visual PDF audit. These give the pairing formula and the predicted value C_34,p=1/2. The deposit record https://hexagonmath.org/2612.00903v1 explicitly declares primarily AI-generated text and no human checking/understanding of the contribution. Earlier project notes mention computational checks reported by the author; that is not evidence of independent human mathematical review. Treat the theoretical claims of this fresh preprint as unverified. In particular neither Theorem 1.1 nor Theorem 8.2 is invoked as an established theorem.
- Classical division polynomial recurrence: MIT 18.783 Elliptic Curves, Fall 2025, Lecture 5, p.16, https://ocw.mit.edu/courses/18-783-elliptic-curves-fall-2025/mit18_783_f25_lec_s_05.pdf#page=16, indexed excerpt retrieved. See also Washington, Elliptic Curves: Number Theory and Cryptography, Section 3.2, Lemma 3.3, indexed excerpt. These are standard recurrences, not new mathematics. No external PDF was directly opened in this turn.
- The independent theta sufficiency argument of HEAT-030 uses established rank-zero CM BSD. HEAT-029's quaternion computation assumes the identification of its finite sum with the true theta moment, while HEAT-031/032 evaluate the true theta on a single fixture up to generator unit. These are DIFFERENT data sources. Do not equate the latter normalized nonzero residue with the exact coefficient in Jaswal's chosen convention merely because both are nonzero.

The candidate contribution is the specialized exact implementation including all formal-reduction cases, the explicit logarithm-free comparison and its multi-q replay, not an originality claim for division polynomial or discrete-log algorithms. No exhaustive priority or independent specialist audit.

## 2. Reduce the point-pairing to two explicit Gaussian points

Put X1=[i][2]P1, X2=[2]P2, Xplus=X1+X2, Xminus=-X1+X2. Conjugation exchanges Xplus and Xminus. Definition 4.1 uses d_X generating the square root of the denominator ideal of x(X). Over the PID Z[i] it can be computed without factoring: if x=a/b and y=c/d are individually reduced Gaussian fractions, then at any prime where x is nonintegral, v(b)=2h and v(d)=3h by the integral Weierstrass equation, and both are zero otherwise. Hence d/b generates that square-root ideal. The exact Gaussian Euclidean implementation verifies this by comparing (d/b)^2 with b up to a unit. The points are computed from the displayed P1,P2 by exact group addition, not supplied by an approximate calculation.

For Xplus the replay gives a generator dplus=-4740-8436i; use dminus=conjugate(dplus). The x-coordinate of Xplus is
    (711449375-1891243200i)/(-48698496+79973280i),
and its y-coordinate is
    (-114489383611680-6554694894895i)/(905485461120+31747165056i).
The companion verifies the curve equation and the conjugate coordinate identities. These are rational Gaussian fractions, not numerical approximations.

Let q be admissible, b a square root of -1 modulo q specifying the prime lambda, and g a primitive root of F_q^*. Let Nq=#E(F_q), p>=5 and p not divide Nq. Write Y(X) for the unique local p-division of X. For the two points whose x-coordinate reduces to a finite point at lambda, reduce X, compute Ybar=[p^(-1) mod Nq] Xbar in E(F_q), and set
    U(X)=Psi_p(Ybar)/d_X mod lambda.
The division polynomial is nonzero at Ybar because p not divide Nq and Ybar!=O; denominator d_X is a unit. Equation (4.1) then gives
    4 j_q = log_g(U(Xplus)/U(Xminus)) mod p.
The same equation applies at a formal point with the alternative computation of U below. The equality is a calculation of the explicit point expression defined in the source; it does not assert the source's claimed identification with a derived height.

## 3. Formal-reduction case: no p-adic precision loop is necessary

At lambda suppose X reduces to O, so z_X=-x(X)/y(X) has valuation h=v(d_X)>0. Good reduction and q!=p imply [p](z)=p z+O(z^2) and the formal group inverse gives z_Y=z_X/p times a principal unit. The division polynomial normalization (leading coefficient p at the origin) implies
    Psi_p(Y)=p*z_Y^(1-p^2) times a principal unit.
It follows that
    Psi_p(Y)/d_X = (z_X/d_X) * (p/z_X)^(p^2) times a principal unit.
Both principal units reduce to 1 after normalization of valuation, and the second displayed factor is a p-th power. The valuation of the whole expression is a multiple of p, as required by the source's tame logarithm. Thus its logarithm modulo p is exactly the logarithm of the unit z_X/d_X. We may set
    U(X)= (z_X/d_X) mod lambda
instead of evaluating Psi_p in a q-adic extension. The factor involving the uniformizer q disappears modulo p even when d_X has positive valuation. This proves the branch used for q=89 and q=281 in the actual replay. The first development run failed on an attempted inverse at a formal point; this local formula fixes the issue without dropping the case.

All choices of generators for denominator ideals affect the unit by a Gaussian unit, killed by the logarithm since p is odd and p divides q-1. Thus the comparison is well defined.

## 4. Efficient evaluation of Psi_p and verification without a discrete logarithm

Use the usual recursion on E:y^2=x^3+A*x, with A=-1156. At a finite point Y with y!=0 initialize Psi_0=0,Psi_1=1,Psi_2=2y,Psi_3=3x^4+6A*x^2-A^2,Psi_4=4y*(x^6+5A*x^4-5A^2*x^2-A^3). For m>=2 in the odd case and m>=3 in the even case,
    Psi_(2m+1)=Psi_(m+2)*Psi_m^3-Psi_(m-1)*Psi_(m+1)^3,
    Psi_(2m)=Psi_m/(2y)*(Psi_(m+2)*Psi_(m-1)^2-Psi_(m-2)*Psi_(m+1)^2).
At each recursion level every requested index lies in an interval of bounded length: the child indices lie between floor(a/2)-2 and floor(b/2)+2 for a parent interval [a,b]. Starting at a single index, the width is bounded by an absolute constant (for example 10). All non-base indices decrease and the maximum decreases geometrically up to an additive constant. Memoization therefore uses O(log p) distinct index evaluations, not a polynomial of degree (p^2-1)/2. Arithmetic here is in F_q, after the point count and p-division of the point. In the actual large fixture only 126 non-base evaluations are required per point.

For y=0 use the separate identity
    Psi_(2m+1)(Y)=(-1)^m*(3x^2+A)^(m(m+1)).
Indeed all even division polynomials vanish there, Psi_1=1 and Psi_3=-(3x^2+A)^2 since x^3+A*x=0. Substituting these into the odd recursion proves the identity by induction (only one of the two terms is nonzero); the exponents and signs agree for both parities of m. The derivative 3x^2+A is nonzero at a smooth nonzero two-torsion point. This branch is included for completeness but the 22 selected fixtures do not use it.

For the comparison define W=U(Xplus)/U(Xminus), G=g^((q-1)/p) and V=W^((q-1)/p). Then G has exact order p and V=G^(4 j_q). Thus j_q!=0 is equivalent to V!=1, no discrete logarithm required. More generally let M be a proposed coefficient of T^2 of the actual theta in the source's normalization, and c a proposed nonzero scalar in F_p. The comparison
    M=-c*Nq*j_q^2 mod p
is equivalent to the following purely modular check:
    s=-M/(c*Nq) mod p;
    find a square root a of s in F_p (fail if no root);
    V equals G^(4a) or G^(-4a).
Proof: squaring in F_p has exactly the roots +/-a (with the single root zero when s=0); the exponent map F_p-><G> is injective, and 4 is invertible. This check also works if both sides are zero and does not divide by j_q. For c=1/2 it uses s=-2M/Nq. After the local point count and given M, modular exponentiation and finite-field square root suffice; no enumeration of all p-th roots and no discrete log is needed. The replay nevertheless recovers j_q independently with baby-step giant-step and verifies this equivalence in every configuration. The search for a nonsquare in Tonelli--Shanks is not claimed to have a uniform deterministic polylogarithmic bound.

This is an efficient certificate of a PROPOSED numerical comparison at one pair (p,q). It cannot compute M from the rational points without assuming the very comparison being tested. In particular it must not be used to replace an independent theta computation by its conjectural value in a Sha certificate.

## 5. Executed exact comparisons, including multiple conductors

We replayed the quaternion summation of HEAT-029 for every admissible q<600 at p=5,7,11,13, plus the pair p=840139,q=3360557. The finite code is included, adapted from the earlier repository implementation. It verifies primality by trial division, exact point counts, projective-line coverage, and primitive-root logs. We then compute j_q using the independent Gaussian point and division polynomial method above. Define C_model=-M_quaternion/(Nq*j_q^2) when j_q!=0. The arithmetic comparison of C_model with 1/2 does NOT rely on the unproved assertion that it equals the genuine C_34,p of the source. It is an exact agreement of two separate finite expressions.

    p | q | Nq | j_q | M_quaternion | C_model | local branches
    5 | 41 | 52 | 4 | 4 | 3 | affine/affine
    5 | 61 | 72 | 4 | 4 | 3 | affine/affine
    5 | 241 | 212 | 3 | 1 | 3 | affine/affine
    5 | 281 | 272 | 2 | 1 | 3 | formal/affine
    5 | 401 | 404 | 1 | 3 | 3 | affine/affine
    5 | 421 | 452 | 2 | 1 | 3 | affine/affine
    5 | 541 | 584 | 4 | 3 | 3 | affine/affine
    7 | 29 | 40 | 1 | 1 | 4 | affine/affine
    7 | 113 | 100 | 6 | 6 | 4 | affine/affine
    7 | 197 | 200 | 1 | 5 | 4 | affine/affine
    7 | 281 | 272 | 2 | 2 | 4 | formal/affine
    7 | 337 | 356 | 1 | 4 | 4 | affine/affine
    7 | 421 | 452 | 1 | 5 | 4 | affine/affine
    7 | 449 | 436 | 3 | 5 | 4 | affine/affine
    11 | 89 | 80 | 10 | 4 | 6 | formal/affine
    11 | 353 | 320 | 8 | 1 | 6 | affine/affine
    11 | 397 | 360 | 10 | 7 | 6 | affine/affine
    13 | 53 | 68 | 1 | 5 | 7 | affine/affine
    13 | 157 | 180 | 12 | 1 | 7 | affine/affine
    13 | 313 | 340 | 4 | 10 | 7 | affine/affine
    13 | 521 | 500 | 9 | 4 | 7 | affine/affine
    840139 | 3360557 | 3364040 | 386990 | 833016 | 420070 | affine/affine

All 22 configurations have j_q nonzero and give C_model=1/2 in F_p. In the large fixture this is 420070; j_q=386990, M_quaternion=833016 and Nq=3364040. The previously published p=5,q=41 example j_q=4 is reproduced. Other conductors for the same p agree, and the comparison includes three formal-reduction rows. 2554 exact assertions in the point/comparison routine PASS, besides the quaternion replay's primality and coverage assertions. No floating-point approximation of an L-value is used; modular arithmetic for the pairing uses BigInt. The count 126 concerns non-base recursion evaluations, not the entire computation of M.

We do not claim that these residues prove Theorem 1.1, the quaternion identity, the density theorem, or the preprint's entire range. In particular the p=840139 Sha conclusion of HEAT-029 remains conditional on the quaternion-to-actual-theta identification. The actual theta nonvanishing at p=5 was independently computed in HEAT-031/032 and does not depend on these comparisons.

## 6. Uniform problem and handoff

The computations give concrete evidence for a fixed scalar 1/2 and an exact candidate comparison to target. To conclude uniform nonvanishing one needs a mathematical identity relating the true scalar trace T2 of HEAT-032 to this independently defined point-pairing expression and the FIXED normalization, plus existence of a suitable q with nonzero pairing for every relevant p. The existing preprint proposes such a factorization with an unknown C_p and explicitly leaves its arithmetic value open. A finite list of matches cannot establish that the C_p are reductions of 1/2, or even of some nonzero rational number. An independent proof would need to control the CM theta coefficient rather than infer it from the candidate equality. Also, the original all-prime finiteness problem includes any bad-prime exceptions; this note supplies no new unconditional primary vanishing at a previously unresolved prime.

HEAT-033 records a specialized arithmetic implementation and log-free verification lemma; priority pending. No new proof of the existing CM rank-zero theorem, uniform-support theorem, absolute rank-two BSD formula, full base Sha finiteness, full repository suite, or proof-assistant verification. Next target: a genuine reciprocity or determinant identity that identifies the independently computed scalar trace and pairing, with normalization controlled, instead of enlarging the finite list.
