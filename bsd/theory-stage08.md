# BSD theory stage 08 — exact modulus-25 elliptic-unit moments and the local fine-line normalization

## Scope

Continue theory-stage07.md on the already solved control E_34, at p=5 and auxiliary ideal (3). No new curve census. The goal is to verify the finite-unit construction at a second precision, including norm and orientation compatibility, and separate the local prediction of the direction from the genuinely global arithmetic comparison. No general rank-two converse is claimed.

The two rational points remain P=(153/4,867/8) and Q=(289/4,4335/8). The earlier exact rank certificate, ordinary Selmer dimension-two calculation and the theoretical hypotheses of stages 03–07 are unchanged. In particular, a global statement about the derivative uses these earlier hypotheses; a finite set of residue agreements alone does not establish a global cohomology identity.

Sources: Agboola–Howard, Ann. Inst. Fourier 56 (2006), DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf, printed pp. 1022–23 (Theta definition, norm compatibility and twisted Euler system; visually rechecked). Miller–Stoll, https://mathe2.uni-bayreuth.de/stoll/papers/isogeny-descent.pdf, for the descent evaluation framework. See stage 07 for the explicit CM character, conductor and torsion orientation. No new deep theorem from those sources is asserted.

## 1. Two compatible ray-field levels

At q=5^m for m=1,2 use M=680q. Thus M=3400 and 17000, respectively, in the same norm-compatible ray tower. Retain the stage-07 primary residue representatives a odd, b=1-a mod 4, with a^2+b^2 coprime to 5 and 17. The modulus-17000 orbit has 20,480,000 representatives, exactly 25 times the lower orbit.

The complementary CM character modulo q is

rho_bar(a+bi)=chi_136(a^2+b^2)*(a-i_q b) mod q,

where i_q is 2 mod 5 and 7 mod 25, on the same compatible 5-adic branch. For the anticyclotomic coordinate use the discrete logarithm to base 6=1+5 of

((a+i_(5q)b)/(a-i_(5q)b))^4 mod 5q.

The roots i_(5q) are 7 mod 25 and 57 mod 125. This lies in the principal-unit subgroup, which is cyclic of order q. Reducing the exponent modulo 5 recovers exactly the stage-07 coordinate: for principal units the difference of the two fourth-power residues divided by 5 is the first-order logarithm of their quotient. Hence the first moments at the two levels use the same generator, not two unrelated character normalizations.

The norm of the actual higher theta unit to the lower ray field is the lower theta unit (the added primes divide the existing modulus, and the roots-of-unity factor is one). The weighted exponents at the higher level reduce to the lower exponents on every coset. Expanding the norm therefore proves that the upper moments, reduced as fifth-power classes, equal the restrictions of the lower moments. We test this predicted equality at each selected prime.

## 2. Faster exact orbit evaluation

The original theta formula is unchanged:

Theta_3(R)=Delta^8/psi_3(x(R))^12,
Delta=64*34^6,
psi_3(x)=3*x^4-6*34^2*x^2-34^4.

The code first verifies the same CM Frobenius and full generator tests as stage 07. It selects a primitive modulus-17000 torsion generator R with the stage-07 Gauss-sum orientation. Projecting it by multiplication by 5 gives the lower-level generator, and the code checks its pairing and orientation directly. The pairing root of order 25 is obtained from the full pairing root; its fifth power is the root of order 5.

Use the complementary torsion point T_q=([i]-i_q)[680]R_q. This has exact order q and satisfies [i]T_q=[-i_q]T_q. Verify [5]T_25=T_5. Evaluate the Miller function with divisor q(T_q)-q(O) on the degree-zero divisors associated to P and Q, using three distinct auxiliary translations for each point and level. The residue logs agree for all three translations. This checks the evaluation and its cancellation of arbitrary scalar normalization. The compatible pairing generators ensure reduction of the 25th-power logs to the fifth-power logs.

The C++17 kernel accelerates the orbit without changing the product. For fixed a, precompute [a]R_q and all [b][i]R_q. Batch-invert the nonzero addition denominators using prefix products, one field inversion and a reverse sweep. The denominator for b=0 is treated separately. The independent CM generators imply that x([a]R_q)=x([b][i]R_q) cannot occur for the nonzero points in the selected row. The implementation also asserts nonzero denominators.

For each eligible pair store the product of psi_3 evaluations and the count in the bucket (w,e), with w=rho_bar^(-1), e=eta. Because the residue logarithm of a product is the sum of its residue logarithms, the sum of theta logs in a bucket is exactly

8*count*log(Delta)-12*log(product psi_3) mod q.

Multiplying by w or w*e gives the two moments. This reduces the number of modular exponentiations to the number of buckets, while still evaluating every theta argument. There are at most 20*25=500 nonzero-weight buckets at the upper level. All calculations are exact; unsigned 128-bit multiplication is used when the residue characteristic exceeds UINT32_MAX. The selected prime range keeps all other integer additions and the Gaussian norm counters within their explicit integer types.

## 3. Executed finite residue comparisons

Four selected primes split completely at both levels by their primary Gaussian generator being congruent to 1 modulo 17000. The Python wrapper checks primality by trial division, the Gaussian congruences, generator order, full Weil pairing, Gauss-sum orientation, and independent offset-divisor pairing equality.

The exact upper-level residue logarithms are:

| rational prime | A0 | A1 | B(P) | B(Q) |
|---:|---:|---:|---:|---:|
| 289000001 | 0 | 8 | 12 | 2 |
| 2312068001 | 0 | 24 | 8 | 24 |
| 4913136001 | 0 | 14 | 22 | 10 |
| 5202102001 | 0 | 6 | 10 | 8 |

The first two rows have determinant 22 modulo 25, a unit. They determine the unique coefficient vector (2,17) modulo 25. The two held-out rows verify this same vector. All four lower-moment logs vanish, and all four comparisons reduce correctly to the independently computed lower-level residue logs. Reducing the fitted coefficients modulo 5 recovers (2,2).

Total executed new orbit evaluations: 4*(20,480,000+819,200)=85,196,800. Separately replayed all eight saved stage-07 orbits using their original generators and residue roots, reproducing their counts and moments exactly (another 6,553,600 evaluations). The complete new runner was executed twice in the Linux container; the published output includes the eight previous replay checks. Python uses exact integer and Fraction arithmetic, and invokes the compiled C++ kernel. No full algebraic number field or arbitrary-precision p-adic field package was constructed.

The actual executed local blobs and the uploaded blobs were checked identical:
- theory-stage08-moments.cpp: c834eda17c69d9e5b595f969135b1d408dba2867
- theory-stage08.py: d8f5bddca164d3672ebf5f5e7cdf410dc3d8057e
- theory-stage08-results.json: b48388a23472576b24215fd19c28df0e561cefb7

Replay in the repository:

    python3 bsd/theory-stage08.py > /tmp/bsd08.json
    cmp /tmp/bsd08.json bsd/theory-stage08-results.json

The script compiles its kernel using CXX (default c++), C++17, with assertions enabled, and requires a compiler supporting __uint128_t. The full Mac replay has not been executed.

## 4. What the local logarithms predict, and what they do not

Write l(P)=log_5([8]P)/5, l(Q)=log_5([8]Q)/5. The factor 8 is the exact order of E_34(F_5); the points after multiplication lie in the formal group and both normalized logarithms are integral. For the short Weierstrass equation with good reduction, the formal parameter is t=-x/y and the invariant differential is (1+O(t^4)) dt with integral power-series coefficients. Thus log_5(t)-t has terms of degree >=5 whose valuations on 5 Z_5 are at least k-v_5(k)>=4 for every exponent k>=5. In particular t gives the logarithm modulo 125, sufficient for l modulo 25.

Exact rational doubling three times gives t([8]P)=70 mod 125 and t([8]Q)=80 mod 125. Consequently

l(P)=14 mod 25, l(Q)=16 mod 25.

In the known two-dimensional global point space the fine line is the kernel of (l(P),l(Q)). Its integral direction is (l(Q),-l(P)), primitive because these two logarithms are units. Therefore the projective coefficient ratio is determined by the local data to every precision, independently of the calculation of the elliptic unit, provided one already has the two point generators. At precision 25 the fitted vector is

(2,17)=22*(16,-14) mod 25.

In particular 14*2+16*17=0 mod 25. The scalar 22 is not predicted by local vanishing: it encodes the normalization of the chosen unit and pairing. It can be recovered from a single residue row at which l(Q)B(P)-l(P)B(Q) is a unit. For example the first row gives 8/(16*12-14*2)=22 mod 25, and the other rows check that scalar.

More generally, on any control with a known saturated rank-two Kummer basis and nonzero local logarithm, the primitive fine direction plus one such independent global evaluation determines the coefficient vector at the desired precision. This is a useful compression of future control computations, not a way of obtaining a missing second point.

## 5. Conditional global interpretation and the remaining barrier

On this already solved control, under the previously established Selmer dimension and fine-class hypotheses, the two rationally independent global points span the rational projected Selmer space. The earlier mod-5 residue matrix proves that their projected integral Kummer classes form a saturated basis inside that rational span (stage 07). The actual unit has global order one under the earlier hypotheses, since its first moment is nonzero and the earlier structural argument gives order at least one. Thus its integral derivative is a combination of the two known points; the invertible upper residue matrix identifies the coefficients modulo 25. This gives a global mod-25 interpretation on the control, conditional on those inputs.

Without them, what is directly established here is equality of four finite residue comparisons, the two-level compatibility, and the nontriviality of the first moment. Finite agreements are not an exhaustive Chebotarev test. Even an arbitrarily accurate computation of the local direction on an unresolved curve would only locate a line in Selmer cohomology; it would not identify that line with global-point Kummer cohomology. Applying the known-rank argument to a curve with only one known independent point would assume the conclusion we are trying to prove.

The next theoretical priority is therefore NOT to raise the modulus indefinitely. Seek a global geometric identity or a generation theorem for the relevant eigenspace of the division-field class group that supplies the point-evaluation comparison independently of a second known generator. The stage-05 relative-degree criterion provides a precise test for such an argument. Neither another finite residue agreement nor the local logarithm ratio gives this theorem. No general BSD proof, new rank-two curve, or all-prime finiteness of Sha is established.
