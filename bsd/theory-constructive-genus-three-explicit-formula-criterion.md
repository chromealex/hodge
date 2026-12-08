# BSD — a conductor-scale explicit-formula criterion for infinitely many analytic-rank-two members

Follow-up to theory-constructive-genus-three-cm-prime-averages.md at cdee63f7. We turn the iterated prime averages into a precise sufficient analytic estimate, including a one-sided error tolerance and a quantitative rank-two proportion. We also prove a sparsity obstruction to replacing the needed character average by uniform residue-class equidistribution. This does NOT establish the required estimate, GRH, analytic-rank-two infinitude, or BSD. The threshold is for the explicit test kernel below, not asserted to be optimal among all conceivable methods.

## 1. Family and scale

Retain the rectangular prime-tuple family from the preceding note:
    a=47 mod 840, n=11 mod 840, m=210*a,
    sqrt(X)/4 <= m <= sqrt(X)/3,
    sqrt(X)/16 <= n <= sqrt(X)/12.
The seven distinct positive prime candidates are
    a,n,m-n,m+n,3m-n,3m+n,Q=3m^2+n^2,
all outside {2,3,5,7}. Define D=mn(m-n)(m+n)(3m-n)(3m+n)Q. The prior Monsky certificate proves rank E_D(Q)=2 and Sha(E_D/Q)[2^infinity]=0 for every such tuple, and the rank-zero and rank-one theorems plus root number +1 prove that the analytic rank belongs to {2,4,6,...}.

Write F_X for the tuples, and mean_X for their uniform mean (multiplicities of D allowed). The rectangular version of the Achenjang–Woo asymptotic, as used in the previous notes, gives |F_X|~c X/(log X)^7 with c>0. Indeed the six von Mangoldt factors are uniformly asymptotic to ((log X)/2)^6 on the rectangle; the weighted asymptotic has size X/log X. The displayed theorem and its dependence on the forms were checked again at https://arxiv.org/html/2611.16062v1, equations (1.4)–(1.6); the authors state their convex-sector adaptation at the end of section 13.2. The extension to the chosen region and the analytic proof are external inputs, not independently established in this project. The explicit-formula criterion below only needs F_X nonempty eventually and the preceding algebraic and local data; the sparsity observation uses an elementary lattice count and optionally this asymptotic.

Throughout the rectangle D is comparable to X^4, since six linear factors are comparable to sqrt(X) and Q to X. The conductor C_D=16D^2 is comparable to R=X^8, with constants independent of X and the tuple. Thus log C_D/log R=1+O(1/log R) uniformly.

At p>=11 let a(p) and b(p) be the traces of E_1:y^2=x^3-x and E':y^2=x^3+27x, and d_p=p+1-(7+(-3/p)). Define the local model
    B(p)=-a(p)*(2a(p)+b(p))/d_p.
The preceding note proves that for each fixed p>=11, mean_X a_D(p)->B(p) by the fixed-modulus prime-value theorem. At bad primes define a_D(p)=0, as all bad reductions here are additive. No uniformity for increasing p follows from the fixed-p statement.

## 2. Explicit formula, with the normalization checked

For the analytic rank use the shifted L-function L(E_D,s+1/2), so the central point is s=1/2. For its nontrivial zeros rho, put gamma=(rho-1/2)/i, repeated with multiplicity. Fix sigma>0 and use the even entire test function
    phi_sigma(x)=(sin(pi*sigma*x)/(pi*sigma*x))^2, phi_sigma(0)=1.
With Fourier convention hat phi(u)=int_R phi(x) exp(-2*pi*i*u*x) dx, its transform is
    hat phi_sigma(u)=(1/sigma)*max(1-|u|/sigma,0).
In particular hat phi_sigma(0)=1/sigma and int_0^infty hat phi_sigma(u) du=1/2. This kernel is admissible in the explicit formula: it is entire, of exponential type, and decays quadratically on each bounded horizontal strip. Alternatively one can use smooth compactly supported approximants to its triangular transform obtained by squaring inverse Fourier transforms of smooth approximations to the interval indicator; normalize at zero and pass to the same bounds with arbitrarily small losses. The threshold claimed here is for this sinc-squared test.

The weight-two explicit formula on the common scale R is
    sum_rho phi_sigma(gamma log R/(2*pi))
      = (log C_D/log R)*hat phi_sigma(0)
        - (2/log R)*sum_(p,k>=1) (alpha_D(p)^k+beta_D(p)^k)
              *(log p)/p^k * hat phi_sigma(k log p/log R)
        + O_sigma(1/log R).
Here alpha_D,beta_D are the unnormalized local roots, of modulus sqrt(p) at good primes, and are both zero at additive bad primes. The gamma-factor term is O_sigma(1/log R): for the shifted weight-two completion its logarithmic derivative on the central line grows at most logarithmically in the imaginary argument, and phi decays quadratically. The arithmetic sum is finite because hat phi vanishes outside [-sigma,sigma]. The common-scale conductor term is 1/sigma+O_sigma(1/log R). See the standard elliptic-curve explicit formula in S. J. Miller, 1- and 2-Level Densities for Rational Families of Elliptic Curves, section 2.3, https://web.williams.edu/Mathematics/sjmiller/public_html/math/papers/rds_sjmiller.pdf ; also D. Fiorilli, A conditional determination of the average rank of elliptic curves, https://doi.org/10.1112/jlms/jdw058 (published abstract checked for the broader conditional-average context). The displayed prime-power form above follows directly by expanding the logarithmic derivative of the Euler product of the shifted L-function; in particular the square term uses a(p)^2-2p, not a(p)^2 alone.

Under GRH for the L-functions of these E_D, all gamma are real. Since phi_sigma is nonnegative on the real axis and equals one at zero, the left-hand side is at least r_an(D). Without GRH the same identity does not yield this inequality: phi_sigma at nonreal arguments need not have nonnegative real part. We make GRH an explicit additional hypothesis, rather than identifying it with the desired prime estimate.

## 3. All terms except the averaged first-prime term are controlled

The k>=3 terms of the explicit formula are O_sigma(1/log R) uniformly, by the Hasse bound and convergence of sum_p (log p)*p^(-3/2)/(1-p^(-1/2)). For k=2, at good primes
    alpha_D(p)^2+beta_D(p)^2=a(p)^2-2p,
because twisting by a quadratic character multiplies both roots by a sign. Replacing the sum over good primes by the full good-prime sum for E_1 changes the normalized term by O_sigma(1/log R), uniformly: each D has exactly 11 prime factors, and |a(p)^2-2p|<=2p, so the omitted sum of log(p)/p is bounded independently of D. The fixed primes at most 7 also have O_sigma(1/log R) contributions to the first-prime sum, using the fixed Hasse bounds.

Write lambda(p)=a(p)/sqrt(p) and mu(p)=b(p)/sqrt(p). As in the preceding note, the Rankin–Selberg prime number theorems for the two fixed distinct modular forms and the prime number theorem imply
    sum_(p<=z) (lambda(p)^2-2)*log(p)/p = -log z+o(log z),
    sum_(11<=p<=z) B(p)*log(p)/p = -2 log z+o(log z).
For the second formula use d_p=p+O(1) and the convergent difference between 1/d_p and 1/p, then the diagonal and off-diagonal Rankin–Selberg estimates. These are fixed-curve results, not estimates over growing conductors.

Partial summation with the triangular Fourier weight gives
    -(2/log R)*sum_p (lambda(p)^2-2)*log(p)/p
                         *hat phi_sigma(2 log p/log R) = 1/2+o(1),
and
    -(2/log R)*sum_(p>=11) B(p)*log(p)/p
                         *hat phi_sigma(log p/log R) = 2+o(1).
For clarity, if H(z)=h log z+o(log z), then (1/log R) times its Stieltjes integral against hat phi_sigma(k log z/log R) tends to (h/k)*int_0^infty hat phi_sigma(u)du=h/(2k). This can be seen by integration by parts; the fixed initial range vanishes after normalization and the error o(log z) is uniformly small relative to log z beyond a fixed threshold. No interchange of a growing family limit with a prime limit is needed in these model sums, because B(p),lambda(p),mu(p) are fixed functions of p.

## 4. The exact sufficient one-sided estimate

Define
    E_X(sigma)=(2/log R)*sum_(11<=p<=R^sigma)
                  (B(p)-mean_X a_D(p))*log(p)/p
                      *hat phi_sigma(log p/log R).
The preceding calculations give the averaged explicit-formula identity, under GRH with real ordinates:
    mean_X sum_rho phi_sigma(gamma log R/(2*pi))
       = 1/sigma+5/2+E_X(sigma)+o(1).
All omitted terms have already been controlled. Therefore if, for some fixed sigma>2/3,
    limsup_(X->infty) E_X(sigma) <= eta < 3/2-1/sigma,
then
    limsup mean_X r_an(D) <= 5/2+1/sigma+eta < 4.
Let P2(X) be the proportion of tuples whose analytic rank is exactly two. Because every analytic rank is an even integer at least two,
    mean_X r_an(D) >= 2 P2(X)+4(1-P2(X)).
It follows that
    liminf P2(X) >= 3/4-1/(2 sigma)-eta/2 > 0.
The chosen scaled rectangle forces D comparable to X^4, so a sequence of successful tuples for unbounded X gives infinitely many distinct D. This is the precise conditional rank-equality consequence. Under the assumed sector prime-value asymptotic it also gives a positive proportion of those tuples; no density in all squarefree integers is claimed.

In particular the stronger hypothetical estimate E_X(sigma)=o(1) suffices for any sigma>2/3. At sigma=3/4 it gives proportion at least 1/12 and primes through R^(3/4)=X^6; at sigma=1 it gives proportion at least 1/4 and primes through X^8. In general the needed upper cutoff is X^(8 sigma), and the smallest possible exponent in this particular criterion is strictly larger than 16/3. At sigma=2/3 the bound with eta=0 is exactly four and yields no positive proportion.

The condition can be weakened to a single cumulative character correlation. Put
    S_X(z)=sum_(11<=p<=z)(B(p)-mean_X a_D(p))*log(p)/p.
Since hat phi is triangular, the discrepancy is exactly
    E_X(sigma)=2/(sigma^2*(log R)^2)*int_1^(R^sigma) S_X(z) dz/z.
This follows by summing the weights or Stieltjes integration by parts; the end weight is zero. For example a uniform one-sided bound
    S_X(z) <= kappa log z + o(log R), 1<=z<=R^sigma,
with kappa<3/2-1/sigma is sufficient, giving E_X<=kappa+o(1). Uniformity of the error in z is required. This is weaker than a termwise estimate for every p, and only an upper bound is needed. There is no proof of either estimate here.

## 5. A rigorous sparsity limit on a naive equidistribution approach

The exact fixed-p calculation used the uniform measure on the allowed residue pairs (m,n) mod p. It cannot be made uniform in total variation at the required conductor scale. Indeed the number of tuples in the rectangle is at most O(X) by elementary lattice counting, and under the prior prime-value asymptotic is comparable to X/(log X)^7.

For p>=11 the number of admissible residue pairs is (p-1)d_p, comparable to p^2. The empirical residue measure of prime tuples is supported on at most |F_X| pairs; discard any bad-at-p tuples when considering the admissible subset (for p>X sufficiently large there are none, since all candidate primes are bounded by X in the rectangle for sufficiently large X). The uniform measure on the admissible pairs assigns at most |F_X|/((p-1)d_p) to that support, whereas the empirical measure assigns one. Hence their total variation distance (sup over events) is at least
    1-|F_X|/((p-1)d_p).
In particular for p/sqrt(X)->infty the distance tends to one, not zero. Even projecting to slopes in P^1(F_p), where there are d_p comparable to p allowed directions, gives the lower bound 1-|F_X|/d_p, tending to one for p/X->infty. Under the prime-tuple asymptotic the critical sizes are smaller by logarithmic factors. Thus no uniform full residue or direction equidistribution at p comparable to X^(8 sigma) can hold in the required range. This is a counting obstruction, not a character-discrepancy lower bound: an extremely sparse support can still have nearly the correct average for one specified quadratic character.

A second precise limitation explains why fixed-p convergence and Hasse alone cannot prove the one-sided estimate. Consider purely formal real expectation arrays, not actual families of elliptic curves. For each fixed constant delta>0 set M_X(p)=B(p) for p<=log X, and M_X(p)=B(p)-delta*lambda(p)^2 for p>log X. For sufficiently large X these satisfy |M_X(p)|<=|a(p)|: indeed |B(p)|/|a(p)|=O(p^(-1/2)) when a(p)!=0 by the Hasse bounds, and lambda(p)^2/|a(p)|=|a(p)|/p<=2/sqrt(p); both are zero if a(p)=0. Thus they respect even the convex range of possible quadratic twist traces, and M_X(p)->B(p) at every fixed p. Nevertheless their normalized discrepancy tends to delta, by the diagonal Rankin–Selberg estimate and the negligible initial sum O(log log X)/log R. Since delta can be chosen arbitrarily, neither the fixed-p limits nor the pointwise Hasse bound can force the necessary error tolerance. This is a logical countermodel for those limited premises, not a counterexample to any statement about the actual prime-value family.

The error term in the Achenjang–Woo theorem as stated depends on the fixed forms (including their coefficients). It does not assert this growing-modulus character correlation, and the sparsity argument shows that full equidistribution would in any case be the wrong target. A direct estimate of the weighted quadratic-character sum over the actual prime tuples, or another independent method of central nonvanishing, is needed.

## 6. Handoff

- New conditional theorem: explicit one-sided conductor-scale discrepancy criterion for positive-proportion analytic rank two, with the sufficient threshold sigma>2/3 when the discrepancy is o(1), and the exact error tolerance.
- New limitation: elementary total variation obstruction at growing moduli, and formal arrays proving fixed-prime convergence plus Hasse do not suffice. These are rigorous limitations of a proposed argument, not nonvanishing results.
- Source check: Achenjang–Woo v1 HTML theorem and convex-sector discussion; standard explicit formula and Fiorilli's published abstract. No new proof of their results. No numerical experiment, repository-wide test suite, or proof-assistant verification was run; this stage is symbolic analysis.
- Still missing: GRH (or an alternative positivity argument) and a sufficiently strong one-sided estimate of S_X or E_X for the actual prime progression. No new analytic-rank-two specialization, no unconditional infinite analytic rank equality, no full BSD leading-coefficient formula, and no general BSD proof. No priority claim.
