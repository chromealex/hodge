# PROOF-F57 — all mixed septic descents and closure of the (31,7) weight-eight branch

## Statement and scope

Continue the exact own-characteristic singleton-support hypotheses of F37, F54: signed nonzero pairwise coprime A+B+C=0, distinct prime exponents p=31, q=7, r>=5, A a 31st power with 31|A, B a seventh power, C an rth power, R_31={L}, R_7={31}, with L an odd prime on B. In weight eight, 7 does not divide v_7(ABC). F54 excludes 7|A by F53 and the published theorem, and 7|B is impossible. In the remaining 7|C placement, F54 gives A=31^t*x^7, 1<=t<=6, v_7(C) positive and divisible by 31 but not by 7, and all odd valuations of C except at 7 divisible by 217. No bound on L, integer bases or r is imposed.

F55 closes d=v_2(C) divisible by 7. F56 closes d=v_7(C) mod7 nonzero. We now close EVERY other mixed class. Together these results exclude the directed pair (31,7) in the stated weight-eight support configuration. The theorem about the remaining coefficient form follows from the present finite exact certificates and standard arithmetic of number fields, without the F54 finite sieve. The application to Beal inherits the earlier structural hypotheses and proofs. It is not a proof of the unrestricted (31,7,r) signature, much less the full Beal conjecture. The other weight-q+1 pairs and other supports remain open.

## 1. Uniform maximal-order basis

For s=1,...,6 define D_s=2*7^s, theta^7=D_s, K_s=Q(theta). The defining polynomial is Eisenstein at 2, so the degree is 7. Define
 omega_i=theta^i / 7^floor(si/7),  i=0,...,6.
Each omega_i is integral, since omega_i^7=2^i*7^(si mod7). At 2 the extension is totally ramified of degree 7 by Eisenstein, and the omega_i have distinct valuations i modulo 7. At 7, v_7(theta)=s/7 (with rational valuation normalized by v_7(7)=1); as gcd(s,7)=1 the local ramification index must be divisible by 7. Since the field degree is 7 this is a single totally ramified local extension, and omega_i have distinct integral normalized valuations si mod7. In each completion a rational-linear combination of the seven basis elements has a unique term of minimum valuation, unless the combination is zero. Integrality forces every coefficient to be p-integral: the valuation of a rational coefficient is a multiple of 7, whereas each basis valuation lies between 0 and 6. At every other prime, the polynomial discriminant is a unit. Thus these seven elements give an integral basis of the maximal order.

The discriminant of the power basis is -7^7 D_s^6=-2^6*7^(7+6s). The scaling index is 7^sum_i floor(si/7)=7^(3(s-1)), by the permutation of residues modulo 7. Dividing by the square of this index gives the same field discriminant -2^6*7^13 for all six fields. The signature is (1,3), and the common Minkowski bound is <31480 as verified by the exact rational inequality from F56. Therefore prime ideals of norm <=31480 generate every ideal class.

The basis multiplication is particularly simple: writing a=(i+j) mod7, one has
 omega_i*omega_j = 2^[i+j>=7] * 7^[(si mod7)+(sj mod7)>=7] * omega_a.
This gives a bounded-integer multiplication matrix for every coefficient vector and is used by the C++ generator. The independent Python verifier instead clears denominators and computes an exact resultant, dividing by the seventh power of the denominator. The two methods are distinct.

## 2. Arithmetic certificate for each field

The complete bounded prime-ideal count is obtained from the same Frobenius orbit argument as F56. At p=2,7 there is one totally ramified prime ideal of norm p. For p not dividing D_s the order is locally the power order, so Dedekind factorization applies. If p is not 1 mod7, there is one rational root and six other roots partitioned into orbits of size ord_7(p); keep only ideals with norm p^f<=31480. If p=1 mod7, either seven rational roots exist or the polynomial is irreducible of degree seven by the Frobenius translation action. In the latter case the ideal norm is above the bound. This accounts for every ideal of the requisite norm.

The generator enumerates small integral elements with coefficients [-4,4] in the actual basis omega_i (not the power basis), finds smooth principal ideals and retains independent ideal relations modulo 31 plus twelve extra rows. A deterministic seed 5700+s is used for s>1; s=1 uses the F56 seed 5614. The Python verifier computes each norm exactly by Res(X^7-D_s,g(X))/den^7 after clearing denominators in g. It checks the complete rational norm factorization and, for unramified p dividing a norm, that gcd(X^7-D_s,g(X)) mod p is one irreducible factor. This identifies precisely one prime ideal above p, of residue degree f, and its valuation is v_p(Norm)/f. The ramified primes are unique with residue degree one. The verifier checks the per-prime generator coverage, every ideal valuation, and full rank over F31. The discovered elements are not assumed to be principal prime generators; only their exact principal ideal relations are needed.

Executed new-field counts (s, prime ideals, relation rows, verified ideal valuations, rank):
 2 3453 3465 14308 3453
 3 3348 3360 13681 3348
 4 3418 3430 14498 3418
 5 3376 3388 13765 3376
 6 3355 3367 13241 3355
In total 17010 new relation rows, 69493 verified ideal valuations, 16950 bounded prime-ideal generators. Full rank forces Cl(K_s)/31 Cl(K_s)=0, and hence Cl(K_s)[31]=0 because the class group is finite. We do not assert the exact class numbers. The proof does not assume GRH.

Modulo-31 elimination dependencies give products of relation elements with ideal valuations divisible by 31. With Cl[31]=0 their ideal roots are principal, so these products represent unit classes modulo 31st powers. For the first eight eligible completely split auxiliary primes above the bound, the verifier carries their discrete-log character vectors through the same relation elimination. Every relation element is a unit there by the norm support bound. These character vectors have rank exactly three for each field, so by Dirichlet's theorem (unit rank 3, torsion +/-1) three independent classes span the entire group of units modulo 31st powers. No full unit group or regulator computation is assumed. The actual basis dependency indices (zero-based) are recorded in fermatF57.json; s=4 uses indices 0,1,3, the others 0,1,2.

## 3. Cover every nonzero mixed coefficient

Write d=v_2(C), j=d mod7, k=v_7(C) mod7, both in {1,...,6}. There is a unique s in {1,...,6} with sj=k mod7. This includes all 36 nonzero pairs (j,k). Put
 n_actual=(d-j)/7,
 m_actual=(v_7(C)-sj)/7.
Both are nonnegative integers. For the latter, v_7(C)>=31 by its positive divisibility by 31, while sj<=36; a negative difference divisible by 7 is impossible. All other valuations of C are multiples of 217. Thus
 C=D_s^j*z^7, z=2^n_actual * 7^m_actual * w^31
for a signed integer w prime to 2 and 7. In particular m_actual=-sj/7=-9sj mod31. Let n=n_actual mod31.

Set alpha=b+theta^j*z, with B=b^7. Its norm is b^7+D_s^j*z^7=-A, an exact signed 31st power. All rational primes dividing A are prime to 2 and 7 by primitivity. At any prime ideal over such a prime p dividing alpha, both b,z are p-units. The equations theta^j=-b/z and theta^7=D_s determine theta in F_p since j is coprime to 7, and theta is a unit. At these p the maximal order equals the power order locally. Thus exactly one prime ideal above p divides alpha and has residue degree one. Its valuation equals v_p(A), divisible by 31. Consequently (alpha)=J^31 globally. The proven absence of class-group 31-torsion yields
 alpha=epsilon*gamma^31
with gamma integral and epsilon a unit, whose class is among the 29791 possibilities certified above.

## 4. Local proof and complete profile intersections

For each completely split auxiliary prime ell>31480 with 217|(ell-1), let rho_i be the seven roots of X^7-D_s. Let L31,L7 be discrete logs to a verified primitive root, reduced modulo 31 and 7. When z is an ell-unit, T=b/z in F_ell. The required unit-class equations at the nonzero coordinates are
 L31(T+rho_i^j)+n*L31(2)-9sj*L31(7)=sum_a e_a L31(epsilon_a(rho_i)).
At most one coordinate can vanish since rho_i^j are distinct; omit that coordinate, preserving ell|A. T=0 preserves ell|B. If Q=-T^7-D_s^j is nonzero, its seventh-power character must be L7(Q)=t*L7(31), by A=31^t*x^7. If Q=0, impose no character condition. If ell divides z, the two other terms are opposite units, so retain every tuple satisfying t*L7(31)=0 even when it fails all unit-z conditions. This ensures soundness for every possible divisibility placement.

The verifier enumerates every one of the 29791 unit vectors for each of the eight coordinate projections (no omission or one omitted coordinate). Baseline differences are encoded as integers in base 31, with every possible baseline shift stored in each fiber (including noninjective projections). The code exhausts every T in F_ell for every j, so it obtains the full allowed profile union and then intersects with the previous profile set. All arithmetic is exact integer modular arithmetic. It starts afresh from all 1116 (t,j,n) profiles per field, without using the earlier F54 sieve or any bound on integer solutions.

Executed intersection counts:
 s=1 (F56 replay): 49477:1116->6; 62497:6->0.
 s=2: 34721:1116->2; 39929:2->0.
 s=3: 42967:1116->12; 49477:12->0.
 s=4: 36457:1116->2; 47741:2->0.
 s=5: 42533:1116->1116; 49477:1116->14; 75083:14->1; 77687:1->1; 98519:1->0.
 s=6: 41231:1116->4; 46439:4->0.
The two primes without a strict reduction in s=5 are reported, not silently discarded. All exact intermediate lists, relation stream hashes, and matching-ratio counts are in fermatF57.json.

This proves no solution to the remaining F54 coefficient system with j,k nonzero. The F55 proof handles j=0. Thus there are no solutions of the 7|C placement under the stated assumptions, regardless of the parity leg or r. The F54 published input, BCDF Theorem 1.4(1), was rechecked in the arXiv HTML at https://arxiv.org/html/2308.07062v2 (Theorem 1.4: 2 does not divide ab OR 7 divides a+b), DOI 10.1090/mcom/4012. Together with F53 it closes 7|A; 7|B cannot occur in weight eight. Hence the entire specified (31,7) weight-eight directed pair is excluded. The bounded F54 coefficient counts are now 2521 -> 2180 -> 1855 -> 0; this is only an accounting of previously retained necessary classes, not an estimate of progress on the Beal conjecture.

## 5. Reproduction, execution and limitations

C++17 generator and independent Python/SymPy/NumPy verifier executed for each of the six fields in the current container. The s=1 relation stream matches F56's SHA256 exactly and its full independent verification reproduced the prior intermediate profile list. New-field relation streams are generated deterministically and their SHA256 values are saved in the result JSON; they are not checked into Git. To reproduce from repository root:

```sh
c++ -O3 -std=c++17 beal-search/generateF57.cpp -o /tmp/generateF57
for s in 1 2 3 4 5 6; do
  /tmp/generateF57 "$s" > "/tmp/fermatF57-$s.txt" || exit 1
  python3 beal-search/verifyF57.py "$s" "/tmp/fermatF57-$s.txt" || exit 1
done
```

The committed source is the same arithmetic algorithm as executed, with comments and explicit nonzero exit if profiles survive; it was not run from a fresh GitHub checkout. The result is a computational mathematical certificate requiring review of the finite arithmetic and its deductions, not an externally peer-reviewed theorem. Earlier F55 independent replay was performed at F56; the full F13–F54 structural and modular-symbol chain has not been re-executed here. The prior 552/552 weight-two claim is still conditional on those earlier reductions. Only (31,7) is closed here in weight eight; do not report all 552 weight-q+1 pairs as solved. No unrestricted signature proved. No Mac BNF action.

Next: classify remaining weight-q+1 own-characteristic singleton-support pairs; first use the general cyclotomic/Fermat-quotient restrictions and complete Hecke spaces to reduce the number of cases. Extract a reusable pure-field descent certificate parameterized by both exponents when suitable. Audit the earlier structural chain before expanding any global coverage claim.
