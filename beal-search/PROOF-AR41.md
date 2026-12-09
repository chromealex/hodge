# PROOF-AR41 — Same-depth logarithmic independence and a quadratic divisor on C_8

## 1. Scope and results

Use the four curves C_s: x^3+y^5=2^s, s=1,4,8,13, remaining in AR38. The linked-denominator candidates have t=x/y^2 with v_2(t)=k>=1 and z=1/y, z+t^3=2^s z^6. We retain the rank upper bound 2 of AR40 (its descent certificate is not independently peer-reviewed here).

We prove that ANY three distinct points in the smooth disk at O with t in 2 Z_2, t!=0, have independent abelian logarithms, even if they have the same depth. Hence each C_s has at most two such rational points, not just two levels. Moreover, C_1 and C_8 each have a specified rational divisor class whose logarithm is independent of the logs of any two distinct nonzero points in the disk. Consequently they have at most one candidate each; C_4 and C_13 at most two each. Thus the original branch has at most SIX primitive positive integer triples, using the prior reductions and rank certificates. This is not a determination of the triples or a proof that any exist. The known classes also prove rank >=1 for C_1 and C_8. For these two curves any candidate would force rank exactly 2. No second independent global class, exact rank, annihilator, or numerical bound on r has been obtained.

## 2. Uniform alternant division for arbitrary distinct parameters

Recall from AR39 the regular differential primitives I_d(t), d in {1,2,4,7}, normalized at O, with
 I_d(t)=a_(d,0)*t^d/d + sum_{j>=1} a_(d,j)*t^(d+15j)/(d+15j),
where leading coefficients for d=1,2,4,7 are -5,-5,5,-5. The coefficients a_(d,j) are integral. For t in 2 Z_2 these primitives are exactly coordinates of the abelian logarithm by AR39. Fix K>=1 and write t=2^K u, u in Z_2. Normalize each primitive by its nonzero leading scale:
 F_d(u)=d*I_d(2^K u)/(a_(d,0)*2^(Kd))
       =u^d+sum_{j>=1} c_(d,j) u^(d+15j).
All correction coefficients are in 2 Z_2 and tend to zero, since
 v_2(c_(d,j))>=15Kj+v_2(d)-v_2(d+15j)>0.
This uses d+15j<2^(15j) for j>=1. Thus F_d(u)/u is a restricted integral power series (also defined at u=0).

For distinct nonzero t_1,t_2,t_3 in 2 Z_2 take K=min_i v_2(t_i), u_i=t_i/2^K. At least one u_i is odd. Consider the 3-by-3 matrix of F_d(u_i)/u_i for d=1,2,7. Its leading rows are powers 0,1,6. The determinant is divisible as an integral restricted series by the Vandermonde V(u)=product_{i<j}(u_j-u_i). To justify division even when the u_i are very close, expand the determinant by multilinearity in its three rows: each monomial alternant is divisible in Z[u_1,u_2,u_3] by V, as a polynomial (alternation, and monic linear factors). The quotient has integral coefficients. The sum of quotients converges on Z_2^3, because correction coefficients tend to zero; only finitely many row-index combinations have coefficients of valuation below any fixed precision. Consequently the quotient modulo 2 is exactly the leading alternant quotient
 det(u_i^0,u_i^1,u_i^6)/V(u)=h_4(u_1,u_2,u_3),
the complete homogeneous polynomial of degree 4, sum of all monomials of total degree 4. For example this identity follows from the second divided difference of X^6, using the generating series product (1-u_i Z)^(-1). At a primitive vector modulo 2 with m odd entries (1<=m<=3), the value of h_4 modulo 2 is binomial(4+m-1,m-1), respectively 1,5,15, all odd. Therefore the quotient is a 2-adic unit. Since V and each u_i are nonzero, the determinant of the actual logarithm coordinates I_1,I_2,I_7 is nonzero. This proves independence regardless of parameter depths. The map t->point is injective on the disk by AR39's contraction for z.

More precisely, if v_i=v_2(t_i), the 3-by-3 determinant has exact valuation
 v_2(det)=sum_i v_i + sum_(i<j) v_2(t_j-t_i)+4K-1.
This follows from the row scale product (valuation 10K-1), the three u factors and the three differences (total subtract 6K), and the unit quotient. This formula includes arbitrary same-depth and arbitrarily close t_i.

Similarly for two distinct nonzero parameters t_1,t_2 put K=min v_i and H=t_1*t_2*(t_2-t_1). The normalized 2-by-2 leading row degrees after factoring u_i are 0,1 for d=1,2. The alternant quotient modulo 2 is 1, proving
 v_2(det_(1,2))=v_2(H)-1.
For the rows (1,7) or (2,7) polynomial divisibility by u_2-u_1 and integrality of the normalized quotient give bounds
 v_2(det_(1,7))>=v_2(H)+5K,
 v_2(det_(2,7))>=v_2(H)+6K-1
(with v_2(0)=infinity). These bounds require no assumption on equality of depths or on the odd parts of t_i. They follow by subtracting 3K from the sum of row exponents, and subtracting v_2(d) for the corresponding denominators.

## 3. Global divisor logs via good reduction after tame scaling

To integrate at the known points outside the original smooth disk, use the isomorphism over a finite extension containing a=2^(1/15):
 X=x/a^(5s), Y=y/a^(3s), X^3+Y^5=1.
This normalized curve has good reduction at 2: the projective complete intersection of AR39 is smooth when the constant is a unit and 3,5 are invertible. This follows on the affine chart by the partial derivatives and at the unique infinity by the two independent projective derivatives. Its infinity parameter T=X/Y^2 is a^s t. If v_2(T)=s/15+v_2(t)>0 and v_2(1/Y)>0, the point is in its smooth infinity disk. The formal primitive there, pulled back by the isomorphism and rescaled for the original differential, is the same displayed series I_d(t). This follows by the chain rule, functoriality of the abelian logarithm, and the unique formal primitive with zero constant. Convergence also follows directly: write h=1-2^s*t^15*h^6, h=sum_{j>=0} b_j*(2^s*t^15)^j with integral b_j, b_0=1. The implicit formal series and all four differential coefficients are integral in 2^s*t^15. Therefore a_(d,j) is divisible by 2^(sj), and the primitive converges whenever s+15*v_2(t)>0. No assertion of good reduction of the original J_s at 2 is used.

For C_1 use the rational point P=(1,1), class P-O. Here t=z=1, v_2(T)=1/15>0 and v_2(1/Y)=1/5>0 after scaling. The actual h=-1 agrees with the unique analytic solution h=1-2*h^6 in the unit ball congruent to 1 modulo its maximal ideal: the right side is a strict contraction there. Evaluate I_d(1). The exact valuations for d=1,2,4,7 are respectively
 (-2,-2,-2,0).
See section 4 and the finite certificate. This proves P-O is nontorsion directly.

For C_8 choose y=-2+2i, x=2y with i^2=-1, and its conjugate. These are points because
 y^5+8*y^3-256=(y^2+4*y+8)*(y^3-4*y^2+16*y-32).
The two points form a degree-2 rational effective divisor D, so D-2O is rational in J_8. At both points v_2(y)=3/2, v_2(x)=5/2, t=2/y=(-1 +/- i)/2, v_2(t)=-1/2. Under normalization v_2(T)=8/15-1/2=1/30>0 and v_2(1/Y)=8/5-3/2=1/10>0. They lie in the good-reduction infinity disk over the finite extension. The formal h solution indeed represents these points: h=-z/t^3 is a unit and the equation forces its residue 1 since v_2(2^s*t^15)>0, and the same contraction gives uniqueness. The log of D-2O is the sum of the two log vectors, i.e. trace of I_d(t) to Q_2 by additivity and Galois compatibility. The exact valuations for d=1,2,4,7 are
 (-2,-3,-4,-3).
This proves D-2O is nontorsion. No assumption that D generates the Mordell-Weil group is made.

## 4. Finite valuation certificates and tails

Write Z for the formal variable 2^s*t^15. The coefficients b_j of h=1-Z h^6 are given by b_0=1, b_j=(-1)^j*binom(6j,j)/(5j+1) by Lagrange inversion, or by coefficient recursion. The verifier checks the formula against the recursion to order 64, and computes the inverse series 1/h and D(h)=15Z dh/dZ. The differential factors are exactly
 -5-2D(h)/h for d=1,2;
 5h+2D(h) for d=4;
 -5h^2-2hD(h) for d=7.
Write their integer coefficients as c_(d,j), so a_(d,j)=2^(sj)c_(d,j). All term valuations in I_d(1) and the quadratic trace are computed with exact integers.

For C_1 the unique minimum term occurs at j=1,2,0,0 for d=1,2,4,7, respectively, and has valuations as in section 3. The tail j>=65 has valuation >=j-v_2(d+15j)>0. For C_8, let n=d+15j. The trace of t^n equals a_n/2^n where a_0=2,a_1=-2,a_n=-2a_(n-1)-2a_(n-2), since -1 +/- i have sum -2 and product 2. The unique minimum term occurs at j=1,2,4,0 respectively and has valuations as in section 3. Each conjugate has valuation -n/2, so the trace has valuation >=ceil(-n/2), and the jth term has valuation at least 8j+ceil(-(d+15j)/2)-v_2(d+15j)=ceil((j-d)/2)-v_2(d+15j). For j>=65, d+15j < 2^floor(j/4) (verify j=65..68, then induct by adding 4), so this bound is strictly positive and tends to infinity. Thus no omitted tail can alter the computed unique minimum. Zero terms are ignored, never assigned a finite valuation. These are certified valuations, not decimal or floating-point approximations of logarithms.

## 5. Improved point bound

Let G denote P-O on C_1 or D-2O on C_8. Consider the three log columns of G and two distinct nonzero disk points. Expand their determinant on rows 1,2,7 by the G column. By section 2 the term using I_7(G) has exact valuation v_2(I_7(G))+v_2(H)-1, whereas the other terms are bounded below by
 v_2(I_2(G))+v_2(H)+5K,
 v_2(I_1(G))+v_2(H)+6K-1.
For both valuation vectors in section 3, K>=1 gives strict dominance of the first term. Thus the three logs are independent, contradicting AR40's rank <=2 if both points are rational. Each C_1,C_8 can have at most one nonzero rational point of the specified disk. For C_4,C_13, section 2 alone proves at most two. A single candidate on C_1 or C_8 is independent of G: use the minor on rows 1,7, since v_2(I_1(G))+7k > v_2(I_7(G))+k for k>=1. Hence rank must be exactly 2 if a candidate exists, and a certified rank <=1 would exclude it entirely.

All positive primitive triples in the target signature correspond injectively to these points with exact linked denominators, by AR38. Thus the bounds add to 1+2+1+2=6 possible triples, not merely six levels. The s=1,8 rank lower bounds follow from the nonzero logs, not from assumptions about generators. No candidate triple was found. This argument assumes the earlier AR38 and AR40 certificates; it does not independently re-establish their rank bounds. No numerical values of r, complete rational point sets, or general Beal proof are claimed.

## 6. Reproduction and prior art

The abelian logarithm, Chabauty rank annihilator and formal integration are classical; see J. Balakrishnan, Chabauty and Beyond: Explicit p-adic Methods for Rational Points, Proceedings ICM 2026, DOI 10.1137/25m1805011 (HTML section 2 inspected); Katz and Kaya, p-adic Integration on Bad Reduction Hyperelliptic Curves, IMRN 2022(8), DOI 10.1093/imrn/rnaa272 (HTML abstract/section inspected). These sources do not prove the specialized alternant calculation here; their algorithms are not claimed to have been executed. Preliminary web searches on 2026-12-09 concerned abelian logs and bad reduction. No comprehensive novelty audit. The specialized equal-depth determinant valuation, exact C_1/C_8 log certificates and resulting six-point bound are recorded PRIORITY UNRESOLVED. Classical ingredients are not claimed original.

A bounded discovery search for quadratic integral points with y^2=a*y+b and x=c+d*y (|a|,|b|<=150, |d|<=50) found the C_8 divisor; a small search of lines x=a+b*y independently found the same factorization. These searches are not exhaustive over all rational divisors and are not used in the point bound. No second global class was found. Reproduce node beal-search/verifyAR41.mjs. Exact BigInt replay checks the algebraic point identity, formal recursion, the unique minimum terms and explicit tails, then determinant valuations on same-depth, mixed-depth and very close synthetic parameters. Synthetic parameters are not asserted to be global rational points. Independent Python arithmetic was used for initial valuation computations; no independent Node/CAS run of the stored verifier. No changes to user's Mac BNF process.
