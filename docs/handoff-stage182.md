# HODGE — stages 181–182: exact nonarchimedean radii and leading cancellation in the quadratic pullbacks

Base: 35df632ba15b386a94040c8e6e7e807c93cf84dc (stage 180).

Scope. Determine actual p-adic convergence or divergence at s=1 of the three quadratic functions C0,C1,C2 of stage 180 at the chosen obstructing primes, rather than only their constituents. Compute exact radii of the divergent combinations by reductions of rescaled formal power series. Also identify the first possible cancellations in the necessary rational linear combination. This does not transfer a complex relation into a p-adic relation, prove independence of the complex values, or decide either ordinary invariant rank. The earlier real Hodge criterion and branch comparison remain dependencies for the Hodge interpretation.

## 1. Stage 181: factorial and digit-sum formulas

Use the coefficient convention and polynomial pullbacks of stage 180:

    A_j(z)=sum_(n>=0) h_(j,n) z^n, j=0,...,4,
    h_(j,0)=1,
    h_(j,n)/h_(j,n-1)=(j+6n-5)^5/prod_(k=0)^4(j+6n-k).

Completing each denominator block by its one missing factor gives the exact closed expression

    h_(j,n)= j!/(6n+j)! * prod_(k=0)^(n-1)(6k+j+1)^6.

Let v_p(p)=1 on the rationals and on any finite extension under consideration, and s_p(m) denote the sum of the base-p digits of the nonnegative integer m. If j+1 is prime to p, where p=2 or 3, every numerator factor in this expression is a p-adic unit. By the elementary factorial valuation identity v_p(m!)=(m-s_p(m))/(p-1), obtained by summing floor(m/p^i), we have exactly

    v_p(h_(j,n))= -6n/(p-1)
                      +(s_p(6n+j)-s_p(j))/(p-1).

The unit-numerator indices are j=0,2,4 for p=2, and j=0,1,3,4 for p=3. Put lambda=6/(p-1). For each of these indices the rescaled coefficients H_(j,n)=p^(lambda*n) h_(j,n) are integral at p. The digit-sum difference is nonnegative: for p=2, j=2,4 have one binary digit equal to one, and j=0 has zero; for p=3, j=1,3 have ternary digit sum one, j=4 has sum two, and 6n+4 is positive even, so its digit sum is positive even. In each case H_(j,0)=1.

Their exact nonzero support after reduction modulo p is:

| p | j | exponents n with unit H_(j,n) |
|---|---|---|
| 2 | 0 | 0 only |
| 2 | 2 | (2^(2k+1)-2)/6, k>=0 |
| 2 | 4 | (2^(2k+2)-4)/6, k>=0 |
| 3 | 0 | 0 only |
| 3 | 1 | 0 only |
| 3 | 3,4 | (3^k-1)/2, k>=0 |

Proof for p=2: digit sum one means a power of two; its residue modulo 6 determines the parity of the exponent. The j=0 positive terms always have nonzero digit sum. For p=3 and j=1, a positive term 6n+1 with digit sum one must be a power of three, hence is 1 only. For j=3, 6n+3=3(2n+1) must be a power of three. For j=4, 6n+4 is 1 mod 3, so digit sum two requires one units digit and one other nonzero digit equal to one; hence 6n+4=1+3^(k+1). This gives the same n as j=3. The j=0 positive terms again have nonzero digit sum. This classification is valid at every n; a finite support table is not its proof.

At the remaining indices, p divides j+1. In these cases each numerator factor 6k+j+1 is p times an arithmetic progression with step 6/p prime to p. For each p^r the number of terms of that progression divisible by p^r is n/p^r+O(1). Since the largest positive factor has size O(n+1), summing over r gives the valuation of the progression product as n/(p-1)+O(log(n+1)), with constants independent of n. Restoring the p factor gives v_p(prod(6k+j+1))=pn/(p-1)+O(log(n+1)). The factorial formula then yields

    v_p(h_(j,n))=6n+O(log(n+1)).

Thus the exact p-adic Taylor radius of A_j at these remaining indices is p^6. No asymptotic statement about a value outside that radius is inferred.

## 2. Scaled composition and the ratio of the two branches

At the first endpoint take p=2,d=101; at the second p=3,d=5. Retain the algebraic coefficients a_+,a_- and psi(w)=1-(1-w)^d of stage 180. Choose a completion of their coefficient field above p. Its residue field is denoted k. The identities of that stage give v_p(a_+)=v_p(a_-)=-3/d and d prime to p.

Set

    s=(p^lambda/a_+) t,
    eta=a_-/a_+,
    zeta=exp(2*pi*i/d) (as an algebraic root of unity).

Since a_+=1-b_+, a_-=1-b_- and b_-/b_+=zeta with v_p(b_+)=v_p(b_-)=-3/d, eta is a unit with reduction equal to the reduction of zeta. That reduction has exact order d: roots of X^d-1 are integral units and, since d is prime to p, reduction is injective on its d-th roots (or use uniqueness of Hensel lifting at a simple root). Write bar(eta) for this primitive d-th root in k.

For each unit-numerator index of section 1, the scaled formal series U_j and V_j of stage 180 have integral coefficients. Indeed set

    L_j(w)=sum_(n>=0) H_(j,n) w^n.

Then A_j(psi(p^lambda t))=L_j(psi(p^lambda t)/p^lambda), and the inner polynomial is integral with zero constant term and reduction d*t. The reduction of U_j in variable t is consequently

    F_j(t)=sum_(n>=0) bar(H_(j,n)) bar(d)^n t^n,

and the reduction of V_j is F_j(bar(eta)*t). All equalities are in the formal power series ring over k. This makes no assumption that these series converge on the closed unit disk.

For the other indices, their p^6 radius proves a larger disk of convergence for the actual compositions U_j,V_j in s. If |w|_p<p^(6/d), the integral polynomial psi satisfies |psi(w)|_p<=max(|w|_p,|w|_p^d)<p^6. Thus A_j(psi(w)) converges there, and after w=a_+ s or a_- s the radius is at least p^(3/d)>1. In particular these constituents converge at s=1. In the scaled t variable we need only the following fact: the compositions are analytic on a t-disk of radius strictly greater than 1. Their scaled coefficients tend to zero in valuation norm. After multiplication by any fixed scalar and clearing finitely many denominators, their reductions are polynomials. This weaker fact suffices for all arguments below.

## 3. Stage 182: exact divergent radii and convergent cases

Recall

    C0=(i/2)(U_0 V_4-V_0 U_4),
    C1=(i/2)(U_1 V_3-V_1 U_3),
    C2=-(U_2-V_2)^2/4.

Constant prefactors do not affect a convergence radius. For p=2 the reduction of the scaled unprefactored C0 is

    B0(t)=F_4(bar(eta)*t)-F_4(t),

because F_0=1. The nonconstant support of F_4 consists of n=(2^(2k+2)-4)/6, k>=1, and its coefficient at each such exponent is 1 in characteristic two. Infinitely many of these n are not multiples of d=101: choose exponents 2k+2 congruent to 4 modulo the multiplicative order of 2 modulo 3d and with the same parity. Then 2^(2k+2)-4 agrees with 2^4-4 modulo 6d (the congruence modulo 2 is automatic), so n is 2 mod d. Hence B0 has infinitely many nonzero coefficients because bar(eta) has exact order d. The scaled integral series has radius exactly 1: its coefficients have norms <=1, with infinitely many units. Restoring s gives

    R_2(C0)=2^(-6-3/101).

Similarly the scaled difference U_2-V_2 reduces to F_2(t)-F_2(bar(eta)*t). Its support n=(2^(2k+1)-2)/6 contains infinitely many exponents 1 mod d (use the same argument with exponent 3), so it has infinitely many nonzero coefficients. In characteristic two its square is the Frobenius square, with exponents doubled and nonzero coefficients squared; it is again not a polynomial. This proves

    R_2(C2)=2^(-6-3/101).

The square argument is necessary: in general a power of a p-adic formal series can have larger convergence radius than the original series. Here the nonpolynomial reduction rules out that cancellation. For C1 both indices j=1,3 are of the convergent type in section 2. Thus R_2(C1)>=2^(3/101)>1.

For p=3 the same reasoning gives reduced unprefactored C0 equal to F_4(bar(eta)*t)-F_4(t), and unprefactored C1 equal to F_3(bar(eta)*t)-F_3(t), because F_0=F_1=1. The two supports are n=(3^k-1)/2. Infinitely many of these exponents are 1 mod d=5, by taking k congruent to 1 modulo the multiplicative order of 3 modulo 2d. The nonzero unit coefficients at these exponents therefore survive subtraction. Both reduced series are nonpolynomial, proving

    R_3(C0)=R_3(C1)=3^(-3-3/5)=3^(-18/5).

For C2 its constituents have j=2, the positive-slope case, so R_3(C2)>=3^(3/5)>1.

In every completion above the relevant p we have thus obtained the following exact statements:

| endpoint | p | C0 radius | C1 radius | C2 radius |
|---|---:|---|---|---|
| 1331/8 | 2 | 2^(-6-3/101) | >=2^(3/101) | 2^(-6-3/101) |
| 125/27 | 3 | 3^(-18/5) | 3^(-18/5) | >=3^(3/5) |

The divergent series have radius strictly smaller than 1 and therefore diverge at s=1; the convergent ones have radius strictly larger than 1 and converge there. This is stronger than the constituent-series obstruction of stage 180. It does NOT establish any arithmetic value equality at the complex endpoint.

## 4. Leading cancellations in the actual rational relation

The divergences do not imply that every rational linear combination diverges. There are genuine cancellations already in the first rescaled reduction.

At p=2, the support formula shows F_4(t)=F_2(t)^2 in k[[t]]: the supports double exactly, and all their nonzero coefficients are one. Thus, in characteristic two,

    B0(t)= (F_2(t)-F_2(bar(eta)*t))^2.

That is exactly the reduction of the unprefactored C2, before multiplication by -1/4. Both are the same nonpolynomial series, not two independent reductions.

At p=3 the exact rational coefficient ratio is

    h_(4,n)/h_(3,n)
       = 4/(6n+4) * prod_(k=0)^(n-1)
                               ((6k+5)/(6k+4))^6.

All factors here are 3-adic units with residue one (the last factors are sixth powers of nonzero residues). Hence F_4=F_3 over k, including the factor bar(d)^n in the two scaled coefficients. The unprefactored C0 and C1 reductions are identical, also nonpolynomial.

For the Hodge-relation candidate

    Q(s)=r0 C0(s)-4 r1 C1(s)+(3 sqrt(3)/8) C2(s),

with r0,r1 rational and v_p(0)=+infinity, these facts give explicit sufficient conditions for divergence at s=1, but not necessary conditions for convergence.

At p=2 the divergent terms in scaled variable t are multiplied by r0*i/2 and -3 sqrt(3)/32 respectively. Their valuations are v_2(r0)-1 and -5. If v_2(r0)!=-4, exactly one has the smaller valuation. Divide the full expression by a scalar with this smaller valuation. The corresponding divergent part then has a nonzero nonpolynomial reduction, the other divergent part reduces to zero, and the remaining convergent C1 term has scaled coefficients tending to zero. If any initial coefficients of the latter term are nonintegral, subtract the finitely many offending terms, a polynomial which cannot affect the radius. Thus the tail has infinitely many unit coefficients, proving divergence of Q at s=1. If v_2(r0)=-4, the leading reductions can cancel (indeed their normalized unit multipliers reduce to 1 in characteristic two); this argument no longer determines the radius.

At p=3 write the two divergent terms as (i/2)(r0 B0_original-4r1 B1_original), with B0_original and B1_original denoting the scaled unprefactored expressions before reduction. If (r0,r1)!=(0,0), set m=min(v_3(r0),v_3(r1)). Normalize by 3^m. When v_3(r0-4r1)=m the common nonpolynomial reduction survives with a nonzero coefficient. The C2 term has a larger scaled radius and contributes at most a polynomial after deleting its finitely many nonintegral coefficients, so again Q diverges. When v_3(r0-4r1)>m the leading reductions cancel, and higher valuations are needed. Neither condition is a statement about rationality of the actual Hodge ratios; these are tests of formal nonarchimedean convergence for proposed rational coefficients.

Importantly even proving Q diverges for every permissible rational pair would not contradict Q(1)=0 in the complex embedding. A complex relation among G-values does not imply simultaneous p-adic convergence or vanishing of the same expression. The arithmetic comparison needed for such an inference is precisely missing. Nor does a cancellation in the first reduction imply convergence on the larger disk. The leading-reduction identities show why further work cannot assume independence of the divergent terms.

## 5. Verification and limits

Run node audit/stage182-quadratic-radii.mjs from the repository root. The exact rational script verifies the factorial valuations through n=40 for all five indices at both primes, the digit formulas at unit-numerator indices, the scaled polynomial-composition reductions, support equivalences through n=1000, and the two reduction identities through n=40. It reports 8053 counted checks in the JS tool runtime, PASS. The infinite support classification, periodic nonmultiple argument, exact radii and cancellation tests are mathematical derivations above, not numerical extrapolations. No p-adic values outside convergence disks are assigned, and no new complex period values or Padé bounds are evaluated. No historical full regression, CI run, independent period reconstruction or referee review.

Research decision: this determines actual constituent quadratic convergence behavior and a precise leading cancellation locus in the proposed relation. It does not provide a specialization theorem or a complex-to-p-adic bridge. No ordinary invariant Hodge rank improvement (both remain 0 or 1), no general Hodge conjecture proof or counterexample, novelty or priority claim.

Files: this handoff, the exact rational audit and README summary.
