# BSD — composite-factor specialization and a graph criterion for the pure 2-Selmer rank

Follow-up to theory-constructive-family-prime-specialization.md at 3aaf1652. We remove the primality assumption on A=t^2+4, retaining squarefreeness of A and primality of B,C. The new uniform formula reduces the full Monsky kernel to a smaller graph Laplacian and a bilinear form. It proves exact algebraic rank two and trivial 2-primary Sha for a larger explicitly described class. We do not prove infinitude of the new class, analytic rank two, or full BSD. No originality claim is made.

## 1. Hypotheses and notation

Let t>=5 be an odd integer not divisible by 3. Put
    A=t^2+4=q_1 ... q_k, B=t^2-2, C=t^2-8, F=ABC, N=6F,
where A is squarefree, its q_i are distinct primes, and B,C are prime. The three factors are pairwise coprime (their differences are 6 and 12; they are odd and not divisible by 3). Every q_i is 1 mod 4 since -1 is a square modulo q_i (from t^2=-4). In particular all these primes are distinct from 3,B,C and N is squarefree.

The prior note theory-constructive-rank-two-family.md gives two independent rational points on E_N:y^2=x^3-N^2*x under the weaker assumption of any odd t>=5. No finite Sha hypothesis enters that argument.

Use [a/q]=0 for Legendre symbol +1 and 1 for -1. All matrices, sums and vector products below are over F_2. Define k-vectors
    u_i=[2/q_i], v_i=[3/q_i].
Because A=5 mod 24, multiplicativity of the Jacobi symbol gives sum u_i=sum v_i=1. Write U=diag(u), V=diag(v), and let J be the symmetric graph Laplacian with off-diagonal entries J_ij=[q_j/q_i] and diagonal entries chosen for zero row sums. Symmetry follows from quadratic reciprocity since each q_i is 1 mod 4.

Define
    K=J+V+v v^T,
    D=U+u u^T.
Both are symmetric, and K*1=D*1=0 where 1 is the all-ones vector.

## 2. Source and full Monsky matrix

M. Watkins et al., Ranks of quadratic twists of elliptic curves, Publications mathematiques de Besancon (2014), 63-98, DOI 10.5802/pmb.9, https://www.numdam.org/item/10.5802/pmb.9.pdf , printed page 69, section 4.1 (PDF index 7 visually inspected). For an even squarefree N the formula is
    M=[[D_2,R+D_2],[R^T+D_2,D_-1]],
where R is the Legendre-symbol matrix with zero row sums and D_a has diagonal entries [a/p_i] for the ordered odd primes of N. The pure 2-Selmer dimension s_2=dim Sel_2-2 is nullity(M).

Use the prime order (3,q_1,...,q_k,B,C). The residues B=23 mod 24, C=17 mod 24 and q_i=1 mod 4 give
    D_2=diag(1,U,0,0), D_-1=diag(1,0_k,1,0).
In block notation, direct reciprocity gives
    R =
    [ 1       v^T             1        1
      v       J+U+V           u+v      v
      0       (u+v)^T         1        1
      1       v^T             1        1 ].
Indeed B=-6 and C=-12 modulo each q_i, so their additive symbols are u_i+v_i and v_i respectively. Since q_i=1 mod 4 these symbols are unchanged on reversing the numerator and denominator. For the other pairs [B/3]=[C/3]=1, [3/B]=0, [3/C]=1, [C/B]=[B/C]=1. The diagonal entries follow from the row sums, using sum u=sum v=1. This verifies every block including the asymmetric pair (3,B).

## 3. Elimination of six coordinates

Write a vector in ker M as (x_0,x,x_B,x_C; y_0,y,y_B,y_C), where x,y are k-vectors. Let dot products denote F_2-valued sums. The equations belonging to 3,B,C in the two halves give
    x_B=0,
    x_0=y_0=u^T y,
    x_C=v^T x+u^T y,
    y_B=u^T x,
    y_C=u^T x+(u+v)^T y.
For clarity, the top three external equations first give x_0=v^T y+y_B+y_C, y_B+y_C=(u+v)^T y, y_0=x_0. The bottom three give x_C=v^T x+y_0, y_B=x_0+(u+v)^T x+x_B+x_C, and x_0+v^T x+x_B+x_C=0. Substitution yields exactly the displayed expressions.

The two remaining k-vector equations then become
    K x=0,
    K y+D x=0.
Conversely these two equations, with the six reconstructed scalars, imply all original equations. Hence the elimination is a linear isomorphism of kernels, not merely a bound:
    s_2 = nullity([[D,K],[K,0]]).

For H=ker K and h=dim H, let b be the restriction of the bilinear form with matrix D to H x H. Since K is symmetric, im K=H^perp under the standard dot product. Thus x in H admits y with K y=D x exactly when x lies in the radical of b. Each such x has a solution space for y of dimension h. Therefore
    s_2=2h-rank(b).                                    (1)
The matrix D is alternating (zero diagonal and symmetric in characteristic two). Its restriction is alternating and has the nonzero radical vector 1, since D*1=0 and K*1=0. In particular s_2=2 iff h=1: if h=1 then b=0; if h>=2 the solution space has dimension at least h+1>2. This also shows that s_2 is even.

## 4. Graph theorem

Construct an undirected graph G with vertices q_i. For i!=j put an edge precisely when
    [q_j/q_i]+[3/q_i]*[3/q_j]=1.
Equivalently start with the quadratic-nonresidue graph of the q_i and toggle the edges between pairs of vertices at which 3 is a nonresidue. The number of such vertices is odd by sum v=1; the symmetric matrix V+v v^T is exactly the mod-2 Laplacian of the complete graph on those vertices (its degrees are even). Consequently K is the mod-2 Laplacian of G.

The matrix-tree theorem (https://encyclopediaofmath.org/wiki/Matrix_tree_theorem , checked theorem statement) gives each principal cofactor of the integral Laplacian as the number tau(G) of spanning trees. The reduction mod 2 has rank k-1 exactly when this integer is odd: if rank k-1 then its one-dimensional kernel is spanned by 1, and its nonzero adjugate is a multiple of 1*1^T, so each principal cofactor is nonzero. The converse follows from any nonzero cofactor and the zero row sums. For k=1 use the empty tree and empty determinant, both counted as 1.

Combining this with (1) gives the uniform criterion
    s_2=2 <=> tau(G) odd.                               (2)
By the Kummer exact sequence and the two independent known rational points, (2) is equivalent to the simultaneous conclusions
    rank E_N(Q)=2 and Sha(E_N/Q)[2^infinity]=0.
Indeed s_2=rank+dim Sha[2], and Sha[2]=0 forces all 2-primary torsion to vanish. The subgroup generated by the known points has odd index in the free rank-two lattice in this case, by the prior mod-2 independence proof. This does not establish odd-prime saturation or any odd-primary Sha bound.

## 5. Two prime factors and an illustrative exact verification

If A=q*r has exactly two prime factors, precisely one of v_1,v_2 is 1. No edge is toggled and the graph has an odd number of spanning trees exactly when (q/r)=-1. If (q/r)=+1 then K=0, H=F_2^2 and D=0 (precisely one u_i is 1); equation (1) gives s_2=4, not a proof of rank four.

Example: t=19, A=365=5*73, B=359, C=353. These primes can be verified by trial division up to their square roots. The symbol (5/73)=-1 by quadratic reciprocity, since 73=3 mod 5. Therefore for N=277532130 the rank is exactly two and 2-primary Sha is trivial. As a consistency check the full 10x10 Monsky matrix at this example was constructed with exact Legendre symbols and its rank checked by binary elimination to be 8 (nullity 2). The previously prime-only condition did not cover this example. This single check is not the proof; the arbitrary-k elimination is the proof. In addition the four possible residue-bit patterns for a two-factor A were checked by binary elimination with either value of the mutual symbol; the predicted dimensions 2 and 4 agree. No broad curve census or proof-assistant verification was performed.

## 6. Scope and remaining question

The condition on A has been genuinely weakened, including arbitrarily many prime factors in the theorem's domain; it is not asserted that every k actually occurs with the retained prime conditions. We have not proved infinitely many t with both B and C prime, or that the graph condition is met infinitely often. The theorem does not prove analytic rank, the full Sha finiteness or BSD. It concerns a constructive subfamily, not the original universal rank-two converse.

For context, D. Zywina, There are infinitely many elliptic curves over the rationals of rank 2, https://pi.math.cornell.edu/~zywina/papers/Rank2.pdf (abstract and theorem statement retrieved in search), uses a varying elliptic-curve model and polynomial prime patterns supplied by Tao-Ziegler. That result does not by itself prove infinitude for this fixed-j quadratic-twist family. No such deduction is made here. A substantive next step would require a prime-value or other arithmetic theorem proving the graph criterion in infinitely many specializations, or a different construction avoiding simultaneous quadratic prime values.
