# BSD — a prime-index progression where semiprime support suffices for exact rank two

Follow-up to theory-constructive-genus-one-odd-primitive-factors.md at 19fb9b50. We obtain a different infinite prime-index subsequence on which both denominator factors have odd-valuation primitive primes and, if the squarefree support has exactly two primes, the earlier Monsky criterion is automatically satisfied. The substantive new point is control of the signed normalized numerator and denominator, including bad-prime cancellation. This does NOT prove that semiprime squarefree parts occur even once in the new subsequence, let alone infinitely often. No new specialized rank certificate, analytic rank result, or BSD proof is claimed. No mathematical priority is asserted.

## 1. Setting

Retain d=187, H:Y^2=X(X+2d)(X+8d), P=(9d,3d^2) of infinite order, and t_j=m_j/n_j>0 with coprime positive integers m_j,n_j, defined by X(jP)=d*t_j^2 for odd j. As proved in preceding notes, for admissible j with t_j>2, t_j a 2-adic unit, t_j in 3 Z_3, and (t_j^2-4)/5 a square in Q_5, we have
    D_j=(m_j-2*n_j)*(m_j+2*n_j),
    b_j=sf(D_j/5),
    rank E_(5610*b_j)(Q)>=2.
For primes j!=5 in the progression j=1 mod 20 the valuation v_5(D_j)=1. Here sf is the positive squarefree representative of a positive rational square class. The preceding notes prove all these statements independently of BSD or Sha finiteness.

Let W_j=psi_j(P) be the usual division polynomial, Phi_j=X(P)*W_j^2-W_(j-1)*W_(j+1). For odd j write Phi_j=d*c_j^2 with c_j>0 integer, and g_j=gcd(c_j,abs(W_j)); then m_j=c_j/g_j, n_j=abs(W_j)/g_j. The existence of integral c_j follows as in the previous note from the Kummer identity and squarefree d.

## 2. A signed square root of the numerator

Put T=(0,0) on H, B=16d^2 (the coefficient of X), and h=(j^2-1)/2 for odd j. We claim the identity of rational functions on H:
    X(jZ) = X(Z)^(j^2) * psi_j(Z+T)^2 /
                          (psi_j(T)^2 * psi_j(Z)^2).
To prove it, use div(X)=2(T)-2(O) and div(psi_j)=[j]^*(O)-j^2(O). Since j is odd, [j]T=T. The quotient on the right has divisor 2[j]^*(T)-2[j]^*(O), exactly that of X(jZ). Comparing leading terms at O, psi_j has leading coefficient j up to sign as a polynomial of degree h in X, and X(jZ)/X(Z) tends to 1/j^2. This gives the stated constant. The standard odd/even division-polynomial recurrence at the root T, where every even division polynomial vanishes, gives psi_j(T)^2=B^h: for j=1,3 the values are 1,-B^2, and the recurrence gives the exponent (j^2-1)/4 for the absolute value of each odd term by induction.

Translation by T gives P+T=(16d/9,-16d^2/27). Scale X,Y by (3/2)^2,(3/2)^3 respectively. This defines an isomorphism to
    J: y^2=x^3+(45d/2)x^2+81d^2*x,
    U=(4d,-2d^2).
Define V_j=psi_j^J(U). It is nonzero for positive j, since U is nontorsion. Division polynomial scaling gives V_j=(3/2)^(j^2-1) psi_j^H(P+T). The displayed identity at P now gives
    Phi_j = d*(3 V_j)^2,
    c_j=3 abs(V_j).
Although J has a half-integral coefficient a2, its invariants b2=90d, b4=162d^2, b6=0 and b8=-6561d^4 are integers and U is integral. Hence all V_j are integers: the initial division polynomials and the usual recurrences express odd terms as integral polynomials in x and b_i, and even terms as 2y times such polynomials. One may check the divisibility directly by induction in the even recurrence using the parity of the half-index. We use J over Q, and only its good reduction at 5.

## 3. Exact cancellation

For odd j the cancellation factor is
    g_j=d^h.                                             (1)
At a prime of good reduction of H, the numerator and denominator of the division-polynomial coordinate formula have no common factor for the integral point P. This is the no-cancellation result of Ayad (see Common valuations of division polynomials, https://doi.org/10.1017/prm.2024.7 , Proposition 3.9 and Remark 3.10, checked in published HTML for the attribution to Ayad over number fields). Thus the only possible cancellation primes are 2,3,11,17.

At 2 and 3 the odd terms W_j are units, as follows also from the explicit residue induction below. At a prime q=11 or 17 untwist H over Q_q(sqrt(d)) to H0:y^2=x(x+2)(x+8), with P0=(9,3 sqrt(d)). This curve has good reduction at q and P0 reduces to a nonzero 2-torsion point (9 is -2 mod 11 and -8 mod 17). Consequently psi_j^H0(P0) is a unit for odd j. Weighted homogeneity gives W_j=d^h psi_j^H0(P0), so v_q(W_j)=h with the valuation normalized by v_q(q)=1. The earlier Kummer equations force t_j to be a unit at q: at 11 t_j^2+2=11u_j^2 has odd valuation, excluding negative valuation of t_j, and gives t_j^2=-2 mod 11; at 17 use t_j^2+8=17v_j^2. Therefore v_q(c_j)=v_q(W_j), proving (1). In particular h is divisible by four for odd j, so g_j=1 mod 8, 3 and 5, and is a square modulo 2161. The exact cancellation result prevents an ambiguity from arbitrary bad-prime factors.

## 4. Residues of the signed sequences

For odd j the following congruences hold:
    W_j=j mod 8,
    W_j=(-1)^((j-1)/2) mod 3,
    V_j=(-1)^((j-1)/2) mod 8.
Indeed W_1=V_1=1, W_3=3 mod 8 and -1 mod 3, V_3=-1 mod 8. All even terms of either sequence are divisible by 2, and the even W terms by 3. In the odd recurrence
    W_(2i+1)=W_(i+2)*W_i^3-W_(i-1)*W_(i+1)^3
the term involving the cube of an even-index term disappears modulo 8, or modulo 3 for W. The surviving odd terms have cube congruent to themselves. If i is even, the mod-8 W formula becomes -(i-1)(i+1)=1-i^2=2i+1 mod 8; if i is odd it becomes (i+2)i=2i+1 mod 8. The alternating-sign formula follows in the same recurrence for V mod 8 and W mod 3. This proves the claimed residues by induction from the first two odd terms.

Modulo 5 the curves H,J and the points P,U coincide in the displayed coordinates: y^2=x^3+4x, point (3,2). That point has order 4. Thus W_j=V_j mod 5 and Silverman's finite-field periodicity theorem gives a period dividing 4*(5-1)=16. At j=13 mod 16 the common residue is 2. This value was checked by the exact division-polynomial recurrence at j=13 and 61. Reference: J. H. Silverman, p-adic properties of division polynomials and elliptic divisibility sequences, Math. Ann. 332 (2005), 443-471, https://arxiv.org/pdf/math/0404412 , Corollary 9, PDF index 5 visually inspected (also Theorem 1 at index 1). The period is even, so the possible (-1)^(j-1) normalization has no effect on periodicity.

## 5. Infinite progression and real sign selection

Choose positive primes
    l=61 mod 578880.
This is a reduced progression, l=1 mod 20, l=13 mod 16, l=1 mod 4 and l=5 mod 8. Admissibility at 2,3,5 follows exactly from section 2 of the preceding note: P reduces to a nonsingular point of order 2 at 2,3 and has order 4 at 5, with lP=P mod 25 at 5 for l=1 mod 20. In particular v_5(D_l)=1 for admissible real parameters.

We must additionally impose V_l>0 and t_l in a fixed bounded real interval inside (2,infinity). This is not an assumption about the sign of a square root modulo a prime. The point U is in the real identity component of J, a circle group, and has infinite order. The sign theorem of Silverman-Stephens for an elliptic divisibility sequence at an identity-component point gives
    sign(V_j)=(-1)^floor(j beta)
for odd j, where beta is an irrational circle coordinate of U (the possible sigma^(j-1) normalization is 1 for odd j). One can apply the theorem after positively scaling J to an integral Weierstrass equation, which does not change the signs. Reference: Bhakta, Loughran, Rydin Myerson and Nakahara, The elliptic sieve and Brauer groups, Proc. London Math. Soc. (2023), https://doi.org/10.1112/plms.12520 , Proposition 3.10 and section 3.5, published HTML checked; this states the Silverman-Stephens result with the precise relation between beta and the circle parametrization.

For odd j the point jU is the scaled image of jP+T. Hence an open real arc around U maps back to an arc around P where t_j is bounded and strictly greater than 2. In the circle coordinate modulo 1 this is a nonempty open set. Its lift to beta*j modulo 2 has a nonempty open part in (0,1), on which floor(j beta) is even. By Vinogradov's qualitative equidistribution for prime multiples of beta/2 in the fixed reduced progression, infinitely many l meet this real arc and have V_l>0. This proves simultaneous control of the real sign and the local conditions; it does not assert control over all primes in the progression.

For these l put C=3V_l>0 and W=W_l (signed). Then t_l>2 gives C>2abs(W), so the two positive factors of D_l are, in an unordered pair, (C-2W)/g_l and (C+2W)/g_l. By sections 3-4 their residues modulo 8 are 1 and 5 respectively. Modulo 5, C=1,W=2, hence the minus factor is 2 mod 5 and the plus factor is 0 mod 5. The latter is divisible by 5 exactly once. Define positive coprime integers
    A_l=(C-2W)/g_l,
    B_l=(C+2W)/(5*g_l).
Then A_l*B_l=D_l/5 and
    A_l=1 mod 8,  B_l=1 mod 8,
    A_l=1 mod 3,  A_l=2 mod 5.                        (2)
In the mod-3 calculation use C=0, W=1, g_l=1. Thus A_l=1 mod 24. Since b_l=1 mod 24 and square factors of integers prime to 6 are 1 mod 24, the product A_l*B_l is 1 mod 24, giving B_l=1 mod 24 as well.

## 6. Odd primitive factors via a new modular witness

The preceding note verified that H at p=2161 has good reduction, P has order 268 and -1,2,3,5,11,17 are quadratic residues modulo p. We independently rechecked the order, primality, and Euler criteria in this session. Thus W_j has period dividing 268*(2161-1)=578880 modulo p by Silverman's theorem, and so does Phi_j. At index 61 the exact recurrence gives
    W_60=211, W_61=1461, W_62=326,
    Phi_61=351=187*392^2 mod 2161.
Also 61P=(2109,773) mod 2161, consistent with the coordinate formula. Both residues 392-2*1461 and 392+2*1461 have 1080th power 2160 mod 2161. Because c_l is a square root of Phi_l/d, the signed C is one of +/-392 modulo p, and negating it exchanges the two residues up to sign. Dividing by g_l and 5 preserves quadratic character. Consequently BOTH positive integers A_l,B_l are nonresidues modulo p and neither is a square. Each has a prime divisor of odd valuation. The factors are coprime, so omega(b_l)>=2. All variable primes have exact reduction order 4l on H for P, by the earlier proof, hence distinct prime indices give disjoint supports. This supplies infinitely many distinct twists of rank at least two in the present subsequence.

The modular witness was obtained by a small search of residue indices, not a census of specialized curves. The actual division-polynomial values were checked by exact finite-field recurrence with W0=0,W1=1,W2=2Y(P), the standard W3,W4, and the odd/even recurrences used in the preceding note. No huge rational-coordinate factorization is required.

## 7. Semiprime support now forces the Selmer criterion

Suppose, for one of the selected primes l, that b_l=q*r with distinct primes. Since the coprime positive factors A_l,B_l are both nonsquares, their squarefree parts must each be one of q,r. Relabel so that A_l=q*s^2, B_l=r*t^2. By (2) we have q=1 mod 24 and (q/5)=-1 (q is prime to 5, and the square s^2 cannot change the symbol). Since b_l=1 mod 24 and is a square in Q_5, we also have r=1 mod 24 and (r/5)=-1.

In the notation of theory-constructive-genus-one-generic-and-small-support.md, the common Legendre bits for q,r are u=v=w=0 and l_bit=1 (the bit for (5/q), equal by reciprocity to (q/5)). The proved residual Pfaffian is
    u*w+(l_bit+v)*(1+w)=1.
Consequently the residual matrix is nonsingular independently of (q/r). The two explicit independent rational points then force
    rank E_(5610*b_l)(Q)=2,
    Sha(E_(5610*b_l)/Q)[2^infinity]=0.
This is an unconditional implication for any such selected index having exactly two prime factors in b_l. It does not assert any such index exists.

## 8. Literature limitation and status

We checked the abstracts of Everest-Ingram-Mahe-Stevens, The uniform primality conjecture for elliptic curves, https://arxiv.org/abs/0712.2696 , and Einsiedler-Everest-Ward, Primes in elliptic divisibility sequences, https://doi.org/10.1112/S1461157000000772 . These concern prime denominator terms and do not supply a theorem giving infinitely many squarefree parts with two prime factors. In particular the heuristic in the latter article is not an unconditional bound on the number of prime divisors. The present argument does not prove a uniform upper bound for omega(b_l). The new infinite subsequence removes the additional Legendre-symbol requirement in the semiprime criterion, but the existence of infinitely many semiprime squarefree parts remains entirely unresolved. There is no analytic rank or general BSD proof. No census, independent computer-algebra rank computation or formal machine proof was performed; the modular certificates and group orders were checked by exact arithmetic.
