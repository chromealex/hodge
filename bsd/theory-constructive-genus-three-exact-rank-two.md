# BSD — infinitely many exact-rank-two congruent-number twists via a uniform Monsky certificate

Follow-up to theory-constructive-genus-three-one-quadratic.md at 8bdfcc84. We prove a uniform exact algebraic rank-two and trivial 2-primary Sha criterion for a new prime-value family, and give an actual prime tuple. Infinitude follows using the Achenjang–Woo preprint arXiv:2611.16062v1 and its authors' stated convex-region extension of Theorem A. The analytic input (including that extension) is not independently proved or peer-review-certified in this project. The finite-tuple implication is independent of that input. No analytic-rank result, odd-primary Sha finiteness, full BSD proof, or originality claim.

## 1. Statement

Let a,n be positive integers satisfying
    a=47 mod 840, n=11 mod 840, m=210*a>n.
Assume the seven positive integers
    a,n,m-n,m+n,3m-n,3m+n,Q=3m^2+n^2
are pairwise distinct primes outside {2,3,5,7}. Define
    D=m*n*(m-n)*(m+n)*(3m-n)*(3m+n)*Q.
Then D is positive squarefree with eleven prime factors. On E_D:Y^2=X^3-D^2*X,
    rank E_D(Q)=2, Sha(E_D/Q)[2^infinity]=0.
The two explicit rational points of the preceding note generate the free part up to finite odd index. Under the cited convex-region prime-value theorem there are infinitely many such D.

## 2. Exact symbol reduction

Order the ten odd primes as
    (3,5,7,a,n,m-n,m+n,3m-n,3m+n,Q).
Their residues modulo 840 in this order are
    (3,5,7,47,11,619,641,199,221,541).
Let [x/p] denote the additive Legendre symbol (0 for +1). Set u_i=[2/p_i], w_i=[-1/p_i]. Then
    u=1100110011, w=1011110100.
For J_ij=[p_j/p_i] when i!=j, define its diagonal by zero row sums. All symbols involving a fixed prime 3,5,7 are determined by these residues and quadratic reciprocity. For the six variable linear primes, write the coefficient pairs in variables (a,n) as
    (1,0),(0,1),(210,-1),(210,1),(630,-1),(630,1).
At a row prime a, a linear numerator A_j*a+B_j*n reduces to B_j*n. At any other row prime p_i with B_i=+/-1, it reduces to (A_j*B_i-B_j*A_i)*B_i*a. The constants are nonzero and have prime divisors only 2,3,5,7, so their Legendre bits are fixed by p_i mod 840. Thus each linear row has exactly one potentially unknown bit, namely [n/a] in row a and [a/p_i] in the other five rows. Put epsilon=[n/a]. Reciprocity between a and each other linear prime determines the latter five bits. Direct substitution of the six coefficient pairs gives the vector of six bits
    (epsilon,1+epsilon,epsilon,epsilon,epsilon,epsilon).
Reciprocity between the remaining pairs is consistent for both values, as checked by the explicit matrices below; no assumption on epsilon is made. For example, at the row m-n we have n=m mod p, giving [Q/p]=[4/p]=0. In general the symbols of Q at the six linear row primes are respectively those of (1,3,4,4,12,12) because the corresponding squared factors n^2 or m^2 are units. The reciprocal Q row is obtained by quadratic reciprocity. This determines all of J for each epsilon.

For epsilon=0 and 1, respectively, the rows of J are
    1101101010    1101101010
    1111000000    1111000000
    1111010100    1111010100
    0101010100    0100101010
    0011011110    0010100000
    1000011100    1001100010
    1000111110    1001000000
    1000001101    1001110011
    1000101001    1001010111
    0000000110    0000000110.
Every displayed row has even sum and every pair obeys J_ij+J_ji=w_i*w_j. This is a finite exhaustive symbolic reduction of the entire prime tuple, not a census of elliptic curves or an assumption of random Legendre symbols.

## 3. Uniform rank certificate

For positive even squarefree D, the Monsky matrix is
    M=[[diag(u),J+diag(u)],[J^T+diag(u),diag(w)]]
over F_2, and its nullity is the dimension of Sel_2(E_D/Q) modulo the rational 2-torsion Kummer image. Source: Watkins et al., Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), section 4.1, printed p.69, https://www.numdam.org/item/10.5802/pmb.9.pdf (PDF index 7 visually inspected). Both matrices above give exactly the same reduced row echelon form:
    10000000000000000000
    01000000000000000000
    00100000000000000000
    00010000000000000000
    00001000000000000000
    00000100000000000001
    00000010000000000100
    00000001000000000100
    00000000100000000001
    00000000010000000101
    00000000001000000000
    00000000000100000000
    00000000000010000000
    00000000000001000000
    00000000000000100101
    00000000000000010100
    00000000000000001101
    00000000000000000010
    00000000000000000000
    00000000000000000000.
There are 18 pivots (columns 1..17 and 19). Thus nullity is two. The standalone script reconstructs J from the coefficient pairs and residue symbols and verifies both reductions, rather than only testing the given matrix literals.

Recall from the preceding note the four rational points P1,P2,T0,T1 have first-coordinate Kummer classes
    (m-n)*(m+n)*(3m-n)*(3m+n),
    -m*n*(m-n)*(3m+n),
    -1,
    D.
The prime Q eliminates the coefficient of T1 in any relation, n eliminates P2, m-n eliminates P1, and -1 eliminates T0. Hence rank>=2 and P1,P2 are independent modulo torsion and doubles. The Kummer exact sequence then gives rank+dim Sha[2]=2, proving rank=2 and Sha[2^infinity]=0. Their independent classes modulo doubles also show that their span in the free Mordell–Weil lattice has odd index.

## 4. Infinitude: explicit local admissibility and the real sector

Take a=840u+47, n=840v+11, m=210a. The six integral affine-linear forms have pairwise independent homogeneous parts, and Q is the norm of n+m*sqrt(-3) in Q(sqrt(-3)); its two inputs are integer linear polynomials in separate variables (interchange u,v). At p=2,3,5,7, the seven prime candidates are constant and nonzero mod p, as verified by the residues above. For p>=11 the affine map (u,v)->(m,n) is bijective modulo p. The six linear zeros occupy six distinct projective directions, and the norm adds zero or two distinct directions according as (-3/p)=-1 or +1. Distinctness follows by substituting the slopes 0,+/-1,+/-3 and the direction m=0. At most eight out of p+1 directions are forbidden, so local factors are positive. As in the previous note the normalized local factor is 1-(-3/p)/p+O(p^-2), giving a positive convergent product by the quadratic Dirichlet Euler product.

N. Achenjang and K. Woo, Prime values of linear forms and a quadratic form: one proof and two arithmetic applications, arXiv:2611.16062v1 (11 Nov 2026), https://arxiv.org/html/2611.16062v1 , Theorem A, equations (1.4)-(1.6), Remark 9.6 and the final paragraph of proof of Theorem 10.1 were checked in HTML in this session. Theorem A as displayed counts over a full ellipse. Our congruences alone do NOT imply the positive sign sector; in an exploratory symbolic search across all 12 sign sectors no all-sector certificate was found. To apply the theorem here we explicitly use the authors' stated extension to convex regions, which they also invoke for their own rank-two application in the concluding paragraph of section 13.2. The region Q<=X, 0<n<m is convex in (u,v) and has area a fixed positive multiple of X. The required sector version gives a positive main term of order X/log X with smaller error. If one uses ONLY the displayed full-ellipse statement and does not accept the stated convex-region extension, infinitude in our sector is not established by this note. We have not reconstructed or independently verified the analytic argument behind either version.

Remove tuples with a fixed small prime or equality of two different linear forms; each such equality is an affine line and contributes O(sqrt(X)) points, each with at most O((log X)^6) weight. Proper prime powers among linear values contribute O(X^(3/4)*(log X)^7) weighted points by the same line count; Q is counted as a prime in the theorem. Equalities of Q to a linear form occur only in a bounded region. Consequently infinitely many tuples remain with all seven distinct primes outside {2,3,5,7}. Each fixed D has only finitely many possible a,n among its prime divisors, so infinitely many distinct positive D occur. This proves an infinite exact-algebraic-rank-two family with trivial 2-primary Sha using the cited recent theorem and its stated region extension. It is not conditional on Schinzel H, but its external analytic input is still a recent preprint and not independently audited here.

## 5. Concrete unconditional example

The explicit tuple
    a=8447, m=1773870, n=169691
gives the seven primes
    8447,169691,1604179,1943561,5151919,5491301,9468639366181
and
    D=251398945898609190730856497212413935039366774001970.
All seven primes were certified by trial division up to their square roots, not merely probable-prime testing. The congruences hold, and 0<n<m. Direct Legendre-symbol computation at these actual primes gives epsilon=1 and the second displayed J, with rank 18. Hence this particular curve has exact algebraic rank two and trivial 2-primary Sha independently of the preprint. No analytic rank computation is claimed.

## 6. Handoff and verification

- New result: uniform exact algebraic rank two and trivial 2-primary Sha for the explicit prime progression. Infinitude via the stated sector extension of Theorem A; actual specialized example independent of that input.
- Finite symbolic residue-class search was used to discover a congruence choice; the proof requires only the final two matrices and exact Legendre identities. Independent exact arithmetic reconstructed both, checked reciprocity, and obtained identical RREF with rank 18. Verified all primes of the concrete tuple by trial division and computed its actual matrix independently. Reproducible script bsd/genus-three-exact-rank-two-check.mjs accompanies this note. No full repository test suite or formal proof checker was run.
- Important distinction: algebraic rank two plus trivial 2-primary Sha does not establish analytic rank two. The universal BSD problem and even the analytic rank comparison for this infinite family remain open. No priority claim or independent peer review.
