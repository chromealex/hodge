# BSD-STRING-102 — fast weighted theta norms, p=61, and transposed replay

Base 9258b87d2e4b5387a0e6daa48f75d130b550ca51. Fixed E_34:y²=x³−1156x, K=Q(i), and E_1:y²=x³−x for CM torsion evaluation. This stage is an actual arithmetic acceleration and nonzero residue computation at a third prime, p=61. It is not a theorem asserting nonvanishing for all p. The passage to a Selmer/Sha certificate uses the norm and descent comparison in STRING-99–101; we state the exact arithmetic result separately.

## 1. Source and normalization check

Ohshita 2013, *On higher Fitting ideals of Iwasawa modules of ideal class groups over imaginary quadratic fields and Euler systems of elliptic units*, DOI 10.1215/21562261-2366118, §2.2, Prop 2.2, Def 2.3, Prop 2.4 (https://projecteuclid.org/journals/kyoto-journal-of-mathematics/volume-53/issue-4/On-higher-Fitting-ideals-of-Iwasawa-modules-of-ideal-class/10.1215/21562261-2366118.pdf). Re-read extracted text: the normalized theta function is determined uniquely by its divisor Na(0)−E[a] and its multiplication-by-b norm law; canonical CM pairs give the ray-class units, with the usual distribution identity. A page screenshot attempt again returned HTML/iframe instead of a page image. No visual verification of this particular PDF is claimed.

Serre, *Lectures on N_X(p)*, §2.2.2, printed p.19, footnote 12, actual PDF image inspected (https://www.college-de-france.fr/media/jean-pierre-serre/UPL9140953003901187132_14___Lectures_on_N_X.pdf). This explicitly identifies the Hecke character of E_1 with the unique generator congruent to 1 mod (1+i)^3 and identifies the CM action [i](x,y)=(-x,iy). This supports the primary arithmetic Frobenius convention of STRING-99. In the reduction at a specified split prime the CM generator is the one in that prime (its differential is zero there), not its conjugate. On prime-to-residue-characteristic torsion the action is multiplication by that generator.

For a nonzero ideal M divisible by (4), with h_K=1, the ray group is (O_K/M)^×/O_K^×. The unit ambiguity has a unique primary representative. Via the preceding CM reciprocity description, the action of the prime-to-M arithmetic Frobenius generators on E_1[M] is by those primary representatives. They generate the same image as the ray group (Artin reciprocity and Chebotarev); thus all primitive M-points are in one orbit after quotienting by the four CM units. In this conductor the primary action itself has the required size |(O_K/M)^×|/4. The canonical-pair definition then identifies theta evaluations at these torsion points with the corresponding conjugates of the ray-class element. Functoriality under a CM-pair isomorphism follows from uniqueness of the normalized theta function. If a has odd prime norm 2m+1 and R_j (1≤j≤m) represent E_1[a] minus zero modulo sign, put f(X)=∏(X−x(R_j)). The divisor of C/f(x) is Na(0)−E_1[a], so it equals the normalized theta function for some C∈K^×. At a good evaluation prime away from M and a, the theta value and f(x) are units, so C is a unit. In the character-weighted product the exponent of C is zero mod p: summing theta^{-1} over the full tame character group gives zero mod p. Thus using the denominator f, rather than C/f, inverts the residue class and does not change nonvanishing. This checks the normalization issue at the level of the evaluated products, not a new proof of the CM or Euler-system theorem. The extra p-factor comparison and cohomological twist are inherited from STRING-99–101, with external audit of the full synthesis still outstanding.

## 2. Divisor identity

Work over a field of characteristic different from 2 and the torsion orders. For points A in the conductor g-part and B in the auxiliary ell-part with coprime nonzero annihilators, and R in the smoothing a-part also coprime to both, all displayed coordinates exist and all relevant denominators are nonzero. On the curve, the rational function (x(A+B)−x(R))(x(A−B)−x(R)) has zeros at A=±B±R and double poles at A=±B. Therefore the following equality of rational functions in X=x(A) holds:
    (x(A+B)−x(R))(x(A−B)−x(R))
    = (x(B)−x(R))² (X−x(B+R))(X−x(B−R))/(X−x(B))².
The divisor comparison gives the equality up to constant; letting A tend to zero (X tends to infinity) gives the displayed constant. Multiplication over R=R_j proves
    f(x(A+B)) f(x(A−B))
    = f(u)² * [∏_j (X−x(B+R_j))(X−x(B−R_j))] / (X−u)^(2m),
    u=x(B).
No approximation or special choice of coefficients is needed. The disjoint torsion orders prevent accidental zero/pole cancellation at the evaluated points. A pair with opposite auxiliary coordinates has equal Kolvyagin weights because -1 has trivial pro-p projection for odd p.

## 3. Bit-decomposed resultant algorithm

Let s be the number of primary conductor prefixes A, t the number of auxiliary representatives B modulo sign with nonzero pro-p derivative weight, a_A in {1,...,p−1} the integer representative of theta(A)^(-1), and b_B in {1,...,p−1} the derivative exponent. Use integer products a_A*b_B as exponents; reducing mod p would give exactly the same class in F_q^×/(F_q^×)^p. The desired weighted denominator product is
    U=∏_{A,B} [f(x(A+B)) f(x(A−B))]^(a_A b_B).
For each binary position j of b_B define J_j={B: bit_j(b_B)=1},
    D_j(X)=∏_{B∈J_j}(X−x(B)),
    N_j(X)=∏_{B∈J_j}∏_k(X−x(B+R_k))(X−x(B−R_k)),
    C_j=∏_{B∈J_j} f(x(B))².
Then U=∏_j V_j^(2^j), where
    V_j=C_j^(∑_A a_A) * [∏_A N_j(x(A))^(a_A)] /
                                   [∏_A D_j(x(A))^(2m a_A)].
All polys are monic. Instead of one group-law evaluation per pair, build one product tree for all prefix x coordinates, then evaluate the 2 ceil(log2 p) polynomials N_j,D_j by remainder trees. Use balanced products, Newton inversion of reversed monic polynomials and carry-free Kronecker substitution with GMP for fast polynomial multiplication. Each field multiplication uses unsigned 128-bit intermediates. Each convolution coefficient is bounded by min(n,m)*(q−1)^2 < 2^125 under the checked packing bounds q<2^50, min(n,m)<2^25; consequently 128-bit slots do not carry into neighboring coefficients. The implementation uses exact integers, not floating FFT or approximate arithmetic.

Equivalently, if I_i consists of prefixes with bit_i(a_A)=1 and P_i=∏_{A∈I_i}(X−x(A)), the same expression is a product of ratios of Res(P_i,N_j)/Res(P_i,D_j)^(2m), with known C_j powers and weights 2^(i+j). This needs at most 2 ceil(log2 p)^2 resultants, versus (p−1)^2 pairs of character bins. The implementation actually uses multipoint evaluation, not a black-box resultant function. Its transposed mode instead constructs P_i and evaluates it at the auxiliary coordinates u and all x(B±R_k). The signs in switching the root sets cancel because the numerator has even degree and the denominator is raised to 2m. For each B,
    ∏_{A∈I_i} f(x(A+B))f(x(A−B))
    = f(u)^(2|I_i|) * ∏_k P_i(x(B+R_k))P_i(x(B−R_k)) / P_i(u)^(2m).
Thus both directions must agree as exact field elements when the same unreduced integer weights are used. With quasi-linear polynomial multiplication the multipoint method has soft-linear field-operation complexity in s+mt, multiplied by O(log p) bit positions (plus torsion enumeration and exponentiation costs). It does not imply a polynomial-time algorithm in log p; the auxiliary norm and conductor still grow.

## 4. p=61 parameters and actual computation

Let P=(5+6i), i=50 mod P, ell=(121+244i), Norm ell=74177, smoothing a=(2+i), Norm a=5. The previous conductor formula g=(68P) gives M=g ell=-58412+132328i. The twist character on primary alpha is (2/Nalpha)(17/Nalpha)*(a+50b) mod61. Here ell is primary, Nell≡1 mod61, Nell≡1 mod8 and Nell mod17=6 (nonsquare); 121+50*244≡-1 mod61. Thus theta(ell)=1. The ordinary conjugate-prime unit-root value is theta(Pbar)=51; the extra Euler factor 1−theta(Pbar)^(-1)=56 mod61 is nonzero. Smoothing a is prime to 6gell. The pro-61 ray component at ell has order61 since 74176=61*1216 and 61∤1216. The chosen exponent is the discrete logarithm of d in F_74177^× to base 3, reduced mod61, which differs from the pro-61 exponent by an invertible factor. This is the same normalization convention as p=13. The full primary orbit size is 512*60*74176=2278686720.
Choose primary Gaussian Q=-5035671−5068856i, rational norm q=51051283568977. Exact trial division proves q prime. Q−1=M*a*Pbar*(-2+2i). The embedding i=5347423886565 in F_q satisfies i²=-1 and Q=0. Thus the relevant torsion points and roots of unity of order61 are rational in F_q. The program constructs and checks primitive generators of the six Gaussian factors (4),(4+i),(4−i),P,ell,a, including the exact (4)-annihilator condition, then enumerates 30720 distinct prefix x values and 36480 nonzero-weight auxiliary pairs. The JSON records all six coordinates. The maximum numerator degree is 72960; denominator degree 18240. Six binary positions suffice. The original orbit size is a conceptual coverage count, not a count of individual evaluations performed.

Executed in the local Linux computation environment with g++ -O3 -std=c++17 and GMP:
    g++ -O3 -std=c++17 bsd/string-elliptic-unit-resultant.cpp -lgmpxx -lgmp -o string102
    ./string102 5
    ./string102 13
    ./string102 61
    ./string102 61 transpose
Both old p-th-power residues are reproduced exactly:
    p=5: residue 208427701 = zeta^3.
    p=13: residue 5247783254 = zeta^9.
Their new raw products may differ from the old reduced-exponent products by p-th powers, as expected.
New p=61 result:
    U=47719499192069
    zeta=32094813054044 (exact order61)
    U^((q−1)/61)=39097444815941=zeta^53 !=1.
The standard direction took 3.55 seconds wall time (including parameter generation); the transposed direction took 7.30 seconds in the same environment. These are measurements, not Mac Studio predictions. Both calculated the exact same unreduced weighted product. The transposed direction evaluates six prefix polynomials of degree at most15360 at 182400 distinct auxiliary or shifted auxiliary x coordinates. Each run also checks the divisor identity pointwise at 128 deterministic pairs, against direct elliptic addition. The p=5 and p=13 forward runs each did 128 such checks. Both p=61 algorithms share the underlying field arithmetic, point generators, and polynomial multiplication/remainder engine; the independent evaluation direction is not a fully independent implementation. The saved code adds expected p=61 residue/log checks to the executed implementation.

## 5. Arithmetic consequence and boundary

The explicit nonzero class of U in F_q^×/(F_q^×)^61 is certified. Together with the CM-pair and theta normalization comparison above, and the norm/character projection, extra p-factor and corrected CM-lift descent of STRING-99–101, it gives a candidate nonzero first-order reflected derivative at p=61. In that framework the strict-Selmer argument yields dim S0≤1 and dim Sel_61(E/Q)≤2, hence the predicted vanishing of Sha[61^∞] using the independent rational rank-two lower bound. We do not present this as an independently audited unconditional new Sha closure: it inherits the precise finite–singular theorem and Euler-system matching obligations from those stages. The code only computes theta residues, not Selmer groups. The p=61 computation is new to this residue method, not asserted to be previously unknown arithmetic in the literature. Neither a proof for all p nor the full complex BSD formula follows.

## Handoff / novelty

Actual progress: replace direct Cartesian orbit enumeration by bit-decomposed polynomial norms; exact old-residue replay at p=5,13; new nonzero residue at p=61 with full transposed product match. Classical divisor theory, fast polynomial arithmetic and CM theory are prior art; novelty of the specialized combination remains unverified. No full repository test suite run. Next: use the general algorithm to construct additional certificates where they add actual arithmetic information, and in parallel investigate a uniform nonvanishing statement rather than infer one from finite tests. Audit the full CM/Ohshita/Rubin theorem chain against fixed original sources before counting new Sha closures.
