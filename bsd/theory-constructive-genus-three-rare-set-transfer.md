# BSD — rare-set transfer, conditional-error entropy, and central-zero subtraction

Follow-up to theory-constructive-genus-three-local-conditioning.md at 8ec50a48. We strengthen the finite-conditioning criterion by selecting ONE event of vanishing limiting reference probability carrying asymptotically the entire positive model mass. Only uniform integrability of negative conditional errors (strictly weaker than a uniform L^p bound for any fixed p>1) would suffice. We also obtain an exact kernel subtraction using the known central zero, reducing the logarithmic amplification of fixed-index errors. Neither improvement establishes the missing actual mean estimate. No new analytic rank-two member or BSD proof is claimed.

## 1. Input and order of limits

Retain the rectangular prime-tuple family F_X and all its previous algebraic results. Each tuple gives D comparable to X^4, positive squarefree with eleven prime factors, exact algebraic rank two, trivial 2-primary Sha, root number +1 and even analytic rank at least two. Y_D=sqrt(C_D)/(2*pi) is comparable to X^4.

For p>=53 let a(p),b(p) be the traces of the fixed E:y^2=x^3-x and E':y^2=x^3+27x, d_p=p-6-(-3/p), S_p=-2a(p)-b(p), m_p=S_p/d_p. The fixed-prime sign distribution is P_p(e)=(1+e*m_p)/2 for e=+/-1, and both probabilities are strictly positive. For a fixed finite set J of primes >=53, let e be the vector of their signs. The reference distribution w_J(e)=product P_p(e) is the limiting frequency among tuples; for every fixed J,e the conditional family is nonempty for sufficiently large X. These facts use the earlier fixed-modulus consequence of Achenjang–Woo, arXiv:2611.16062v1 and its authors' stated convex-region adaptation. We again checked the actual HTML, Theorem A equations (1.4)-(1.6) and section 13.2, https://arxiv.org/html/2611.16062v1 . The displayed full-ellipse error is O_forms(X(log log X)^2/(log X)^2) for the weighted prime count of main order X/log X; it is not an arbitrary inverse power of log X or uniform in growing coefficients. The region adaptation and analytic proof are external inputs, not independently established here.

The conditional model constants K_e and model central smoothing theorem from the preceding notes give
    K_e=K*R_J(e), K>0,
    R_J(e)=product_(p in J) r_p(e_p),
    r_p(e)=(v_p+e*x_p)/(v_p+m_p*x_p),
    x_p=a(p)/p, v_p=1+1/p,
    E_(w_J) r_p=1.
Here E denotes the indicated finite expectation, not the elliptic curve. Every r_p is strictly positive. For the actual conditional mean of the coefficient transfer error Delta_X(e), the exact derivative identity and the model smoothing evaluation give
    mean_(F_X(e)) L''(E_D,1)/4=K_e+Delta_X(e)+o_e(1).
The error on the right permits dependence on the FIXED prescription. Write w_(X,J)(e) for the empirical proportion of tuples in the sign class e. Then w_(X,J)->w_J for each fixed J. All limits below are taken in the order X->infinity first and J growing afterwards; in particular no convergence estimate uniform in J or e is used.

## 2. All real moments of the model likelihood ratio

Put J_Z={p prime:53<=p<=Z}, R_Z=R_(J_Z) and
    L_Z=sum_(p in J_Z) lambda(p)^2/p, lambda(p)=a(p)/sqrt(p).
The fixed Rankin–Selberg prime number theorem already used in the project gives L_Z=(1+o(1))*log log Z. At each prime put t_p=r_p(e)-1. Direct algebra shows
    t_p=(e-m_p)*x_p/(v_p+m_p*x_p),
    E t_p=0,
    E t_p^2=lambda(p)^2/p+O(p^(-2)),
    |t_p|=O(p^(-1/2)).
Indeed m_p=O(p^(-1/2)) by the genus-three Weil bound, and v_p+m_p*x_p=1+O(1/p). These estimates also cover primes where a(p)=0.

For every fixed real exponent u, Taylor expansion of (1+t_p)^u at zero, with bounded cubic remainder for |t_p|<=1/2, gives
    E r_p^u=1+u(u-1)*lambda(p)^2/(2p)+O_u(p^(-3/2)).
The finitely many remaining primes are harmless positive factors. Taking logs, summing over primes and using independence proves the uniform-in-Z asymptotic
    log E_(w_JZ) R_Z^u = u(u-1)*L_Z/2+O_u(1).
This extends the first/second moment formulas of the local-conditioning note; it is an exact theorem about the defined finite product model, not a random model imposed on actual derivatives. In particular at u=1/2 its Hellinger affinity satisfies
    H_Z:=E_w sqrt(R_Z)=exp(-L_Z/8+O(1))
          =(log Z)^(-1/8+o(1))->0.

## 3. A single rare event carrying almost all model mass

The positive function R_Z has expectation one, so define a second probability measure nu_Z(e)=w_JZ(e)*R_Z(e). This is the size-biased model measure, still a finite product measure with local probabilities P_p(e)*r_p(e). Define the likelihood-ratio event
    B_Z={e:R_Z(e)>=1}.
It is determined entirely by finitely many local signs and the two fixed elliptic-curve trace sequences. It is not selected using actual L-values. On B_Z, 1<=sqrt(R_Z), so w_JZ(B_Z)<=H_Z. On its complement, R_Z<=sqrt(R_Z), so nu_Z(B_Z^c)<=H_Z. Consequently
    w_JZ(B_Z)->0, nu_Z(B_Z)->1,
and both error bounds are at most (log Z)^(-1/8+o(1)). In particular
    sum_(e in B_Z) w_JZ(e)*K_e -> K,
even though the limiting fraction of tuples in B_Z tends to zero as Z grows. The two probability measures become mutually singular in the limiting sense: their finite-level total variation distance is at least 1-2H_Z, or more sharply 1-H_Z since it equals 1-E_w min(1,R_Z) and min(1,R_Z)<=sqrt(R_Z). The equality follows by summing positive and negative differences over the finite space.

An additional useful exact scale is the entropy. For large primes,
    E_w [r_p log r_p] = lambda(p)^2/(2p)+O(p^(-3/2)),
by expansion of (1+t)log(1+t), and E r_p=1. Under nu_Z, independence and log R_Z=sum log r_p therefore give
    E_w [R_Z log R_Z]=L_Z/2+O(1).
All these statements are about model constants. They neither prove actual high-rank scarcity nor assert that the actual conditional means follow the size-biased model.

## 4. Weaker transfer criteria without GRH

Set f_X,J(e)=max(0,-Delta_X(e)). For each fixed Z, multiply the conditional derivative identity in section 1 by the EMPIRICAL weights and sum over B_Z. There are finitely many prescriptions, so
    (1/4) mean_X [1_(e_D in B_Z)*L''(E_D,1)]
       = K*nu_Z(B_Z)
            +sum_(e in B_Z) w_(X,JZ)(e)*Delta_X(e)+o_Z(1).
No approximation of an unbounded actual derivative by multiplying it by limiting probabilities is made: the empirical weights are used on the actual side. On the model side replacing empirical weights by w_JZ costs o_Z(1), since K_e are fixed constants at fixed Z.

Hence the following sufficient condition implies infinitely many distinct members of analytic rank exactly two:
    limsup_(Z->infinity) limsup_(X->infinity)
         sum_(e in B_Z) w_(X,JZ)(e)*f_X,JZ(e) < K.
It is enough that this strict inequality hold along an unbounded subsequence of Z, with a fixed positive margin. Indeed choose a large FIXED Z for which the model mass exceeds the negative-error bound, then let X grow. The left-hand signed derivative mean is strictly positive eventually. Since every actual member has analytic rank at least two, a nonzero derivative proves equality. Since D is comparable to X^4, the resulting members are infinitely many distinct D. This uses no GRH, no pointwise lower bound for derivatives, and no separate error estimate for each sign pattern.

A simpler sufficient premise is uniform integrability of the negative conditional errors in the iterated-limit sense
    lim_(T->infinity) sup_(Z>=53) limsup_(X->infinity)
      sum_e w_(X,JZ)(e)*f_X,JZ(e)*1_(f_X,JZ(e)>T) = 0.
For any T, split the rare-event sum into f<=T and f>T. The first is bounded after X->infinity by T*w_JZ(B_Z), which tends to zero with Z. The second is bounded by the displayed tail expression. Send Z->infinity then T->infinity. This proves the rare-event criterion. Uniform integrability requires no uniform L^2 bound, no uniform bound over individual prescriptions, and only the negative part of the mean error within a sign class. For example a bound, independent of Z, on
    limsup_X E_(w_X,JZ) [f_X,JZ*log(1+f_X,JZ)]
would imply it because the tail is then O(1/log(1+T)). Such a bound is weaker than a uniform L^p bound for any p>1: x log(1+x)=O_p(1+x^p), and an L log L bound does not itself imply any fixed L^p bound. NONE of these estimates for actual errors is established here.

There is also a quantitative obstruction any negative result would have to exhibit. Suppose only finitely many distinct members of the family have analytic rank exactly two. Then for all sufficiently large X all its derivatives vanish. At every FIXED J,e the conditional identity forces Delta_X(e)->-K_e, so the limiting negative errors are K R_Z. In particular their L1 expectation is K, uniformly in Z; thus mere bounded L1 errors would be perfectly consistent with complete failure of nonvanishing. Their mass on B_Z tends to K, demonstrating failure of uniform integrability. Their entropy satisfies
    E_w [K R_Z log(1+K R_Z)] = (K/2)*L_Z+O_K(1).
Indeed E_w[K R_Z log(K R_Z)]=K log K+K E_w[R_Z log R_Z], and for positive x the difference x log(1+x)-x log x=x log(1+1/x) lies in [0,1]. These are necessary features of the conditional-error limits under eventual total vanishing. They do not prove that the limits have or lack those features in reality. In particular the preceding polynomial pointwise upper bound for L'' supplies no uniform integrability in Z.

## 5. Exact central-zero subtraction reduces fixed-index logarithmic losses

This is a separate pointwise reduction, independent of finite sign conditioning and GRH. It is useful because the derivative kernel amplifies errors at small coefficient indices.

Write Y=Y_D and V(y)=1/2 integral_y^infinity exp(-u)*log^2(u/y) du as in the preceding notes. The exact central-value identity for positive root number is
    L(E_D,1)=2*sum_(k>=1) a_D(k)/k * exp(-k/Y)=0.
It follows directly from the Mellin integral and functional equation, just as the previously used derivative formula: the two halves of the completed integral are equal, and integrating each exponential on [1,infinity) gives (Y/k)*exp(-k/Y). The vanishing was already proved from algebraic rank two and the rank-zero/rank-one theorems plus parity of the functional equation; no numerical zero test is used.

Let gamma denote Euler's constant and put
    C(Y)=1/2*(log Y-gamma)^2+pi^2/12,
    V_Y^*(k)=V(k/Y)-C(Y)*exp(-k/Y).
The exact actual derivative formula is therefore unchanged:
    L''(E_D,1)/4 = sum_(k>=1) a_D(k)/k * V_Y^*(k).
For the unconditioned or any FIXED conditioned model A_e, the same subtraction changes its smoothed value by o(1). In fact
    sum_(k>=1) A_e(k)/k * exp(-k/Y)
       = (1/(2*pi*i)) integral_(Re z=c)
                   Gamma(1+z)*Y^z*A_e(1+z)/z dz
       = O_(e,N)((log Y)^(-N))
for each N>0. The Mellin transform of exp(-y) gives the first equality since Gamma(z)=Gamma(1+z)/z. For the second, use the same fixed Rankin–Selberg zero-free rectangle and contour argument established in theory-constructive-genus-three-central-model-transfer.md, with the finite local replacements already justified in the local-conditioning note. There is NO residue at zero because A_e has a double zero there; Gamma has no poles in the narrow strip. The polynomial growth and exponential Gamma decay give arbitrary fixed logarithmic savings exactly as before (the kernel 1/z is less singular than 1/z^3). Multiplying by C(Y)=O(log^2 Y) thus still gives o(1), uniformly for Y comparable to X^4 at each fixed prescription.

In particular the conditional transfer criterion can use the discrepancy with V_Y^* instead of V, changing Delta_X(e) by o_e(1). Its small-index behavior is explicitly better. Extend the integral defining V(y) from lower limit y down to zero. The added absolute integral is at most y, using (1/2)*integral_0^1 log^2(t)dt=1. The extended integral is exactly 1/2*(log(1/y)-gamma)^2+pi^2/12 by the first two derivatives of Gamma at 1. Hence for 1<=k<=Y,
    V_Y^*(k)
       = -(log Y-gamma)*log k + (log k)^2/2
           + O((1+log^2 Y)*k/Y).
Here we also used 0<=1-exp(-k/Y)<=k/Y. Thus k=1 has an exponentially small-in-log Y weight O((1+log^2 Y)/Y), and every other fixed k has weight O_k(log Y) instead of the original O_k(log^2 Y). This is an exact reformulation using the actual central zero and a new quantitative bound for the modified kernel. It does NOT remove the remaining linear logarithmic amplification, bound the discrepancy for growing indices, or shorten the effective conductor length. Even the fixed-form relative error O_forms((log log X)^2/log X) in the displayed prime-value theorem does not by itself give the o(1/log X) weighted coefficient error that would make every fixed-index modified contribution negligible. No such deduction is made, and the precise rate for the region adaptation is not assumed beyond the stated external input.

## 6. Handoff and verification

- New symbolic results: all fixed real moments of the local model; Hellinger separation and an explicit rare sign event carrying nearly all model mass; a single rare-event transfer criterion without GRH; uniform-integrability/entropy criterion and a necessary entropy divergence under eventual total vanishing; exact central-zero subtraction and its improved small-index kernel estimate.
- Exact arithmetic sanity check on 12 fixed split primes (53,61,73,89,97,101,109,113,137,149,157,173): verified local normalization of the size-biased probabilities, then all 4096 sign patterns with exact integer numerators and common denominators. Verified total mass of both distributions, the likelihood-ratio event, its total variation difference, and all 12 one-prime projected means against the tilted product formula. All PASS. Approximate event probabilities 0.392176 (reference) and 0.579769 (tilted) merely illustrate the finite instance, not the limiting theorem. No numerical central L-value or analytic estimate was tested.
- Literature checked: actual Achenjang–Woo v1 HTML theorem, its stated error and sector adaptation; Naccarato, On elliptic curves with prescribed analytic rank at least 2, arXiv:2611.21447, abstract https://arxiv.org/abs/2611.21447 (its GRH conclusion is rank 2 or 4 in the whole quadratic twist family, not rank 2 on our sparse family). The fixed-function contour argument is reused from the repository with its existing references. No new external prime-value or nonvanishing theorem is claimed.
- No repository-wide test suite or formal proof checker was run. No bound on actual rare-event errors or actual uniform integrability has been proved; no new rank equality for a member, analytic-rank-two infinitude, odd-primary Sha, full BSD leading-term formula or general BSD proof. No priority claim. Further work needs a true signed average, not just another sufficient condition. The rare-set formulation is intended to isolate a weaker target for that effort.
