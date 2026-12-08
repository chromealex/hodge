# BSD — rank-independent auxiliary square classes and the determinant root

Continuation of theory-rank-two-archimedean-reconstruction.md at 008576e5. We separate an actually removable analytic-rank premise in the auxiliary square-class calculation from the unresolved comparison of real and p-adic determinants. The square-class result below is a restricted adaptation of Calonge Fabregat's Theorem 6.4, not a proof of his Theorem 5.9 with weaker hypotheses and not a rank-two converse.

## 1. Source audit

Read Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, Hypotheses 5.1, Theorem 5.9, Lemma 6.1, Theorems 6.2–6.4, Corollary 6.5 and Questions 9.3. Theorem 5.9 assumes H1, which includes analytic rank two. The proof of Theorem 6.4, on the other hand, uses the even root number to find a rank-zero positive twist, and the rank-one auxiliary negative twist in an ordinary genus-character Gross–Zagier formula. It does not evaluate the base second derivative. We spell out the restriction to positive even squarefree congruent-number parameters, for which the new Tamagawa factors are all squares.

The full CM rank-zero BSD theorem is an established input, not an assumption of BSD in rank two: Burungale–Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, Cambridge J. Math. 12 (2024), 357–415, DOI 10.4310/CJM.2024.V12.N2.A2, arXiv:2206.09874v3, https://arxiv.org/html/2206.09874v3, Corollary 2 and the following paragraph (actual HTML statement checked). The latter explicitly applies to rational CM elliptic curves with nonzero central value. We use it only in that case. The Bump–Friedberg–Hoffstein prescribed-splitting nonvanishing theorem, Invent. Math. 102 (1990), 543–618, introduction theorem (ii), and Cai–Shu–Tian, Explicit Gross–Zagier and Waldspurger formulae, Algebra Number Theory 8 (2014), 2523–2572, Theorem 1.1, were checked at statement/excerpt level. We use the precise normalization of the genus-character calculation in the proof of Calonge Fabregat Theorem 6.4. No full independent proof audit of these external theorems is claimed.

## 2. Auxiliary square-class theorem without the rank-two complex premise

Let E=E_n:y^2=x^3-n^2*x with n positive even squarefree, n=2 mod 8, rank E(Q)=2. Its root number is +1, conductor N=16*n^2. The known rank-zero theorem gives L(E,1)=0. No condition on L''(E,1) is imposed.

Let F=Q(sqrt(-d)) have odd fundamental discriminant -d and all primes of N split. Assume that the twist E^chi by F has analytic rank one. Let P_3 be a generator of its rational free Mordell–Weil group, regarded in E(F) by the twist identification. Rank-one theory guarantees the existence of this generator and nonzero height. In the exact period and height convention of the cited preprint, define the auxiliary scalar
    S_F = (sqrt(d)*Omega_E^+*deg(phi)*L'(E^chi,1))
           /(2*Omega_f*h(P_3)).
Here phi is the modular parametrization normalized at infinity, Omega_f is the area normalization used in the explicit Gross–Zagier formula there, and h is the rational Neron–Tate height in that convention. Equivalently S_F=c_E^2 s_F as in its Section 6, where c_E is the nonzero Manin constant. Here Omega_E^+ is the full real Neron period: Lemma 6.1 and section 2.1 of the source explicitly give Omega_E^+=2*omega_1 for the positive coefficient case, with omega_1 the least positive real period. The same convention applies to the positive twist.

Put C_E=prod_(ell|N) c_ell(E), a positive integer. We claim S_F*C_E is a nonzero rational square, without knowing the base analytic rank is two.

By the cited prescribed-splitting theorem (ii), choose a positive fundamental discriminant B for which all primes of 2*N*d split and L(E^(B),1)!=0. The sign of E is the required positive sign. Since L(E,1)=0, B is nontrivial. In particular B is odd squarefree, B=1 mod8, and coprime to 2*n*d. Put M=Q(sqrt(-Bd)), and take the genus character eta of its ordinary ideal class group corresponding to the coprime fundamental discriminants B and -d. Induction of eta to Q gives the two quadratic characters of those fields. All conductor primes split in M and the discriminant of M is odd, prime to N, with unit count two. Artin factorization and the explicit genus-character Gross–Zagier formula give
    L(E^(B),1)*L'(E^chi,1)
       = Omega_f/(sqrt(B*d)*deg(phi)) * h_M(P_eta).
The genus trace P_eta belongs, after tensoring with Q, to the quadratic-character summands for E^(B) and E^chi over their biquadratic compositum. The first has rank zero by the rank-zero theorem and the second rank one. Therefore P_eta=a P_3 for a in Q, a!=0 by the nonzero derivative and height formula. The height over M in this formula is twice the rational height of the twist point, as in the source, so h_M(P_eta)=2*a^2*h(P_3).

The short models for n and nB are minimal: at odd bad primes the discriminant exponent is 6, and at 2 the exponent 12 cannot be reduced to zero, since both curves have additive reduction at 2 by the conductor formula. Their real isomorphism scales the invariant differential by B^(-1/2); both curves have two real components. Thus Omega_(E^(B))^+=Omega_E^+/sqrt(B). Substituting these identities into the definition of S_F gives the exact equality
    S_F * (L(E^(B),1)/Omega_(E^(B))^+) = a^2.
In particular S_F is rational and positive: the rank-zero normalized value is positive by the exact rank-zero BSD theorem. This derivation is the genus-point argument in Theorem 6.4 with the only use of base complex rank replaced by its already established positive sign and central vanishing.

The real-period normalization here is important: the actual proof of Lemma 6.1 states Omega_E^+=2*omega_1 and Omega_(E^chi)^+=2*omega_1/sqrt(d) in the positive-coefficient case. Thus the rank-zero quotient in the displayed equality uses the full real period, as required by Burungale–Flach. There is no missing factor of two from using a least positive period. All period comparisons are in the same normalization.

At every old conductor prime the new twist is locally isomorphic to E since B is a local square. At a prime ell|B the curve has type I_0^* and its Tamagawa factor is 4: in the Tate algorithm the cubic x*(x-nu)*(x+nu), with u=B/ell a unit, has three distinct roots over F_ell. Thus C_(E^(B))=C_E*4^omega(B). The finite Sha in rank zero has square order by the Cassels–Tate pairing. The cited exact rank-zero formula hence yields q_0/C_E a rational square. The desired conclusion follows from S_F*q_0=a^2. The relative class-number premise H4, a choice of p, and the mixed-height premise H6 do not enter this argument. This is a deduction from existing rank-zero and rank-one results for the specified family.

## 3. Determinant root and auxiliary-field independence (conditional on the derived identity)

Now choose a split ordinary prime p and let W=E(Q) tensor Q, Delta=exterior^2 W. A Z-basis P_1,P_2 of the free Mordell–Weil group defines the volume element e=P_1 wedge P_2, unique up to sign. Write v_F for the covector on W tensor Q_p given by the mixed anticyclotomic pairing against P_3. Its contraction sends e to v_2 P_1-v_1 P_2 (use the corresponding sign convention). If v_F!=0 this is a Q_p-linear isomorphism from Delta tensor Q_p onto ker(v_F). It is well defined even when the kernel is not a rational line.

Suppose the actual nonzero derived class D_F belongs to that kernel and satisfies the EXACT identity (5.7) of Calonge Fabregat in compatible normalizations. Thus D_F=zeta_F*(v_2 P_1-v_1 P_2) and
    q_p*S_F = (2*ell_a(sigma_a)*zeta_F/(1-alpha^(-1))^2)^2.
This remains an explicit premise outside H1; it is not proved by section 2. In the source convention put r_F=sqrt(C_E*S_F) in Q_{>0}. Define the local determinant element
    Z_(F,p) = [2*ell_a(sigma_a)/((1-alpha^(-1))^2*r_F)]
                  * contraction_(v_F)^(-1)(D_F).
Its square in Delta^(tensor 2) tensor Q_p is
    Z_(F,p)^2=(q_p/C_E)*e^2.
This follows directly by substitution. It is independent of the auxiliary field and of sign of the volume basis, given the exact identities in the same normalization. The root is determined up to sign, and different auxiliary fields give the same unordered pair {Z,-Z}. In particular the p-adic direction of D_F need not itself descend to Q. Changing the sign of the rank-one generator changes contraction by a sign and so does not change the square. Changes of anticyclotomic generator are covered by the exact formula's normalization invariance.

The determinant-square construction cancels the auxiliary covector, but does not make Z rational. If q_p/C_E happens to be the image of a positive rational square, there is a rational determinant root (up to sign). Otherwise no such conclusion follows. Even a rational determinant root for a given p would not relate it to L''(E,1).

## 4. Detecting a rational square class using split primes

A separate elementary local-global observation clarifies what would be required to descend these roots simultaneously. Suppose q is a common nonzero POSITIVE rational scalar and q/C_E is a square in Q_p for every p in a set S of primes splitting in Q(i). If S has lower natural density >1/4 among all rational primes (equivalently relative lower density >1/2 among the split primes), then q/C_E is a rational square.

Proof: if the positive rational number a=q/C_E is nonsquare, Q(sqrt(a)) is a real quadratic field distinct from Q(i). Their compositum is biquadratic. Outside finitely many ramified primes, a is a square in Q_p precisely when p splits in Q(sqrt(a)); among the primes splitting in Q(i), the primes also splitting in this real field have natural density 1/4 among all primes by Chebotarev. Thus S cannot have the stated lower density. Positivity is essential: a negative rational number in the squareclass of -1 is locally square at every split prime of Q(i). This also gives the classification without positivity: the only two rational squareclasses invisible at almost all split primes are 1 and -1.

This is conditional on a common rational scalar q, not a theorem asserting rationality of the actual q_p or equality across primes. It cannot replace the unknown existence of admissible auxiliary fields at a sufficiently large set of primes. Any finite set of odd primes is insufficient for squareclass descent: choose a prime B=1 modulo 8 times the product of those primes, by Dirichlet. B is a positive rational nonsquare but is a local square at all the selected places, including 2 and infinity. This is an exact obstruction to using finitely many squareclass checks as a proof of rational descent.

## 5. Handoff and limits

- Identified the part of the auxiliary square-class proof that needs only the base sign and central vanishing, plus established rank-zero and rank-one theorems. Restricted to the positive even squarefree congruent-number family; no general weakening of Theorem 5.9.
- Constructed the auxiliary-independent determinant square conditional on the exact derived-class identity, with the full real period convention explicitly checked. Proved a local-global squareclass detection criterion and the finite-test obstruction.
- No new numerical experiments, actual derived vectors, periods or coefficients computed. No full repository suite or formal proof audit. No general rank-two converse or BSD proof.
- Research decision: rational descent of the determinant and comparison with the real leading coefficient remain separate. Do not treat auxiliary-independent local roots, or known rank-zero/one formulas, as the missing higher-rank reciprocity law. No originality claim.
