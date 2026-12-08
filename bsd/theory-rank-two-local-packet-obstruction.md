# BSD — locally compatible exact-rank-two packets and an obstruction to their direct composition

Follow-up to theory-rank-two-geometric-cubes.md at e7d8e1dc. We combine the earlier genus-three geometric construction with the Monsky bound AND local squareclass compatibility with the fixed rank-two curve E_210. This yields genuine rational single-packet vertices and, via the cited prime theorem, infinitely many such vertices with arbitrary finite local squareclass constraints. We then prove that a natural ordered quadratic-residue composition of these packets cannot preserve pure 2-Selmer dimension two on arbitrary cubes. This is not a full rational cube theorem or a complex rank comparison.

## 1. A new locally compatible progression

Write E_D:y^2=x^3-D^2*x. Take
    a=11 mod 840, n=71 mod 840, m=210*a, 0<n<m.
Require the seven positive values
    a,n,m-n,m+n,3m-n,3m+n,Q=3m^2+n^2
to be distinct primes outside {2,3,5,7}. Define
    d=a*n*(m-n)*(m+n)*(3m-n)*(3m+n)*Q, D=210*d.
The residues of the ten odd primes, including the fixed three, are
    3,5,7,11,71,559,701,139,281,421 (mod 840).
In particular d=361 mod 840, so d=1 mod 8 and d is a nonzero square mod each of 3,5,7. Thus d is a square in Q_2,Q_3,Q_5,Q_7 and R, and E_D is locally isomorphic to E_210 at every old bad place. D=2 mod 8, so the root number is positive.

Use the explicit genus-three points from theory-constructive-genus-three-exact-rank-two.md:
    P1=(D*Q/(4*m*n), D^2/(8*m^2*n^2)),
    P2=(-D*Q/B, 2*D^2/B^2), B=(m+n)*(3*m-n).
Substitution gives the curve identities (using D=m*n*(m^2-n^2)*(9*m^2-n^2)*Q). The first-coordinate Kummer classes of P1,P2,T0=(0,0),TD=(D,0) are respectively
    (m-n)*(m+n)*(3m-n)*(3m+n),
    -m*n*(m-n)*(3m+n), -1, D.
A relation in Q*/Q*2 first forces the coefficient of TD to vanish by Q-valuation, then of P2 by n-valuation, then of P1 by (m-n)-valuation, then of T0 by sign. This proves their independence in E_D(Q)/2E_D(Q); in particular rank>=2.

## 2. Uniform Monsky upper bound

We use Watkins et al., Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), section 4.1, p.69 (PDF page index 7 visually checked this session), https://www.numdam.org/item/10.5802/pmb.9.pdf .
Order the odd primes as above and let J have off-diagonal entries [p_j/p_i] and zero row sums, where [x/p] is 0 for quadratic residue and 1 for nonresidue. Put U=diag([2/p_i]), W=diag([-1/p_i]). For even squarefree D, M=[[U,J+U],[J^t+U,W]] has nullity equal to the pure 2-Selmer dimension.

The same symbolic reduction as in theory-constructive-genus-three-exact-rank-two.md works with the new residues. For the six linear forms the coefficient pairs are (1,0),(0,1),(210,-1),(210,1),(630,-1),(630,1). At a row prime with second coefficient nonzero, a different linear form reduces to a fixed nonzero constant times a; at row a it reduces to its second coefficient times n. All these constants have prime factors only 2,3,5,7, so the sole unknown bit is epsilon=[n/a], with the others determined by reciprocity. The symbols of Q at the six linear primes reduce to those of 1,3,4,4,12,12, respectively. Fixed-prime rows and columns are determined by residues mod 840. These statements give the following two matrices, row strings for epsilon=0 and 1:
    1101101010    1101101010
    1010000000    1010000000
    1100010100    1100010100
    0011010100    0010101010
    0011000000    0010111110
    1000111110    1001000000
    1000011010    1001100100
    1000100101    1001011011
    1000011001    1001100111
    0000000110    0000000110.
Exact row reduction yields rank 18 of M in BOTH cases. Thus
    rank E_D(Q)=2, Sha(E_D/Q)[2^infinity]=0
for every admissible prime tuple. This theorem for any finite tuple is independent of the prime-count theorem. It does not evaluate the complex second derivative.

## 3. Further prescribed local squares and infinitude

For any finite set of additional primes l>=11 we can require d to be a nonzero square in Q_l as well. Work modulo l with n=1,m=t (a=t/210). The product 210*d is
    F(t)=t*(t^2-1)*(9*t^2-1)*(3*t^2+1).
This is squarefree of degree 7 modulo every l>=11: its five linear roots and the two geometric roots of the quadratic are distinct. At most seven residues are zeros. The quadratic character sum is bounded by 6*sqrt(l), by the standard Weil bound for a nonsquare polynomial (Lidl–Niederreiter, Finite Fields, Theorem 5.41; standard bound reviewed via retrieved theorem statement). Thus the number of t with chi_l(F(t)/210)=+1 is at least (l-7-6*sqrt(l))/2, positive for l>=53. For the remaining primes 11,13,17,19,23,29,31,37,41,43,47 the exact respective counts are 3,6,12,6,9,24,12,18,12,18,21 (checked in the accompanying script). In particular all these local conditions have solutions avoiding every prime-form zero. Hensel and CRT give one fixed progression of (a,n) modulo 840 times the additional primes, on which the desired local squareclasses hold.

For infinitude we use Achenjang–Woo, Prime values of linear forms and a quadratic form: one proof and two arithmetic applications, arXiv:2611.16062v1, https://arxiv.org/html/2611.16062v1 . The authors' stated convex-region adaptation of Theorem A was rechecked this session in Remark 9.6 and the final paragraph of section 13.2. The six linear forms have pairwise independent homogeneous parts, and the quadratic is the Eisenstein norm of n+m*sqrt(-3). At primes in the modulus all forms are nonzero by construction; elsewhere at most eight projective directions are excluded in F_l^2, so the local factors are positive. Restrict to a fixed convex scaled rectangle with 0<n<m and both comparable to sqrt(X); the theorem gives a positive prime-count main term. Remove equalities of forms or finitely many fixed primes as in the previous exact-rank note; these do not exhaust that main term. Distinct tuples give infinitely many D because any fixed D has only finitely many divisors from which a,n can be chosen. This infinitude relies on the recent preprint and its stated region adaptation, not on a proof of that analytic input in this repository. We have checked the statement, not independently proved its analytic machinery.

Thus for each fixed b one may choose b mutually disjoint supports d_j, with each new d_j a square at all earlier packet primes and at every fixed place, and each individual E_(210*d_j) of exact rank two and trivial 2-primary Sha. In the corresponding multiquadratic group the d_j are independent because of their disjoint nonempty prime supports. This supplies a rational star (base plus b separate vertices), not rank control of the mixed products.

## 4. Why the straightforward ordered residue composition fails

One could strengthen the selection at an earlier packet prime l>10^6 to make EVERY later prime-form value a square modulo l, not just their product. This is possible locally: put n=1,m=t and examine the six polynomials
    t/210, t-1, t+1, 3t-1, 3t+1, 3t^2+1.
Their product has distinct geometric roots and degree seven; each nonempty subproduct is nonsquare. Expand prod(1+chi_l(f_i(t)))/64. The total nontrivial character-sum error in the numerator is at most 63*7*sqrt(l)=441*sqrt(l). Exclude at most seven roots, costing at most 448 in that numerator. Hence a simultaneous nonzero-square pattern exists when l>10^6. The threshold is deliberately conservative. All packet primes can be chosen above 10^6 by the same prime theorem with finitely many exclusions. CRT and the preceding admissibility argument then give arbitrarily many ordered packets under that external theorem. We do not assert both directions of every symbol are +1: reciprocity forbids this for pairs of primes 3 mod 4.

For any actual collection satisfying these ORDERED constraints, write the mixed Monsky matrix in the six core coordinates (3,5,7 in each half), and 14 coordinates for each active packet. In J, the cross block with an earlier packet row and later packet column is zero; the reverse block is w_later*w_earlier^t where w is the vector of [-1/p] bits. Each packet has exactly four primes 3 mod 4, so cross blocks have even row sums and leave all diagonal J entries unchanged. The fixed core entries are also unchanged because each packet product is square at the three core primes. Thus the principal packet matrices and core-to-packet couplings are exactly those read from either symbolic matrix in section 2.

For either epsilon let B be its 14-by-14 packet principal block in the order (seven x coordinates, seven y coordinates), and C its 6-by-14 core-to-packet block. Exact arithmetic gives rank B=12 and kernel basis
    v1=0001101 0111100,
    v2=0010011 0101001.
Both satisfy C*v_j=0. In each vector, the dot products of BOTH seven-coordinate halves with w are 1. Therefore z=v1+v2 is nonzero and both its w-dot products are zero. Extend z by zeros to all other packets and the core. It is annihilated by its own B, by C, and by every cross block, since the nonzero cross blocks are outer products of w vectors. Consequently each active packet supplies a separate radical direction of the full mixed Monsky matrix. For s active packets,
    pure 2-Selmer dimension of E_(210*prod d_j) >= s.
This is a symbolic theorem for every size and either choice of epsilon in each packet. In particular this natural composition cannot keep pure 2-Selmer dimension two for a mixed vertex containing three or more packets. For two packets, direct finite elimination of all four epsilon pairs gives dimension FOUR, already exceeding two. That latter statement is an exact four-case calculation, not an extrapolation from large numerical curves.

This does not prove that the mixed Mordell–Weil ranks are not two: a larger pure Selmer dimension can be accounted for by Sha[2]. Nor does it rule out other cross-symbol patterns or coupled geometric constructions. It specifically rules out the simple ordered-residue ansatz as a way to combine the known rank lower bound and constant pure Selmer upper bound.

## 5. Exact specialization and verification

One concrete tuple:
    a=16811, n=91631, m=3530310
    variable primes=16811,91631,3438679,3621941,10499299,10682561,37397662328461
    D=16899288422947071858330846873039740304870426396349410.
Trial division certifies all primes (within safe integer range), exact point identities use BigInt, and the actual Legendre matrix agrees with the symbolic case. Its rank is 18. Hence this is an unconditional single rational vertex locally compatible with E_210 and of exact rank two. Its analytic rank is not computed.

The accompanying script reconstructs the symbolic matrices, verifies the two packet kernel vectors and their coupling and w-dot identities, checks the actual prime tuple and points, all eleven small-prime local counts, and all 126 epsilon patterns for 1 through 6 active packets in the formal ordered-residue composition. These last are exact matrix checks, not a census of actual prime tuples for mixed vertices. All PASS. No class-group calculation, full repository suite, or proof assistant was run.

## 6. Handoff and next step

- Established the compatibility of the geometric lower bound with the Monsky upper bound and arbitrary finite local squareclass constraints for single rational packets. Infinitude and the ability to select arbitrary ordered packets rely on the cited recent theorem and its region extension. One actual tuple certified independently of that input.
- Established a uniform radical obstruction to the simplest ordered composition. The single-packet theorem is not a rational full-corank-two cube theorem; the mixed vertex ranks and their analytic behavior are unknown.
- Next: a genuinely coupled construction or cross-symbol selection that controls mixed Selmer kernels AND constructs independent mixed points. Even a successful rational cube would still need a rank-sensitive integral complex second-derivative coordinate and valuation bounds. No analytic rank-two infinitude, general BSD proof or priority claim.
