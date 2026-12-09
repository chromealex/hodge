# PROOF-AR44 — Sign-independent dyadic (3,5) theorem and shortened audit certificate

## 1. Statement

Assuming the correctness of the previously established AR40 rank upper-bound certificate and the geometric formal-logarithm interpretation of AR39/AR43 (no conjectural GRH/BSD assumption), we prove that there are no integers A,B with |A|,|B|>1, gcd(A,B)=1 and r>=3 satisfying
 A^3+B^5=2^r.
Signs of both bases are arbitrary. Consequently the positive primitive dyadic sum and both orientations of the dyadic difference with exponents 3,5 are excluded, with no bound on r. This is not a proof of arbitrary C^r or of Beal.

This stage both extends AR43 and shortens its dependency chain. In particular the coprime-to-15 case no longer needs AR33, AR35/36's nonpower norm bound, AR37's forbidden residue classes, or AR42's assumption that unit classes are nonzero. We use 45 labels including every zero class, all eight residues coprime to 15, and direct small class-number certificates. The only substantial prior computation needed is rank J_1(Q)<=2 from AR40 (also independently checked in AR40-INDEPENDENT and AR42-FIVE-DESCENT). The logarithm minors are separately recomputed below at lower precision. This is a targeted self-audit and a new signed reduction, not independent human review of the entire project.

## 2. Known cases 3|r or 5|r, with signs

If 3|r, then (2^(r/3))^3+(-A)^3=B^5. This is a coprime nonzero integer solution of x^3+y^3=z^5, excluded by Bruin's theorem, On powers as sums of two cubes, ANTS IV, LNCS 1838 (2000), 169–184, DOI 10.1007/10722028_9. For the precise signed nonzero statement see Bennett–Bruni–Freitas, Sums of two cubes as twisted perfect powers, revisited, Theorem 1.1, PDF page 1 inspected 2026-12-09, https://personal.math.ubc.ca/~bennett/BeBrFr-final.pdf . If 5|r then (2^(r/5))^5+(-B)^5=A^3. Poonen, Some diophantine equations of the form x^n+y^n=z^m, Acta Arith. 86 (1998), 193–205, excludes this signature. The explicit signed statement is reproduced in Kihel–Levesque, On a Few Diophantine Equations Related to Fermat's Last Theorem, Canad. Math. Bull. 45 (2002), 247–256, Theorem 1.6(ii), DOI 10.4153/CMB-2002-028-1, printed p.249 visually inspected. These are known results, not claimed original; their full proofs were not independently audited here. Poonen's original PDF could not be opened in the current web tool, but the explicit published secondary theorem was accessible. Coprimality hypotheses hold because the original coprime bases are odd (their sum is even). The nonzero and nontrivial conditions hold since |A|,|B|>1 and 2^(r/p)>1.

It remains to consider gcd(r,15)=1. No positivity assumption is used below.

## 3. Direct class numbers in the two pure fields

Let F_p=Q(t_p), t_p^p=2 for p=3,5. The polynomial T^p-2 is Eisenstein at 2; at p the translate (T+2)^p-2 is Eisenstein, with constant 2^p-2 of p-adic valuation one for p=3,5 (6 and 30). Thus the local orders at the only possible index primes 2,p are maximal; O_F=Z[t_p], discriminants -108 and 50000. By Minkowski's bound, using pi>157/50 and sqrt(108)<21/2, the cubic bound is <3, and using sqrt(50000)<224 the quintic bound is <14. These exact rational inequalities are checked.

The cubic prime ideal of norm 2 is unique and principal (t_3). It follows h(F_3)=1. The quintic primes of norm <=13 are exactly one each of norms 2,3,5,7,13. To verify the complete list, enumerate all monic irreducible factors of T^5-2 modulo rational primes l<=13 with l^degree<=13. Each distinct factor is a prime ideal by the maximal power basis, including ramified primes. The verifier independently enumerates every possible such factor and verifies irreducibility by monic divisors. Their principal generators can be taken as
 t_5,
 1-t_5^2,
 -1-t_5^2,
 1-t_5^3,
 -1+t_5^2-t_5^4.
Their absolute norms are respectively 2,3,5,7,13, checked by exact multiplication determinants. The unique ideal with each norm must be the corresponding principal ideal. Hence h(F_5)=1. No need for the large auxiliary degree-ten class group to establish this pure-field fact. Both class numbers are known-type facts, not claimed original.

The unit ranks are 1 and 2. Put epsilon=t_3-1, U=1+t_5+...+t_5^4, V=1+t_5+t_5^3. All have norm 1. Exhaustively enumerate fifth powers mod25 in Z[t_3] and cubes mod9 in Z[t_5], using the identity (a+q b)^q=a^q mod q². For every nonzero e modulo5, epsilon^e is not in the fifth-power set; for every (a,b) != (0,0) modulo3, U^a V^b is not in the cube set. Thus these units form full bases of the corresponding global unit quotients modulo powers by Dirichlet, without computing fundamental units or saturation. The signs are powers since the exponents are odd. This independently proves all unit and pure-field data used here.

## 4. Sign-independent ideal extraction

Write the signed equation as A^3+B^5=2^r. Because gcd(r,15)=1 and 3,5 are not base-two Wieferich primes, 3 does not divide B and 5 does not divide A. For clarity prove the criterion in general: if A^p+B^q=2^r and p divides B then p does not divide A, and 2^r=A^p mod p². Raise to p-1 and apply Euler modulo p² to get (2^(p-1))^r=1 mod p². Writing 2^(p-1)=1+pF mod p² gives rF=0 mod p, impossible for p=3 or5 and p not dividing r. This uses no signs or archimedean inequalities.

In the splitting field L=Q(zeta_p,t_p), put u=t_p^r. Since p does not divide r, the conjugates of u-A are the p factors u*zeta_p^j-A. Equivalently use u-A*zeta_p^j, differing by units and permutation. Their product is B^q, including its sign. A common prime of two distinct factors divides p or A and u; the latter is impossible since A is odd and u supported above 2, while a prime above p cannot divide their product since p does not divide B. Thus their ideals are pairwise coprime and each is a qth power of an integral ideal. All primes in the ideal of u-A lie above primes dividing B, which are outside 2,p. The splitting field is unramified outside 2,p by the polynomial discriminant (and cyclotomic splitting), so descending to F_p preserves valuations; hence (u-A)=I^q already in F_p. Since its class group is trivial for p=3,5, the ideal root is principal. This argument also applies with A,B interchanged. Negative B merely changes the sign of the algebraic norm, not the ideal factorization. No attempt is made to transplant the positivity-based AR35 norm estimate to signed differences.

Consequently
 t_3^r-A=epsilon^e beta^5,
 t_5^r-B=U^a V^b gamma^3,
 for integral beta,gamma, 0<=e<5 and 0<=a,b<3. We explicitly ALLOW all zero unit labels. There are 45 labels, unlike AR42's 32.

Write r=15k+s, s in {1,2,4,7,8,11,13,14}, x=A/2^(5k), y=B/2^(3k). Then
 x³+y⁵=2^s,
 t_3^s-x=epsilon^e (beta/2^k)^5,
 t_5^s-y=U^a V^b (gamma/2^k)^3.
The right-hand roots are S-integers in the respective maximal orders localized at 2; every odd modulus is valid regardless of sign. The same label is shared by every modulus.

## 5. Exact joint local certificate for ALL 45 labels

At modulus 9 enumerate all cube residues in (Z/9)[v]/(v^5-2) using only 3^5 base representatives; at modulus 25 enumerate all fifth powers in (Z/25)[t]/(t^3-2) using 5^3 bases. For every scalar pair (x,y) with x^3+y^5=2^s mod the modulus, require the applicable unit-twisted power relation. Include nonunits and the zero class in both. At 29 use the exact factorizations
 T³-2=(T+3)(T²-3T+9),
 T⁵-2=(T+8)(T²+10T+6)(T²+11T+6).
The verifier checks both identities, distinct factors, and irreducibility of all quadratics. Over a finite field of cardinality N, a nonzero v is a qth power iff v^((N-1)/gcd(q,N-1))=1. Thus a unit-twisted power test for v uses equality of this power of v and of the twisting unit; v=0 is always admitted. This is a different implementation from the AR42 finite power-set test, and is independently compared with actual exhaustive power sets in every residue factor. At 29 enforce both field conditions on the same pair (x,y) and label. Intersect the admitted label sets across 9,25,29. Exact counts after these moduli are:
 s=1: 5,1,1, remaining (1,2,0);
 s=2: 0,0,0;
 s=4: 0,0,0;
 s=7: 0,0,0;
 s=8: 0,0,0;
 s=11:0,0,0;
 s=13:5,1,0;
 s=14:0,0,0.
No upper bound on the integer coordinates is imposed. All eight coprime residues except 1 are ruled out, without appealing to the AR37 residue exclusions or nonzero-unit lemma. The trivial rational point (1,1) survives on C1, as expected.

## 6. Independent short logarithm certificate and sign-free disk exclusion

For the sole surviving residue, r=15k+1 and r>=3 imply k>=1. The signed rational point is on C1:x³+y⁵=2, with t=x/y²=A 2^k/B², z=1/y=2^(3k)/B, so v2(t)=k, v2(z)=3k. All sign choices lie in the same smooth infinity disk. In particular no archimedean condition or positivity is used in the geometric step.

For audit, recall P=(1,1)-O, D=sum of three points (x_i,y_i)-3O where y_i³-y_i²-1=0 and x_i=-y_i²+y_i-1. The factorization and t_i=y_i²-2y_i, satisfying t_i³+t_i²+4t_i+3=0, are checked independently. The y cubic is irreducible mod2, and x_i,y_i,t_i are local units. Over Q2(2^(1/15)) the scaling to X³+Y⁵=1 gives good reduction, and the known points and disk points all map into the smooth infinity disk; this is the same formal-logarithm interpretation as AR43, re-read in this audit. The original chart z+t³=2z^6 gives z=-t³h and h=1-2t^15 h^6. In variable Z=2t^15 use the coefficient recursion H=1-Z H^6, rather than Lagrange inversion. With the differential basis from AR43 and D_t=15Z d/dZ, the coefficients in the four rows d=1,2,4,7 are -5-2D_t(h)/h (twice), 5h+2D_t(h), -5h²-2hD_t(h), respectively. Their logarithms I_d(t)=sum_j c_(d,j)*2^j*t^(d+15j)/(d+15j) follow by termwise integration. The scaled values 16*L(P), 16*L(D) are computed modulo 256 by direct recursive h through order 24, and computing traces by multiplication in Q[y]/(y³-y²-1). The tail j>=25 has valuation >=j+4-v2(d+15j)>8 since d+15j<2^floor(j/2) for j>=25 (base cases 25,26 then induction by 2). Thus the residue certificate is exact. It independently gives
 16*L(P)=(108,4,124,16) mod256;
 16*L(D)=(124,52,172,48) mod256.
The scaled 2x2 minors on rows (1,4),(1,7),(4,7) are all 128 mod256, hence their unscaled valuations are -1. In particular P,D independent. AR40 rank upper <=2 gives exact rank2, and their log columns span all rational logarithms. For any nonzero signed point in the infinity disk v2(I_d)=d*k-v2(d) by leading-term dominance (integral coefficients, j+15jk>v2(d+15j)-v2(d)). The three-column determinant on rows1,4,7 has term valuations k-1,4k-3,7k-1, with unique minimum k-1 for every integer k>=1. Contradiction. This is a uniform global rank obstruction, not finite search. Therefore the original signed equation has no eligible solution for gcd(r,15)=1. Together with section 2 the theorem follows.

## 7. Audit scope, provenance, and limitations

Re-read AR33, AR35, AR36, AR41, AR42 and AR43 dependency statements; checked the corrected Schaefer descent paper arXiv:1507.08325, printed pp13–16 as PDF images (Prop3.3,3.4, Cor3.6–7, Prop3.8) against AR40's rank formula, including global/local torsion, and the earlier full-class unit-local intersection logic. No conflict with the stated formula found. AR44 reduces dependencies by using known signed repeated-exponent theorems instead of AR33 and by removing the nonzero class hypotheses entirely. Independently checked pure class numbers, all unit labels, logarithm residues and strict determinant inequalities. The large AR40/AR42 rank verifiers were NOT rerun in this stage; their existing exact certificates remain a dependency. This is not a complete independent referee audit, nor an independent proof of Schaefer or the known repeated-exponent theorems.

Prior-art screen 2026-12-09: Ratcliffe–Grechuk survey, Expositiones Mathematicae 43 (2025) 125688 DOI 10.1016/j.exmath.2025.125688; searches for dyadic cube/fifth-power sums, differences and rational points on x³+y⁵=2; Bruin/Poonen literature as in section2. No exact earlier comprehensive signed dyadic theorem was located in this preliminary screen, but this is not an exhaustive audit. Known repeated-exponent cases, class-number method, unit theory and Schaefer/Chabauty are not new claims. The sign-independent 45-label reduction and short linked-disk exclusion are recorded as PRIORITY UNRESOLVED / INDEPENDENT REVIEW REQUIRED. No claim of scientific priority or general Beal proof.

Exact JS replay as stored in verifyAR44.mjs, including separate determinant and short log computations. No separate Node/CAS run. No changes to the user's BNF process. Reproduce node beal-search/verifyAR44.mjs.
