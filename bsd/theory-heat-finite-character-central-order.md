# BSD heat — finite Kummer character and central L-order decomposition

Continuation of HEAT-008 at 89e57848f3d27d526328deea072564bf9d3a470a. This stage gives an exact finite-level reduction to central orders over number fields and a square-Frobenius correction. It does NOT evaluate those orders, prove convergence of the original central prime sum, or establish BSD.

## 1. Inputs and priority audit

Use the CM family E_D:y^2=x^3-D^2*x over Q, K=Q(i), fixed good split auxiliary prime p>=5 and r=1,2 marked points with full affine Kummer image from HEAT-006/007. For N>=1 put R=Z/p^N, T=R^2, M=K(E[p^N],p^(-N)P_1,...,p^(-N)P_r), G=Gal(M/Q). The index-two subgroup G_+=Gal(M/K) has full diagonal-unit affine image; G_- has anti-diagonal linear parts. Write an element g=(F,C) with translation columns C. Define
    d_N(g)=log_p |T/(im(F-I)+im C)|,
    S_N=mean_(G_+) d_N, I_N=mean_(G_-) d_N,
    c_N(g)=d_N(g)-S_N on G_+, d_N(g)-I_N on G_-.
At eligible good unramified primes, this is precisely the centered truncated quotient of HEAT-008. The means S_N,I_N are finite rational numbers.

Literature checks 2026-12-09: Mark L. Lewis, On a theorem of Artin and the dimension of the space spanned by the rational valued characters of a group, published Nov 15 2026, DOI 10.1007/s13366-026-00876-4, https://link.springer.com/article/10.1007/s13366-026-00876-4, Theorems 1–3 (web text checked), explains the known cyclic-permutation character basis. Thomas Oliver, Automorphicity and mean-periodicity, JMSJ 69 (2017), 25–51, DOI 10.2969/jmsj/06910025, https://www.jstage.jst.go.jp/article/jmath/69/1/69_25/_pdf/-char/en, printed p.39 (zero-based PDF page 14 visually checked), states the CM Hecke L-factorization over arbitrary number fields. Parity of ranks of Jacobians of curves, DOI 10.1112/plms.70083, Theorem 1.5 (publisher text checked), illustrates established relations between permutation representations and L-functions. Searches for Kummer division fields and weighted Frobenius prime sums returned related Artin L-function and Brauer-relation literature; no exhaustive specialist priority audit. Fité–Sutherland Corollary 3.8 remains the known fixed-level angular input from HEAT-007. Candidate contribution is only the specific marked quotient square identity and the resulting central correction, not Artin induction, CM continuation, or general Euler prime-power expansion.

## 2. A rational permutation-character realization

For any g and positive k, the affine power has linear part F^k and translations C_k=(I+F+...+F^(k-1))C. Both F^k-I and C_k have images contained in im(F-I)+im C: modulo im(F-I), F acts as identity, so C_k is congruent to kC. Consequently d_N(g^k)>=d_N(g). If gcd(k,ord(g))=1 choose a positive j with g=(g^k)^j and get equality. Conjugation preserves d_N: changing torsion basis transforms the entire quotient, and changing a division-point origin adds columns in im(F-I). Thus d_N and c_N are rational class functions constant on generators of conjugate cyclic subgroups (the splitting type is also constant on such generators).

Let H range over representatives of conjugacy classes of cyclic subgroups of G, and chi_H(g)=#(G/H)^g. These functions form a Q-basis of the rational functions on conjugacy classes of cyclic subgroups: evaluate on a generator of each cyclic subgroup J; chi_H is zero unless J is conjugate into H, and chi_J(generator J)=|N_G(J)|/|J|>0. Ordering by subgroup size gives a triangular matrix with nonzero diagonal (equal-sized distinct conjugacy classes cannot contain each other). Hence unique rational b_H satisfy
    c_N=sum_H b_H chi_H.
Choose positive integer m clearing all denominators, n_H=m b_H. Since c_N has mean zero separately on the two cosets, its inner products with the trivial character and the CM quadratic character are both zero. This removes those two constituents in the virtual representation, not every twist. No positivity is asserted.

Let F_H=M^H and let L_H^*(s) be the L-function of E over F_H with factors over the finite set of rational bad or M-ramified primes (also p) omitted. Set
    Z_N(s)=prod_H L_H^*(s)^(n_H).
By CM Hecke-character theory every such base-change L-function is meromorphic (indeed entire before removing local factors); the omitted finite factors are nonzero and finite near s=1 by local weight bounds, so their removal does not change central order. The CM Hecke description holds whether or not F_H contains K (see Oliver p.39). Therefore Z_N is a nonzero meromorphic function. Define
    R_N=(1/m) ord_(s=1) Z_N
       =sum_H b_H ord_(s=1)L(E/F_H,s).
Negative R_N is possible in principle for a virtual combination; no sign bound is proved.

For Re(s)>3/2 the absolutely convergent Euler logarithm is
    (1/m) log Z_N(s)
      =sum_(ell eligible) sum_(j>=1)
          c_N(g_ell^j)*(alpha_ell^j+beta_ell^j)/(j ell^(js)).       (1)
Proof: for each H, the action of g_ell on G/H has cycles of length f corresponding to primes of F_H over ell of residue degree f. A cycle of length f contributes f fixed points to g_ell^j iff f divides j. Its base-change Euler logarithm uses alpha^f,beta^f and norm ell^f; setting j=f*k exactly reproduces the fixed-point coefficient divided by j. Sum over cycles and H. This proof avoids any unproved Artin holomorphy theorem. Real logarithms are valid on the initial real half-line because local factors there are positive.

## 3. Exact inert square identity

For g in G_- write F=[[0,u],[v,0]], t=uv a unit, so F^2=tI, and set a_N=min(N,v_p(t-1)). We prove
    d_N(g^2)=d_N(g)+a_N.                                     (2)
If t-1 is a unit then F-I and F^2-I are invertible and both lengths are zero. Otherwise t=1 mod p, and since p is odd Hensel lifting gives a unit lambda in R with lambda^2=t, lambda=1 mod p. F is conjugate over R to diag(lambda,-lambda): its two eigenspaces are free rank-one direct summands (use the explicit eigenvectors (u,lambda),(u,-lambda), with unit determinant -2u lambda). In those coordinates write C=(U;V). Then F-I=diag(lambda-1,-lambda-1) has a unit in the second coordinate, and d_N(g) is the cyclic length of R/(lambda-1,U). Since lambda+1 is a unit, v_p(lambda-1) capped at N equals a_N. For g^2 the torsion columns give (t-1)R^2 and translations are ((1+lambda)U;(1-lambda)V). The second row translations lie in (t-1)R and the first row is a unit multiple of U. Thus the quotient is the direct sum of R/(t-1,U) and R/(t-1), proving (2) also when t=1 in R.

On the inert coset t is a uniform unit by the full image. Put
    A_N=E_(G_-) a_N
       =p/(p-1)^2*(1-p^(-N)).
This follows by summing Pr(a_N>=k)=1/((p-1)p^(k-1)), k=1..N. Since g^2 belongs to G_+,
    J_N=E_(G_-) c_N(g^2)=A_N+I_N-S_N.                       (3)
This is not in general zero despite c_N having conditional mean zero. Centering c_N(g) does not center c_N(g^2).

## 4. The central logarithmic coefficient via base-change orders

Define x_ell=a_ell/sqrt(ell), and for real delta>1/2 define
    P_N(delta)=sum_(ell eligible) c_N(g_ell) a_ell / ell^(1+delta).
Write Q_N(delta) for the j=2 part of (1) at s=1+delta:
    Q_N(delta)=1/2 sum_(ell eligible)
               c_N(g_ell^2)(x_ell^2-2)/ell^(1+2delta).
All j>=3 terms, denoted V_N(delta), converge absolutely and uniformly for real delta>=0 by Hasse and |c_N|<=2N. Q_N converges absolutely for delta>0. Over split primes, fixed-level conditional angular equidistribution for the class function c_N(g^2) and the arcsine second moment 2 gives mean zero for c_N(g^2)(x^2-2). Over inert primes x=0, finite Chebotarev gives conditional mean -2J_N. The full prime mean is therefore -J_N.

If a bounded prime sequence has prime mean mu then
    sum_l b_l/l^(1+2delta)=mu log(1/delta)+o(log(1/delta))
as delta decreases to zero. Indeed partial summation for the cumulative centered sequence o(pi(t)) bounds its tail by epsilon times the corresponding prime sum; the finite prefix is O(1). The unweighted prime sum is log(1/delta)+O(1) from log zeta(1+2delta), with higher prime powers absolutely bounded. Thus
    Q_N(delta)=-(J_N/2) log(1/delta)+o(log(1/delta)).          (4)

For delta>1/2 equation (1) gives P_N=(1/m)log Z_N-Q_N-V_N. Define the REAL REGULARIZED expression for small positive delta by
    P_N^reg(delta)=(1/m)log|Z_N(1+delta)|-Q_N(delta)-V_N(delta).
The definition is meaningful in a sufficiently small punctured real interval because Z_N is meromorphic and not identically zero. It agrees with the original Euler sum where absolutely convergent; intermediate real zeros/poles may obstruct a single holomorphic logarithm. This is a regularization by L-functions, NOT a proof that the original series converges for 0<delta<=1/2 or at delta=0. Near the center, (1/m)log|Z_N(1+delta)|=R_N log delta+O_N(1). Combining with (4) proves
    P_N^reg(delta)=(-R_N+J_N/2) log(1/delta)
                   +o_N(log(1/delta)).                     (5)
In particular the coefficient in the NEGATIVE signed sum of HEAT-008 is R_N-J_N/2 under this regularization. A bound on the actual prime sum requires further analytic input. Even the regularized coefficient is unknown until R_N is controlled. No use of BSD, GRH, or interchanging N with delta was made.

For fixed p,r, HEAT-007 gives S_N->S=2s_r+e_r, I_N->I=s_r by dominated convergence in Haar. Hence J_N->p/(p-1)^2+I-S. There is no uniform control of R_N, the error in (5), or the convergence of regularized sums as N increases. The finite-level rational character has no trivial or CM-quadratic constituent, so the central order of the original L(E/Q,s) is not isolated by this projection. The arithmetic analogue sum_H b_H rank E(F_H) is likewise a virtual multiplicity by Frobenius reciprocity and Galois descent of E(M) tensor Q; this does not establish equality to R_N. This is a precise obstruction, not a proof of BSD.

## 5. Exact finite check and handoff

The companion script independently computes the length of the cokernel of a 2-by-k matrix modulo p^N from its Smith minors, adding implicit p^N identity columns (equivalent to min of all ordinary 2-minor valuations and N plus the least capped entry valuation). It checks (2) exhaustively for F=[[0,t],[1,0]] and all translation columns at p=3,5, N=1,2, r=1,2 except p=5,N=2,r=2. This suffices for arbitrary u,v by a diagonal basis change; p=3 is a purely algebraic model. 55,132 cases across 7 configurations PASS in JavaScript. No analytic-rank values, actual prime sums, full Node suite, or proof assistant checked. The exact character basis and analytic identity are proved in the text, not by the test.

Record HEAT-009 in ORIGINAL-PROOFS.md as candidate, priority pending. Next: investigate whether rational character weights can be chosen to isolate a controlled family of central orders, or show an obstruction via representation multiplicities. Do not equate regularized and genuine prime sums or claim a rank converse.
