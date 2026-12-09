# Parabolic complex-coupling criterion and Fisher-zero literature audit

Baseline 89eb6d560ecb573ab8d0f7ed1046b6c601f6cc7a, 2026-12-09. Follow FOUR-DIMENSIONAL-CUBE-ZERO-FREE-CRITERION.md. The previous constant-width strip condition was too demanding in view of the existing numerical Fisher-zero literature. This note gives a conditional replacement using a region narrow near the crossover and widening at large positive coupling. It proves no new zero-free region for the actual four-dimensional Wilson integral, no SEED, and no quantum mass gap.

## 1. Evidence against the previous geometric hypothesis

Denbleyker, Du, Meurice and Velytsky, Fisher's Zeros and Perturbative Series in Gluodynamics, arXiv:0710.5771, abstract (2007), report numerical estimates 2.18(1) +/- i 0.18(2) and 2.18(1) +/- i 0.22(2) for the SU(2) model on a 4^4 lattice. The method uses a model of the plaquette distribution and the authors explicitly discuss the uncertainty of locating zeros. Denbleyker, Du, Liu, Meurice and Zou, Fisher's zeros as boundary of renormalization group flows in complex coupling spaces, Phys. Rev. Lett. 104, 251601 (2010), DOI 10.1103/PhysRevLett.104.251601, arXiv:1005.1993, report numerical evidence that the zeros of the pure 4D SU(2) Wilson theory stay more than about 0.15 away from the real axis as the volume grows. Their conventional Wilson beta=4/g_YM^2 multiplies the normalized fundamental plaquette trace, the same beta convention used here. Both abstracts were read; no numerical zero was independently certified.

In the usual leading tuning beta ~ kappa log N, kappa=11/(3 pi^2), the preceding constant rectangle required a half-width h>pi kappa/2=11/(6 pi), approximately 0.584. The small-volume zeros reported above are inside such a strip. These results are a strong warning against postulating that strip, not a rigorous disproof of the hypothesized strip along every growing-volume sequence. Nor does a narrow strip free of zeros imply a mass gap by itself. We do not import any numerical evidence as a mathematical hypothesis known to hold.

## 2. Conditional theorem with a parabolic domain

Use exactly the previous note's original untwisted Wilson entire functions Z_M(z)=E_Haar exp(z W_M), M=N,2N, with |W_M|<=6 M^4. Write D_N(z)=16 log Z_N(z)-log Z_(2N)(z) near zero. The preceding connected-cumulant proof gives a zero of order at least q=floor(N/4)+1 at zero.

Fix b>0 and real beta>=0. Define
    u=sqrt(beta/b),
    B=b[(u+log 8)^2+pi^2/4+1],
    Omega={z: |z|<B,
              (Im z)^2 < pi^2 b (Re z+b pi^2/4)}.
This is the intersection of an open disk and the interior to the right of a parabola; it is convex and contains zero and the real interval [0,beta]. Suppose both Z_N and Z_(2N) are nonzero in Omega. Then
    0 <= Delta_N(beta)
       <=1536 N^4 B exp(u) exp[-(N/4) exp(-u)].      (1)
At beta=0 the defect is exactly zero. In particular for every fixed b>0 and kappa>0, if this zero-free hypothesis holds at beta_N<=kappa log N for both actual sizes at every sufficiently large N, Delta_N(beta_N)->0. With the physical seed sides a_N N bounded, this gives the previously proved conditional finite-volume spectral result; the independent continuum interfaces still need checking.

Proof: on the unit disk take
    L(w)=log((1+w)/(1-w)),
    phi(w)=b L(w)^2,
with analytic log equal to zero at w=0. The Cayley quotient has positive real part, so |Im L|<pi/2. If L=x+iy then Re phi=b(x^2-y^2) and Im phi=2bxy. Consequently
    pi^2 b (Re phi+b pi^2/4) - (Im phi)^2
      = b^2 (pi^2-4y^2)(x^2+pi^2/4)>0.
Thus the whole disk maps into the open parabola before truncation. No injectivity of phi is required. In particular phi is even and has a zero of order two at zero.

Put s=tanh(u/2), d=1-s=2/(exp(u)+1), r=1-d/2 and R=1-d/4. Then phi(s)=beta and 0<=s<r<R<1. On |w|<=R the modulus of the Cayley quotient and its reciprocal are at most (1+R)/(1-R)<8/d, hence
    |Re L(w)| <= log(8/d) <= u+log 8.
Together with the imaginary bound this gives |phi(w)|<=b[(u+log 8)^2+pi^2/4]<B. Thus both analytic logarithms F_M(w)=log Z_M(phi(w)), normalized to zero at zero, exist on a neighborhood of the closed R disk. Their real parts are bounded above by 6 M^4 B, using the elementary original-Wilson bound |Z_M(z)|<=exp(6M^4 |Re z|). The Borel-Caratheodory estimate gives
    max_(|w|<=r) |F_M(w)|<= (8/d) 6 M^4 B,
as in the preceding note. Consequently G=16 F_N-F_(2N) obeys max|G|<=1536 N^4 B/d there. Since phi has order two, the inherited exact cancellation gives a zero of order >=2q in G. The maximum principle for G(w)/w^(2q) yields
    |G(s)|<=1536 N^4 B/d (s/r)^(2q)
           <=1536 N^4 B/d exp(-q d).
Here 1-s/r=d/(2r)>=d/2. For u>=0, d>=exp(-u), 1/d<=exp(u), and q>=N/4. This proves (1); G(s) is the original real defect by positive real-axis values and the chosen log branch. Its nonnegativity follows from the actual physical transfer identities in FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md.

Under beta_N<=kappa log N, u=O(sqrt(log N)), B=O(1+log N). The exponent N exp(-u)=N^(1-o(1)) dominates log of the prefactor, proving the claimed convergence. This holds for arbitrarily small FIXED b; it does not hold uniformly for b tending to zero with N without additional rate conditions.

## 3. What the change of geometry does and does not achieve

At a fixed real x>=0 the parabola's imaginary half-width is pi sqrt(b(x+b pi^2/4)). It can be made arbitrarily small by fixing b sufficiently small. In particular the numerical candidate locations above need not lie inside the parabola. At large x the permitted width grows as sqrt(x); this is what changes the loss of analytic transport from exp(-constant*beta) to exp(-constant*sqrt(beta)) in the exponent controlling the inherited high-order cancellation. The new domain is not a subset of the previous fixed-width rectangle everywhere: it trades a narrow crossover for a wider weak-coupling tail. We have no proof of a uniform nonzero minimum width through the crossover, or of this widening tail, for the actual Wilson functions. The numerical evidence about closest zeros does not provide either statement.

The exact unconditional strip of width pi/(192 N^4) for the pair of functions from the preceding note does not supply a positive fixed b. No inference from mere positivity on the real axis is used. Even the elementary real-coupling variance control cannot establish this domain without a genuinely collective estimate of the complex characteristic function. Therefore (1) is a conditional reformulation with different geometric assumptions, not an actual improvement of the seed value or a closure of a continuum obligation.

## 4. Decision and handoff

The original request to prove a sufficient zero-free region has NOT been accomplished. The broad strip hypothesis is numerically questionable, and the parabola gives a more flexible sufficient target but no new actual Wilson zero exclusion. Complex reparametrization for analytic interpolation of partition functions is an established method (e.g. Barvinok and Barvinok, More on zeros and approximation of the Ising partition function, arXiv:2005.11232; related general interpolation literature). No novelty claim is made for the use of the map, the maximum principle, or this conditional criterion; it is preserved as an auxiliary calculation. No independent proof review.

JS diagnostics: 4736 sampled image points for various b,beta and disk boundary angles verified the parabola and disk-cap inequalities; the scalar radius-ratio bound was also checked for the sampled parameter combinations where representable. Very large u values were excluded to avoid floating-point rounding at the unit-circle boundary; the analytic argument itself has no such restriction. These are geometry checks, not computations or certifications of Wilson zeros, or a full repository run. No executable files changed.

Do not count further modifications of zero-free domain shape as main-proof progress. The next acceptance target is an unconditional estimate on the actual interacting Wilson partition functions in the growing-coupling range, or a direct infrared estimate bypassing complex continuation. The classical magnetic fibre route remains paused. No new numbered milestone or original-proof entry, no historical gate closure, no mass-gap proof.
