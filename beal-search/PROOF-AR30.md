# PROOF-AR30 — Unbounded prescribed conductor plateaus in least conics with one exact power

## 1. Statement

Fix odd integers p,q>=3 (coprimality is allowed but not required), a real balance interval 0<alpha<beta<1, and disjoint finite sets S_X,S_Y of odd primes not dividing p*q. Prescribe positive ODD integers s_l for l in S_X and t_l for l in S_Y. We may enlarge S_X by a fresh prime l0>=17 not dividing p*q and prescribe s_l0=1 if it does not already contain a prime >=17. Then there are infinitely many primitive positive triples X+Y=2^r, X,Y>1, with all the following properties:
- X=A^p exactly, A odd, X=1 mod8 and Y=7 mod8; alpha<X/2^r<beta.
- v_l(X)=p*s_l at l in S_X, v_l(Y)=q*t_l at l in S_Y.
- At every designated prime in S_X or S_Y, Y is an exact qth power in the local integers Z_l. Also Y is a qth power in Z_2.
- Y is not a global perfect power of any exponent >=2, by a fresh fixed prime of valuation exactly 1.
- With XY=D*w^2 (D squarefree), both squarefree parts of X,Y exceed 1, the least conic multiplier of AR26 is k=1, and m=ord([p_2])=2(r-2) in the maximal quadratic order.
- Every designated prime is ramified in Q(sqrt(-D)). For l in S_X its initial plateau length in the conductor tower l^j is exactly (p*s_l-1)/2; for l in S_Y it is exactly (q*t_l-1)/2, by AR29.

Hence arbitrary prescribed large simultaneous RAMIFIED plateaus on finitely many primes can occur even for least conics, one global power, any fixed balance window, and the indicated local qth-power requirements on the other leg. This does not claim that all ramified primes of D have large plateaus. In fact the fresh defect prime has plateau length zero. It does not show that the full global Beal premises permit such plateaus.

## 2. Choose a prime least-conic exponent and local conditions

Let n run through primes in the progression n=-2 mod lcm(p,q). Its residue is coprime to this odd modulus, so Dirichlet's theorem supplies arbitrarily large n. Set r=n+2; then p|r, q|r, n odd. Put H=2^r and T=2^(r/p), an integer with T^p=H. Choose a fixed fresh odd prime d outside S_X,S_Y not dividing pq.

At each l in S_X prescribe A=l^s_l mod l^(s_l+1). This forces the stated v_l(X) and makes Y=H-X congruent to H modulo l. Since H=(2^(r/q))^q is a unit qth power and l does not divide q, Hensel gives an exact qth root of Y in Z_l.

At each l in S_Y prescribe A=T+j*l^(q*t_l) mod l^(q*t_l+1), choosing j modulo l so that -p*T^(p-1)*j=1 mod l. This is possible since l does not divide p and T is a unit. The binomial expansion gives
 Y=H-A^p=l^(q*t_l) mod l^(q*t_l+1).
Thus the valuation is q*t_l and the unit part is 1 mod l. Hensel at 1 gives a qth root of this unit part, and hence an exact qth root of Y in Z_l.

At d impose A=T+j*d mod d^2 with -p*T^(p-1)*j=1 mod d. This forces Y=d mod d^2, so v_d(Y)=1. It is an explicit global nonpower certificate, not a local test that Y passes.

Finally require A=1 mod8. Then X=1 mod8, Y=7 mod8. Since q is odd and Y odd, Hensel at 1 modulo 2 gives a qth root in Z_2. All conditions on A are compatible by CRT; their combined modulus M is fixed independently of r. The residues may depend on r.

For sufficiently large r the interval (alpha^(1/p)*H^(1/p), beta^(1/p)*H^(1/p)) has length greater than M. It contains an integer A in the prescribed residue class. Set X=A^p,Y=H-X. Both are positive odd >1, their ratio meets the balance window, and gcd(X,Y)=gcd(X,2^r)=1. Varying the prime n gives infinitely many distinct triples. This construction uses elementary CRT, Hensel, binomial expansion and Dirichlet's theorem.

## 3. Why these examples are genuinely least conics

Write X=a*x^2,Y=b*y^2 with squarefree a,b. At l0>=17 the valuation of X is p*s_l0 odd, so l0|a. Also Y=7 mod8 is not a square, so b>1. Hence a,b>1, D=ab and D>=17. The AR26 class relation gives m even and r-2=(m/2)*k with k positive odd. Since r-2=n is prime, either m=2n,k=1 or m=2,k=n. The latter is impossible: a generator (z+w sqrt(-D))/2 of a single prime ideal over 2 to exponent 2 would have odd nonzero z,w and norm 4, requiring z^2+D*w^2=16, contradicted by D>=17. Therefore m=2n,k=1. This proof does not require enumeration of discriminants or factoring the constructed Y.

By AR29 the coefficient w of the least generator is exactly the square-part root of XY, up to sign. The least-order plateau at each prime l lasts through conductor powers l^j with j<=v_l(w) and grows at the next power. For the designated primes the exact valuations are the stated odd integers, giving exactly the lengths in section 1. As the chosen s_l,t_l can be arbitrarily large odd integers, this disproves any uniform bound on these selected ramified plateau lengths based solely on p,q, least-conic minimality, and the selected local power conditions. The fixed prime d with v_d(Y)=1 is ramified too, and its plateau length is zero. Consequently this theorem does NOT disprove a global condition that every ramified prime must have a sufficiently long plateau, nor a bound depending on D or the complete valuation vector.

## 4. A separate exact ramified lifting refinement (known Lucas valuation)

For completeness, write gamma0=(z0+w0 sqrt(-D))/2 for a generator of p_2^m. Let w_j denote the coefficient of sqrt(-D)/2 in gamma0^j. For every odd ramified prime l|D, l>=5, the exact identity
 v_l(w_j)=v_l(w0)+v_l(j)
holds for every j>=1. This is a standard Lucas sequence valuation (Sanna, Lemma 3.1 and Theorem 1.5), not claimed original. It also follows directly: the coefficient of gamma0^l divided by w0 is 2^(1-l) times the sum of binom(l,2i+1)*z0^(l-2i-1)*(-D*w0^2)^i. The first term has valuation 1 since z0 is a unit at l, and all later terms have valuation at least 2, including the last because (l-1)/2>=2. For exponents prime to l the first term is a unit and the rest vanish mod l. Iterating and noting the trace remains a unit proves the formula. At l=3 the same argument applies when v_3(w0)>=1, but otherwise the last term can cancel the first. In that case the general AR29 local formula gives v_3(w_j)=0 when 3 does not divide j, and v_3(w_j)=v_3(w_3)+v_3(j)-1 when 3 divides j. The exceptional valuation must not be silently set to 1.

Thus in a genuine Beal conic with multiplier k, for any ramified prime l>=5 assigned to a leg of odd exponent e>=3, e divides 1+2*v_l(w0)+2*v_l(k). In particular if w0 is a unit at l then v_l(k)>=(e-1)/2. This only constrains nonminimal multipliers; it does not exclude k=1 with long initial plateaus. The first theorem above explains why a bound on those plateaus cannot be obtained without stronger global data.

## 5. Provenance and scope

Classical background: Dirichlet's theorem on primes in arithmetic progressions, e.g. MIT 18.785 (2016), Lecture 18, Theorem 18.1, https://math.mit.edu/classes/18.785/2016fa/LectureNotes18.pdf ; Carlo Sanna, The p-adic valuation of Lucas sequences, Fibonacci Quarterly 54 (2016), 118–124, Lemma 3.1 and Theorem 1.5, https://www.mathstat.dal.ca/FQ/Papers1/54-2/Sanna02242016.pdf ; see also https://doi.org/10.3934/math.2020433 . Actual web searches 2026-12-09 concerned ramified Lucas valuations, quadratic order conductor lifting and Dirichlet's theorem. The classical valuation formula, CRT, Hensel, and class-order arguments from previous stages are not claimed original. The combined least-conic prescribed-plateau construction with one global power is a candidate, PRIORITY UNRESOLVED. Searches did not establish scientific priority and were not exhaustive. No independent review.

This is a limitation theorem: it rules out a particular proposed universal plateau bound on a relaxed class, NOT the possibility of a stronger result on actual Beal solutions. No solved unrestricted signature, no universal contradiction, no proof of Beal. No discriminant sweep; Mac BNF untouched.

Reproduce node beal-search/verifyAR30.mjs. Exact BigInt tests construct triples in a rational balance window using fixed CRT moduli, verify valuations and local root prerequisites, and check the least-order argument's numerical premises. They also test the standard ramified lifting formula, including a 3-adic exceptional case. No actual Beal counterexample is asserted.
