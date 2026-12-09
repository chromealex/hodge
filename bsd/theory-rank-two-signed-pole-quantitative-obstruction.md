# BSD — quantitative pole obstruction for the signed quadratic-twist ratio

Continuation of theory-rank-two-signed-twist-central-obstruction.md at 9858080a. We quantify the previous qualitative failure of normality: exterior Euler cancellation forces either large conductor growth or a substantial contribution of the actual surviving signed poles to a Blaschke weight. This does not bound the complex analytic order by the arithmetic rank. We deliberately do not compute further finite examples.

## 1. Inputs and literature scope

Use the four twists of the preceding note, all of positive root sign and with nonzero central values for the three nontrivial companions. For each cutoff X>=2, the companion existence lemma from 1b92eaa4 permits choosing disjoint positive squarefree discriminants d1,d2 with all primes up to X and all old bad primes split. This construction is qualitative: no uniform upper bound for d1,d2 as X grows has been proved. Put L_J=L(E_(D d_J),s), J subset {1,2}, and
    R_X(s)=L_empty(s)L_12(s)/(L_1(s)L_2(s)),
    D_X(s)=R_X'(s)/R_X(s).
Let r=ord_(s=1)L_empty(s)>0, and let C_X=product_J N_J be the product of the four positive integer conductors. The four-factor sign is (-1)^|J|. We use completed weight-two functions Lambda_J with center 1; the completed ratio is exactly the uncompleted ratio by conductor and gamma cancellation. Thus D_X is the signed sum of the four completed logarithmic derivatives. Its residue at 1 is r. The previous note proves R_X(s)=R_X(2-s) and, for every fixed epsilon>0,
    |D_X(s)| <= C_epsilon X^(-epsilon) log(2X)
on Re(s)>=3/2+epsilon and Re(s)<=1/2-epsilon, uniformly in Im(s) and the companion choices. The estimate follows directly by bounding the absolute Euler series beyond the cutoff, and then using the functional equation on the left. No GRH or rank-two converse is assumed.

Current literature check: Francesc Castella, Generalised Kato classes on CM elliptic curves of rank 2, arXiv:2204.09608, https://arxiv.org/abs/2204.09608 (retrieved abstract); the result concerns a generalized Kato class and Selmer dimension, not an implication from Selmer corank two to complex order two. M. Calonge Fabregat, arXiv:2611.09192 (retrieved abstract at https://borowiecki.dev/abs/2611.09192), describes its complex/p-adic quotient comparison as conjectural. We do not import a rank-two real reciprocity theorem. For standard completed L-function logarithmic derivatives see Iwaniec–Kowalski, Analytic Number Theory, Proposition 5.7 (retrieved text; supplementary discussion https://mathoverflow.net/questions/495368/bounds-for-logarithmic-derivatives-of-automorphic-l-functions). The estimate we actually need is proved below by the paired Hadamard product. For the two-constants principle see Encyclopedia of Mathematics, Harmonic measure, principle of, https://encyclopediaofmath.org/wiki/Harmonic_measure%2C_principle_of (retrieved text); we also give the direct subharmonic proof in the rectangle. No PDF was analyzed in this turn, and no claim of a full literature or priority audit is made.

## 2. A uniform weighted bound on the individual zeros

In this section write z=s-1. Let alpha be the shifted noncentral zeros of any one of the four completed functions, counted with multiplicity. They satisfy |Re alpha|<=1/2 and occur in pairs alpha,-alpha, since the functions are entire of order one with positive-sign functional equation. Their paired Hadamard expansion is
    Lambda_J'(1+z)/Lambda_J(1+z)
       = r_J/z + sum_{pairs} 2z/(z^2-alpha^2).
Indeed the paired canonical factors are 1-z^2/alpha^2, whose product is locally normally convergent since sum |alpha|^-2<infinity; the possible remaining exponential factor is constant by evenness after removing the central zero. Logarithmic differentiation is locally normally convergent away from zeros. This is the same paired expansion used in bc661b33 and 5f2356b9.

At z=1 each pair contributes real part
    (1-u)/((1-u)^2+v^2) + (1+u)/((1+u)^2+v^2),
where alpha=u+iv. This is >= 4/(9*(1+v^2)), since |u|<=1/2. The central term is nonnegative. At s=2 the completed derivative is
    (1/2)log N_J -log(2pi)+Gamma'(2)/Gamma(2)+L_J'(2)/L_J(2).
The last term is bounded absolutely by a universal constant, using the absolutely convergent Euler series and the Hasse bound at good primes, with the bad local factors bounded by the same estimate (in this family the bad factors are 1). Thus
    sum_{alpha !=0} multiplicity(alpha)/(1+(Im alpha)^2)
        <= C*(1+log N_J)
with an absolute constant for the weight-two family. This also follows from the usual zero-count estimate, but the paired-product proof avoids choosing an ordinate with a uniform error term.

Let mu_X(rho) be the signed multiplicity of a point rho, namely the sum of (-1)^|J| times its multiplicity as a zero of Lambda_J. A noncentral rho is a pole of D_X iff mu_X(rho)!=0; all such poles are simple, with residue mu_X(rho), even if the underlying zeros have high multiplicity. The absolute signed multiplicities are bounded by the sum of the four unsigned multiplicities. Put ell_X=1+log C_X. Hence
    sum_{rho !=1} |mu_X(rho)|/(1+(Im rho)^2) <= C'*ell_X.
Here the sum is over DISTINCT positions; multiplicities are included in mu_X. The factor 4 in summing the constants is absorbed in C'. No assumption about coincidences of zeros of the four distinct curves is made.

## 3. Remove precisely the surviving poles in a rectangle

Fix A>1/2 and H>0, independently of X. Let epsilon=A-1/2, z=s-1, and consider the open rectangle
    Q={z: |Re z|<A, |Im z|<H}.
The conformal map of the vertical strip |Re z|<A to the unit disk is
    w(z)=tan(pi*z/(4A)), w(0)=0.
For verification, |tan(x+iy)|^2=(cosh(2y)-cos(2x))/(cosh(2y)+cos(2x)), which is <1 exactly for |x|<pi/4 in this strip. It extends holomorphically past the compact closed rectangle, has no poles there, and |w|=1 on the two vertical sides.

Let P_X be the finite set of DISTINCT shifted noncentral poles alpha=rho-1 of D_X for which |Im alpha|<=H+1. They lie in the closed critical strip and hence strictly inside the vertical strip of width 2A. We include the buffer of one unit of height so poles just outside the rectangle cause no boundary problem. For alpha in P_X put
    b_alpha(z)=(w(z)-w(alpha))/(1-conj(w(alpha))*w(z)).
The denominator does not vanish on the closed rectangle: |w(alpha)| is uniformly bounded strictly below one on the compact set |Re alpha|<=1/2, |Im alpha|<=H+1. Each b_alpha has absolute value <=1 on the closed rectangle and a simple zero at alpha (w is univalent and has nonzero derivative). Define
    B_X(z)=prod_{alpha in P_X} b_alpha(z),
    F_X(z)=z*D_X(1+z)*B_X(z).
The product includes one factor per distinct surviving pole, NOT one per occurrence of an auxiliary zero, nor one per absolute residue. The central pole is canceled by z. Thus F_X extends holomorphically across every pole in the closed rectangle. It is continuous there and holomorphic on an open neighborhood of it: the extra-height buffer, A>1/2, and the finite factors ensure this for each X. At the center,
    |F_X(0)|=r prod_{alpha in P_X}|w(alpha)|>0.
The product is 1 if P_X is empty, and every included alpha is nonzero.

We claim a uniform bound
    sup_(z in closed Q) |F_X(z)| <= C_(A,H)*ell_X.
Here constants are independent of X and the actual companions. Proof: apply the signed paired expansion of Section 2, with a symmetric height cutoff T0>2*(A+H+2). The pairs with |Im alpha|<=T0 may be written as simple fractions mu_X(1+alpha)/(z-alpha), one per zero position. For alpha in P_X, the factor b_alpha removes the pole and
    |b_alpha(z)/(z-alpha)| <= C_(A,H)
on the closed rectangle (with the removable value at z=alpha). This follows from the bound on w' on the compact rectangle enlarged to H+1, the straight-line integral for w(z)-w(alpha), and the uniform denominator lower bound just proved. The remaining factors have modulus <=1. For the other finite-cutoff poles, |Im alpha|>H+1 gives |z-alpha|>=1. Their sum is bounded by the weighted estimate in Section 2, times the fixed constant 1+T0^2. The central term is r*B_X(z), bounded by r<=C ell_X. The tail of paired fractions is absolutely bounded by a fixed constant times the sum of |mu_X(1+alpha)|/(1+(Im alpha)^2): indeed |alpha|>2|z|, and |2z/(z^2-alpha^2)|<=C_(A,H)/|alpha|^2. Multiplying by the bounded z and by B_X gives the claimed bound. All estimates extend at the removable poles by continuity. In particular this bound does not require the auxiliary functions to be zero-free in the rectangle.

On the two vertical sides we have the substantially stronger estimate
    |F_X(z)|<=C_(A,H) X^(-epsilon) log(2X)
from the exterior Euler bound and |B_X|<=1. There is no comparable smallness assumption on the horizontal sides.

## 4. A quantitative inequality for the signed pole mass

Let theta=theta(A,H) be the harmonic measure of the union of the two vertical sides of Q, at its center. Thus 0<theta<1, with boundary values 1 on the vertical sides, 0 on the horizontal ones (corners irrelevant). Let
    P_X(A,H)=sum_{alpha in P_X} log(1/|w(alpha)|).
This is a nonnegative finite real number, with zero for the empty set; it records distances of surviving poles to the center in the strip metric. By the two-constants theorem for F_X,
    log |F_X(0)| <= theta log(delta_X)+(1-theta)log(M_X),
where delta_X=C_(A,H) X^(-epsilon) log(2X) and M_X=C_(A,H) ell_X, increasing the fixed constant if needed. This inequality follows immediately by comparing the subharmonic function log|F_X| with the harmonic function having the two constant logarithmic boundary bounds. At a zero of F_X the logarithm is -infinity, which does not obstruct the upper comparison; alternatively regularize by log(|F_X|+eta) and let eta decrease to zero. Corner values are harmless by the maximum principle with bounded boundary data.

Substitute the value at zero and rearrange to get the unconditional quantitative inequality
    P_X(A,H) >= log r
       + theta*epsilon*log X
       - theta*log log(2X)
       - (1-theta)*log(ell_X)
       - C_(A,H).
This is the principal result of this note. All terms are actual well-defined quantities for the constructed four L-functions; the constant is independent of the companions and of X, but is not made numerically explicit. No prime-distribution assumption beyond the prior qualitative companion existence is used. It is not a bound on r in terms of the Mordell-Weil group.

One can choose theta close to one by increasing the fixed height H. An explicit sufficient estimate is
    1-theta <= sqrt(2)/cosh(pi*H/(4A)).
Indeed the harmonic measure of the horizontal sides is dominated by the nonnegative harmonic function
    sqrt(2)*cos(pi*Re z/(4A))*cosh(pi*Im z/(4A))/cosh(pi*H/(4A)).
On the horizontal sides its value is at least one, since the cosine is at least 1/sqrt(2), and on the vertical sides it is nonnegative. Evaluate the comparison at zero. This argument does not require computing harmonic measure numerically.

## 5. Consequences and the exact missing input

Suppose, as an ADDITIONAL hypothesis on the selected companions, that ell_X<=X^b for a fixed b>0 along a sequence of cutoffs tending to infinity. This is a polynomial bound on LOG conductor, not on conductor. Fix A>1/2 and then H sufficiently large that theta*epsilon-(1-theta)*b>0. The explicit estimate for theta shows this is possible. There is then a constant c>0, depending on A,H,b, such that for all sufficiently large X on that sequence,
    P_X(A,H) >= c log X.
The quantitative consequence is a dichotomy:
* If every surviving pole in the height buffer has |alpha|>=delta for a fixed delta>0, then each term in P_X(A,H) is bounded by a fixed constant depending on A,H,delta. This is compactness away from the zero of w at the center. Hence the number of DISTINCT surviving poles must be >= c' log X.
* If the number of these poles is at most a fixed integer M>=1, then some pole satisfies |w(alpha)| <= X^(-c/M), by the product bound. For sufficiently large X this is at most 1/2, and the inverse map z=(4A/pi)arctan w gives |alpha|<=C_A X^(-c/M) (for example bound its derivative on |w|<=1/2). Thus bounded signed pole complexity forces a power-scale approach to the center.
These implications use no GRH, unlike a statement about ordinates on the critical line. They concern surviving signed poles, so exact coincident-zero cancellation has already been taken into account. Without the additional conductor-growth bound the main inequality still holds, but its right-hand side can be negative and it need not force either alternative. The preceding companion existence theorem gives no such effective conductor control. Nor is there a theorem here giving a bounded number of surviving poles in the rectangle; even the total unsigned zero count normally grows with conductor. In particular the dichotomy cannot be used to conclude that r=2 or to rule out r>=4.

An equivalent way to state the obstruction, without assuming any growth bound, is that if the weighted signed pole mass remains bounded as X grows, then ell_X must grow at least as a positive power of X (up to logarithmic factors), with exponent theta*epsilon/(1-theta). This follows simply by rearranging Section 4. The exponent can be made arbitrarily large by taking a larger FIXED H, but the pole mass being bounded for that larger H is a separate premise. We do not infer simultaneous conductor or zero bounds that have not been proved.

In the CM family the odd-power prime filter also vanishes at all inert good rational primes: their Frobenius trace is zero and their two roots are negatives of one another, so their odd power sums are zero. This elementary strengthening of the support statement in 9858080a gives no extra sign control at split primes. The sign of a split-prime Frobenius trace and its Kummer translation data remain different kinds of information, as the earlier Kummer analysis showed.

## 6. Handoff and research decision

- Rechecked actual current Castella abstract and the abstract of the rank-two CM comparison paper, and the standard analytic tools at statement level. No new rank-two converse was found in the consulted sources. No PDF was analyzed and no full independent proof audit is claimed.
- Proved a weighted zero bound directly from the paired Hadamard expansion, removed exactly the distinct surviving signed poles, and derived a two-constants inequality with an explicit harmonic-measure bound. This quantifies the previous qualitative normal-family obstruction and requires no GRH.
- The pole-count/near-center dichotomy assumes a polynomial upper bound on log conductor, which is not established by the companion existence theorem. No numeric conductor choices, zeros, L-values, test executions, full repository suite, CAS or formal proof checker.
- This is a limitation of the signed-ratio route, not a proof of complex rank equality, not a no-go theorem for arbitrary signed analytic methods, and not a claimed novelty result. The new inequality contains the unknown r, but provides no independent arithmetic control of the signed pole mass. The initial arithmetic inputs of the problem are still missing from the right-hand side.
- Research decision: do not continue treating better bounds on neutral companion ratios as progress toward a rank-two converse. A theorem tying an actual order-sensitive arithmetic object to the complex central derivative remains necessary. The current stage has not established it or general BSD.
