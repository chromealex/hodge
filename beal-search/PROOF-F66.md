# PROOF-F66 — simultaneous cyclic Smith saturation with an integer rank certificate

## Scope and outcome

Continue F65's exact local Smith criterion, now imposing the exact global cyclic identities of an additive triple X+Y=Z on all three interpolation problems at once. The result is a precise obstruction to a proposed local forcing mechanism: the three cyclic matrices can simultaneously attain their baseline determinantal valuations at separate primes, even when two terms are exact integer powers and the third is an exact local power at all three primes. An integer minor certificate extends the rank statement to every odd prime. This does not resolve global Beal equality, prove a height upper bound, or exclude a Beal signature. The particular interpolation specialization from F65 is used, not Pasten's actual globally rounded units or parameter choices; the original preprint was not independently replayed.

## 1. Exact cyclic coupling and local normal forms

Let X,Y,Z be positive pairwise coprime integers, X+Y=Z. Define

 z_X=Y/Z, z_Y=X/Z, z_Z=-X/Y.

These are nonzero rationals satisfying

 z_X+z_Y=1,
 z_Z=-z_Y/z_X,
 1-z_Z=1/z_X.

These identities encode the fact that the three rational parameters come from the SAME additive triple, not three unrelated local congruences. In particular z_X-1=-X/Z, z_Y-1=-Y/Z, z_Z-1=-Z/Y.

For the X and Y cyclic problems set the two correction units equal to Z; for the Z cyclic problem set both correction units equal to Y. This is a legitimate specialization of the rational-unit correction matrix in F65 with rho_i=rho_*=1 whenever the indicated unit is 1 modulo Q. No assertion is made that the source rounding algorithm selects these units.

Fix a designated odd prime L at one target, Q=L^k, k>=1. If its target term is -Q^2 modulo L^(2k+1), and the corresponding denominator V (Z for targets X,Y and Y for target Z) is 1+Q modulo L^(k+1), then the corresponding parameters satisfy

 z=1 mod Q^2,  w1=w2=V=1 mod Q,
 t=(z-1)/Q^2=1 mod L,
 u1=u2=(V-1)/Q=1 mod L.

The signs in the target congruence describe residues, not negativity of the actual positive global terms.

## 2. Integer certificates for every odd characteristic

Retain m=2, ell=2, D=6, K=8, T={(b,c): b+c<3}. For each v=(0,1),(2,1),(0,-1),(-2,1), take the 135-column lattice S from F65: V consists of integer x, nonnegative y1,y2 with y1+y2<=8 and 0<=4x+v1*y1+v2*y2<8; S=V union (V+e_x). There are 34 polynomial rows A_(s,i,j)=binom(x,s)*binom(y1,i)*binom(y2,j) for 2s+i+j<6, and six correction leading rows.

For the common residue triple t=u1=u2=1, the leading matrix is the reduction modulo L of a SINGLE integer matrix for each v. In particular the six leading rows are the exact integer sums

 B_(b,c) = sum_(2s+i+j=6-b-c) binom(b+i,b)*binom(c+j,c)*A_(s,b+i,c+j).

The verifier verifyF66-general.mjs constructs this integer matrix and selects 40 columns by exact elimination modulo 7. It then computes the determinant of the selected square submatrix using integer Bareiss elimination, checking exact divisions. The four determinants, in the order of v above, are

 -16, -16, +16, -16.

The column selections (zero-based indices in the explicitly generated ordered column list) and determinants are stored in results/fermatF66-general.json. The product of their absolute values is 65536=2^16. No odd prime divides any of these determinants. Hence for EVERY odd prime L the combined leading matrix has row rank 40, by reduction of the corresponding explicit integer minor. The polynomial rows are in particular independent. This is a finite integer certificate for an infinite characteristic statement; it does not rely on testing more primes.

Apply F65's local row reduction and Smith criterion, with the corrected row rescaling by w1^(-b)*w2^(-c). For every odd L and k>=1 satisfying the local conditions in section 1, the Smith valuations in the corresponding specialized cyclic matrix are exactly

 0 (34 times), 4k,4k,4k,5k,5k,6k.

Thus the L-adic valuation of the gcd of the maximal minors is exactly 28k. This is the baseline product of the six guaranteed correction-row factors. It concerns a common divisor of maximal minors: particular minors may have extra divisibility. The universal certificate is only for the four listed lattices and the leading triple (1,1,1), not for all dimensions, residues, or possible matrices.

## 3. Simultaneous construction for all odd exponent triples

Fix any odd integers p,q,r>=3 (primality and distinctness are not needed in this construction). Choose distinct odd primes L_X,L_Y,L_Z such that

 gcd(p*q*r, L_i*(L_i-1))=1

at each place. There exist infinitely many possible choices by Dirichlet's theorem on primes in an arithmetic progression: take primes congruent to 2 modulo the odd integer p*q*r, omitting 2. Alternatively any three primes satisfying the displayed condition suffice. For each target choose k_i>=1 a multiple of its corresponding exponent (p,q,r respectively), and Q_i=L_i^k_i.

Construct the following EXACT additive local triples at the three places:
 - at L_X: X_0=-Q_X^2, Z_0=1+Q_X, Y_0=Z_0-X_0;
 - at L_Y: Y_0=-Q_Y^2, Z_0=1+Q_Y, X_0=Z_0-Y_0;
 - at L_Z: Z_0=-Q_Z^2, Y_0=1+Q_Z, X_0=Z_0-Y_0.

At each place exactly one term has positive valuation, 2k_i, and the others are units. Each local X_0,Y_0,Z_0 is an exact pth,qth,rth power respectively in Z_L. Indeed the target valuation is a multiple of its exponent, and the power map on Z_L^* is bijective when the exponent is coprime to L*(L-1): it is bijective on F_L^*, then lifts uniquely by Hensel at every unit root. This also handles negative residue values. These are local triples; their negative integer entries do not give globally positive Beal solutions.

Choose any finite precisions N_i>=2k_i+1, and use CRT to choose positive integers a,b>1 approximating the corresponding local roots of X_0,Y_0 to sufficiently high precision, for example modulo L_i^N_i. We may impose a=b=1 mod 4 simultaneously since the L_i are odd. To ensure gcd(a,b)=1, first choose a with its prescribed congruences, then require b=1 mod every prime dividing a outside {2,L_X,L_Y,L_Z}. These extra moduli are coprime to the original moduli, and at the selected primes the two roots are not both nonunits. At 2 both are odd. Thus a,b can be taken pairwise coprime.

Set X=a^p, Y=b^q, Z=X+Y as exact positive integers. The global additive triple is primitive. It has two globally exact powers; at all three selected primes its terms agree with the corresponding local triples modulo L_i^N_i. At L_Z the valuation of Z is exactly 2k_Z, divisible by r, and the unit part is an rth power by the unit-map argument. At L_X,L_Y the term Z is a unit and is again an exact rth power locally. Consequently the third power condition holds exactly over all three Z_L, not merely to finite precision. If desired choose a positive integer c approximating those local roots by CRT, imposing c=1 modulo every prime dividing ab outside the selected primes (and c odd). This produces globally pairwise coprime a,b,c and a^p+b^q congruent to c^r at all prescribed precisions, but not necessarily equal as integers.

In fact the additional mod 4 choice PROVES that Z is not an rth power in positive integers: Z=2 mod 4, so v_2(Z)=1, whereas every even rth power with r>=3 has valuation divisible by r. Thus this construction consists of genuine global non-solutions with the exact additive relation, two exact powers, and arbitrarily accurate simultaneous local power conditions. The auxiliary failure at 2 is deliberately imposed only to exclude equality; this example does not show that the full global arithmetic of Beal, including the prime 2, is satisfied. One can omit that extra congruence if no explicit nonpower guarantee is needed.

At the three designated places, the actual GLOBAL ratios z_X,z_Y,z_Z obey the exact rational identities in section 1. Their corresponding correction units have leading residues (1,1,1) by the local congruences. All three local Smith forms therefore attain their respective baseline valuations 28k_X,28k_Y,28k_Z simultaneously.

This proves that the global cyclic identities of the rational ratios, even together with the local perfect-power equality at the three designated primes and exact global power conditions on two terms, do not by themselves force additional common divisibility at one of these places in the stated interpolation specialization. The precision parameters and the exponent triples are unbounded. It does NOT prove that such saturation occurs for an actual hypothetical global Beal solution, and does not rule out extra divisibility at other places, special choices of minors, or a mechanism using the third GLOBAL power condition.

## 4. What the cyclic system still lacks

The three moduli may be pairwise coprime and attached to different prime divisors of X,Y,Z, so a separate local Smith calculation in each problem does not enforce the missing global constraint. In particular, a proof cannot replace the integer equality Z=c^r by its local realizability at only the three selected primes. The exact global equality of the rational ratios survives this replacement; that fact is the reason the cyclic linkage alone does not suffice in this example.

A genuine uniform argument would need an estimate sensitive to the complete valuation vector of the third term, including all primes not used as auxiliary moduli, or an archimedean/global restriction on the correction units not satisfied by the construction. The result gives no upper estimate for the actual determinant quotient or Frey discriminant. It does not show that all cyclic interpolation arguments fail, nor that any new Beal case is proved.

## 5. Executed checks and reproducibility

Two independent verifier files were actually executed in the JS tool runtime:
 - verifyF66.mjs: 12 exact finite-field leading-rank checks (four lattices at 7,11,13); nine exact primitive global additive triples from three distinct prime signatures (17,19,23), (23,29,31), (37,41,43) and three precision increments; 27 designated local checks. Verifies both exact global powers, the third local root congruence, exact target valuations and leading residues. The nine fixtures do NOT impose the extra mod 4 condition of section 3 and are not certified global nonpowers by this verifier; their recorded scope deliberately does not assert global third-power equality or inequality.
 - verifyF66-general.mjs: four exact integer 40x40 minors with determinants -16,-16,16,-16, exact product 2^16. PASS. This finite certificate and the F65 lemma establish the rank/Smith claim for every odd prime, without needing to enumerate primes.

An initial script had a JS unary-minus/exponentiation syntax error; corrected before the successful runs. Failed execution not counted. The generalized CRT construction (including the optional mod 4 congruence proving nonpower) is proved above, not separately tested by the nine fixtures. No standalone CAS/Node execution, no full Smith algorithm beyond the rank criterion, no analytic preprint replay, no new Beal signature, no uniform height upper bound. Running Mac BNF untouched.

Reproduce:
 node beal-search/verifyF66.mjs
 node beal-search/verifyF66-general.mjs

## 6. Next direction

F62–F66 identify limitations of several related attempts, rather than a chain of contradictions approaching a proven Beal result. Avoid more small-matrix enumeration. A different approach is needed: seek a global arithmetic invariant sensitive to the exact power condition at all prime divisors of all three terms, or revisit the restricted Frey upper estimate of F60 using a substantive new input. The missing step remains a global inequality or obstruction.
