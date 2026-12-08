# BSD — arbitrary-factor companion specialization: a fixed rank-six block and alternating residual form

Follow-up to theory-constructive-companion-monsky-reduction.md at adc89358. We remove all primality and squarefreeness requirements on the three factors of the companion sextic. We prove a uniform reduction of the pure 2-Selmer dimension to an alternating form on within-factor coordinates. This is a criterion for the conjunction of exact rank two and trivial 2-primary Sha, not a proof that every specialization satisfies the criterion, nor a proof that infinitely many do. It does not determine analytic rank or full Sha. No mathematical priority is asserted.

## 1. Statement

Let t>=3 be any odd positive integer divisible by 3. Set
    A=t^2-4, B=t^2+2, C=t^2+8, F=ABC, N=6F.
Write A=a*r_A^2, B=b*r_B^2, C=c*r_C^2 with positive squarefree a,b,c. The factors A,B,C are positive, odd, prime to 3, and pairwise coprime (their differences are 6 and 12). As their square divisors are prime to 6, the squarefree parts satisfy
    a=5 mod 24, b=11 mod 24, c=17 mod 24.
In particular all three have at least one prime factor. The squarefree part of N is n=6abc. The rational rescaling (X,Y)->(X/(r_A*r_B*r_C)^2,Y/(r_A*r_B*r_C)^3) gives an isomorphism E_N -> E_n. The earlier uniform proof of two independent rational points applies to N without squarefreeness; the isomorphism transfers this rank lower bound to n.

Let r=omega(a)+omega(b)+omega(c), where omega counts distinct prime factors. We construct explicitly an alternating matrix S of size 2(r-3) over F_2 such that
    s_2(E_n):=dim Sel_2(E_n/Q)-2 = 2+nullity(S).
Consequently det(S)=1 if and only if rank E_n(Q)=2 AND Sha(E_n/Q)[2^infinity]=0. Use the empty determinant 1 when r=3.

## 2. Fixed compressed matrix

Use the even Monsky formula exactly as stated by Watkins, Donnelly, Elkies, Fisher, Granville and Rogers, Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), 63–98, DOI 10.5802/pmb.9, https://www.numdam.org/item/10.5802/pmb.9.pdf , printed p.69 section 4.1 (PDF index 7 visually inspected).

Order the odd primes of n in the four groups G0={3}, GA={p:p|a}, GB={p:p|b}, GC={p:p|c}. Put l=r+1. Write u_p=[2/p], v_p=[3/p] for p!=3, and w_p=[-1/p], where [z/p] is the additive Legendre symbol (0 for +1, 1 for -1). Write U=diag(u_p), W=diag(w_p), and R with off-diagonal entries [q/p] and diagonal entries chosen for zero row sums. All operations below are over F_2. Then
    M=[[U,R+U],[R^T+U,W]]
has nullity s_2.

Let E be the l-by-4 group-indicator matrix; T=diag(E,E) embeds the eight-dimensional block-constant subspace in F_2^(2l). Multiplicativity and the congruences modulo 24 give the compressed matrix
    M0=T^T M T=[[U0,R0+U0],[R0^T+U0,W0]],
    U0=diag(1,1,1,0), W0=diag(1,0,1,0),
    R0=[
      1 1 1 1
      1 0 0 1
      0 0 1 1
      1 1 1 1].
These entries are valid even if a,b,c are composite: the off-diagonal sums are additive Jacobi symbols between coprime squarefree parts; the diagonal sums are forced by zero row sums.

For explicit verification the row-block sums of R at a prime p, with columns in order (0,A,B,C), are:
    p=3:  (1,1,1,1)
    p|a:  (v, u+v, u+v, v)
    p|b:  (v, w+v+u, w+v, u+v)
    p|c:  (v, w+v, w+u+v, u+v).
For off-diagonal groups reduce the original factors modulo p, using B-A=C-B=6 and C-A=12. Removing square factors does not change symbols since the factors are pairwise coprime. For instance [b/p]=[6/p]=u+v when p|a. The diagonal block sum follows from R*1=0. Summing these rows over each group gives R0 using the Jacobi symbols of a,b,c. In addition w=u for p|b or p|c, since t^2=-2 or -8 modulo such a p, so (-2/p)=1.

## 3. Two universal radical directions

In the block order (x_0,x_A,x_B,x_C;y_0,y_A,y_B,y_C), set
    z1=(1,1,0,0;1,0,1,0),
    z2=(1,0,0,1;1,1,0,0).
Directly M0 has rank 6 and kernel spanned by z1,z2 (see the checked invertible principal block below). Crucially their lifts T*z1,T*z2 lie in the radical of the FULL M, not merely of its compression. Here is a verification independent of numerical factorization.

A general combination of z1,z2 is
    x=(h+k,h,0,k), y=(h+k,k,h,0)
on the four groups. Use the row-block sums above for the top equation U*x+(R+U)*y=0. At p|a its value is
    u*h+v*(h+k)+(u+v)*k+(u+v)*h+u*k=0.
At p|b and p|c the value reduces to (w+u)*(h+k)=0. At p=3 it vanishes by substitution in M0's row (the singleton group means the compressed row is the full row acting on constant vectors).

For the bottom equation use R^T=R+w*w^T+W (w here the vector of all bits w_p), by quadratic reciprocity. The group sums of w are (1,0,1,0); hence w^T*x=h+k. Thus
    (R^T+U)*x+W*y=R*x+U*x+W*(x+y)+w*(h+k).
At p|a, R*x=v*(h+k)+(u+v)*h+v*k=u*h, while x+y=h+k there, so all terms cancel. At p|b, R*x=v*(h+k)+(w+u+v)*h+(u+v)*k=(w+u)*h+u*k, which vanishes after adding W*(x+y)=w*h and w*(h+k), using u=w; U*x=0. At p|c, R*x=v*(h+k)+(w+v)*h+(u+v)*k=w*h+u*k; U*x=u*k, W*(x+y)=w*k, and the remaining w*(h+k) cancels these terms. At p=3 again use the singleton compressed row. Thus both lifts are in ker M.

## 4. Uniform Schur complement and alternating residual form

Let I be the 2l-by-6 matrix of columns of T with zero-based indices (0,2,3,4,6,7), i.e. drop the x_A and y_A columns. The fixed matrix B0=I^T M I is the principal block of M0 on these indices. In row-string notation,
    B0=
    100011
    010001
    000111
    001100
    101010
    111000.
Its rank is 6. The kernel of M0 has coordinates x_A=h and y_A=k as above, so these six columns together with T*z1,T*z2 form a basis of the block-constant subspace.

Choose an arbitrary anchor prime in each of the four groups (3 in the singleton group). Let L consist of the standard coordinate columns in each x,y half corresponding to the non-anchor primes. The span of these columns is complementary to the block-constant subspace: within each group the value at the anchor uniquely determines the constant part. Thus L has 2(r-3) columns. Define
    H=I^T M L, J=L^T M L,
    S=J+H^T B0^(-1) H.
The fixed inverse is over F_2. Since T*z1,T*z2 lie in the full radical, changing basis to I,L,T*z1,T*z2 gives a block matrix with first two blocks B0,H;H^T,J and zero last two rows/columns. Standard congruence elimination gives B0 direct sum S direct sum zero_2. This proves the claimed nullity formula, without assuming any primes among A,B,C and without ignoring couplings between groups.

Moreover S is alternating. Indeed the diagonal of M is the vector (u,w), with u,w the full vectors of Legendre bits. For z=(0_l,1_l), we have M*z=(u,w) because R*1=0. Thus the bilinear pairing with z equals self-pairing with respect to M for every vector (over F_2). The vector z is block-constant, hence lies in the span of I and the two radical directions. After Schur elimination every residual vector is orthogonal to I, as well as to the radical, and therefore has self-pairing zero. Thus S is symmetric with zero diagonal. Its rank is even.

Equivalently form the simple graph on the 2(r-3) residual coordinates, joining i and j if S_ij=1. In characteristic two det(S) is the parity of the number of perfect matchings: in the determinant expansion all permutation terms with a cycle of length greater than 2 cancel in pairs by reversing such a cycle (choose the cycle containing the least index among those cycles); fixed points contribute zero by the diagonal condition; the remaining products are the perfect matching terms. This gives a combinatorial criterion. It is not a theorem asserting odd matching parity for every parameter.

## 5. Arithmetic conclusion and verification

The Kummer exact sequence yields s_2=rank+dim Sha[2]. The previous explicit points give rank>=2 for every permitted t, even when N is not squarefree. Hence
    det S=1 <=> rank=2 and Sha[2^infinity]=0.
The known points have odd index in the free rank-two lattice in this case, by the earlier mod-2 independence proof, preserved by rational isomorphism. If det S=0, no rank equality follows; the proved bounds are 2<=rank<=2+nullity S.

Exact binary matrix elimination checked the rank-six block and the full versus reduced formulas, including the radical lifts and zero diagonal of S, for five illustrative parameters (not a curve census):
    t     squarefree n       s_2  size(S) rank(S)
    3     5610               2       0       0
    9     3412794            4       2       0
    21    521534154          2       2       2
    27    93741978           2       4       4
    33    7791343770         4       4       2
The t=27 example meets none of the earlier prime/squarefree assumptions: A=725=5^2*29, B=731=17*43, C=737=11*67. The criterion proves rank exactly two and trivial 2-primary Sha on E_93741978. The matrix reductions are verification examples; the general proof is the block congruence above. No independent computer-algebra rank computation or formal proof-assistant verification was performed.

## 6. Remaining gap

There is now a necessary and sufficient finite algebraic criterion for rank two together with trivial 2-primary Sha for every parameter in the companion family. It does NOT prove that the criterion holds infinitely often. In particular removing primality hypotheses from the criterion does not establish that its determinant is nonzero for infinitely many t. No analytic rank, odd-primary Sha, or general BSD theorem has been established. Further progress toward an infinite exact-rank family would require an independent argument controlling the residual Legendre-symbol forms on infinitely many specializations, not an enumeration of individual parameters. The original universal rank-two converse remains blocked.
