# HODGE — stages 295–296: optimal real Mobius transport and exact binary savings

Base: 3a1ef1d352781625bbaa724ce447bd7ed6948984. Scope: test a genuine reparameterization of the Taylor construction of stages 292–294. Optimize its complex convergence rate in the real Mobius family fixing the expansion origin, and prove arithmetic results for two rational choices including the complex optimum. No Pade or period irrationality theorem is obtained.

## 295. Optimize the complex disk, without changing the target

Keep c0=27/125, c1=8/1331 and the normalized fundamental solution F in u=(c-c0)/c0, F(0)=I. The target is u0=-r, r=34937/35937. The singular points of the equation are u=-1, u=B=98/27 and infinity. The monodromy at -1 is nontrivial unipotent (regular nilpotent residue, stage 292). At B the residue has eigenvalues 0 of multiplicity four and -5/2 of multiplicity one, is semisimple, and there are no nonzero integral eigenvalue differences (stage 288). Thus a convergent local Fuchsian normal form is obtained by the usual power-series recursion with nI-ad(residue) invertible for positive integers n; its monodromy has order two and is nontrivial. Neither finite singularity can be holomorphically crossed by the entire fundamental matrix. This is a statement about the full matrix, not every scalar entry.

Consider the real Mobius change
    v=u/(1+lambda u), u=v/(1-lambda v).
Overall nonzero scaling of v does not affect the convergence ratio. These changes therefore cover the real fractional-linear changes fixing zero, up to scale. The images of the three possible singularities have inverse absolute distances |1-lambda|, |lambda+1/B|, |lambda| from zero (a zero inverse distance means the image is infinity). The last never exceeds the maximum of the first two, since 0 lies between -1 and 1/B and absolute value is convex. Away from the finite images of the singular points the pulled-back equation is analytic, so the exact complex matrix Taylor radius is
    R(lambda)=1/max(|1-lambda|,|lambda+1/B|).
For justification of the lower bound use analytic existence on the disk; the upper bound follows from the actual local monodromy at whichever finite original singularity reaches the boundary. If the third singularity ties, it does not affect the conclusion.

The target v0=-r/(1-r lambda) is finite unless lambda=1/r. Its relative distance to the boundary is
    q(lambda)=r max(|1-lambda|,|lambda+1/B|)/|1-r lambda|.
For lambda>1/r, the second numerator term already gives q>1. For lambda<1/r the minimum is attained at
    lambda_*=(1-1/B)/2=71/196.
Indeed below lambda_* the lower bound r(1-lambda)/(1-r lambda) is decreasing, and above lambda_* the lower bound r(lambda+1/B)/(1-r lambda) is increasing. Both bounds are equal to q at lambda_*. The exact minimum is
    q_* = (34937*125)/(35937*196-34937*71).
It is positive and less than one, and larger than 1/2. This optimizes complex convergence, not arithmetic cost. We also use the simpler lambda=1/4, whose ratio is 104811/108811. At lambda=1/4 the image of u=-1 is strictly nearer than the other singularities; at lambda_* the two finite original singularities are at opposite points of equal absolute distance. In either case the target is negative and lies inside the convergence disk.

## 296. Exact transformed denominator on even Taylor orders

Use the integer matrices N_n of stage 292:
    T_n=N_n/[(6k)^n n!], k=98, F(u)=sum_(n>=0) T_n u^n.
At this expansion point N_n is congruent modulo 2 to the fixed rank-one R for every n>=1, and R_(5,1)=1. With the new variable put F(u(v))=sum U_n v^n, U_0=I. The elementary binomial expansion gives
    U_n=sum_(j=1)^n binom(n-1,j-1) lambda^(n-j) T_j.
For either lambda above, L=(6k)lambda is an odd integer (147 or 213), so
    K_n=(6k)^n n! U_n
       =sum_(j=1)^n binom(n-1,j-1) L^(n-j) (n!/j!) N_j
is integral. For j<n the factor binom(n-1,j-1)*n!/j! is even: if n-j>=2 the factorial quotient contains consecutive integers; if n-j=1 the product is n(n-1). Thus K_n=N_n mod 2=R mod 2 for every n>=1. In particular v2 of the common reduced denominator of U_n is exactly 2n+v2(n!), the same exponent as before changing variables. The improvement comes from evaluation: v0=-34937*m/(35937*m-34937*l) for lambda=l/m, and for our two choices v2(v0)=2. Hence U_n v0^n has exact common binary denominator exponent v2(n!), with the (5,1) entry attaining it.

Let S_N^v be the transformed rational Taylor partial-sum matrix and D_N^v its actual common reduced denominator. For even N>=2 the last term has strictly larger binary denominator than every preceding term, because v2(N!)>v2((N-1)!). Therefore
    v2(D_N^v)=v2(N!) for every even N>=2.
This is after all rational cancellations. For odd N>=3 the last two terms have the same binary exponent and their numerators, after clearing that exponent with odd rational units, both reduce to R; earlier terms reduce to zero. Thus their leading parity cancels, giving v2(D_N^v)<=v2(N!)-1. No exact odd-order valuation law is claimed. On even orders the binary denominator nth root tends to 2, compared with 8 before reparameterization. This is an actual arithmetic gain, not just a sufficient clearing estimate; other prime factors can still increase the total denominator.

### Complex residual along even orders

For either rational lambda put G(w)=F(u(v0 w))=sum A_n w^n, so that A_n=U_n v0^n. Its radius is 1/q with q=q(lambda). Define E_N=G(1)-sum_(n=0)^N A_n. We need a tail lower bound along EVEN N, because that is where the binary denominator law is exact. The full-series Cauchy-Hadamard theorem alone would not justify this restriction.

Consider the even part J(w) of (1+w)G(w):
    J(w)=[(1+w)G(w)+(1-w)G(-w)]/2.
Its coefficient at w^(2m) for m>=1 is A_(2m)+A_(2m-1). J has exact radius 1/q. At lambda=1/4 the point w=1/q is the image of u=-1, while G(-w) is analytic near that point. The nontrivial unipotent monodromy of G cannot be canceled by the latter, and 1+w is nonzero there. At lambda_* both terms have singularities there, but G(-w) comes from u=B and has monodromy of order two, whereas G(w) comes from u=-1 and has nontrivial unipotent monodromy. Traverse a small loop twice: the second term returns exactly, but the first does not (a nontrivial unipotent in characteristic zero has nontrivial square, and the fundamental matrix is invertible). Thus the sum cannot be holomorphic there. These arguments use analytic continuations from the disk to a punctured neighborhood of the indicated boundary point. They also show that multiplication by the displayed single-valued factors cannot remove the obstruction. The lower bound on the radius is immediate from the disk of G.

Consequently limsup_m ||A_(2m-1)+A_(2m)||^(1/(2m))=q. Since E_(2m-2)-E_(2m)=A_(2m-1)+A_(2m), the root rate of the even tails is exactly q: a strictly smaller limsup for the tails would imply a strictly smaller limsup for their differences, and the upper bound follows from convergence. Combining with the exact even-order denominator law gives
    limsup_(N even) (D_N^v ||E_N||)^(1/N) >= 2 q > 1.
For lambda=1/4 the bound is 209622/108811; at the complex optimum it is twice q_*. Hence even the improved rational Taylor construction, with the complex-optimal fractional-linear parameter and a genuine fourfold improvement of the binary exponential cost, does not produce an entire sequence of small cleared matrix residuals. The proof does not exclude other Mobius choices with different 2-adic behavior (particularly v2(lambda)<-2), individual linear forms, odd-only or other favorable subsequences, varying gauges, or matrix Pade approximations. It does not assert that every even-order residual grows or imply a period relation at one point from a relation at the other.

## Verification and research boundary

Run node audit/stage296-mobius-transport.mjs. Exact BigInt execution in the JS runtime: 4087 counted checks PASS through order 60 for both rational changes. The script constructs the original integer recurrence, verifies the binomial-transform parity, the evaluated denominator and its even/odd partial-sum behavior, and the strict rational comparisons for the optimal and simple changes. Finite tests are not the all-order proof; the binomial identity and local monodromy arguments above are. The connection and historical residue calculations are dependencies, not independently reverified here. No full regression, CI, independent mathematical review, actual small linear form, or special-value theorem. Neither ordinary invariant Hodge rank is determined. No proof or counterexample of the Hodge conjecture. The next viable arithmetic question is whether a genuinely rational (nonpolynomial) approximation can achieve sufficient simultaneous analytic decay and reduced denominator cancellation, rather than optimizing this particular Taylor disk again.
