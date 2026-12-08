# BSD — uniform Monsky reduction for the companion CM sextic

Follow-up to theory-constructive-family-cm-quotient-obstruction.md at 224ead57. We derive an exact smaller matrix controlling the pure 2-Selmer dimension of the companion family, allowing arbitrary squarefree A with B,C prime. A residue class criterion follows when t-2,t+2 are both prime. This is an unconditional implication for admissible specializations, not an unconditional infinitude result, an analytic-rank theorem, or BSD. No originality claim is made.

## 1. Setting and known lower bound

Let t>=3 be an odd positive multiple of 3, A=t^2-4, B=t^2+2, C=t^2+8, F=ABC, N=6F. Assume A is squarefree with distinct prime factors q_1,...,q_k, and B,C are prime. All factors are positive and pairwise coprime (odd and nonzero mod 3, with differences 6 or 12), so N is even squarefree. The previous note proved rank >=2 by explicit independent points
    P=(FB,F^2), Q=(-2FC/t^2,8F^2/t^3)
on E_N:y^2=x^3-N^2*x, including independence of their images with the two 2-torsion generators under full 2-descent. This does not assume BSD or finiteness of Sha.

All vector and matrix operations below are over F_2. Write [a/q]=0 for Legendre symbol +1 and 1 for -1. Define vectors u_i=[2/q_i], v_i=[3/q_i], w_i=[-1/q_i], and J with off-diagonal entries J_ij=[q_j/q_i] and zero row sums. Write U=diag(u), V=diag(v), W=diag(w). Since A=5 mod 24, the Jacobi symbols give sum u=sum v=1, sum w=0. Unlike the first family, the q_i need not be 1 mod 4, so J need not be symmetric.

## 2. Full even Monsky matrix

Reference: Watkins et al., Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), 63-98, DOI 10.5802/pmb.9, https://www.numdam.org/item/10.5802/pmb.9.pdf . Printed p.69 section 4.1 (PDF index 7) visually inspected. With odd prime order (3,q_1,...,q_k,B,C), the pure 2-Selmer dimension is the nullity of
    M=[[D_2,R+D_2],[R^T+D_2,D_-1]],
where R is the row-sum-zero Legendre-symbol matrix with R_ij=[p_j/p_i] off diagonal and D_a=diag([a/p_i]).

Here B=11 mod 24 and C=17 mod 24. Since B=6 and C=12 mod q_i, their symbols at q_i are u_i+v_i and v_i. Quadratic reciprocity gives their reverse symbols u_i+v_i+w_i and v_i. Similarly [q_i/3]=v_i+w_i. The remaining symbols are [B/3]=[C/3]=1, [3/B]=0, [3/C]=1, [B/C]=[C/B]=1. Using the zero row sums yields
    R =
    [1    (v+w)^T     1   1
     v    J+U+V       u+v v
     0    (u+v+w)^T   1   1
     1    v^T         1   1].
The diagonal blocks are D_2=diag(1,U,1,0) and D_-1=diag(1,W,1,0).

## 3. Exact reduction

Write a candidate kernel vector as (x_0,x,x_B,x_C;y_0,y,y_B,y_C). The six scalar equations at the external primes 3,B,C uniquely give
    x_B=w^T y,
    y_B=u^T x+w^T y,
    y_C=(u+v)^T y,
    y_0=u^T x+(u+w)^T y,
    x_0=u^T x+u^T y,
    x_C=(u+v)^T x+(u+w)^T y.
Indeed the top external equations are
    x_0=(v+w)^T y+y_B+y_C,
    x_B=(u+v+w)^T y+y_C,
    y_0=v^T y+y_B+y_C;
the bottom external equations give
    x_C=v^T x+y_0,
    y_B=x_0+(u+v)^T x+x_C,
    0=x_0+v^T x+x_B+x_C.
Solving gives the displayed six scalars.

Substitute into the remaining two vector equations. They become
    D x+K y=0,
    K^T x+H y=0,
where
    D=U+u u^T,
    K=J+V+v v^T+u w^T,
    H=W+w u^T+u w^T+w w^T.
Conversely these equations and the reconstructed scalars give the full kernel. Thus
    s_2=dim Sel_2(E_N/Q)-2 = nullity([[D,K],[K^T,H]]).

The reduced symmetric matrix S=[[D,K],[K^T,H]] is alternating (D and H have zero diagonal). Moreover J+J^T=w w^T+W by quadratic reciprocity; since J*1=0 and sum w=0, J^T*1=w. Using the vector sums in section 1 gives
    D*1=H*1=K*1=K^T*1=0.
Hence (1,0) and (0,1), with 1 the k-vector of ones, lie in the radical of S. Let S_bar be the matrix after deleting the last coordinate from each of the x and y blocks, in both rows and columns. Since each block can be decomposed as the span of the first k-1 coordinate vectors and the all-ones vector, this deletes exactly two known radical directions. In that basis S is congruent to S_bar direct sum the 2x2 zero matrix. Therefore
    s_2=2+nullity(S_bar).

In particular det S_bar=1 iff s_2=2 (empty determinant is 1). The Kummer exact sequence, full rational 2-torsion, and the explicit independent points give
    det S_bar=1 <=> rank E_N(Q)=2 and Sha(E_N/Q)[2^infinity]=0.
The equivalence is for the conjunction, not for rank two alone. If Sha[2]=0 all 2-primary torsion vanishes. No conclusion at odd primes is asserted. The known points generate the rank-two free lattice up to odd index when the criterion holds.

## 4. Four prime values: complete residue-class criterion

Suppose t>3 and the four values q_1=t-2,q_2=t+2,B,C are prime. Then k=2, u_1+u_2=v_1+v_2=1 and w_1=w_2. We have J_12=[4/q_1]=0, v_1*v_2=0, so K_12=u_1*w_2. Since D and H are alternating with all-ones radical in dimension two, both are zero. Since K and K^T kill ones, K is constant in all four entries and equals K_12 times the all-ones 2x2 matrix. Thus s_2=2 precisely when u_1=w_2=1. This is equivalent to q_1=3 mod 8, i.e. t=5 mod 8. Combined with t odd and divisible by 3 this means t=21 mod 24. Otherwise s_2=4, giving rank <=4 but not distinguishing rank two from higher rank or nonzero Sha[2].

The result uses exact algebra for an arbitrary number of factors, not extrapolation from numerical examples. Two checks of the full and reduced matrices by exact binary elimination were performed:
    t=9: primes (3,7,11,83,89), N=3412794, full rank 6, s_2=4, reduced rank 0.
    t=21: primes (3,19,23,443,449), N=521534154, full rank 8, s_2=2, reduced rank 2.
In the latter case the four values are indeed prime, by trial division up to their square roots (443 and 449 have no prime divisor <=21). Hence this specialization has rank two and trivial 2-primary Sha unconditionally. These two examples check the formula; they are not the general proof.

## 5. Limitation and next genuine arithmetic input

No infinitude of simultaneous prime values of t-2,t+2,t^2+2,t^2+8 has been established. The reduced matrix criterion does not require the two linear factors to be prime, but still assumes B,C prime and A squarefree. Proving infinitely many specializations satisfying it would require additional arithmetic input, not a census. The analytic rank, odd-primary Sha, and BSD leading coefficient are not established. General BSD and the earlier restricted rank-two converse remain open. No machine-formalized proof or independent computer-algebra rank calculation was performed.
