# Local lemma for the new regimes at 11 (D=2): R3 (and R2 at a degree-one place)   (candidate, for review)

Notation as in AR92 §1–2. K = unramified extension of Q11 of degree f (f=1: linear place, f=2: quadratic place),
k_K its residue field, H=K(zeta11), lambda=zeta11-1, v(lambda)=1, 11/lambda^10 ≡ -1 (mod lambda).
C: U^11 = b(1+3Y^2), b = kappa/4 ∈ K^*, theta = (1+2 omega)/3 (theta^2=-1/3), phi = 1-sigma.
Evaluation map: class of a degree-0 divisor -> (Y-theta)(divisor) ∈ (H(theta))^*/11; injective on J(H)/phi J(H)
by AR88/AR146 §2 (isogeny pairing with the rational dual generator). Index (Poonen–Schaefer Lemma 12.10):
#J(H)/phi J(H) = 11^5 if f=1 (AR91 §1: theta ∉ H, J(H)[phi]=0) and 11^(10+1)=11^11 if f=2 (AR92 §1).
Write n_f = 5 (f=1), 11 (f=2), i.e. n_f = 5f + (f-1).
AR92 §2 facts used: U_12(H) ⊂ H^*11; an 11th power in U_1 lies in U_11 and its depth-11 coefficient has absolute
trace 0; the depth-11 classes with nonzero trace form the unramified line; depth-j graded pieces have character chi^j.

## Setup: b not an 11th power, the point P0
Let tau be the Teichmüller lift of the residue of b and b/tau = 1+11h; b is not an 11th power iff L := h mod 11 ≠ 0.
Let b0 ∈ K be the Teichmüller 11th root of tau (the 11th-power map is bijective on k_K^*). Then
D0 := (b0^11/b - 1)/3 = (tau/b - 1)/3 has v(D0)=10 and leading coefficient Dlead = -L/3 · (11/lambda^10)·(-1) ∈ k_K^*
(precisely: D0/lambda^10 ≡ L/3 · ... ; only "nonzero, and square or not" matters below).
- Regime R2: Dlead is a nonsquare in k_K. Then AR92 §3 applies verbatim (for any f): Y0 = sqrt(D0) ∈ H'
  (unramified quadratic extension of H), generators are norms H'->H, local image = U_6(H) image, weights
  6,7,8,9,0 with multiplicity f and weight 1 (unramified line) with multiplicity 1. (Used: D=2 j=8 linear, f=1;
  j=1,7 quadratic, f=2.)
- Regime R3 (new): Dlead = y5^2 is a nonzero square in k_K. By Hensel (p odd) Y0 := sqrt(D0) ∈ H, v(Y0)=5,
  Y0/lambda^5 ≡ y5. So P0 = (b0, Y0) ∈ C(H), and iota P0 = (b0, -Y0) ∈ C(H).

## Lemma R3. In regime R3 the local image of J(H)/phi J(H) has exactly the following basis:
| depth j (weight j mod 10) | generator | leading coefficient of the evaluation | dimension |
|---|---|---|---|
| 5 | D5 = [P0 - iota P0] | -2 y5/theta | 1 |
| 6 | [(U,Y0+c lambda^6) - P0], Tr_{k_K/F11}(6 y5 c)=0 | -c/theta | f-1 |
| 7,8,9,10 | [(U,Y0+c lambda^k) - P0], c ∈ O_K | -c/theta | f each |
| 11 | [(U,Y0+c lambda^11) - P0], Tr(c/theta) ≠ 0 (only f=2) | -c/theta (unramified line) | f-1 |
Total 1+(f-1)+4f+(f-1) = 5f+(f-1) = n_f = index, so these classes span the image and the image equals their span.
(For f=1, c ∈ Z11 and the absolute trace of -c/theta from F121 to F11 is c(1/theta+1/thetabar)/... = 0 since
thetabar=-theta: there is no unramified class, in accordance with the index 11^5.)

Proof. Existence of the points: for Y = Y0 + c lambda^k, (1+3Y^2)/(1+3Y0^2) = 1 + (6 Y0 c lambda^k + 3c^2 lambda^2k)/(1+3Y0^2)
lies in U_(k+5). For k>=7 this is in U_12 ⊂ H^*11; for k=11 also. For k=6 it is in U_11 with leading coefficient
6 y5 c̄; it is an 11th power iff its absolute trace vanishes (AR92 §2), which is the stated hyperplane condition
(dimension f-1 over F11). In each case U := b0 · (ratio)^(1/11) ∈ H gives a point (U,Y) ∈ C(H).
Evaluation: (Y-theta)/(Y0-theta) = 1 + c lambda^k/(Y0-theta) ≡ 1 - (c/theta) lambda^k (mod lambda^(k+1)) since
v(Y0)=5>0. For D5: (Y0-theta)/(-Y0-theta) = 1 - 2Y0/theta + O(lambda^10) ≡ 1 - (2y5/theta) lambda^5, nonzero.
Independence: order the classes by depth; by AR92 §2 no nontrivial combination of classes of first nonzero depth
j in 1..10 can be an 11th power (an 11th power in U_1 lies in U_11), within one depth the coefficients -c/theta
are F11-independent by choice, and at depth 11 the class with nonzero trace is not an 11th power. Hence the
n_f classes are independent in H^*/11; by injectivity and the index they form a basis of the image. Weights:
g_a(lambda) ≡ a lambda, so depth j has character chi^j. QED.

Consequences used in D2-CLOSE.md:
- Local weights in R3: 0,7,8,9 (mult f), 6 (mult f-1), 5 (mult 1), 1 (mult f-1, unramified). No weights 2,3,4.
  (f=1, linear place of j=1,7: weights 0,9,8,7,5. f=2, quadratic place of j=8,10: 0,9,8,7 twice, 6, 5, 1.)
- R2 at f=1 (linear place of j=8): weights 6,7,8,9,0 once each, no unramified class (index 11^5).
- The weight-5 line is k_K·... = F11·(y5/theta); the weight-6 local subspace is {-c/theta : Tr(6 y5 c)=0}.
- Global consequence (AR92 §4 verbatim): for k=1..4 a global weight-k class localizes to 0 or to the unramified
  line at every place over 11, so d_k <= c(1-k) = 0. Weight 5 is ramified at the R3 place: handled by direct
  injectivity of the weight-5 ambient at the quadratic place (rank 2), see D2-CLOSE §3.
- Raw logs: v(Lambda(D_k)) = k-10 (engine, checked for every generator); the trace generators
  B_k = Tr_{H/K}(phi^(10-k) D_k) have integral raw logs and the rows in jquadR3.py / jR3R2b.py are their residues.
  The k=11 generator has raw log ≡ 0 (mod 11) and lies in N_9 (weight 1).

## R1 with P in a Weierstrass disc (j=10 linear place)
b ≡ 1 (mod 121), so b is an 11th power (AR91 applies verbatim: weights 0,6,7,8,9, generators near the rational
Weierstrass point W=(a,0), a=b^(1/11)). P (U=1, Y_P=(t0-R)/(t0+R), v11(Y_P)=1) lies in the residue disc of W.
Lambda_j(P-infty) = Lambda_j(P-W) (2(W-infty) is principal), computed by integrating U^j dU/Y = (6b/11) U^(j-10) dY
with U = a(1+3Y^2)^(1/11): Lambda_j = (6b/11) a^(j-10) sum_n binom((j-10)/11,n) 3^n Y_P^(2n+1)/(2n+1)
(j10lin.py; converges since v(Y_P)=1). Result P_lin = 6·(k=10 row)/... = [3,3,3,3,3] = (1/2)·row_10, first-layer
coefficient nonzero. The tangent formula c = 3 kappa X/(t0+X)^2 holds unchanged (t0+R is a unit).
