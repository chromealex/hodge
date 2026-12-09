# D37 — Closing the last twist of A^3+B^7=2^r (curve x^3+y^7=2)

Status: new computation 2026-12-09, NOT yet independently reviewed. Builds on AR45 (reduction of signed primitive
A^3+B^7=2^r, |A|,|B|>1, to r=21k+1, k>=1, via (3,3,7) and (7,7,3) known cases plus pure-field descent; AR45 itself
is still unreviewed).

## Claim
Let C: x^3+y^7=2 (genus 6, one point O at infinity), J its Jacobian.
1. rank J(Q) = 2.
2. The only rational point of C with T=y^2/x in 2Z_2 is O.
Consequently (with AR45) A^3+B^7=2^r has no solutions in coprime integers with |A|,|B|>1, r>=2: for r=21k+1 the
point (A/2^(7k), B/2^(3k)) lies on C with v_2(T)=k>=1.

## 1. Upper bound rank <= 2: (1-zeta3)-descent (desc37.py, output desc37_n7_out.txt)
Model z^3 = y^7 - 2 (z=-x). K=Q(zeta3), L=K[T]/(T^7-2), degree 14, disc -2^12 3^7 7^14.
- h(L)=1, bnfcertify(L)=1 (PARI 2.19). S={2,3,7}: S-class group trivial, dim L(S,3)=12, norm map rank 5, so
  H=ker N has dim 7.
- J(K)[1-zeta]=0 (T^7-2 irreducible over K), and rank J(Q)=dim_F3 J(K)/(1-zeta)J(K).
- At the prime v|3 of K: T^7-2 has factors of degree 1 and 6 over K_v, so dim J(K_v)[phi]=1 and the local image has
  dimension 1+g=7. Images of sampled K_v-rational divisors (K_v-points, sums over quadratic and cubic local points)
  span a 7-dimensional space, so they span the whole local image.
- Imposing only the condition at 3: dim Sel bound = 2. Hence rank J(Q) <= 2.
- Sanity check: the same script for x^3+y^5=2 gives local image 5 and bound 2 (agrees with AR40 and the reviewer).

## 2. Two independent classes
- P = (1,1) - O.
- (y^2+y+2)^3 + y^7 - 2 = (y^3+2y^2+2y+2)(y^4-y^3+3y^2+3y+3). Let R_1..R_4 be the points (x,y)=(y^2+y+2, y) with y a
  root of the quartic, and D = R_1+...+R_4 - 4O (rational). (D ~ minus the cubic divisor; the cubic's roots have
  v_2(y)=1/3 and are NOT in the infinity disc, so the quartic one is used.)
- The quartic is x^4+x^3+x^2+x+1 mod 2 (irreducible), so all y, x, T at R_i are 2-adic units.

## 3. Logarithms in the disc of O (logs37q.py, output logs37q_out.txt)
Chart T=y^2/x, z=1/y: z+T^3=2T^3 z^7, z=-T^3 h, h=1+Z h^7, Z=2T^21, h=sum binom(7j,j)/(6j+1) Z^j.
x=T^-7 h^-2, y=-T^-3 h^-1. Holomorphic basis x^i y^j dx/y^6, 7i+3j<=11, equals
(-1)^j T^(d-1) (-7 h^m - 2 h^(m-1) Dh) dT, d=11-7i-3j in {1,2,4,5,8,11}, m=4-2i-j, Dh=21 Z dh/dZ; c_{d,0}=+-7.
Over Q_2(2^(1/21)), X=x/2^(1/3), Y=y/2^(1/7) gives X^3+Y^7=1 with good reduction at 2; P, R_i and every point with
v_2(T)>0 lie in the residue disc of O, so I_d(T)=sum_j c_{d,j} 2^j T^(d+21j)/(d+21j) is the abelian logarithm.
Truncation j<=70, tail valuation >60.
- v_2(log P) = (-2,-1,-2,0,-3,-3), v_2(log D) = (2,0,0,2,-1,-1) in rows d=1,2,4,5,8,11.
- Minors M_ab = log_a P log_b D - log_b P log_a D: v_2(M_12) = -2 (so P,D independent; rank = 2),
  v_2(M_14)=-2, v_2(M_15)=0, v_2(M_45)=2.

## 4. The disc is empty
For a rational point Q with k=v_2(T)>=1: v_2(I_d(T)) = dk - v_2(d) (leading term dominates: j+21jk > log2(d+21j)).
Rank 2 forces det[log P, log D, log Q] = 0 on rows (1,4,5). The three terms have valuations
 v(M_45)+k = k+2,  v(M_15)+4k-2 = 4k-2,  v(M_14)+5k = 5k-2.
k=1: (3,2,3), unique minimum 2. k>=2: k+2 < 4k-2 <= 5k-2, unique minimum k+2. So det != 0: contradiction.
(Several other row triples also work; listed in logs37q_out.txt.)

## Open items before claiming
- Independent review of AR45 (reduction to r=21k+1, the label sieve, class numbers of Q(2^(1/7)), and the precise
  citations for (3,3,7) and (7,7,3)).
- Independent review of this note (descent local image, logarithm series).
