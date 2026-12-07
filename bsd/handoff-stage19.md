# BSD Stage 19 — fast CM Fourier coefficients and wider analytic certificates

Stage 18 found exact independent rational generators for 322 candidates. This stage certifies the analytic side for the subset with n<=10000, leaving the remaining larger cases for later batches. The earlier Stage 05 output remains unchanged: only exports of its exact interval primitives were added.

## CM prime coefficients

For E_1:y²=x³−x, Gauss's formula gives a_p=0 for p=3 mod 4, and a_p=2a for p=1 mod 4 with p=a²+b², b even and a+b=1 mod 4. Reference: Lawrence C. Washington, Elliptic Curves: Number Theory and Cryptography, second edition, Theorem 4.23, https://fog.misty.com/perry/ccs/ec/Washington/EC-NTC-Washington.pdf (printed p. 115). The representation is unique up to signs, so enumerate positive odd a and positive even b and select the sign of a. A prime sieve and sum-of-squares table replace the previous quadratic-residue count at every prime. Twisting by n multiplies a_p by (n/p); the recurrence and multiplicative convolution remain those in Stage 05. For M<=3,200,000 all modular products are <=M²<2^53 and stored coefficients satisfy |a_m|<=2m<2^31. The recurrence intermediates are bounded by the usual good-prime prime-power coefficient estimates; even the final unused next coefficient fits the exact Number integer range.

## Improved rigorous Horner bound

Let q_* be the exact argument, q_h its upper interval bound, and q0=floor(2^48 q_l)/2^48, an exact binary64 dyadic with q0<=q_*<=q_h<1. The checked interval width gives q_*-q0<=2^-47. With |a_m|<=2m, the derivative bound on [0,q_h] is 2 sum m² q_h^(m−1) <=4/(1−q_h)^3, hence input perturbation <=2^-45/(1−q_h)^3.

In the ordinary Horner scheme, each a_m passes through at most 2m rounded additions/multiplications. At M<=3,200,000 and unit roundoff u=2^-53, gamma_(2m)<=4mu. Using the usual relative-plus-absolute roundoff model (absolute subnormal error <=2^-1074), the relative-error terms contribute at most 8u sum m² q_h^m <=16u/(1−q_h)^3. All intermediate arithmetic is finite: the exact magnitudes are <=M(M+1), and the cumulative rounding factor is <2. The absolute underflow terms propagate by factors <=1+u per operation and q0<=1, totaling <8M*2^-1074<2^-72. Thus the sum of input and arithmetic errors is enclosed by 2^-44/(1−q_h)^3+2^-72. Convert the final binary64 value to an exact dyadic interval; compute this error outward using BigInt, scale 2^72. This is sharper than the old cubic-in-truncation bound, especially on the later dyadic panels. No floating-point exp/log functions are used.

Use the same proved Simpson and omitted-tail estimates as Stage 05. For K=32 a step exponent may exceed 2, so divide the interval by powers of 2 before Taylor evaluation, then square outward. All log weights are cached by panel and K, since they are independent of n. Adaptively use K=32,64,128,256 until positivity is certified; if no lower bound is positive, record unresolved. Central vanishing is exact from Tunnell and the sign is +1, so a positive Lambda''(1)/2 interval proves analytic rank two. This does not invoke BSD or a general converse. The prime table is constructed through 32*max(n) by the batch function; callers of the lower-level routine must supply a complete table to that bound.

## Results
{
  "parameterLimit": 10000,
  "selectedRankTwoCurves": 141,
  "certifiedEqualRanks": 141,
  "previousCertificatesRechecked": 53,
  "newEqualRankCertificates": 88,
  "unresolved": []
}

All prime traces through 10000 were independently compared with direct point counts, including twist checks; each of the 53 previous analytical intervals overlaps its new interval. The above batch computation ran before commit. The Node runner also compares the old prime-table implementation, and independently checks the algebraic rank of all 322 witnesses. Mac replay pending. Uncomputed larger parameters are not counted as analytic rank-two certificates.

Reproduce:
```sh
node bsd/analytic-wide-run.mjs
```
The algorithm supports n through 100000; the committed report is deliberately restricted to n<=10000. A finite list of verified curves does not establish a general theorem.
