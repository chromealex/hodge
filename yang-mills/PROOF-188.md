# Stage 188 — compact radial response obstruction and explicit fixed-cutoff low-band coercivity

Scope: actual finite periodic spatial SU(2) Wilson theory with spatial periods >=4, beta>0, exact latent measure and physical channel J of Stage183, global radial field of Stage187. Disprove the proposed all-centered radial response lower even at fixed finite lattice. Prove an explicit positive response lower for centered states with transfer expectation at least r>0, using the exact Gaussian noise and a radial flow comparison. This lower has very poor spatial-volume dependence and does NOT prove a spatially uniform weak-coupling mass gap. Independent analytic review required.

## 1. Actual posterior kernel and elementary density comparison

Write M=3V, n=4M, X=(S^3)^M, mu=h² Haar, b=w h from the actual vacuum, and K(xi,U)=d pi_xi/d mu(U). As in Stage183 the true ordinary temporal-gauge transfer has kernel w(U)w(V) exp(beta U dot V) and top eigenvalue lambda. The eigenfunction identity reads
    h(U)=w(U) F(U)/lambda,
    F(U)=int b(V) exp(beta U dot V) dHaar(V).
Since |U dot V|<=M, the ratio of largest to smallest value of F is at most exp(2 beta M). Consequently the density of pi_0 with respect to mu, proportional to w/h=lambda/F, has upper at most exp(2 beta M) after normalizing. This estimate needs neither an approximation of h nor a physical gap. Exponential tilting by xi then gives
    0<K(xi,U)<=exp(2 beta M+2 sqrt(beta M)|xi|).          (1)
At each fixed finite lattice h is strictly positive and continuous, and the same is true of b. All posterior expressions are smooth in finite xi and locally differentiable under the integral for f in L2(mu) by the density bound and compactness. Retain the actual representation xi=sqrt(beta)(U+V)+G with standard Gaussian G independent of the complete original stationary pair. In particular |xi|<=2 sqrt(beta M)+|G|, so every fixed exponential-linear moment of |xi| is finite.

## 2. The radial response is compact even on the neutral sector

Define v_e(xi)=xi_e/[sqrt(M) sqrt(1+|xi_e|²)] as in Stage187, so |v|<=1. Let A f=v dot grad Jf. The normalized posterior derivative formula gives
    A f(xi)=int L(xi,U) f(U) dmu(U),
    L=sqrt(beta) v(xi) dot (U-m(xi)) K(xi,U),
    m(xi)=E_pi U.
Since |U-m|<=2 sqrt(M), (1) bounds |L| by 2 sqrt(beta M) exp(2 beta M+2 sqrt(beta M)|xi|). The exponential-linear moment just proved shows int |L|² dnu dmu<infinity. Thus A is Hilbert-Schmidt on the full raw L2(mu), and compact on its closed physical invariant and center-even restrictions. This is a true fixed-cutoff operator assertion, not a finite matrix truncation.

The centered neutral physical space is infinite dimensional. For instance the squared scalar trace of an elementary spatial plaquette is a continuous gauge invariant, center-even function whose range contains an interval. This follows by varying one of its four distinct link variables with all others I. Every open neighborhood of a configuration has positive mu mass by strict positivity of h. The powers of this nonconstant scalar therefore give linearly independent L2 functions: a polynomial vanishing almost everywhere would vanish on the entire support by continuity and hence on that interval. Orthogonalizing their span after removing constants produces an orthonormal sequence of centered neutral functions. It is weakly null and its images under the compact operator tend to zero in norm. Hence
    inf_{f centered neutral, ||f||=1} ||A f||²=0.         (2)
Stage187's qualitative uniqueness is not contradicted. There are arbitrarily small responses without a nontrivial exact kernel. No estimate ||A f||²>=c(beta,M)||f||² with c>0 can hold on the entire centered physical space, even before any limit. This corrects the unrestricted proposed next inequality in Stage187. These approximate null vectors are not asserted to be low-energy states: the physical P=J*J is also compact at fixed volume and their transfer expectation tends to zero. A useful radial criterion must be restricted to states whose transfer expectation is appreciable.

## 3. Uniform control of the physical channel outside a large latent ball

Take any centered physical f with ||f||=1 and <f,Pf>=||Jf||²>=r, 0<r<=1. Put g=Jf, so int g dnu=0. We do not assume f is an eigenfunction. Let B_R={|xi|<=R}, choose R>=2 sqrt(beta M)+4 sqrt(n/r), and set p=r/16. The exact augmentation and E|G|²=n give, at ANY fixed original pair of endpoints, Pr(xi outside B_R|U,V)<=p by Markov's inequality. Therefore nu(B_R^c)<=p and, by posterior Jensen and the uniform conditional bound,
    int_(B_R^c) |g|² dnu
        <= E[1_(B_R^c) |f(U)|²] <= p.
No division by a gap or by the probability of a state occurs. Since g is centered, |int_(B_R) g dnu|²<=p² by Cauchy-Schwarz on the complement. Minimization over a constant c (also valid for complex f) gives
    int_(B_R) |g-c|² dnu >= r-p-p²/(1-p)
                             = r-p/(1-p) >= 7r/8.      (3)
Thus a substantial part of the actual channel variation is visible on the ball, for every such state, uniformly at fixed parameters. This is stronger than merely knowing that g is nonconstant.

## 4. A quantitative radial transport estimate on the actual channel range

First bound the response near the origin. The exact derivative formula and covariance Cauchy-Schwarz imply
    |grad g(xi)| <= sqrt(beta M) (E_pi |f|²)^(1/2)
                 <= sqrt(beta M) exp(beta M+sqrt(beta M)|xi|),
by (1). For complex f, the squared gradient norm is the sum of those of real and imaginary parts, with the same bound after summation. Let u=ceil(beta M)>=1. For |xi|<=1 the right side is at most u exp(2u)<=2^(5u), using u<=2^u and exp(2u)<=2^(4u). Choose an inner radius delta=2^-D, where
    D=5u+ceil(log_2(4/r)).
Then for |xi|<=delta,
    |g(xi)-g(0)| <= 2^(5u) delta <= r/4 <= sqrt(r)/4.    (4)
This bound follows by the straight segment to zero and the local gradient upper. It uses no global analytic continuation constant.

Let Phi_t be the flow of -v from Stage187. On B_R the block norms are decreasing and satisfy
    d |xi_e(t)| / dt = -|xi_e(t)|/[sqrt(M) sqrt(1+|xi_e(t)|²)]
whenever nonzero. Hence |Phi_t(xi)|<=R exp(-t/[sqrt(M) sqrt(1+R²)]) on this ball. Choose
    S=ceil(sqrt(M)), R=2 ceil(sqrt(u))+4 ceil(sqrt(ceil(n/r))),
    T=S(1+R)[D+ceil(log_2 R)].
The integer R obeys section3's radius requirement and R>=1. The chosen T is at least sqrt(M) sqrt(1+R²) log(R/delta), since ln 2<=1. Thus Phi_T(B_R) lies inside B_delta.

We require a comparison of the actual latent law along this flow, not invariance of that law. Its positive Lebesgue density is proportional to exp[-|xi|²/2] Z(xi)^2. On B_R the gradient norm of its logarithm is at most R+2 sqrt(beta M)<=R+2u. A trajectory of the radial flow moves each block in its original direction toward zero, so |Phi_t(xi)-xi|<=|xi|<=R. The straight segment between the two points stays within B_R. Consequently the ratio of the density at xi to that at Phi_t(xi) is at most exp(K), with K=R(R+2u), independent of t on this ball. Also div v<=4 sqrt(M) by the explicit per-block radial derivative. The Jacobian of Phi_t is at least exp(-4 sqrt(M)t), by the flow determinant formula; the smooth bounded field is globally Lipschitz and generates diffeomorphisms for all finite t. Change of variables on the ball gives, for any nonnegative measurable H,
    int_(B_R) H(Phi_t(xi)) dnu(xi)
        <= exp(K+4 S t) int H(xi) dnu(xi).              (5)
This is a fixed-cutoff density comparison with an extensive cost; it is not dimension free.

Along the flow g(xi)-g(Phi_T(xi))=int_0^T A f(Phi_t(xi)) dt. Apply Minkowski and (5) with H=|A f|²:
    ||g-g o Phi_T||_(L2(B_R,nu))
       <= T exp[(K+4 S T)/2] ||A f||.
On the other hand (3) at c=g(0), (4) and the triangle inequality give
    ||g-g o Phi_T||_(L2(B_R,nu))
       >= sqrt(7r/8)-sqrt(r)/4 >= sqrt(r)/2.
Consequently
    ||A f||² >= c_(beta,M,r)
       := [r/(4 T²)] exp[-K-4 S T] >0.                  (6)
All parameters are explicit, at every finite beta and M. By homogeneity this holds with ||f||² on the right for every centered state satisfying <f,Pf>>=r ||f||². The same proof includes all symmetry sectors and every superposition in the actual transfer band [r,1]. It is a quantitative strengthening of Stage187 on an energy-relevant range, not a full pointwise horizontal frame lower.

## 5. Relation to the physical mass gap and actual limitation

Stage186's bounded-dependency radial field has d=4, k=1, L_0=16*128*17=34816. For normalized f, q=<f,(I-P)f>, that stage gives
    ||A f||² <= L_0 q log(e/q),
interpreting zero continuously. For q<=1/2 choose r=1/2 in (6). Since q log(e/q)<=2 sqrt(q) for 0<=q<=1 (put t=sqrt(q), maximize t(1-2 log t)), one obtains
    q >= [c_(beta,M,1/2)/(2 L_0)]².
For q>1/2 the same weaker lower holds, as c<=1/4 and L_0>=1. This is another explicit all-centered finite-cutoff transfer deficit lower. The physical transfer is positive, so dividing that lower by a gives a finite-volume mass lower by -log(1-q)>=q. It is MUCH weaker than the known direct finite-volume minorization of Stage28; no improvement of actual finite-volume mass estimates is claimed.

The problem is that T and K in (6) grow with M, both because the flow transports all coordinates toward zero and because the posterior density comparison is extensive. Even at fixed beta this sufficient lower tends to zero as M grows. Along a proposed continuum trajectory the estimate does not furnish the required scale. It is a failure of this estimate, not a proof that the actual restricted low-band radial response vanishes or that a volume-uniform low-band lower is impossible. Equation (2) only concerns the unrestricted centered space. In particular it would be incorrect to combine its approximate-null sequence with a low-energy hypothesis that it does not satisfy.

The required low-band bound remains a genuinely collective problem. Any next quantitative radial approach must avoid flowing the entire volume into the extremely unlikely neighborhood of xi=0. Alternatively an independent physical finite-time contraction or a volume-uniform collective variance estimate for the actual latent law is needed. Merely invoking analyticity, compactness or optimizing the constants of (6) does not close it. No independent physical cutoff relation, continuum reconstruction, all-group extension, novelty claim or formal proof verification is obtained. All six Stage153 global gates remain open. Independent analytic review required.

## 6. Implementation

continuum-radial-band-coercivity.mjs computes integer outward budgets for section4 and the finite-cutoff transfer deficit. In particular put H=ceil(log2(ceil(4T²/r)))+2(K+4ST). Then c>=2^-H using exp(-x)>=2^-2x. The lower is represented symbolically when materialization would exceed 4096 bits; the program never truncates a lower-bound exponent downward. The finite-cutoff deficit lower exponent is 2H+ceil(log2(4 L_0²)) at r=1/2. Tests check rational truncated-variance estimates, outward integer roots and time/radius budgets. They are not numerical Wilson integration, actual radial spectrum computations or independent analytic proof verification.
