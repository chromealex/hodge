# BSD heat — the identity behind C_(34,p)=1/2 holds modulo prime powers and at p=3, 17

Continuation of HEAT-045, Section 4.1. There the concrete target was the finite-sum identity
    (34/q) S_q = -N_q j_(q,p)^2   (mod p),
which is exactly C_(34,p)=1/2 at the admissible pair (p,q) (Thms 1.1(i) and 8.2: M_2 = (34/q)S_q/2 = -C N_q j^2). We asked whether its two sides have a meaning that does not depend on p. **Result: experimentally yes.** The identity holds modulo the WHOLE odd part of (q-1)/2 prime to N_q, including high prime powers and the primes 3 and 17, which lie outside Jaswal's theory. No proof.

## 1. Definitions for a composite modulus

Fix a prime q=1 mod 4, q!=17, N_q=#E34(F_q), and let m be the largest divisor of (q-1)/2 with gcd(m, 2N_q)=1.
- S_q mod m: the quaternion sum of Thm 8.2 with integer discrete logs, S_q = sum_h ind_g(h)^2 s(J_h) w_17(J_h). It is well defined mod (q-1) for a fixed primitive root g. We also record S0 = sum_h s w and S1 = sum_h ind_g(h) s w.
- j_q mod m: Def. 4.1 with p replaced by m. Put Y = m^(-1) X in E(F_q), which exists since gcd(m,N_q)=1, and U(X) = Psi_m(Y)/d_X, where Psi_m is the m-th division polynomial (same recursion). At a formal point, U = z_X/d_X; the formal-group argument of HEAT-033 Section 3 works for any m prime to q. W = U(X+)/U(X-) and 4 j_q = ind_g(W) mod m. For m=p this is exactly HEAT-033. The Psi_m are compatible: Psi_ab(Y) = Psi_a(bY) Psi_b(Y)^(a^2), so log W_m reduces to log W_p mod p.

## 2. Results (script heat-c34-integral-identity-check.mjs)

All primes q=1 mod 4, q<=100000, q!=17 with m>1: **4753 values of q, 0 failures** of (34/q) S_q = -N_q j_q^2 mod m. Every case also has S0 = S1 = 0 mod m (checked for q<=30000), i.e. the quaternion element lies in I^2 of (Z/m)[F_q^x/(F_q^x)^m], so S_q/2 really is its second augmentation coefficient.

The modulus m contains the following:
- prime powers p^e with e>=2 (number of rows in brackets): 3^2 (408 rows), 3^3 (143), 3^4 (43), 3^5 (15), 3^6 (5), 3^7 (2), 5^2 (156), 5^3 (27), 5^4 (6), 5^5 (1), 7^2 (81), 7^3 (12), 7^4 (1), 11^2 (36), 11^3 (3), 13^2 (26), 13^3 (2), 17^2 (14), 19^2 (10), 19^3 (1), 23^2 (9), and squares of 29, 31, 37, 41, 43, 47, 53, 59, 67, 71, 73, 103, 157;
- the prime 3 in 1785 rows, and the bad prime 17 in 282 rows.
Six rows have j_q=0 mod m, and there the quaternion side vanishes as well.

Why this is new information. For squarefree m the result follows from the prime case by CRT, so it adds nothing to HEAT-036. Prime powers are different. Jaswal's theory works in F_p[G] only, and nothing proved implies a mod-p^k statement. The data say the scalar is 1/2 modulo p^k as well. So "C_(34,p)" behaves like the reduction of a p-adic (indeed rational) number, as Tan's conjecture predicts, and not like an unstructured residue. The primes 3 and 17 are excluded by Jaswal's hypotheses (p>=5, p not dividing 2n), yet the identity holds there too.

## 3. Conjecture (integral form, numerically supported)

For every prime q=1 mod 4, q!=17, and every m | (q-1)/2 with gcd(m,2N_q)=1, write Theta_q = sum_h s(J_h) w_17(J_h) [h] in (Z/m)[F_q^x/(F_q^x)^m] and t = [g]-1. Then
    Theta_q in I^2   and   (34/q) Theta_q = -(N_q/32) ([W_q]-1)^2   mod I^3,
or equivalently (34/q) S_q = -N_q j_q^2 mod m.

Status and consequences:
- For prime m=p>=5, p != 17, this is exactly C_(34,p)=1/2 (given Thms 1.1(i), 8.2). Hence a proof for all q would give Sha(E34/Q)[p]=0 for every good p>=5 via Thm 1.1(ii), i.e. finiteness of Sha(E34) up to the 17-part. **This is NOT easier than the original problem.** It is a reformulation, with stronger evidence and a sharper shape.
- The statement is now purely about F_q: quaternion line data on one side, division of two fixed rational points in E(F_q) on the other, and an integer congruence modulo divisors of q-1. Every proof of a statement of this type that we know goes through L-functions (Thm 7.2) and Selmer groups (Thm 1.1). We found no elementary route. The left side encodes L-values of twists, the right side the Mordell–Weil lattice, so an elementary proof would be a finite-field incarnation of rank-two BSD. We regard that as unlikely to be elementary.
- A partial theoretical target that looks reachable: extend Jaswal's Theorem 1.1(i) (q-independence of the scalar) from F_p[G] to (Z/p^k)[G] using Fitting ideals over Z/p^k. That would make "C_(34,p) in Z_p" a well-defined p-adic number, and the data say it equals 1/2. It still would not prove the value.

## 4. Novelty
Nothing here is proved. The integral (prime-power) form of the identity and its validity at p=3 and p=17 are, to our knowledge, not stated in Jaswal's preprint, which works mod p with p>=5 and p not dividing 2n. Priority not checked beyond that preprint.
