# BSD — exact three-prime criterion and sharp limits of fixed cross-factor data

Follow-up to theory-constructive-genus-one-governing-field.md at 7fb98888. We determine the three-prime complementary form symbolically, and for all variable primes 1 mod 4 characterize the full range of Selmer dimensions permitted by fixing cross-factor Legendre entries while leaving within-factor entries free. The latter is a theorem about formal matrix completions, not about actual elliptic denominator specializations. No claim of infinite exact rank two, analytic rank, odd-primary Sha, BSD, or mathematical priority.

## 1. Setting

Retain the selected prime-index progression and the actual two coprime nonsquare factors A,B of the signed normalized denominator. Put a=sf(A), b'=sf(B), b=a*b'. Both a,b' are >1, 1 mod 24, and nonresidues modulo 5. The residual alternating Monsky matrix on r=omega(b) variable primes is
    S=[[D0,K],[K^T,H0]],
    D0=diag(u)+u*u^T,
    K=J+diag(v)+v*v^T+u*w^T,
    H0=diag(w)+w*u^T+u*w^T+w*w^T.
Here u=[2/q], v=[3/q], w=[-1/q], lambda=[5/q], brackets are additive Legendre bits. J_ij=[q_j/q_i] off diagonal, J_ii=lambda_i+sum_(j!=i)J_ij. All arithmetic below is over F_2. The pure 2-Selmer dimension is 2+nullity(S), and two independent rational points are already established for actual specializations.

Write f,g for the two factor indicators (of a,b'), and U=<f,g>. From the preceding note, the sums of u,v,w on each factor are zero, while each sum of lambda is one. The restriction of D0,H0 to U vanishes. The K restriction is symmetric and nonsingular; explicitly, for t=f^T J g (the total cross-factor parity),
    Q=[[1+t,t],[t,1+t]], Q^(-1)=Q.
Indeed f^T J f=1+t, g^T J g=1+t by row sums and factor parity; g^T J f=t since reciprocity adds (sum_a w)*(sum_b' w)=0. All the corrections in K have zero restriction to U. Thus the four-space has Gram matrix [[0,Q],[Q,0]], equal to its own inverse, and splits off orthogonally.

## 2. Three variable primes: exact criterion

Suppose r=3. One of the two factors has a single prime p, the other two primes q,r0. (The use of r0 avoids confusing the prime with the support size r.) Relabel the factors if necessary. The singleton has u_p=v_p=w_p=0 and lambda_p=1. The two other primes have common u,v,w bits since their product is 1 mod 24. Put lambda_q=l, lambda_r0=1+l. Set
    alpha=[q/p]=[p/q],
    beta=[r0/p]=[p/r0],
    epsilon=[r0/q], [q/r0]=epsilon+w.
Then t=alpha+beta. In the order (p,q,r0),
    J=[[1+t,alpha,beta],
       [alpha,l+alpha+epsilon,epsilon],
       [beta,epsilon+w,1+l+beta+epsilon+w]].
We obtain the following necessary and sufficient condition for the conjunction of exact rank two and trivial 2-primary Sha on such a specialization:
    delta=1,
where
    delta = epsilon + v*(1+w) + w*l + alpha*(1+w)
            + (alpha+beta)*(u*w+(v+l)*(1+w)).
In fact choose the two remaining coordinate vectors x_q,y_q as complements to the four-space of section 1. Its Gram inverse is itself, so the off-diagonal entry of the projected two-space is
    delta=K_qq + d^T Q h + krow^T Q kcol,
    K_qq=l+alpha+epsilon+u*w,
    d=(0,u)^T, h=(0,w)^T,
    krow=(alpha,l+alpha+v)^T,
    kcol=(alpha,l+alpha+w+v)^T.
These columns are obtained by pairing x_q,y_q with the indicator vectors in each half. Substitution and reduction of squares of bits gives the stated formula. The diagonal entries are zero by alternation. Thus the remaining form is [[0,delta],[delta,0]], and the pure 2-Selmer dimension is 2 if delta=1 and 4 if delta=0. No claim about rank alone in the second case is made.

In particular epsilon occurs with coefficient one, and neither alpha nor beta changes when epsilon is toggled. This is a genuine exact arithmetic criterion for any actual three-prime specialization. It is not a theorem that any such specialization exists. The previously derived cross-factor identities control alpha,beta using the signed denominator characters and the single-prime bits (see governing-field note); they do not supply epsilon. This is the first residual obstruction beyond the semiprime case.

## 3. Arbitrary support when all variable primes are 1 mod 4

Now allow arbitrary r but assume w=0. We do not assume that all primes are 1 mod 24: u,v can be nonzero. Then H0=0, K symmetric, and the kernel equations are Kx=0 and D0*x+Ky=0. With D0 potentially nonzero, the correct formula is
    nullity(S)=2h-rank(D0|ker K), h=nullity(K).
This follows from the same kernel argument as in the paired-support note: y exists precisely when D0*x annihilates ker K. In particular S is nonsingular iff K is nonsingular (also immediate from det(S)=det(K)^2). If u=0 then D0=0, so the simpler equality holds. We will state the sharp completion result for K, and translate to pure Selmer dimensions only when u=0.

Because the restriction Q to U is nonsingular, K splits as Q and a symmetric complementary form Kc of size N=r-2. Fix one distinguished prime in each factor and let the other coordinate vectors supply a complement to U. Orthogonal projection to U^perp identifies this complement with V/U, V=F_2^r. For a prime i let c_i=( (Kf)_i,(Kg)_i )^T. In the remaining coordinate basis the complementary entries are
    (Kc)_ij = K_ij+c_i^T Q c_j.
The preceding actual cross-factor identities in the w=0 case give Kf=hvec+v*f, Kg=lambda+hvec+v*g, where hvec_i=[n0/q_i] and * denotes coordinatewise multiplication. Thus the c_i are fixed by the already derived row data. More generally, fixing all cross-factor entries of J and all individual bits fixes Q and all c_i, because Kf and Kg cancel within-factor off-diagonal entries against the diagonal row sums.

Split the complement into dimensions m=omega(a)-1 and n=omega(b')-1. Let C be its m-by-n cross block, with entries for distinct factors
    C_ij=J_ij+v_i*v_j+c_i^T Q c_j.
This is computable without any within-factor Legendre symbol once the cross-factor entries are given. Set k=rank(C). In particular rank(K)>=2+k. The remaining matrix is of the form
    Kc=[[X,C],[C^T,Y]].

## 4. All symmetric diagonal-block completions are formally available

Keep the individual bits and every cross-factor entry fixed. Formally toggle any one within-factor mutual Legendre bit. Since w=0, reciprocity requires toggling the corresponding symmetric pair of off-diagonal entries. The diagonals of J change at both endpoints to preserve the row sum. Thus the change in K is exactly
    (e_i+e_j)*(e_i+e_j)^T.
This vanishes when paired with U, so the orthogonal projection used in section 3 does not change and neither does C. If j is the distinguished prime of the factor, its restriction to the remaining coordinate complement is the single-coordinate diagonal matrix e_i*e_i^T (in that complement's coordinates). If neither endpoint is distinguished, the restriction is the two-coordinate rank-one matrix; adding the two single-coordinate diagonal matrices yields the elementary symmetric off-diagonal matrix. These matrices span every symmetric matrix of the appropriate size, including the zero-dimensional case. Consequently X and Y range independently over all symmetric matrices of sizes m,n in this formal completion space.

This assertion is at matrix level. It holds without assuming that any changed pattern is realizable by primes satisfying ord(P mod q)=4*l for the same l, or by the two actual factors of a denominator sequence. We do not claim a Chebotarev/CRT construction satisfying those arithmetic requirements.

## 5. Sharp rank range at fixed cross block

For arbitrary symmetric X,Y and fixed C of rank k, the ranks of Kc range over precisely the integers k,k+1,...,m+n. The lower bound follows because C is a submatrix. By independent changes of basis on the two halves, put C into rectangular diagonal form with k entries equal to one. The congruence transforms X,Y bijectively through all symmetric matrices. Set all their off-diagonal entries zero. For each of the k matched coordinate pairs the resulting 2-by-2 block can have rank one or two:
    [[1,1],[1,1]] has rank one,
    [[1,1],[1,0]] has rank two.
Each of the m+n-2k unmatched coordinates can contribute rank zero or one by its own diagonal choice. Thus every integer from k through m+n is attained. This proves sharpness and all intermediate ranks.

In particular, for N>0, k<=min(m,n)<N, so both a singular and a nonsingular complementary form are possible in the formal completion space, even with every cross-factor entry fixed. At N=0 it is necessarily nonsingular. Fixed individual bits, the signed-denominator character vector, and even the entire cross-factor block do not by themselves determine the nonsingularity of K. This strengthens the earlier formal local-symbol limitation to fixed cross-factor data. A new arithmetic restriction on within-factor symbols, or a mechanism bypassing them, is required to force the determinant using these data.

When in addition u=0 (e.g. all primes 1 mod 24), D0=0 and the possible formal pure 2-Selmer dimensions are exactly
    2,4,...,2+2*(N-k).
Thus for actual such specializations the upper bound is 2+2*(r-2-k), improving the previous bound if the projected cross block has positive rank. For w=0 without u=0 the same upper bound follows from nullity(S)<=2*nullity(K), but the exact attainable Selmer dimension range is not asserted. For an actual specialization the two independent rational points give the corresponding upper bound on rank; no analytic conclusion follows.

## 6. Handoff and verification

- Derived the exact three-prime formula by a symbolic two-dimensional Schur complement. All 128 bit patterns independently verified against the full six-by-six determinant.
- Derived the explicit projected cross block and proved the exact rank interval of symmetric completions with fixed cross data, including zero-sized factors. Exhaustive finite arithmetic verification over 177 cross blocks of sizes 0..3 per side, total size <=5, varying every symmetric completion, all PASS.
- Important qualification: for w=0 but u nonzero the kernel dimension of S is not necessarily twice the kernel dimension of K; the D0 restriction term is required. Only the determinant equivalence always holds. This distinction prevents a false Selmer dimension claim.
- No repository-wide test suite or formal proof checker was run. No new arithmetic specialization was found or claimed. The matrix completion theorem is not a construction of primes in the elliptic denominator sequence.
- Next: derive genuine constraints on within-factor symbols from the elliptic sequence (the cross-factor governing field alone cannot close the matrix argument). The exact-rank infinitude, analytic rank comparison, and BSD remain open.
