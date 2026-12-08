# BSD — arbitrary paired support via a half-dimensional isotropic reduction

Extends the semiprime progression at b8cd9fa4 and complements the local-symbol limitation at 9c4b3a6b. This is a symbolic conditional criterion, not a proof of arithmetic realization, analytic rank, or BSD.

## 1. Input

Use the admissible family E_(5610*b): y^2=x^3-(5610*b)^2*x and the two independent rational points of the preceding notes. The positive squarefree b is prime to 5610, equals 1 mod 24, and is a square in Q_5. Use the exact residual Monsky formula of theory-constructive-genus-one-generic-and-small-support.md. Over F_2 write u=[2/q], v=[3/q], w=[-1/q], l=[5/q], with 0 for +1. On variable primes J_ab=[q_b/q_a] for a!=b and J_aa=l_a+sum_(b!=a)J_ab (the anchor 5 has been deleted). Then
    S=[[D0,K],[K^T,H]],
    D0=diag(u)+u*u^T,
    K=J+diag(v)+v*v^T+u*w^T,
    H=diag(w)+w*u^T+u*w^T+w*w^T.
The pure 2-Selmer dimension is 2+nullity(S). Nonsingularity is equivalent, for these specializations with the two independent points, to rank E(Q)=2 and Sha(E/Q)[2^infinity]=0.

## 2. Pairing hypotheses

Partition the 2k variable primes into pairs I_i={q_i,r_i} with identical bits u_i,v_i,w_i,l_i inside each pair. Require each interpair 2x2 block J_ij (i!=j) to have even total entry sum. By reciprocity J_ji=J_ij^T+w_i*w_j*ones, so the condition is symmetric. Both rows of J_ij have common sum p_ij and both columns have common sum p_ji. Set s_i=sum_(j!=i)p_ij. These are additional hypotheses; the original prime-index sequence has not been shown to satisfy them. No restriction is imposed on the mutual symbol inside any pair.

## 3. Half-size determinant theorem

Use pair-sum vectors a_i=x_(q_i)+x_(r_i), c_i=y_(q_i)+y_(r_i) and complementary vectors x_(q_i),y_(q_i), where x,y denote standard vectors in the two halves. These form a basis, ordered with all sums first in pairs (a_i,c_i), then all complements in pairs.

The sum-vector space L has dimension 2k and is isotropic. For D0,H this follows from constant cross blocks and alternating within-pair blocks, whose totals vanish. For K the interpair J totals vanish by hypothesis, as do the totals of all rank-one corrections. Inside pair i put e_i=[r_i/q_i]; the J diagonals are l_i+e_i+s_i and l_i+e_i+w_i+s_i, and the off-diagonals e_i,e_i+w_i, so their total is zero. The diagonal v correction also has zero total.

In this basis S has form [[0,M],[M^T,N]], with N alternating and M of size 2k:
    M_ii=[[u_i,l_i+v_i+w_i+s_i],
          [l_i+v_i+s_i,w_i]],
    M_ij=[[0,p_ji],[p_ji,0]] (i!=j).
Indeed the within-pair column sums of D0,H are u_i,w_i; the first column and first row sums of K are respectively l_i+v_i+w_i+s_i and l_i+v_i+s_i. Between pairs all rank-one corrections vanish in the relevant two-entry sums. The x-sum/y-complement entry is the column sum of J_ij, p_ji; the y-sum/x-complement entry is the row sum of J_ji, also p_ji. This orientation matters if p_ij differs from p_ji.

Swapping block rows yields a block triangular matrix with diagonal blocks M^T,M. Since all basis changes are invertible over F_2,
    det(S)=det(M)^2.
Thus M nonsingular is the exact criterion for the conjunction of rank two and trivial 2-primary Sha, under these assumptions. L is Lagrangian in the nonsingular case; in the general case only isotropy and half dimension have been established.

There is also an exact singular-case formula. Put K0=ker M and h=dim K0. The kernel equations are M*y=0 and M^T*x+N*y=0. For y in K0 the second is soluble iff N*y is orthogonal to K0, using im(M^T)=(ker M)^perp. Each soluble y admits h dimensions of x solutions. Hence
    nullity(S)=2h-rank(N restricted as a bilinear form to K0).
The restriction is alternating, so this is even. This does not distinguish rank from Sha when nonsingularity fails.

## 4. Factorized criterion and directed parity matrix

If all interpair blocks have zero row and column sums (in particular if all four entries of each block are identical), M is block diagonal. Its exact nonsingularity criterion is
    u_i*w_i+(l_i+v_i)*(1+w_i)=1
for every pair. This generalizes the previous semiprime Pfaffian to arbitrarily many pairs, independently of all mutual symbols inside pairs. If all primes are 1 mod 24 with (5/q)=-1, each pair automatically passes its diagonal test. No realization by the genus-one sequence is claimed.

For those same bits with general even-total interpair blocks, M can be reordered as [[0,R],[R,0]], where R_ii=1+s_i and R_ij=p_ji. Nonsingularity of R, a k-by-k directed parity matrix, is equivalent to nonsingularity of S. R need not be symmetric.

## 5. Separate graph criterion without pairing

If every variable prime is 1 mod 4, w=0 and H=0. The block-row argument gives det(S)=det(K)^2 regardless of D0. Include the anchor 5, with v_5=1 and w_5=0. Full J is a symmetric graph Laplacian mod two, with edges corresponding to nonresidue symbols. The full v vector has odd weight because b=1 mod 24 gives sum_(q|b)[3/q]=0 and the anchor contributes one. Thus diag(v)+v*v^T is exactly the mod-two Laplacian of the complete graph on the vertices with v=1 (odd size, even degree). Adding it toggles those edges. K is the principal minor at 5 of the modified graph Laplacian. By the matrix-tree theorem det(K) is the parity of the number of spanning trees of that modified graph. Therefore odd spanning-tree count is the exact criterion, with no bound on omega(b) and no pairing assumption. This extends the earlier graph criterion restricted to primes 1 mod 24. The all-1-mod-4 hypothesis is not proved for the prime-index progression.

## 6. Handoff

- New result: paired-support determinant and exact nullity formula, factorized criterion for zero interpair parities, and arbitrary-support graph criterion when w=0.
- Dependencies: earlier Monsky reduction and two rational point independence proof; no additional analytic input.
- Verification: exact F_2 arithmetic on 1,400 synthetic matrices with 1–7 pairs (700 constant cross-block cases). Checked isotropy, every entry of M, equivalence of full and reduced nonsingularity, and factorized criterion for constant blocks. An initial check exposed an incorrect off-diagonal p index in a draft; corrected before the successful run. This was an algebraic sanity check, not an arithmetic census or proof by testing. No repository-wide test suite or formal proof checker was run.
- The intervening local-symbol-limit note correctly shows that individual local restrictions alone cannot ensure nonsingularity. The new criteria require additional global Legendre data, not implied by those restrictions. The exact realization gap, analytic rank, odd-primary Sha, and BSD remain open.
- No mathematical priority is asserted.
