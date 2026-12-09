# PROOF-AR28 — Redei genus filter and strengthened class-number divisibility

## 1. Scope and definitions

Retain AR26–27: D>0 squarefree, D=7 mod 8, D=ab with a,b>1, positive odd x,y, a*x^2+b*y^2=2^r, r>=3. Let G=Cl(Q(sqrt(-D))), h=|G|, P the class of a prime above 2, m=ord(P). By AR27 such a nonunit partition exists iff m is even; its unordered pair a,b is unique, and r-2=n0*k with n0=m/2 and positive odd k. The Beal subcase additionally requires both powered terms to have maximal power depth >=3.

Write D=l_1*...*l_t. Encode Legendre symbols +1,-1 by bits 0,1. For i!=j put M_ij=bit((l_j/l_i)), M_ii=sum_{j!=i} M_ij in F2. Let c_i=bit((2/l_i)), v_i=1 iff l_i|a, and e=t-1-rank(M). The vectors v and v+1 describe the same unordered partition. This unsigned numerator convention is verified below; no assumption that M is symmetric is used.

## 2. Linear genus condition and exact local candidate counts

Reducing the conic at l_i gives (b/l_i)=(2/l_i)^r for l_i|a and (a/l_i)=(2/l_i)^r for l_i|b. The remaining coordinate must be a unit by the equation. Thus exactly the local quadratic character conditions are
 Mv=(r mod 2)c.
The i-th component sums M_ij over the opposite part. The row sums of M are zero. By quadratic reciprocity the column sum at l_i is zero: for l_i=3 mod4 the number of OTHER primes 3 mod4 is even, since D=3 mod4, and for l_i=1 mod4 all reciprocity signs are positive. Also sum(c_i)=0 since (2/D)=1. Consequently the image and c lie in the same even-parity hyperplane.

For even r the number of nontrivial unordered partitions satisfying the genus equations is exactly 2^e-1. For odd r it is zero if c is outside the image; if c is in the image it is 2^e when c!=0, and 2^e-1 when c=0. Indeed every soluble affine system has 2^(e+1) vectors, identified in complement pairs, and the trivial partition is removed if present. These counts are NOT counts of actual conics in general.

## 3. Full-rank exact conic criterion

Use Gauss's genus theorem: G/2G identifies with the even-parity character vectors; the class of an ideal prime to D has characters (norm(I)/l_i). The ramified classes I_a generate G[2], with only the relation from the full prime set (AR27 and genus theory). The natural map G[2] -> G/2G is represented by M on v modulo the all-one vector. To check this convention directly, the binary quadratic form (a,a,(a+b)/4) of discriminant -D represents I_a (its inverse is itself). Here a+b=0 mod8 since ab=7 mod8. Its values modulo primes dividing a are b*y^2/4, and modulo primes dividing b they are a*(x+y/2)^2. A represented positive integer coprime to D can be chosen by CRT; the resulting genus characters are exactly the opposite-part symbols in section 2. This also handles a=1 or b=1 as the trivial class. Thus e equals the 4-rank of G, because each cyclic 2-primary factor of order >=4 contributes one dimension to G[2] intersect 2G. The image of P is c.

If e=0, the Sylow 2-subgroup of G is elementary abelian and the natural map G[2] -> G/2G is an isomorphism. If c=0 then P has odd order and there is no nonunit conic partition by AR27. If c!=0 then m has v2(m)=1, and its unique order-two power P^(m/2) has genus vector c, because m/2 is odd. Hence the unique local nontrivial partition Mv=c is exactly the actual AR27 partition, and all its conics have odd r. This is a complete decision of ordinary conic existence and the partition when rank(M)=t-1, WITHOUT calculating the class number or order; not a decision of the two simultaneous perfect-power conditions.

For arbitrary e, c!=0 implies even m and hence a unique actual partition; c=0 with e>0 is inconclusive. If c is outside the image, any actual conic must have even r. Even r necessarily requires e>=1. None of these conclusions depends on a finite discriminant scan.

An elementary infinite excluded family is D=17*l with l prime, l=7 mod136. Both (2/17) and (2/l) are 1, while (l/17)=(7/17)=-1 and reciprocity gives (17/l)=-1. Then e=0,c=0; Dirichlet supplies infinitely many l. This example already follows directly from section 2 and is not claimed new.

## 4. Strengthened class-number divisibility

Suppose m=2^s*u is even, u odd, s>=1, and put delta=1 when c=0, otherwise 0. Then
 2^(t-1+e+max(0,s+delta-2))*u divides h.

Proof: the Sylow 2-subgroup has t-1 cyclic factors and exactly e of them have order >=4, hence v2(h)>=t-1+e. Its largest cyclic factor has order >=2^s because P has 2-primary order 2^s. If c=0, P belongs to 2G and this cyclic factor must have order >=2^(s+1). The extra exponent above 2 in a cyclic factor therefore increases the baseline by at least max(0,s+delta-2). If e=0 then s+delta<=1 for even m and the same formula holds. Finally u|h by Lagrange and u is odd. QED.

In the least branch k=1, put n=r-2=2^v*u with u odd. Then s=v+1 and the necessary condition becomes
 2^(t-1+e+max(0,v+delta-1))*u | h.
For general odd k the same v=v2(r-2), but u is the odd part of (r-2)/k; it must not be replaced by the odd part of r-2. The new divisor is at least as large in divisibility order as the AR27 divisor 2^(t-1)*n0: if s>=2 then e>=1, and if delta=1 then e>=1. For c=0 and m even the new bound implies at least 2^t*n0|h, twice the AR27 divisor. For full rank it equals AR27. This is an exact class-number filter for all D, but not a uniform bound when D grows.

Concrete constructed test of the principal-genus even-order branch: 23+41=64, D=943, both characters at 2 positive. Since r=6 and r-2=4, AR27 forces n0=4 (the only divisor of 4 with odd quotient), so m=8. This conic is not a Beal solution.

## 5. Provenance and limitations

Classical background: Gauss's principal genus theorem (D. Cox, Primes of the Form x^2+ny^2, section 6, Theorem 6.1); P. Stevenhagen, Redei reciprocity, governing fields and negative Pell, Math. Proc. Cambridge Philos. Soc. 172 (2022), 627–654 (arXiv:1806.06250), section 3, 4-rank via G[2] -> G/2G; S. Sasaki, Distribution of Galois groups of maximal unramified 2-extensions over imaginary quadratic fields, DOI 10.1017/nmj.2018.16, Proposition 2. Actual preliminary web searches 2026-12-09 concerned Redei rank, genus characters and generalized Fermat distinct exponents. Sources establish the classical group facts, not a priority claim for our application. The combined exact full-rank decision, counts, and stronger divisibility filter are recorded as PRIORITY UNRESOLVED; they may be routine consequences already known. No exhaustive literature audit or independent review.

The central goal, showing the least conic terms cannot BOTH have power depth >=3 for every D, remains unresolved. No new unconditional unrestricted Beal signature, no universal upper bound on r, no coverage of dyadic-leg case, no proof of Beal. Mac BNF untouched.

Reproduce node beal-search/verifyAR28.mjs. Exact BigInt tests reuse AR27's D<=511 fields with a single constructed D=943 control, not an enlarged discriminant sweep. The first regression reached its coverage assertion but lacked a principal-genus even-order example; the constructed control supplies it. Synthetic finite abelian groups test the divisibility independently. No actual Beal counterexamples are asserted.
