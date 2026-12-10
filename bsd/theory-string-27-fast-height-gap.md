# BSD-STRING-27 — fast exact regulator and the uniform-gap barrier

Base 888a59562d38b637b88a573e676094e908cee51c. We separate a genuinely uniform computational identity from a uniform arithmetic bound. The latter remains open. All calculations here concern E34:y²=x³-1156x, rank two as previously established.

## 1. Exact gap and saturation caveat

For any good split ordinary p>=5, Rubin's ordinary CM main conjecture identifies the analytic and algebraic characteristic ideals up to units (Pollack–Rubin, MathSciNet review MR2052361, explicit statement of the ordinary case; Rubin Invent. Math. 103 (1991), 25–68). If c2 !=0, the rank lower bound forces exact order two and Schneider–Perrin-Riou (Stein–Wuthrich, Math. Comp. 82 (2013), Thm 6.1) supplies finiteness of the p-primary Sha and nondegenerate height. All Euler, component and torsion factors in the leading term are p-units here, as in STRING-26. Therefore on the full free Mordell–Weil lattice
    v_p(c2)-v_p(R_full)=v_p(#Sha[p^inf]) in 2 Z_{>=0}.
The evenness uses the nondegenerate alternating Cassels–Tate pairing on the finite odd-primary component. This is an equality with the full main conjecture, not merely an upper bound. An estimate <=1 would be equivalent to primary vanishing, within the nonzero-c2 scope; it cannot follow just by invoking this equality. If only one-sided divisibility is used, parity applies to the actual Sha length, not necessarily to the upper bound.

If P,Q generate an index I sublattice, R_pair=I² R_full. Hence
    v_p(c2)-v_p(R_pair)=v_p(#Sha[p^inf])-2 v_p(I).
Without saturation, a small difference using the pair does not bound Sha; e.g. formal values v_p(c2)=2, v_p(R_full)=0, v_p(I)=1 give zero pair gap but allow Sha of order p². For v_p(R_pair)<=1 integrality proves p-saturation, as in STRING-25/26. More generally, an independent certified bound v_p(I)<=k yields v_p(#Sha)<=v_p(c2)-v_p(R_pair)+2k, when using one-sided characteristic divisibility. This is a safe precision/saturation rule, not a new Selmer theorem.

## 2. Uniform modular formula for the first three normalized height digits

Let R be any fixed nontorsion rational point. Put S=[12]R. The component groups at the two additive bad primes have orders dividing 12, so S has nonsingular reduction everywhere (and the replay checks it directly for the three chosen points). Write x(S)=a/d², y(S)=b/d³ in reduced weighted coordinates. Set A=-1156 and A'=A*d^4. The integral pair (a,b) lies on the rescaled model y²=x³+A'x. For N=#E(F_p), p>=5 split and p!=17, N is prime to p (4|N and N<3p). In the standard division-polynomial formulas on the rescaled model put
    Phi_N = a psi_N² - psi_(N-1) psi_(N+1),
    W_N = (psi_(N+2) psi_(N-1)² - psi_(N-2) psi_(N+1)²)/(4b).
Weighted homogeneity gives x([N]S)=Phi_N/(d psi_N)² and y([N]S)=W_N/(d psi_N)³. The global noncancellation theorem for points with nonsingular reduction (Harvey, Efficient computation of p-adic heights, DOI 10.1112/S1461157000000528, Proposition 9 and its proof, equations (8)-(9), citing Wuthrich Prop IV.2) guarantees the weighted denominator is |d psi_N|. In particular Phi_N,W_N are p-units, since [N]S reduces to O. The unit t([N]S)/d([N]S) equals +/-(-Phi_N/W_N); sign is killed by log_p. STRING-26 gives sigma(t)/t=1 mod p^4 for this CM family. Thus put u=-Phi_N/W_N mod p^4, w=u^(p-1)-1 mod p^4. Exactly
    H(R) = (w/p - w²/(2p) + w³/(3p))/((p-1)(12N)²) mod p³.
This holds for every such prime, including when b is divisible by p, with the following division-free polynomial evaluation.

Write F_j=psi_j for j odd, F_j=psi_j/(2b) for j even (F_0=0). These are polynomials, with initial F_1=F_2=1, F_3=3a^4+6A'a²-A'², F_4=2(a^6+5A'a^4-5A'²a²-A'³). Let v=(2b)^4. Standard recurrences after cancellation yield
    F_(2j)=F_j*(F_(j+2)*F_(j-1)²-F_(j-2)*F_(j+1)²),
    F_(2j+1)= L-vR if j odd, vL-R if j even,
    L=F_(j+2)F_j³, R=F_(j-1)F_(j+1)³.
For W_N the same difference in F's is multiplied by b for odd N, by 1/2 for even N. This is a polynomial identity, so it remains valid at b=0 in the residue ring; no division by a possible nonunit 2b. All calculations after the fixed [12]R use only Z/p^4, followed by exact division of w by p and unit inverses. Memoized recurrences have O(log N) distinct indices: at each successive halving the arguments lie in a bounded-width interval around N/2^j. This excludes the separate cost of obtaining N. Since N=O(p), the variable-multiplication portion needs O(log p) modular ring operations at fixed precision, with no rational coordinates of size O(N²). This is a specialization of Harvey's fast algorithm, not a new general asymptotic height algorithm.

## 3. Executed independent modular replay

The JS replay calculates the three fixed points [12]P,[12]Q,[12](P+Q) by exact fractions, checks their bad-prime reductions and weighted coordinates, then evaluates the modular formula for every good ordinary prime through 2000. It also checks N versus 2N for all three points at every tested prime; recovers the six STRING-25 determinant residues and the complete STRING-26 residue 35990 mod 61³. Result: 146 split good primes; 438 scaling checks; determinant divisible by p at primes 61. At 61 it reproduces H(P)=100465, H(Q)=182392, H(P+Q)=200585, off-diagonal 185845, determinant 35990. The previous note's 61 result is now independently replayed in the JS connector runtime via a different algorithm.

Compared against the already stored HEAT res2000.txt ordinary coefficient table: 67 matching primes, 0 mismatches in the zero/nonzero modulo p pattern. This comparison uses inherited analytic residues, NOT a new independent modular-symbol computation. The attached JSON records each new height result. No new primary closures claimed: the existing HEAT census already contains these analytic computations. The observed agreement is not a theorem that analytic and arithmetic residues vanish simultaneously for all primes.

## 4. Next target and limits

The uniform height formula removes the regulator computation bottleneck, not the global arithmetic obstruction. The genuine next target is an independently proved comparison of the normalized modular-symbol moment with the determinant of these division-polynomial logarithms to sufficient relative p-adic precision, including a nonvanishing mechanism. A fixed mod-p congruence alone cannot exclude simultaneous higher-order vanishing. No proof of the required uniform valuation bound, no proof of BSD. The leading-term theorem and fast noncancellation algorithm are prior art; the explicit CM specialization and replay have unverified priority. Indexed extracts of Harvey and Stein–Wuthrich and the MathSciNet ordinary CM main-conjecture statement were consulted; no full PDF analyzed or external referee review. Reproduce node bsd/string-fast-height-check.mjs. No repository-wide test.
