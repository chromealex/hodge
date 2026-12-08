# BSD — exact ordinary cyclotomic second coefficient via twisted level-32 Manin symbols

Follow-up to theory-constructive-genus-three-padic-regulator.md at 54a4f2a3. We implement an exact modular-symbol method using the fixed level 32 rather than the huge conductor of the twisted curve. We certify the ordinary 13-adic unit condition for the SMALL genus-three specialization E_210 and deduce Sha(E_210/Q)[13^infinity]=0 using Banwait's Theorem A. We also audit every excluded-prime condition for the 51-digit specialization at 13, including the exact ray class number. We do NOT compute its second 13-adic coefficient or prove its 13-primary Sha vanishes. No complex rank-two converse or general BSD proof is claimed.

## 1. Source and scope

B. S. Banwait, Second derivatives of p-adic L-functions and the Shafarevich–Tate group of rank-two CM elliptic curves, arXiv:2609.08431v1 (8 September 2026), https://arxiv.org/html/2609.08431v1. Checked the actual HTML of sections 2.2, 3.1–3.4, especially Proposition 3.3, the excluded set (8), Theorem 3.8 (Theorem A), and Proposition 4.2. Theorem A converts a unit normalized second coefficient into vanishing p-primary Sha under the stated rank, CM, ordinary split and excluded-set hypotheses. We use that theorem, not the paper's separate higher-weight Eisenstein–Kronecker bracket criterion or a conjectural complex/p-adic comparison. This preprint's arguments have not been independently formalized or reproduced in this project. The conclusion about Sha uses the stated theorem.

For the measure convention, checked the ordinary modular-symbol measure formula in the SageMath reference manual, https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/padic_lseries.html , method measure. We derive the quadratic twist identity directly by Gauss sums; we do NOT call Sage's optional quadratic_twist method, whose documented local conductor condition is not met for a base curve with conductor 32 twisted by an even fundamental discriminant.

For the base curve E_1:y^2=x^3-x, checked the LMFDB record 32.a3 (Cremona 32a2), https://www.lmfdb.org/EllipticCurve/Q/32/a/3 . It records analytic Sha exactly 1, real period integrated over all real components, Tamagawa product 2, torsion order 4 and analytic rank zero. In particular its exact normalized special value L(E_1,1)/Omega_1=1/8 follows from the DEFINITION of analytic Sha, not an assumption of BSD for any rank-two curve. This is a fixed small external exact modular-symbol normalization datum, not a value newly independently certified in this stage. All the subsequent linear algebra and twist sums are exact. A change to a real-period convention differing by a factor 2 would leave the unit conclusion unchanged.

## 2. Fixed level modular symbol

Let F(r) be the real part of the integral of 2 pi i f(z) dz from infinity to r, divided by its value at r=0, for the normalized weight-two newform of E_1. Thus F(0)=1 and F(infinity)=0. It is the usual plus modular symbol up to a nonzero constant; rationality follows from the modular parametrization. The newform has level 32 and a_3=0 by CM (or the point count at 3).

Represent P^1(Z/32Z) by the 48 pairs
    (c,1), 0<=c<32;
    (1,2j), 0<=j<16.
A primitive bottom row (c,d) is reduced to the first form if d is odd by multiplying by d^(-1), and to the second otherwise by multiplying by c^(-1). For a matrix gamma in SL_2(Z) with this bottom row put M(c,d)=F(gamma 0)-F(gamma infinity). This is well-defined by invariance of the path integral under Gamma_0(32) and the projective row representation. The triangle and orientation relations are
    M(c,d)+M(d,-c)=0,
    M(c,d)+M(d,-c-d)+M(-c-d,c)=0,
    M(c,d)=M(-c,d).
The last follows from taking the real part, which is invariant under r->-r.

For a rational cusp r=a/b, the continued fraction path from infinity to r telescopes. With successive convergent columns v_previous,v_current and determinant eps=+/-1, multiply the current column by eps to make determinant 1. The contribution is M(previous denominator, eps*current denominator); this follows directly from the definition. Starting columns (1,0),(0,1) and the standard continued-fraction recurrence give the integer vector F(a/b) in the 48 unknowns. Negative numerators are handled by mathematical floor division. This uses no analytic numerical integration.

The Hecke relation a_3=0 gives for every rational r
    F(3r)+sum_(j=0)^2 F((r+j)/3)=0.
Indeed integrate the weight-two Hecke formula from infinity to r; the derivative factors cancel under the changes of variable. Impose these equations at r=0, 1/c for 1<=c<=31, and -1/(2j) for 1<=j<=15, together with all 144 Manin/real-part relations and F(0)=M(0,1)=1. The resulting 192 equations in 48 unknowns have rank 48 over F_13 after including normalization, and are consistent. The solution, lifted to the symmetric small integers, is
    [1,0,2,2,1,2,0,0,0,0,0,-2,-1,-2,-2,0,-1,0,-2,-2,-1,-2,0,0,0,0,0,2,1,2,2,0,
     -1,-2,-1,0,0,0,1,2,1,2,1,0,0,0,-1,-2].
The test independently checks every one of the 191 homogeneous equations over the integers, and the normalization. Full column rank modulo 13 implies full column rank over Q; since the actual normalized symbol is a solution over Q, this exact integer vector equals it. Hence F(r) is an integer for every rational r, with the normalization fixed above. This also proves the 13-integrality needed in the measure computation without assuming a numerical precision bound from a CAS.

## 3. Exact quadratic twist formula, including the shared prime 2

Let D>0 be even and squarefree, and f_D be the normalized newform of E_D:y^2=x^3-D^2*x. Its quadratic twisting character is the real primitive Kronecker character chi of discriminant f0=4D (use f0 here for the rational character conductor, not the Gaussian conductor generator in Banwait). At every index the Fourier coefficients of f_D are those of f times chi: the fixed bad prime 2 is additive for both, and all newly bad primes divide D. This verifies the twist as a Fourier-series identity even though f0 and 32 are not coprime. The Gauss sum is positive sqrt(f0) for this positive fundamental discriminant. Consequently
    f_D(z)=(1/sqrt(f0))*sum_(j mod f0) chi(j)*f(z+j/f0).
Integrate from infinity and take real parts. Both E_D and E_1 have globally minimal models for the positive even squarefree D in question (as in the preceding note); their full real Neron periods satisfy Omega_D=Omega_1/sqrt(D) by the real isomorphism. It follows exactly that the usual plus modular symbol of E_D, normalized by Omega_D, is
    MS_D(r)=(1/16)*sum_(j mod 4D) chi(j)*F(r+j/(4D)).
The factor 1/16 is (sqrt(D)/sqrt(4D))*(L(E_1,1)/Omega_1). It is a 13-adic unit. In particular every twisted symbol lies in (1/16)Z, and no loss of 13-adic precision arises from forming it. This identity is valid for both of our specializations, but direct evaluation of the sum has cost proportional to the rational twist conductor. It reduces the symbol *level*, not the number of twisting terms.

## 4. Ordinary measure and exact mod-13 second coefficient

For D=210, direct point counting gives a_13=-6 and #E_210(F_13)=20. The ordinary unit root alpha of x^2-a_13*x+13 has residue 7 modulo 13. For a unit a modulo 13^n the ordinary distribution is
    mu(a+13^n Z_13) = alpha^(-n) MS_D(a/13^n)
                        -alpha^(-n-1) MS_D(a/13^(n-1)).
This is the standard ordinary modular-symbol measure. Its values are integral at 13 by section 3 and the unit root. The trivial Teichmueller component is its pushforward to 1+13 Z_13, and the topological generator is gamma=14. The coefficient c_j of its Iwasawa series in T=gamma-1 is the integral of binomial(ell(a),j), where
    ell(a)=log_13(a)/log_13(14).
For units a, reducing modulo 13 gives the exact congruence
    ell(a) = ((a^12-1)/13) * 12^(-1) mod 13,
computed using a modulo 169. This follows by applying the ordinary logarithm to a^12, and log_13(14)=13 mod 169. For j=0,1,2 the binomial polynomial is integral over Z_13. Hence any partition into classes modulo 13^n with n>=2 computes c_j modulo 13 EXACTLY by a finite sum. No approximation in the p-adic integral remains at this precision.

Using the integer-valued twist sum before multiplying by 1/16, the executed computation yields
    level n=2: (c0,c1,c2) = (0,0,8) mod 13,
    level n=3: (c0,c1,c2) = (0,0,8) mod 13.
These are two resolutions of the same exact residue-class integral, not two independent mathematical methods. Multiplying by the Neron normalization 1/16 gives
    (c0,c1,c2) = (0,0,7) mod 13.
The first two vanishings are consistent with the previously proved central zero and positive functional sign. The second coefficient is a unit. The certificate requires just one mod-13 digit, not evaluation of a real L-derivative to high precision.

## 5. Audit the excluded set for both curves

Use the full CM order Z[i]. The earlier rank and complex central-zero arguments give all the rank-two and positive-sign hypotheses of Theorem A for both D=210 and the 51-digit D. At 13 both curves have good ordinary reduction, trace -6, #E(F_13)=20, and are nonanomalous. The large curve has D=7 mod 13 and 210=2 mod 13; both residues are quadratic nonresidues, giving the same trace -6. All bad primes are additive, so their Tamagawa factors have order at most four, and rational torsion at 13 injects into a group of order 20. Thus 13 is outside S_bad and S_an. The CM isogeny-class argument in the earlier odd-gluing note excludes every rational odd-prime isogeny for E_D, hence the residual representation at 13 is irreducible and 13 is outside S_red.

The Hecke conductor ideal in Z[i] is f=(2D): the congruent-number conductor formula gives N=16D^2=4 Nm(f), and the ideal is conjugation invariant since the curve is defined over Q. At odd rational primes dividing D the local ideal exponent is one at each prime above them, and at 2 the exponent of (1+i) is four. These data are forced by the norm and conjugation symmetry. The period ratio in S_cmp is supported over 2: choose the CM period generator for the curve itself (as in Banwait section 7.2). The period lattice is a square lattice Omega_infty Z[i]; conjugation fixes the lattice, so its generator lies on a real, imaginary or diagonal ray (its conjugate differs by a unit). The real period and Omega_infty then differ by a unit times a factor supported over 2, also allowing the factor two from the number of real components. Alternatively the positive real quadratic twist rescales both periods by the same real factor. Thus 13 is outside S_cmp.

It remains to check S_cl, which cannot merely be ignored even for these very large conductors. Z[i] has class number one and four units, all distinct modulo (1+i)^4. The ray class exact sequence and CRT give
    #Cl_(2D)(Q(i)) = 2 * product_(l|D,l odd) (l-1)*(l-(-1/l)).
At a split l the unit count is (l-1)^2, at an inert l it is l^2-1; the 2-primary modulus contributes eight units before dividing by four. For D=210 the count is 12288=2^12*3. For the 51-digit D, using its ten odd primes certified in the earlier exact-rank note, the count is
    17610387276413777842909653824663880777524132447719701334367870515703980219454380156177612800000000000.
Its residue modulo 13 is 10, so 13 is not a divisor. The script checks these exact integer values and residues. Therefore 13 is outside all five excluded sets for BOTH curves. The huge size of the ray class group affects computation but not the applicability of the theorem.

For E_210 section 4 now gives the hypothesis of Banwait Theorem A: c2 is a unit, and by Proposition 3.3 so is its normalized coefficient. Hence Sha(E_210/Q)[13^infinity]=0, and the cyclotomic Selmer dual has mu=0, lambda=2 as stated in that theorem. This uses the cited preprint's theorem with all hypotheses checked, not a new independent proof of Iwasawa theory. The previously established complex analytic rank-two certificate for E_210 is independent of this p-adic argument. No claim is made about its other odd-primary Sha groups or the full BSD leading coefficient.

## 6. The large specialization is eligible but not yet evaluated

For
    D=251398945898609190730856497212413935039366774001970
the preceding note proves that its normalized 13-adic regulator is a unit. Section 5 establishes that this is an eligible prime in Banwait's criterion, including the ray class condition. Thus Proposition 4.2 specializes to the exact equivalence
    c2(13) is a unit iff Sha(E_D/Q)[13^infinity]=0.
The regulator alone is not sufficient. We have not evaluated c2 for this D.

The level-32 reduction gives a practical small-D algorithm but does not make direct summation for the large D practical. The number of nonzero rational twisting terms in ONE symbol is phi(4D)=
    229821551586051831764443337375579999873778892800000,
a 51-digit integer. At level 13^2 there are 156 unit classes and 12 distinct lower-level ones; even caching the lower-level symbols leaves 168 such twist sums, i.e.
    38610020666456707736426480679097439978794853990400000
literal nonzero summands. These are counts of operations in this specific direct method, not lower bounds for every possible algorithm. The Hecke ray class method also has an enormous modulus: its class number is 101 digits. No trace compression theorem or fast exact character-weighted continued-fraction sum that avoids this enumeration has been established here.

## 7. Handoff

- Implemented and executed exact level-32 Manin-symbol linear algebra, integer continued-fraction evaluation, twist convolution, ordinary measures, and exact mod-13 jet computation for D=210. Full rank over F_13; all 191 homogeneous integer relations checked; levels 2 and 3 agree. c2=7 mod 13 with the full Neron real-period convention. No arbitrary-precision floating-point approximations are used.
- Verified ray class orders and excluded-prime conditions for both specializations. For the small specialization, Banwait's Theorem A implies Sha[13^infinity]=0. For the large one, eligibility and unit regulator reduce the remaining 13-primary question precisely to the unit test; no coefficient computed.
- The base normalization 1/8 is the exact analytic-Sha record of the fixed level-32 curve, not a new independent calculation here. The other standard inputs are the ordinary modular-symbol measure and the cited preprint's theorem. Reviewed their actual HTML statements, not their complete proofs. No external CAS cross-check, repository-wide test suite or formal proof assistant was run.
- Next: seek a compressed exact evaluation of the fixed-level twisted modular symbol sums, or an independent 13-Selmer bound for the large D. A local height certificate and the small-D control do not determine the large-D coefficient. No new complex rank-two result, full leading-term BSD, or general BSD proof. No priority claim.
