# BSD bad-17: Weber norm units give an unconditional certificate

Base 74b520f5ec5f26096f3594229e5f695bff78e1fa. **Conclusion:** using the previously established CM character, descent, conductor, intermediate class number, exact Hecke product and relative regulator identities, the actual 17-class-number valuation is exactly one and Sha(E34/Q)[17^infty]=0. No GRH; no PARI class-group computation, no supplied fundamental units. This is a computer-assisted arithmetic certificate using classical complex multiplication and exact outward-rounded integer intervals, not a proof-assistant formalization. Jaswal's Lemma 8.6 already claims this valuation via other unit data; no claim to be the first to prove the conclusion.

## 1. Algebraic construction of actual units

Let K=Q(i), E1:y^2=x^3-x, F=K_(68) the ray class field of modulus (68) over K. The ray group is (Z[i]/68)^*/{1,i,-1,-i}, of order 512 by the inherited CRT calculation. The faithful residual character rho of E34[1-4i] gives a quotient of order 16; L=K(E34[1-4i]) is the fixed field of its kernel H. Its conductor divides (68). This uses the inherited conductor and reciprocity, not an identification based on matching numerical polynomials.

Take P the point corresponding to 1/68 on the complex torus C/(Z+iZ) of E1. By classical CM reciprocity, the Weber function x(P)^2 belongs to F, and the action of the ray group is multiplication on P by its Gaussian representatives, up to inversion of the Artin convention. This follows from the second/main CM theorem for the Weber function: at j=1728 the automorphisms are the four Gaussian units, and x^2 is invariant. The algebraic model E1 has the indicated CM and period lattice homothetic to Z[i]. Using inverse Artin convention replaces all cyclic indices by their negatives and does not change the norm subgroup or independence and residue determinant.

At any finite place outside 2 and 17 the E1 model has good reduction; reduction is injective on its 68-torsion (prime to the residue characteristic). P is primitive as Gaussian torsion and so is each translate [a+bi]P for a unit modulo 68. The reduction is neither the origin nor (0,0) (a 2-torsion point). Thus x([a+bi]P) is an integral local unit: affine integral coordinates at a finite nonidentity reduction, and x nonzero mod the prime. All the Weber values are S-units, S supported on primes over 2,17.

Choose a generator g of Gal(L/K) labeled by rho(g)=3 mod17, sigma=g^8. Set

    W = N_(F/L)(x(P)^2),     u=W/sigma(W),
    U^- = <u,g(u),...,g^7(u)>.

The valuation of W is supported at 2 and 17. The inertia groups of L/K above the dyadic prime and the two 17-primes have orders 4,16,2 respectively by HEAT-037. Each contains sigma, the unique order-two element. Hence sigma fixes each prime of L over S; the divisor of u is zero everywhere. Consequently u and all eight conjugates are genuine integral units, with N_(L/M)u=1 for M=L^<sigma>. No polynomial reconstruction or rounded recognition of units is needed. This is a classical CM S-unit construction applied to the specific residual character. General existence of eight independent conjugates from one nontorsion relative unit also follows since the rank-eight rational minus lattice is a module over Q[X]/(X^8+1)=Q(zeta16), a field, but independence is directly certified below.

## 2. Exact regulator of the eight units

Enumerate the 512 ray representatives (a,b), 0<=a,b<68 with gcd(a^2+b^2,68)=1, choosing the lexicographically smallest Gaussian unit translate. Partition them by e=log_3 rho(a+bi). There are exactly 32 in every coset. The complex places of L over the chosen embedding of K correspond to its 16 automorphisms. For W the weighted logs are

    w_e = 2 sum_(rho=3^e) log|x([a+bi]P)^2|.

Each coset has equal size, so any constant independent of a,b cancels in r_e=w_e-w_(e+8), the weighted logs of u at the 16 places. The regulator R_U of U^- in the minus lattice is |det(r_(i+j))_(0<=i,j<8)|. Replacing g by g^-1 or using another primitive P merely permutes/signs rows/columns of the relative regulator matrix.

For tau=i, square lattice, the half-period root e2=0 since wp(iz)=-wp(z) and (1+i)/2 is fixed modulo the lattice by i. Hence wp(z)=constant*(theta3(pi*z,q)/theta1(pi*z,q))^2, q=exp(-pi), from the theta/Weierstrass identity. The weighted log of x(P)^2 is therefore 8 log|theta3/theta1| plus a constant. For a,b as above put B=min(b,68-b), c=cos(2*pi*a/68), t=exp(-pi/34), H(k,s)=1+2*s*t^k*c+t^(2k) for s=+/-1. Conjugation of the real-q theta series and periodicity justify the reduction to B. The Jacobi products give, up to the common constant,

    -8*pi*B/68
       +4 log[ product_(n>=1) H(34(2n-1)-B,+1) H(34(2n-1)+B,+1)
             / (H(B,-1) product_(n>=1) H(68n-B,-1) H(68n+B,-1)) ].

In the denominator the initial H(B,-1) comes from |sin(pi z)|. Truncate products after n=30. For n>=31 every t exponent is >=68(n-1); |log|1+/-s exp(i theta)|^2|<=4s for 0<=s<=1/2 by |1+/-s exp(i theta)| between 1-s and 1+s. There are four factors per n and the multiplier 4; an absolute weighted-log tail bound is 64*t^2040/(1-t^68). All retained factors are rigorously positive. The code uses the inherited fixed-point interval backend with scale 10^100, Machin pi, positive exp Taylor with explicit tail, log via normalized atanh series and bound, 90 cosine Taylor terms (next-term alternating bound for |theta|<=pi), and interval elimination with nonzero pivots. No floating-point evaluation of trigonometry, logarithms, determinant or elliptic points in the certificate. Number operations are limited to small indices.

The replay gives positive R_U in

    [955632606332208882.7341842190194419779086432962643761353511370747054867434381830956009079436249838922786976672929483895,
     955632606332208882.7341842190194419779086432962643761353511370747054867434381864259890930215070617883762714923522092604].

In particular these are eight independent actual relative units. Let uidx=[Lambda^-:U^-] (modulo roots of unity), and let J be the norm index of the preceding stage (J divides 128). Using h(M)=1 and the previous exact odd-character product A,

    A/R_U = h(L)*J/uidx,   uidx <= ceil(128*24*R_U_upper/27)
                           = 108729754320464655103.

Here R(M)<24 and Friedman R(L)>27 are inherited. The ratio interval printed by the program is strictly within 1/(16777216*uidx_max) of 1/16777216, as checked by exact integer multiplication. Since the denominator of the actual rational divides uidx, rational separation proves

    A/R_U = 1/2^24,     uidx = 2^24*h(L)*J.

Thus the 17-adic valuation of h(L) equals that of the index of our explicit subgroup. This ratio was suggested by an exploratory high-precision calculation; the final certificate verifies it exactly without assuming h=68 or using that candidate to tune the construction.

## 3. Exact residue matrix for the actual units

Use ell=1454249, proved prime by trial division; ell=1 mod4913. Over F_ell choose i=286576 (its square is -1), and Q=(589042,159709) on E1. The script checks [68]Q=O and that [(68)/(1+i)]Q, [(68)/(1+4i)]Q, [(68)/(1-4i)]Q are all nonzero: coefficients (34,-34),(4,-16),(4,16). Thus Q generates the O/(68) torsion module. Torsion reduction in good characteristic identifies E1[68] over the algebraic closure with its reduced module, respecting CM. Since all [a+bi]Q are rational over F_ell, the Weber values reduce into F_ell and there is a degree-one residue map on F and on L. For any fixed choice of prime and embedding i, a primitive Q differs from the reduction of P by multiplication by a unit modulo 68; this corresponds to a ray class automorphism and hence a cyclic shift of the conjugate rows. The subgroup U^- is stable under g (g^8 acts by inversion), so such a shift only permutes/negates columns and has no effect on index or determinant valuation. This proves that the following is a residue calculation of the actual algebraic units, not an abstract test matrix.

Compute W_e=product x([a+bi]Q)^2 for the same cosets. Reduce u_e=W_e/W_(e+8) in F_ell^*. Project to the cyclic subgroup of order 4913 by exponent (ell-1)/4913; compute discrete logs by a complete exact table. The order-4913 generator chosen by deterministic search is 181199. The first eight logs are 2549, 3384, 3884, 3581, 3052, 1951, 229, 2081; the other eight are their negatives mod4913. Applying the eight conjugate residue maps gives the 8x8 matrix (r_(i+j) mod4913). Its determinant modulo4913 is 1428, with exact 17-valuation one, verified independently by the fraction-free Bareiss algorithm (exact integer division) and by evaluation at the eight odd powers of the primitive 16th root 802 mod4913. The Fourier values are 155, 232, 3222, 706, 342, 3435, 3528, 3859 with valuations 0, 0, 0, 0, 0, 0, 0, 1. Even if the class group or the unit basis is unknown, the residue matrix factors B*C through any actual full minus-lattice basis; the logarithms kill the four roots of unity, and |det C|=uidx. Thus v17(uidx)<=1.

It follows that v17(h(L))<=1. HEAT-037 gives d_rho>=1 from the rational rank-two Kummer classes, so 17 divides h(L) and equality holds. In particular d_rho=1, and its exact descent identity

    dim_F17 Sha(E34/Q)[17] = d_rho-1 = 0

gives Sha(E34/Q)[17^infty]=0 (any nonzero finite-order 17-primary element would give nonzero 17-torsion). No parity theorem is needed for this stronger bound, although the earlier parity-assisted result suffices with valuation two. No dependence on the still-unreported Mac bnfcertify computation. This does not certify the full class number 68, other prime components, all-prime finiteness or BSD.

## 4. Replay, prior art, handoff

Run node bsd/heat-bad17-relative-analytic.mjs (earlier exact product) and node bsd/heat-bad17-weber-certificate.mjs (this certificate, no data inputs). The new script executed twice using the exact BigInt backend in the connector JavaScript runtime; independent exploratory Python mpmath and finite-field arithmetic agreed with the scale and the valuation. The direct exact Bareiss check is added in the saved replay. No full repository suite, no proof assistant, no independent expert review. All relevant inherited inputs are explicitly listed above.

Source audit 2026-12-09: classical CM theorem for Weber function at j=1728, published article Class fields generated by coordinates of elliptic curves, https://doi.org/10.1515/math-2022-0502 (publisher HTML opened, Weber function and ray-class identity in indexed passage); UCLA notes https://www.math.ucla.edu/~jas/writings/cm-elliptic-curves-cft.pdf indexed definition corroborates x^2 at j=1728 (PDF not opened). For analytic identities DLMF https://dlmf.nist.gov/20.5, formulas 20.5.1 and 20.5.3 actually opened, and https://dlmf.nist.gov/23.6 formula 23.6.22 and theta representation of wp; classical square lattice half-period symmetry. Schertz, Construction of Ray class fields by elliptic units (1997), https://jtnb.centre-mersenne.org/articles/10.5802/jtnb.209/ and Jung–Koo–Shin (2009), https://doi.org/10.1112/blms/bdp070, abstracts retrieved, establish prior art of elliptic units and small generators of ray class fields. Earlier Jaswal preprint Lemma 8.6 already gives v17(h(L))=1 by analytic class number and saturation; our specific Weber norm construction and exact residue certificate are independent and do not use its unit data. Priority of this specialized alternative construction unverified; record it as a reproduced conclusion, not an unprecedented theorem. The failed direct small-polynomial S-unit search and SymPy integral basis ClosureFailure were abandoned, not treated as mathematical obstructions. All-prime uniformity remains the next real bottleneck.
