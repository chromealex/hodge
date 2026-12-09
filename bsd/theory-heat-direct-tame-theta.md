# BSD heat — direct finite-field CM theta evaluation, independent of the quaternion formula

Continuation of HEAT-030 at aaafe88d1ddd3964bf85ff17c426c3093c9a2420. This stage supplies a genuine calculation of the residual tame theta coefficient at (E34,p,q)=(34,5,41) by reduction of classical CM torsion values. It does not evaluate the large-prime example from HEAT-029 by this method, prove a uniform theorem, or settle the general BSD problem. The base 5-primary vanishing was already known from earlier ordinary Iwasawa certificates; the new contribution is a different direct computation of the actual theta element.

## 1. Scope and source audit

Write E:y^2=x^3-34^2*x over K=Q(i), and use the square period lattice Lambda=Omega_infty Z[i] of dx/(2y) from the earlier notes. Retain the proven base rank and central vanishing certificates and the trace-kernel criterion of HEAT-030. Do not invoke the new Jaswal preprint's Fitting-ideal, derived-height or quaternion identity.

Actual HTML consulted on 2026-12-09: Xuejun Guo, Dongxi Ye and Hongbo Yin, Central values of L-functions of congruent number elliptic curves, arXiv:2505.13133v1, https://arxiv.org/html/2505.13133v1, Section 2, especially the conductor choice and the displayed definition of the Hecke character preceding Section 3. It records the classical primary-generator times quadratic-twist formula used here. NIST DLMF https://dlmf.nist.gov/23.10, equations 23.10.1--2, supplies the Weierstrass addition identities. Ashay Burungale and Matthias Flach, The conjecture of Birch and Swinnerton-Dyer for certain elliptic curves with complex multiplication, https://arxiv.org/html/2206.09874v3, introduction rechecked; the precise Theorem 1.2/Corollary 6 application is the inherited HEAT-030 argument. The new Jaswal web page was indexed, but direct opening failed. No fresh inspection of its proof of the quaternion formula is claimed. No external PDF was analyzed as a document. The established CM and local algebra identities are not new. The specialized independent calculation and Frobenius-orbit implementation are recorded with priority pending; no exhaustive originality or independent specialist audit.

## 2. Explicit finite sum for the actual theta element

Let f=68 and N=f*q=2788, with q=41. The integer modulus (f) is a valid conductor modulus for the Hecke character by the classical formula above. For alpha=a+bi relatively prime to N in O_K, choose the unique unit u(alpha) in {1,i,-1,-i} with u(alpha)*alpha primary, meaning congruent to 1 modulo 2+2i. Equivalently its real coefficient is odd, imaginary coefficient even and their sum 1 mod4. Put
    epsilon(alpha)=u(alpha)*(34/Norm(alpha)),
where the second factor is the Jacobi symbol (the norm here is positive odd and coprime to 34). Then psi((alpha))=epsilon(alpha)*alpha, and epsilon is a multiplicative finite character, defined modulo f. For the conjugate CM character the unit factor is epsilon(alpha)^(-1). The integer N is prime to p=5.

The degree-five quotient of the ring class group at q is represented by
    lambda(a+bi)=log_6((a+9b)/(a-9b)) mod5,
with 9^2=-1 mod41 and 6 a primitive root. Multiplication by a rational residue or a Gaussian unit does not change this quotient. Every unit modulo N has nonzero numerator and denominator here. Write sigma for the generator of the cyclic quotient, and T=sigma-1.

Let P0 be the N-division point corresponding to Omega_infty/N. Let Z(P) denote E_1^*(z,Lambda) for the corresponding nonzero torsion point P with uniformizing coordinate z. The Eisenstein Fourier identity in HEAT-030, equivalently grouping the Hecke sum by residues alpha modulo N before continuation to the central point, gives the ACTUAL theta coefficients
    b_j(P0)=1/(4N) sum_(alpha in (O_K/N)^*, lambda(alpha)=j)
                        epsilon(alpha)^(-1) Z([alpha]P0).
Indeed the sum over Gaussian generators counts each ideal four times, and in the half-plane of absolute convergence the conjugate Hecke summand is epsilon(alpha)^(-1)*bar(alpha)/Norm(alpha)^s. At s=1 summing the corresponding lattice coset and scaling by N yields Z([alpha]P0)/N after division by Omega_infty. The Euler factors omitted at q are exactly those imposed by the condition prime to N; no primitive correction at a nontrivial ring class character is required because it is ramified at both q-places. The coefficients in the group algebra are the displayed b_j, up to inversion of the labeling and a fixed p-unit if the full real period 2*Omega_infty is used instead. This is the same classical partial L-value formula as in HEAT-030, not the preprint's quaternion identity.

All the torsion in this sum has order prime to p. The algebraic addition calculation in HEAT-030 shows the values Z are integral at p and lie in the unramified torsion coordinate field. More explicitly for a point R of exact order m>2 prime to p, define s_1=0 and recursively add the slopes of [k]R+R for k=1,...,m-2, using the tangent at k=1. The zeta addition identity gives
    Z([j]R)=j Z(R)+s_j,   Z(R)=-s_(m-1)/m,
because [m-1]R=-R and the periodic correction to zeta is additive on arguments. Every denominator is a unit at good reduction: the reduction map is injective on the relevant torsion, and the denominator would otherwise identify [k]R with +/-R. The tangent at a point of order >2 has nonzero reduced y. Also Z([i]R)=-i Z(R), since the lattice is square and the Eisenstein function has weight one. Thus all terms in the displayed finite sum can be calculated directly in the residue field, with no numerical complex L-value evaluation.

## 3. Generator independence and the finite field certificate

We can use ANY generator P of E[N] as a Z[i]/N module, rather than recognize the transcendental choice P0. By good reduction and prime-to-5 torsion comparison, a generator in the reduction lifts to a generator of characteristic-zero torsion under the chosen embedding. For P=[v]P0 with v a unit, the change of variable beta=alpha*v in the finite sum gives
    b_j(P)=epsilon(v)*b_(j+lambda(v))(P0).
Hence the reduced theta element computed with P is epsilon(v)*sigma^(-lambda(v)) times the actual one. The order in T is unchanged because this multiplier is a unit. In particular different nonzero quadratic residues may be obtained for different generators; no numerical identity of normalized coefficients is being inferred from their nonzero status.

The program uses
    k=F_5[z]/(z^80+4*z^16+2).
It certifies irreducibility by verifying z^(5^80)=z and that z^(5^40)-z and z^(5^16)-z are invertible modulo the polynomial (the inverse checks are exact Bezout arithmetic). These are the Rabin irreducibility conditions for the two prime divisors of 80. The reduced equation is y^2=x^3-x, and [i](x,y)=(-x,2y). Arithmetic is exact modular polynomial arithmetic, with Boost cpp_int used only for the large integer exponents and Gaussian projection scalars. No floating-point approximation is used.

The Frobenius endomorphism at the selected embedding on the curve has trace -2 and norm 5. The program identifies the sign of the imaginary coordinate by exact point comparison and verifies on the certified generator
    Fr(P)=[-1-2i]P.
A random-seed point search and Gaussian multiplication by ((-1-2i)^80-1)/N provide candidate generators. Their correctness is checked independently of the search: they lie on the equation, [N]P=0 and [N/rho]P!=0 for each distinct Gaussian prime rho dividing N, namely 1+i,4+i,4-i,5+4i,5-4i. Since the prime-to-p CM torsion is a free rank-one O_K/N module, this proves generation. All tested inverses and Gaussian scalar quotients use exact arithmetic. Random choices affect the candidate search, not the verified generation condition.

The CRT projectors decompose P into P68=[205]P and P41=[2584]P, and the program checks their sum and annihilators. Their respective integral orders are 68 and 41. The grids of values Z([a+bi]P68) and Z([a+bi]P41) are computed by repeated addition, the order-m formula above, and the CM action. The values for the origin are assigned zero solely as a bookkeeping convention for a sum with an identity argument; the origin is never evaluated in the unit-residue sum. Nonzero summands from the two grids have coprime orders, hence their x-coordinates are distinct. Their combination uses the single additional slope Z(R+S)=Z(R)+Z(S)+slope(R,S).

## 4. Frobenius-orbit compression and executed results

The unit group modulo N has cardinality
    8 * 16^2 * 40^2 = 3276800.
Multiplication by pi=-1-2i acts on this group with order 80. The program verifies each orbit has length 80, visits each unit once, checks that epsilon(pi)=1 and lambda(pi)=1, and verifies the total number of units and orbits. The periodic function values are computed by algebraic formulas over the base field, so the reduction satisfies Z([pi]R)=Z(R)^5 on the chosen torsion module. Thus one may accumulate the weighted values for the representative of each orbit in seed bins; iterating Frobenius of the five seed bins then gives exactly the contribution of the full unit group, shifting the bin by lambda(pi) at every iteration. This is an exact compression of the classical finite sum, not sampling. There are 40960 representative evaluations, with all orbit memberships checked.

The compiled C++17 program ran twice with seeds 31 and 47. Initial development had a C++ equality and name-resolution compilation error; corrected before execution. Both final executions of the attached source completed with assertions enabled:
    irreducibility PASS
    generator frob -1,-2
    count 3276800 reps 40960 step 1

In the basis 1,z,...,z^79 of k the output bins were:

    j     seed 31                   seed 47
    0     3+4z^32                   3+2z^16+z^32
    1     4+4z^16+4z^32             3+3z^16+z^32
    2     2+3z^16+4z^32             1+4z^16+z^32
    3     2+2z^16+4z^32             2+z^32
    4     4+z^16+4z^32              1+z^16+z^32

Taking c_k=sum_j binom(j,k) b_j gives exactly c0=c1=0 for both runs, c2=2 for seed 31 and c2=3 for seed 47. The lower coefficients and the nonzero c2 are checked in the actual field, not by inspecting only one arbitrary scalar coordinate. Both outputs certify residual augmentation order r=2. The difference between the two nonzero scalar values is allowed by the explicit generator transformation; we have not identified the torsion generator used in Jaswal's numerical normalization. In particular the calculation is an independent nonvanishing check, not a proof of equality with the previously computed quaternion value 4 in that convention.

For reproducibility use a C++17 compiler and Boost multiprecision headers (no link to a CAS is required):
    g++ -O3 -std=c++17 bsd/heat-tame-direct-theta-check.cpp -o /tmp/heat-tame-direct
    /tmp/heat-tame-direct 31
    /tmp/heat-tame-direct 47
The published blob is byte-identical to the tested source, Git blob 63aebf9e74d06dc5e0f72bf942ed7a01524921cc. Do not compile with NDEBUG if the assertions are required.

## 5. Arithmetic consequence and limits

Both primes 5 and 41 satisfy the tame hypotheses: good reduction, 41 split, 5 divides (41-1)/2, and #E(F_41)=52 prime to 5 (the exact point count was executed in HEAT-029). With the known base rank and central vanishing certificates, HEAT-030 gives r=2 => Sha(E34/Q)[5^infinity]=0 and the p-primary norm kernel, hence the whole p-primary Sha in the tame degree-five field over K, is zero. This uses the published Burungale--Flach rank-zero theorem and the proved norm-kernel reduction in HEAT-030. It does not use either of the new Jaswal assertions. The vanishing at the base was already certified in previous work; we do not claim a new prime of vanishing. The tame field is not the cyclotomic degree-five field of HEAT-026/027.

The actual new certificate is the direct evaluation of the theta element on this fixture, independently of quaternions. The case p=840139 from HEAT-029 is still conditional on the quaternion-to-theta identity. This algorithm by itself has poor asymptotic cost and supplies no uniform nonvanishing theorem. In particular a finite collection of successful tests, even exact ones, does not bound the set of exceptional primes. No new proof of the published CM theorem, full proof-assistant verification, full repository suite, or general BSD proof was performed.

Next useful theoretical task: exploit the Frobenius-trace reduction or compare the classical torsion sum and quaternion expression through an explicit modular/CM identity, rather than expanding an unbounded prime census. Any uniform bound still requires additional arithmetic input.
