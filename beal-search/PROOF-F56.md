# PROOF-F56 — the first mixed-coefficient septic field

## Scope and theorem

Continue F54–F55 with signed nonzero pairwise coprime A+B+C=0, A an exact 31st power and A=31^t*x^7 with t in {1,...,6}, B an exact seventh power, and C having all odd valuations except at 7 divisible by 217. Assume v_7(C) is positive, divisible by 31, and not divisible by 7. Let d=v_2(C), j=d mod7, k=v_7(C) mod7.

F55 excluded j=0. This stage proves that j=k is impossible for j in {1,...,6}. The result is independent of the F54 auxiliary-prime sieve, third exponent r, unknown L, and sizes of integer bases. The other five mixed-field families remain open.

## 1. Independent audit of F55

The previous F55 relation file was fetched at commit 14195199ebd6b5418be284ff81d97668587dbb10 and replayed independently in JavaScript. Norms were computed with BigInt Bareiss determinants, polynomial gcds by finite-field arithmetic, and prime-ideal counts by Frobenius orbits. All 548 norm witnesses are smooth within the stated bound. Exactly 545 distinct prime ideals were covered, all 1947 recovered valuations checked, and rank 545 obtained over F31. Tracking elimination dependencies gives three virtual unit classes; a nonsingular character evaluation matrix (a different basis from the Python implementation) has determinant 12 mod31. Independent enumeration at 21701 and 29947 gave 1116 -> 2 -> 0, with the same intermediate profiles (6,2,18),(6,5,29) as F55. This confirms its arithmetic certificate; it is not an independent replay of F39/F44 or other earlier modular reductions.

## 2. Field, integer ring and complete ideal generator count

Put theta^7=14, K=Q(theta). X^7-14 is Eisenstein at both 2 and 7, irreducible, with polynomial discriminant -2^6*7^13. At each possible index prime p in {2,7}, theta is a local uniformizer in a totally ramified extension of degree 7. For the basis 1,theta,...,theta^6 the valuations of nonzero rational local coefficients times basis elements have distinct residues modulo 7. Thus an integral element has all coefficients p-integral. At every other prime the polynomial discriminant is a unit. Therefore O_K=Z[theta] and the field discriminant equals the polynomial discriminant.

The signature is (1,3). Minkowski's bound is (4/pi)^3*(7!/7^7)*sqrt(2^6*7^13), approximately 31455.88. It is less than 31480, as checked by an exact integer inequality using pi>3.1415:
 8000^6*(7!)^2*2^6 < 31480^2*6283^6*7.
Thus prime ideals of norm at most B=31480 generate the full ideal class group.

At 2 and 7 there is a single prime ideal, of norm p. For p not dividing 14, the polynomial is separable mod p. If p is not 1 mod7, the seventh-power map on F_p^* is bijective. The seven roots consist of one rational root times all seventh roots of unity, so the remaining six roots fall into orbits of size ord_7(p). If p is 1 mod7, either all seven roots are rational or Frobenius acts by a nontrivial translation on them and the polynomial is irreducible of degree seven. In the latter case p>=29 and p^7>B. These cases give a complete count of the prime ideals of norm at most B, not an estimate. The verifier obtains exactly 3418.

## 3. Certificate for absence of 31-torsion

generateF56.cpp deterministically discovers small integral elements g(theta) with principal ideals supported on these bounded primes. Seed 5614 and coefficient range [-4,4] are fixed. It retains a relation only if independent over F31 until all 3418 generators are spanned, then keeps twelve additional rows. The executed final run stopped at trial 244562 and emitted 3430 coefficient rows, each encoded by adding 4 to each of seven coefficients.

The first generator attempt admitted some prime ideals whose norm exceeded the chosen bound; the independent verifier rejected that input. The final generator explicitly checks the prime-ideal norm p^f<=31480. Only the corrected data are used.

The independent Python verifier uses exact SymPy resultants (not the generator's determinant algorithm), factors their absolute values over rational primes up to B, and rejects leftover factors. At a nonramified p dividing a norm, gcd(X^7-14,g(X)) mod p must be a single irreducible factor, which identifies the unique prime ideal above p that divides g(theta). Thus its valuation is v_p(N(g))/f. At the two ramified primes there is a unique prime and residue degree one. It verifies all valuations and the full per-prime coverage predicted in section 2. All 14568 recovered prime-ideal valuations and 3430 nonzero norms passed. Sparse elimination over F31 produces rank 3418.

The resulting relations annihilate the images of all bounded prime generators in Cl(K)/31 Cl(K), so this quotient vanishes. The class group is finite; consequently Cl(K)[31]=0. No GRH assumption is needed. The exact class number is not computed.

The deterministic relation stream SHA256 is
 6a3ffab679a94d75c5c75a15ae0dd827dc536fd061f4647a30b4bfdcc41a4e75
and is checked in verifyF56.py. The generator is supplied so the witnesses are reproducible without storing a large relation file in Git. Its deterministic search is not part of the unbounded theorem: the verified finite principal ideal relations are sufficient.

## 4. Virtual units and global descent

As in F55, row dependencies modulo 31 give products G_i of relation elements whose ideals are 31st powers. By absence of 31-torsion, G_i=epsilon_i*gamma_i^31 with epsilon_i a unit. At primes above the auxiliary rational primes greater than B all relation elements and gamma_i are units. Therefore their discrete logs modulo 31, carried through exactly the same elimination operations as the ideal valuations, yield the characters of epsilon_i. Dirichlet's theorem and the real embedding imply dimension 3 for the group of units modulo 31st powers. The independent character matrix formed from the twelve dependencies at the first eight eligible split primes has rank exactly 3. The first three dependencies already give a basis. This certifies a basis without constructing enormous integral units explicitly.

Suppose j=k in {1,...,6}. Then
 C=14^j*z^7,
 z=2^n_actual*7^m_actual*w^31,
 n_actual=(d-j)/7, m_actual=(v_7(C)-j)/7,
 with w an integer prime to 2 and 7. Since 31 divides v_7(C), m_actual=-j/7 mod31=-9*j mod31. Let n=n_actual mod31.

Set alpha=b+theta^j*z. Its norm is b^7+14^j*z^7=-A, a signed 31st power. The primes dividing A are prime to 14 by pairwise coprimality. For a prime ideal over any p dividing A and dividing alpha, both b and z are p-units and theta^j=-b/z, theta^7=14. Since gcd(j,7)=1, theta is determined in F_p. As O_K=Z[theta], this identifies exactly one prime ideal of residue degree one dividing alpha above p. Hence its valuation equals v_p(A), divisible by 31. This proves (alpha)=J^31 globally. Absence of class-group 31-torsion makes J principal, so alpha=epsilon*gamma^31. The unit epsilon belongs to one of the 31^3 classes certified above.

## 5. Exact split-prime exclusions

At an auxiliary prime ell>B with 217|(ell-1), split completely in K, let rho_i be the seven roots of X^7-14 and L31,L7 the logs to a verified primitive root, reduced modulo 31 and 7. If z is an ell-unit, T=b/z and the nonzero coordinates satisfy
 L31(T+rho_i^j)+n*L31(2)-9*j*L31(7)=sum_a e_a L31(epsilon_a(rho_i)).
At most one coordinate vanishes because j is nonzero modulo 7. Omit that coordinate (so ell|A remains allowed). T=0 is also allowed (ell|B). If Q=-T^7-14^j is nonzero then its seventh-power character must be L7(Q)=t*L7(31); otherwise impose no seventh-power condition. If ell divides z, preserve every tuple with t*L7(31)=0, without imposing any further restriction. This ensures no divisibility placement is silently lost.

For each of eight possible coordinate projections the verifier enumerates all 29791 unit coefficient vectors and stores every baseline shift in each fiber of the character-difference map, even if a projection is noninjective. It then exhausts all six j and all T in F_ell, tests the shift and intersects the (t,j,n) profiles. The initial 1116 profiles represent all coefficient residues for this field; they do not depend on the F54 sieve. Two primes suffice:
 49477: 1116 -> 6,
 62497: 6 -> 0.
The six intermediate profiles are
 (1,1,28),(1,6,12),(5,2,15),(5,5,28),(6,1,30),(6,6,12).
The certificate therefore proves the stated uniform exclusion.

## 6. Remaining mixed fields and precise counts

For j,k both nonzero, define s=k/j mod7 in {1,...,6}. The associated pure field is Q((2*7^s)^(1/7)), since 2^j*7^k differs from (2*7^s)^j by a rational seventh power. F56 closes s=1. The F54 JSON contains 2521 necessary coefficient profiles, of which 341 have j=0 (excluded by F55). The remaining 2180 split as
 s=1: 325 (now excluded),
 s=2: 289,
 s=3: 276,
 s=4: 740,
 s=5: 281,
 s=6: 269.
Thus 1855 of the F54 coefficient profiles remain. These are residue profiles, not solutions or percentages of the Beal conjecture. The mixed fields with s>1 require adjusted integral bases because their defining polynomials have a nontrivial index at 7. F56 does not prove a full weight-eight directed pair, nor a whole Beal signature. Prior conditional weight-two 552/552 remains unchanged.

## 7. Reproduction and limits

From repository root, with C++17, Python 3, SymPy and NumPy:
```sh
c++ -O3 -std=c++17 beal-search/generateF56.cpp -o /tmp/generateF56
/tmp/generateF56 > /tmp/fermatF56-relations.txt
python3 beal-search/verifyF56.py /tmp/fermatF56-relations.txt
```
Executed the corrected C++ generator and independent Python verifier in the working container; results recorded in results/fermatF56.json. The checked-in scripts reproduce these algorithms, with the known stream hash and final counts added as explicit assertions. Fresh checkout of GitHub was unavailable (container DNS disabled), so the committed files were not re-executed from a fresh clone. No Mac BNF action, no Sage/Magma rank computation, and no new assumption of GRH. Next apply the same certified method to the other five mixed fields, using their correct maximal-order bases.
