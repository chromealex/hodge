# BSD — Stage 05: certified analytic rank-two intervals

Stages 03–04 were independently reproduced by the user's Mac, including --recompute. This stage certifies the analytic side using an explicit enclosure, not a threshold for numerical zero.

## Established inputs
For squarefree positive n, E_n: y²=x³−n²x has conductor N=32n² (odd), 16n² (even), additive reduction at all bad primes, and root number +1 for n=1,2,3 mod 8. By modularity,
Lambda(s)=(sqrt(N)/(2*pi))^s Gamma(s)L(E_n,s).
For sign +1, the split Mellin formula gives Lambda''(1)/2 = I = int_1^infty f(exp(-ct)) log²(t) dt, c=2*pi/sqrt(N), f(q)=sum a_m q^m. Tunnell proves L(E,1)=0 for the 53 candidates. Evenness then gives Lambda'(1)=0. A strictly positive interval lower bound proves exact analytic rank two. This does not assume BSD or finiteness of Sha.

The coefficients of E_1 are counted exactly by quadratic-residue tables; at p=3 mod 4 the character sum cancels by x -> -x. Quadratic twisting multiplies a_p by (n/p) at good odd p; bad-prime coefficients vanish. Prime powers and multiplicative coefficients follow the Euler factor recurrence. All coefficient integer operations in the supported ranges are exact and |a_m|<=d(m)sqrt(m)<=2m.

## Proof of error bounds

Partition [1,T] into dyadic panels [A,2A], T the first power of two >=64n. Use composite Simpson with K=64 equal steps per panel and M=ceil(32n/A) terms. The following bounds are independent of any computed rank:

1. At all t>=1, c>1/n, log² t<=t. For l=1+log2(A) (an integer, with log base 2 here), log t<=l in a panel. For g=e^(-lambda*t)log² t, the product rule and explicit derivatives of log² give
A^4 |g''''| <= e^(-lambda*A)[(lambda*A)^4 l²+8(lambda*A)^3 l+12(lambda*A)^2(1+l)+4(lambda*A)(6+4l)+22+12l].
Use z^j e^(-z) <= 2^j j! e^(-z/2) and sum |a_m|<=2m with sum m e^(-xm)<=1/x². The composite Simpson remainder is at most 8 n²/(180 K^4 A)*(384l²+524l+166). Summing all dyadic panels and extending the geometric series to infinity yields 8*7036*n²/(180*K^4).
2. For m>M, t>=A, split exp(-m A/n) into the 3/4 and 1/4 factors. The former is <= exp(-24)<2^-34, the latter sums against 2m to <=32n²/A². The integrated panel tail is at most 32n²*l²/(A*2^34); sum over panels gives 384n²/2^34.
3. For t>=T>=64n, sum |a_m| exp(-cmt) <=8 n² exp(-t/(2n))/t². Integrating after log²(t)<=t gives 16n³ exp(-T/(2n))/T <= n²*2^-47, using exp(-32)<2^-45.

## Arithmetic enclosure

All interval operations except polynomial evaluation use BigInt at scale 2^72 with explicit outward rounding. Pi is bounded by Machin's identity with alternating arctan series; sqrt(2) by integer square root; exp(-x) by odd/even Taylor polynomials on [0,2]; log on [1,2] by the atanh series and geometric tail. The log remainder after 26 terms is at most 2*(1/3)^53/(53*(1-1/9)) = 9/(212*3^53). Dyadic powers and log^2 use directed bounds.

For speed, polynomial evaluation uses ordinary binary64 multiply/add only (no Math.exp or Math.log). The true q is enclosed by ql,qh at scale 2^72. The checked width is at most 2^-48; q0=floor(2^48 ql)/2^48 is exact and |q-q0|<=2^-47. Since |a_m|<=2m and q in [0,1], input perturbation is at most 2^-47*2 sum_{m<=M}m² <=2^-47*(M+1)^3. Horner's exact intermediate magnitude is <=M(M+1); IEEE-754 round-to-nearest per-operation error is bounded by 2^-52 times the magnitude (plus a negligible subnormal term). For M<=32000, induction gives computed intermediate magnitudes <=2(M+1)^2 and total absolute arithmetic error <=2^-49*(M+1)^3. Thus 2^-44*(M+1)^3 is a conservative combined enclosure. The final float is converted to an exact dyadic BigInt interval by reading the IEEE bits, then expanded by this error. Signed products use all four endpoints. Simpson weights and global error bounds use outward-rounded BigInt arithmetic. No claim is made for different floating-point semantics or unsupported input ranges.

## Results
53/53 strictly positive interval lower bounds; combined with algebraic certificates, equality of both ranks is established for these finite cases. See stage05.json for every interval. This is not a proof of the general conjecture, nor of the full leading-coefficient formula.

Tests in the JavaScript runtime: Machin bounds, integer sqrt, known E_34 coefficients, direct local point counts for 6 curves and p<=101, exact float conversion, and the complete 53-curve enclosure computation. Node CLI additionally verifies every previous algebraic certificate and compares the first 100 Fourier coefficients with the original code. Its local run is pending.

## Reproduce
```sh
node bsd/analytic-run.mjs
```

Sources: Tunnell, Invent. Math. 72 (1983), https://doi.org/10.1007/BF01389327; Rubin and Silverberg, Ranks of elliptic curves, Bull. AMS 39 (2002), theorem 6.2, https://www.ams.org/journals/bull/2002-39-04/S0273-0979-02-00952-7/; Burungale and Tian, The even parity Goldfeld conjecture: congruent number elliptic curves, J. Number Theory 230 (2022), https://www.sciencedirect.com/science/article/pii/S0022314X21001773.
