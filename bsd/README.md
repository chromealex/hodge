# BSD — Stage 01: exact rank certificates

This is an independent research branch, not a proof of the general Birch–Swinnerton-Dyer conjecture.

## Reproduce

Node.js 18+; no packages. From repository root:
```sh
node bsd/run.mjs
```

The exact arithmetic core is in `bsd/bsd.mjs`. The output is also saved in `bsd/stage01.json`. All assertions were executed in a JavaScript runtime before the commit. The entrypoint itself has not been run with Node.js in this environment.

## Algebraic rank (unconditional)

For positive squarefree n, E_n: y²=x³−n²x. Its rational 2-torsion has dimension 2. The Kummer injection E_n(Q)/2E_n(Q) → (Q*/Q*²)² maps a point to (x, x−n), replacing a zero coordinate by the product of the other root differences. The dimension of E_n(Q)/2E_n(Q) is r+2. Exact binary elimination gives a lower bound from explicit points and the two torsion points. The nullity of Monsky's matrix (with odd/even cases separately) is the pure 2-Selmer rank, an unconditional upper bound. Equality also proves Sha(E_n)[2]=0 via the standard Selmer exact sequence. No claim about odd-primary Sha or its full finiteness follows.

For E_34, P=(-16,120), Q=(-2,48), together with (0,0),(34,0), give Kummer dimension 4 and Monsky nullity 2. Hence r=2. For E_41, P=(-64/25,8184/125), Q=(18081/400,1023729/8000) give the same certificate. This reproduces known examples, not a new general theorem.

## Analytical rank certificate for E_34

The standard conductor and root number formulas give N=16*34²=18496, w=+1 (34=2 mod 8). Both bad primes 2 and 17 have additive reduction, so their Euler factors are 1. Modularity gives the completed function
`Lambda(s)=(sqrt(N)/(2*pi))^s Gamma(s) L(E,s)`.
Splitting the Mellin integral at t=1 and applying the functional equation gives
`Lambda(s)=sum_m a_m int_1^infty exp(-c*m*t)(t^(s-1)+t^(1-s)) dt`, c=pi/68.
Thus Lambda''(1)=2I, with I=sum_m a_m int_1^infty exp(-c*m*t) log(t)^2 dt.
Rank 2 already proved above and the rank-zero theorem of Kolyvagin imply L(E,1)=0. The sign +1 makes Lambda'(1)=0, without assuming BSD. So a rigorous positive lower bound for I proves analytic rank exactly 2.

The code uses scaled BigInt intervals. For each mesh cell the exponential decreases, log(t)^2 increases, and signed Fourier coefficients are bounded by summing interval endpoints. Exponential bounds come from the alternating Taylor series at the rational bounds 157/50 < pi < 22/7. Logs use the atanh series after power-of-two reduction, with a geometric remainder. Every integer division is outward-rounded. The prime coefficients are counted directly; prime powers use the good-prime Euler recurrence, bad prime powers vanish; multiplicativity gives a_m. For tails use |a_m| <= d(m)*sqrt(m) <= 2m, log(t)^2 <= t for t>=1, c>1/22, exp(-1/22)<22/23. Integrating t exp(-c*m*t) explicitly gives the two omitted-tail bounds:
- m>M, t>=1: <= 44*23 * sum_(m>M) (22/23)^m.
- m>=1, t>T: <= 44*(T+22) * sum_(m>=1) (22/23)^(m*T).
The code double-counts the omitted corner safely. Both bounds are exact rational estimates.
The output brackets I by integers 135 and 141 with omitted-tail bound 155/1000. Therefore rank equality for E_34 follows from this explicit certificate and established theorems. The proof does not establish the strong BSD formula. This is a verification of a previously known case, not a solution of BSD.

## Next mathematical target

For pure 2-Selmer nullity two and root number +1, identify conditions forcing both Selmer classes to lift to rational points. The exact sequence shows the obstruction is Sha[2]; computing a higher descent or a nondegenerate Cassels pairing can distinguish some false candidate rank-two curves. A universal implication from analytic rank two to two rational generators is NOT proved here. Local soluble coverings need not have rational points. Test the method on cases with nonzero Sha[2] before proposing any lifting lemma; do not infer rank from numerical zeros. Extend the certified Mellin interval to arbitrary squarefree n and signs, and independently compare against SageMath/PARI.

## Sources

- Official problem: https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/
- Monsky matrices, odd and even cases: Watkins et al., section 4.1, https://magma.maths.usyd.edu.au/~watkins/papers/RANK7.pdf
- Kummer injection and explicit map: https://people.clas.ufl.edu/jeremybooher/files/mordellweil.pdf
- Rank examples: https://www.asahi-net.or.jp/~kc2h-msm/ec/eca1/cong0.htm
- Sage analytic rank semantics (numerical): https://doc.sagemath.org/html/en/reference/arithmetic_curves/sage/schemes/elliptic_curves/ell_rational_field.html
