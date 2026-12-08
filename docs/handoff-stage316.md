# HODGE — stages 315–316: full triangle uniformization and the 7-adic obstruction

Base: 10db4a69275f3d7face1309af51f73321e14cf8a. Scope: finish the analytic conformal-size problem of stages 313–314 for the full meromorphic orbifold class, and compare it with a stronger single-prime arithmetic obstruction. These are precise restrictions on one proposed uniform-denominator holonomy strategy, not an ordinary Hodge-rank theorem.

## 315. Exact maximal derivative for the full orbifold

The criterion of stage 314 permits meromorphic maps f from the disk to the sphere, based at a in (0,1), omitting zero, with even local degrees above 1 and local degrees divisible by six above infinity. The target orbifold has signature (infinity,2,6). Its universal cover is the upper half-plane: the angles of its Schwarz triangle are 0, pi/2, pi/6, whose sum is less than pi.

For the Schwarz map use the rank-two auxiliary hypergeometric equation with parameters A=1/6, B=1/3, C=1, with exponent differences 0,1/2,1/6. This is the UNIFORMIZING equation of the parameter orbifold; it is not asserted to be a symmetric-power model of the rank-five period equation. The classical Schwarz triangle theorem identifies the ratio of independent solutions with a conformal triangle map; reflections across the three edges give the hyperbolic triangle tessellation and its inverse orbifold covering. See the Encyclopedia of Mathematics, Schwarz function, https://encyclopediaofmath.org/wiki/Schwarz_function . The indexed description in Lehner's Note on the Schwarz triangle functions also identifies the (infinity,2,q) Hecke triangle normalization. We use the standard triangle theorem, not an arithmetic theorem about its special values.

Put
    F(c)=2F1(1/6,1/3;1;c).
Choose the Schwarz triangle in the upper half-plane with its cusp at infinity, its order-two vertex at i*r and its order-six vertex at pi+i*pi/sqrt(3), where r=2*pi/sqrt(3). The two vertical edges have separation pi and the third edge is the circle of radius r centered at zero. This normalization follows from setting the coefficient of -log(c) in the imaginary height on the positive edge to one: upper-half-plane continuation of the log across the negative real ray changes the real part of the Schwarz map by pi. Reflection across the vertical edges gives the cusp translation by 2*pi. The right angle at the order-two vertex forces the center of the circular edge to be zero, and the angle pi/6 at the other vertex gives r=pi/cos(pi/6).

For a in (0,1), write the inverse covering coordinate on the positive edge as i*h(a), h(a)>0. Abel's Wronskian identity for the auxiliary hypergeometric equation and the log normalization give
    h'(a)=-1/[a sqrt(1-a) F(a)^2],
    h(1)=2*pi/sqrt(3).
The absolute value of the derivative of the inverse map from the disk centered at i*h(a) to the upper half-plane is 2*h(a). The orbifold lifting property and Schwarz–Pick now give the EXACT maximum of |f'(0)/a| over the admissible meromorphic maps:
    R_full(a)=2 h(a) sqrt(1-a) F(a)^2.
For the lifting argument, local degrees divisible by the cone order lift through the local model z -> z^e. Away from the discrete preimages of the cone points, ordinary covering-space lifting applies; the local divisibility makes the small-loop obstructions trivial, and a lift extends through the removed points by the same local model. The disk is simply connected, so the lift is defined globally. Schwarz–Pick bounds its derivative, and equality is attained by the universal orbifold covering precomposed with a disk-to-half-plane isomorphism taking zero to i*h(a). This includes maps having poles: the inverse Schwarz covering is meromorphic at order-six points.

### A rational-coefficient convergent formula for h

A second solution is V(c)=2F1(A,B;A+B;1-c). Its zero-balanced logarithmic expansion at zero has log coefficient -Gamma(A+B)/[Gamma(A)Gamma(B)] times F(c). The standard zero-balanced formula is DLMF 15.8.10 with m=0, https://dlmf.nist.gov/15.8.E10 . The log-normalized ratio is
    h(c)=Gamma(A)Gamma(B)/Gamma(A+B) * V(c)/F(c) - 2*pi/sqrt(3).
Indeed Gauss's value at c=1 and the reflection identity for Gamma give the unsubtracted ratio there as
    Gamma(A)Gamma(B)Gamma(1-A)Gamma(1-B)/Gamma(1/2)^2
    =pi/[sin(pi*A)sin(pi*B)]=4*pi/sqrt(3).
Thus the subtraction gives precisely the chosen triangle height. The digamma reflection, duplication and triplication formulas give
    2 psi(1)-psi(1/6)-psi(1/3)=2*pi/sqrt(3)+log(108).
Consequently the elementary exact expansion is
    h(c)=log(108/c)-J(c)/F(c),
    F(c)=sum f_n c^n, f_n=(1/6)_n(1/3)_n/(n!)^2,
    J(c)=sum f_n H_n c^n,
    H_n=sum_(j=0)^(n-1) [1/(j+1/6)+1/(j+1/3)-2/(j+1)], H_0=0.
The formula also follows by the logarithmic Frobenius recurrence and the boundary value above. It converges at both marked points and needs no unknown Gamma values. In particular this exact conformal size does not require the arithmetic rank-five monodromy certificate.

## 316. Certified size and a stronger common-prime obstruction

The two rational centers are c0=27/125 and c1=8/1331. For the series above f_(n+1)/f_n<1 and 0<H_n<9n for n>=1. Therefore after truncation at N the tails at c in (0,1) are bounded by f_N c^(N+1)/(1-c) and 9 f_N c^(N+1)*[(N+1)/(1-c)+c/(1-c)^2], respectively. For the logarithm use powers of two to reduce its positive argument to [1,2], then use the positive atanh series 2 sum t^(2j+1)/(2j+1), t=(x-1)/(x+1), with a geometric tail bound; also compute log 2 by this formula. Exact outward rational square-root bounds suffice for sqrt(1-c). The audit uses 24 hypergeometric terms beyond the constant and 28 logarithmic terms. The certified intervals are
- 27/125: 11.13 <= R_full <= 11.131
- 8/1331: 19.542 <= R_full <= 19.543
(The endpoints are rounded outwards.) Both maxima are strictly smaller than 49, and the second is smaller than 27.

The single-prime comparisons of stage 314 omitted a common bad prime that gives a stronger obstruction for BOTH marked parameters. In the relative coordinate u=(c-a)/a the conifold lies at beta=(1-a)/a. We have
    beta=98/27 or 1323/8,
    v_7(beta)=2.
For the normalized full fundamental matrix F_a(u), the determinant identity is
    det(F_a(u))^2=(1-u/beta)^(-5).
A 7-adic Taylor radius greater than 1/49 for the full matrix would make the determinant analytic at beta. The formal identity (1-u/beta)^5 det(F_a)^2=1 would hold throughout the disk by equality of Taylor coefficients and at beta would give 0=1. Hence the common radius is <=1/49. The coefficient root formula implies that a uniform common-denominator bound of the form exp((sigma+o(1))n) must have exp(sigma)>=49. This is a limsup obstruction, not a claim that every coefficient has the lower bound or that 49 is its exact cost.

### Removing the determinant scalar does not remove this obstruction

In the same relative coordinate define T(u)=(1-u/beta)^(5/10) F_a(u)=(1-u/beta)^(1/2) F_a(u) with scalar constant term one, as in stage 301. It has determinant exactly one. Its rational differential equation in c has coefficient equal to the original connection minus I/[2(1-c)]. At c=1 its residue is (3I-R)/6 where R=M(1), the rank-one matrix of stage 288 with last row (1,-31,90,-65,15). This residue is nonzero and traceless. The relative coordinate does not change it. Suppose the full Taylor matrix T had radius greater than 1/49 over Q_7. Its determinant remains identically one by the power-series identity. Thus T would be analytic and invertible at beta, and its logarithmic derivative T' T^(-1) analytic there. But its rational equation has the stated nonzero pole. This is impossible. The argument works by multiplying the equation by its polynomial denominator before evaluating, so does not assume an independent analytic continuation theorem in characteristic zero.

The same conclusion holds for the specific rational orthogonal and balanced frames of stages 300 and 304: their determinants are one, and their rational equation retains a pole at c=1 (the balanced connection satisfies c A_11=-(c+5)/(3(1-c)), giving residue 2). The scalar removal and these rational gauges therefore still require a common-denominator exponential cost at least 49 in the original relative coordinate. We do not assert invariance under arbitrary reparameterizations or every possible rational gauge.

Consequently even the FULL admissible meromorphic orbifold covering cannot beat the single 7-adic cost for the full normalized matrix, or these projectively normalized matrices, by the elementary comparison of stage 313. This is stronger than the earlier unramified and conifold-only comparisons. It does NOT rule out refined arithmetic holonomy arguments, different coordinates with different arithmetic costs, special subspaces of functions, nonuniform denominator accounting, or other special-value methods. Most importantly it does not turn the ordinary rational Hodge relation into an arithmetic relation.

## Verification and research boundary

Run node audit/stage316-orbifold-size.mjs. Equivalent exact BigInt execution in the JS runtime: 65 counted checks PASS. The script certifies series/logarithm tails, positive interval bounds, prime valuations and the nonzero trace-free residue. The analytic maximum follows from the Schwarz triangle theorem and covering argument; it is not extrapolated from tests. The standard Schwarz-map description and DLMF logarithmic formula were checked in public reference text; no full proof of an arithmetic holonomy theorem was imported. No full regression, CI, independent referee review, or fresh reconstruction of the earlier connection. No ordinary Hodge rank determination, no general Hodge proof or counterexample.

Research decision: do not continue optimizing full-matrix conformal maps in this coordinate for the uniform-cost strategy, since the exact maximum is now known and inadequate. A viable next step would have to change the arithmetic family itself or obtain a genuine pointwise comparison theorem that acts on the rational Betti lattice. Both marked ordinary invariant Hodge ranks remain 0 or 1.
