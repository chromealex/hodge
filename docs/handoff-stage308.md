# HODGE — stages 307–308: exponential-height auxiliary bases with retained contact

Base: e1a993d17ee99a1fd28743afceed2fc916d4f301. Scope: combine stage 152's Frobenius transport denominator lemma with the stage-306 cyclic zero estimate. Improve the simultaneous order estimate and use slack in the contact constraints to obtain five independent evaluated rows, with exponential coefficient heights and linearly increasing contact. Conditional on the historical geometric irreducibility, residue identification and stage-142 Frobenius coefficient arithmetic; not a special-value theorem.

## 307. Stronger simultaneous order and exponential clearing

Retain the integer polynomial row operator L=6c(1-c) partial_c + right multiplication by M(c). For a nonzero polynomial row p of degree <=d, the cyclic determinant Delta_p is nonzero and has degree <=5d+10, with the universal factor (c-1)^6 (stage 306). If p pairs to order >=m with each of r independent solutions at an ordinary point a, those r analytic scalar functions are independent by cyclicity. Constant invertible column operations can make their orders distinct, hence at least m,m+1,...,m+r-1 in ascending order. The determinant argument of stage 305 now gives
    ord_a Delta_p >= max(0, r m +r(r-1)/2 -r(9-r)/2)
                    =max(0,r m-r(5-r)).
In particular for the three-dimensional candidate initial subspace it gives max(0,3m-6), improving 3m-9 of stage 306. The residual degree budget for an ordinary target distinct from a is
    E=5d+4-max(0,3m-6).
At maximal contact m=floor((5(d+1)-1)/3), E<=8, with d=0 handled directly. Consequently the first thirteen covariant rows suffice at every ordinary target distinct from the origin. These assertions are about the total multiplicity of exceptional zeros, not about their positions.

### Exponential divided-transport bound in the pole basis

Use the stage-151 Frobenius factorization in the theta=c partial_c jet basis: Y(c)=H(c) exp(N log c), where N has the constant first superdiagonal -1 and zeros elsewhere. In that stage H has determinant (1-c)^(-5/2). Its j-th column coefficients of degree m are cleared by 6^(6m) lcm(1,...,6m)^j, j=0,...,4, by stage 142. Inverse H entries in row j have weight 10-j, by the adjugate and the inverse determinant (whose coefficients have denominators dividing 4^m). Recall the specialization e=0 of the proof of stage 152.

The divided transport coefficient T_r(c)=[z^r]Y(c(1+z))Y(c)^(-1) has denominator (1-c)^r and polynomial numerator of degree <=r. In the formal factorization H(c(1+z)) exp(N log(1+z)) H(c)^(-1), the term connecting column i and row j has j>=i and log degree j-i. In total c-degree m<=r the harmonic weights add to i+(j-i)+(10-j)=10; the logarithm coefficient contributes factorial denominator dividing 4!=24. Thus 24*6^(6r)*lcm(1,...,6r)^10 clears all the first r+1 c-coefficients of T_r and hence its full polynomial numerator. The pole frame b of stage 288 is obtained from the theta jet frame by a constant triangular integral transformation, because b_i=prod_(h=1)^(i-1)(6 theta+h)b_1. The inverse transformation has denominator dividing 6^4, by factoring it into the unit-triangular rising-factorial matrix and diagonal powers of 6. Consequently in the CURRENT pole frame we may use the sufficient integer
    B_r=24*6^4*6^(6r)*lcm(1,...,6r)^10, r>=0
with the empty lcm equal to one. Write T_r=P_r/(1-c)^r in this frame. Then B_r P_r is an integer polynomial matrix, deg P_r<=r. The independent recurrence is
    (r+1)P_(r+1)=c(1-c)P_r'+r(2c-1)P_r+P_r M(c)/6.
At c=a_num/b_den in lowest terms, B_r(b_den-a_num)^r clears T_r. For r<=s the clearing integer at s is a common multiple of the earlier ones. By the elementary lcm bound <=8^(6r) of stage 152, these are exponential in r. This is a reuse and sharpening (no e-parameter weights), not a newly discovered exponential denominator theorem.

## 308. Slack yields independent rows of exponential height and increasing contact

Let k>=1, d=2k-1, N=5(d+1)=10k. At a fixed marked origin a choose contact m=3k (rather than the maximal contact near 10k/3). In u=(c-a)/a impose the same 3m=9k rational homogeneous equations as stage 306. There are at least k free dimensions, so a nonzero polynomial row p exists. By the improved simultaneous determinant estimate, E<=k+5. Therefore the first J+1 covariant rows, J=k+9, span the full target fiber at every ordinary x!=a, by the single-solution zero estimate ord_x(p y)<=E+4.

Use divided covariant rows
    q_j(c)=(1-c)^j c^j/j! * nabla_c^j p(c),
where nabla_c p=p'+p M(c)/(6c(1-c)). Equivalently q_j=(1-c)^j [z^j](p(c(1+z)) T(c,z)), where T is normalized transport from c to c(1+z). In u the shift of the argument of p is u+(1+u)z. The normalized rows are polynomials of degree <=d+j: expand the shifted p, multiply by P_r(c)(1-c)^(j-r), r<=j. The polynomial in u introduced by the p shift has integer coefficients when p has integer coefficients. Since c=a_num(1+u)/b_den, all other polynomial factors have degree <=j in c and their denominators are cleared by B_j b_den^j. Thus
    B_j b_den^j q_j(u) is an integer polynomial row.
At an ordinary target the passage from L^j p to q_j is triangular in derivative order with nonzero diagonal, so the first J+1 q rows have rank five there. For each of the three selected analytic solution columns at a the pairing of q_j vanishes to order >=max(0,m-j). Choose five independent evaluated rows among q_0,...,q_J and clear their denominators. For k>=5 they have simultaneous contact at least
    m-J=2k-9,
and degrees <=d+J=3k+8.

### Explicit exponential height

For either fixed origin the analytic bound from stage 306 gives |[u^r]F_a|_max <=2^(80+r). With s=m-1, use common clearing D_s=B_s(b_den-a_num)^s and bound B0=2^(80+m) D_s for each integer constraint entry. The pigeonhole argument from stage 306 applies with N=10k and K=9k: choose
    H=(2N B0+1)^9+1.
Then H^(N-K)>(2N B0+1)^K and a nonzero integer row p with coefficient magnitude <=H exists. Since log B_s=O(s) and log N=O(log k), log H=O(k) for the fixed origin. This replaces the earlier superexponential sufficient height at maximal contact, at the explicit cost of slack. We do not claim exponential height while retaining a degree-independent exceptional budget for maximal contact.

For completeness bound the q row coefficients before clearing. On |c|<=1/4 and |z|<=1/4 the normalized relative transport satisfies an analytic ODE in z with coefficient M(c(1+z))/(6(1+z)(1-c(1+z))). Its row norm is <100 by the last-row bound 197+5|c(1+z)| and the other four simple rows. Picard gives norm <=exp(25)<2^40. Cauchy in z then gives ||P_r(c)||<=2^40*5^r there. Cauchy in c gives every coefficient magnitude <=2^40*20^r since degree <=r. After substituting c=a(1+u), the sum of absolute coefficients of an entry is at most (r+1)2^40*20^r, as 2a<1. The sum of absolute coefficients of (1-c)^l in u is <=(1+2a)^l<=2^l. In the shifted p, the coefficient of z^l is obtained from each u^i by binom(i,l) u^(i-l)(1+u)^l; its coefficient absolute sum is <=4^d. Hence the l1 coefficient norm of each q_j entry is bounded by
    5(j+1)^2(d+1) H 2^40 4^d 40^j.
Clearing by B_j b_den^j still gives coefficient magnitude exp(O(k)) for j<=J. Evaluation at the fixed rational target in u and clearing its denominator to the power d+J likewise costs only exp(O(k)). Therefore for every k>=5 and each fixed ordered pair of distinct marked parameters there are five integer polynomial auxiliary rows with linearly growing contact, degree O(k), coefficient height exp(O(k)), and full evaluated rank at the target. The existential height bound is for rows obtained from a pigeonhole choice of p, not the elimination fixtures below.

This is a simultaneous functional auxiliary-basis theorem. It does NOT assert the evaluated pairings are small: high vanishing is at the origin while the target is distinct, and the explicit exponential height constant is large. More fundamentally, the actual Hodge initial period coordinates are unknown complex numbers; Hodge rationality is a statement about their Betti preimages, not integrality of these evaluated pairings. No conclusion of irrationality follows from full rank and formal contact.

## Exact fixtures

Run node audit/stage308-auxiliary-height.mjs. The script replays the polynomial transport recurrence through order 15, checks the sufficient clearing and compares evaluated coefficients against the independent integer recurrence at both origins. It solves the slack contact systems for k=1,2,3,5,6 in both directions, computes every divided row through J, checks clearing, degree, retained contact and full evaluated rank. Heights below are maximum decimal digits of primitive integer coefficient representatives of generated rows, not minimal heights or the existential bound:
| origin | k | d | m | J | guaranteed retained contact | rank | maximum coefficient digits |
|---|---:|---:|---:|---:|---:|---:|---:|
| 27/125 | 1 | 1 | 3 | 10 | 0 | 5 | 30 |
| 27/125 | 2 | 3 | 6 | 11 | 0 | 5 | 36 |
| 27/125 | 3 | 5 | 9 | 12 | 0 | 5 | 65 |
| 27/125 | 5 | 9 | 15 | 14 | 1 | 5 | 174 |
| 27/125 | 6 | 11 | 18 | 15 | 3 | 5 | 256 |
| 8/1331 | 1 | 1 | 3 | 10 | 0 | 5 | 43 |
| 8/1331 | 2 | 3 | 6 | 11 | 0 | 5 | 50 |
| 8/1331 | 3 | 5 | 9 | 12 | 0 | 5 | 90 |
| 8/1331 | 5 | 9 | 15 | 14 | 1 | 5 | 233 |
| 8/1331 | 6 | 11 | 18 | 15 | 3 | 5 | 334 |
Equivalent exact rational JS execution: 2510 counted checks PASS. No full regression, CI, independent referee review, or fresh reconstruction of historical monodromy and Frobenius coefficient arithmetic. No remote smallness estimate or special-value theorem; neither marked ordinary invariant Hodge rank is determined (0 or 1). No general Hodge proof or counterexample.
