# HODGE — stages 161–162: nonalgebraicity of the moment and coefficient curves, and a global rational-point counting bound

Base: b1456d5a6ebd2024404eb8f894f2bc2715456585 (stage 160).

Scope. Prove directly that the normalized moment curve is not algebraic, using a nonzero exponentially small correction to its algebraic asymptote. Transfer this result to its dual coefficient curve and apply the Pila–Wilkie theorem globally. The conclusion bounds the number of rational coefficient pairs of bounded height; it does not exclude either specified point. The Hodge interpretation and strict monotonicity/convexity of the curve use the earlier period identifications and stage 160. Neither invariant Hodge rank is determined.

## 1. Stage 161: the two moment distributions at x=0

Write L=log(1/x)>0, x=exp(-L), and Y=-log U, where U is the product of the five independent beta(a_l,1-a_l) variables of stage 158, a_l=l/6. Let mu denote this distribution and put mu_j=E[Y^j], mu_0=1. These moments are finite, as proved in stage 158. Set

    p_j(L)=E[(L+Y)^j],
    M_j=E[(L+Y)^j/(1-xU)],
    T_j=M_j/M_0.

Define m=E[U]=prod_l a_l=5/324. Let E_1 be expectation under the probability measure with Radon–Nikodym derivative U/m. Independence is preserved by this product tilt, and each beta(a_l,1-a_l) distribution is changed to beta(a_l+1,1-a_l). In particular all moments of Y under E_1 are finite. Put

    q_j(L)=m*(E_1[(L+Y)^j]-p_j(L)).

This polynomial has degree <=j-1 for j>=1. The geometric identity 1/(1-xU)=1+xU+x^2 U^2/(1-xU), together with M_0=1+m x+O(x^2), yields

    T_j(L)=p_j(L)+x q_j(L)+O(x^2*(1+L^j)),  j=2,4,

uniformly as L tends to infinity. Indeed for L>=log 2 the remaining kernel is bounded by 2x^2 and the fixed moments bound E[(L+Y)^j]. Dividing by M_0 and expanding its reciprocal gives the stated remainder. This is an analytic asymptotic estimate, not the result of a truncated numerical integration.

Write u=E[Y], u_1=E_1[Y], v=Var(Y), v_1=Var_1(Y). Compute their differences exactly via the moment generating functions of the individual log-beta variables. For a single beta(a,1-a) variable, the mgf of -log u is B(a-t,1-a)/B(a,1-a). Under the tilt by u it becomes B(a+1-t,1-a)/B(a+1,1-a). The ratio of these two mgfs, using only the beta recurrence, is

    (1-t/a)/(1-t).

Taking the first two derivatives of its logarithm at zero and summing over the five independent factors gives

    Delta_u = u_1-u = sum_l (1-1/a_l) = -87/10,
    Delta_v = v_1-v = sum_l (1-1/a_l^2) = -4769/100.

In particular

    E_1[Y^2]-E[Y^2]-2u Delta_u = Delta_v+Delta_u^2 = 28.

No digamma, zeta or gamma special-value identity is needed in this calculation.

## 2. A nonzero correction beyond every inverse power

By stage 160, y=T_2(L) is strictly increasing with positive derivative and takes all sufficiently large real values. Let H(y)=T_4(L(y)). Its comparison curve H_0 is algebraic: set

    p_2(L)=(L+u)^2+v,
    H_0(y)=p_4(sqrt(y-v)-u),

with the positive square root for large y. Its coefficients need not be algebraic numbers; H_0 is algebraic over C(y), which is the relevant stronger nonalgebraicity test.

For large L write L_0=sqrt(T_2(L)-v)-u. The expansion of T_2 and p_2'(L)=2(L+u) gives

    L_0=L+x q_2(L)/p_2'(L)+O(x^2*(1+L^2)).

For example expand the square root around (L+u)^2. The increment under it is x q_2(L)+O(x^2*(1+L^2)), with q_2(L)=O(L+1), so the linear term yields the expression and the quadratic remainder is bounded by the stated error. Taylor expansion of the quartic p_4 at L then shows

    H(T_2(L))-H_0(T_2(L))
      = x [q_4(L)-p_4'(L) q_2(L)/p_2'(L)]
        + O(x^2*(1+L^6)).

Any fixed larger polynomial power in the remainder would also suffice. Let Delta_2=E_1[Y^2]-E[Y^2]. The polynomial leading terms are

    q_2=m*(2 Delta_u L+Delta_2),
    q_4=m*(4 Delta_u L^3+6 Delta_2 L^2+O(L)),
    p_4'/p_2'=2L^2+4u L+O(1).

The cubic terms cancel exactly. The quadratic term of the bracket equals

    4m*(Delta_2-2u Delta_u) L^2
       = 4m*(Delta_v+Delta_u^2) L^2
       = (140/81) L^2.

Therefore

    H(T_2(L))-H_0(T_2(L)) ~ (140/81) L^2 exp(-L).

In particular it is nonzero for all sufficiently large L. Also T_2(L)~L^2, so the difference is o(y^(-N)) for every positive integer N as y tends to infinity.

This proves that H(y) is transcendental over C(y). Indeed suppose it were algebraic. Then the difference d(y)=H(y)-H_0(y) would be algebraic as well, because algebraic elements over a field form a field. Since it is a nonzero germ, a polynomial relation after clearing denominators can be chosen of the form

    a_0(y)+a_1(y)d(y)+...+a_k(y)d(y)^k=0,

where all a_i are in C[y] and a_0 is nonzero (use the minimal polynomial of the nonzero germ). But all the terms with i>=1 tend to zero by the faster-than-any-power bound; a nonzero polynomial a_0 cannot tend to zero at positive infinity. Contradiction. This argument uses no appeal to differential Galois group density or a pointwise transcendence conjecture.

Since H is real analytic throughout its open image interval (the inverse of T_2 is locally analytic by the positive derivative), no nonzero polynomial relation can hold on any subinterval either, by the analytic identity theorem.

## 3. Stage 162: the dual coefficient curve is also nonalgebraic

Let alpha=c_2/c_4, beta=c_0/c_4 denote the normalized real double-zero coefficient pair of stage 160:

    alpha(y)=-H'(y)/(12*pi^2),
    beta(y)=(y H'(y)-H(y))/(24*pi^4).

The derivative H'' is strictly positive by the earlier geometric no-triple-zero result and stage 160. Hence alpha is strictly decreasing with nonzero derivative and defines an analytic coordinate along the curve. Direct differentiation gives

    d beta/d alpha=-y/(2*pi^2),
    H(y)=-12*pi^2 alpha(y)*y-24*pi^4 beta(y).

Suppose beta, as a function of alpha, were algebraic over C(alpha), even on a single open arc. Its derivative would be algebraic over C(alpha) as well: differentiate a minimal polynomial in characteristic zero and solve for the derivative in the associated algebraic function field. The derivative formula would imply that y is algebraic over C(alpha). Since y is nonconstant, C(alpha,y) has transcendence degree one over C and alpha is algebraic over C(y) (equivalently exchange the variables in a nonzero polynomial relation, using the nonconstancy to rule out a relation in y alone). Transitivity then gives algebraicity of beta and H(y) over C(y), contradicting section 2 and analytic continuation. Therefore the dual coefficient curve has no algebraic arc. This is a functional statement over C, not a specialization theorem about the two coefficient values.

## 4. Global definability, and what the counting theorem actually proves

Let Gamma be the full image of x in (0,1) under (alpha(x),beta(x)), using the upper real sheet and the fixed rational coefficient basis of the previous stages. We establish definability in the o-minimal structure R_an,exp of the real field with restricted analytic functions and exponentiation. The external o-minimality result is the theorem of van den Dries and Miller, On the real exponential field with restricted analytic functions, Israel J. Math. 85 (1994), 19–56. The exact counting theorem used below is Pila and Wilkie, The rational points of a definable set, Duke Math. J. 133 (2006), 591–616, DOI 10.1215/S0012-7094-06-13336-7. The bibliographic record and statement were checked against the Oxford research archive and the theorem as stated in the open-access HTML article Cyclotomic torsion points in elliptic schemes, DOI 10.1007/s00229-020-01202-5, Example 2.4 and Theorem 2.7. No full proof of these external theorems is reproduced or claimed.

Here are the definability hypotheses for our specific functions, including both ends of the interval. From stage 158, M_0,M_2,M_4 are fixed invertible linear combinations, with real constant coefficients, of F_0,F_2,F_4. The F_j are coefficients of the regular-singular hypergeometric Frobenius generating function of stages 138 and 152:

    F(e,x)= x^(-e) Gamma(1+e)^5 / prod_l Gamma(a_l+e) * S(e,x).

Only finitely many constant Taylor coefficients of the gamma factor occur, so this expression does not require the gamma function itself to be definable. For x near zero the S_j(x) are convergent power series, thus restricted analytic on a sufficiently small closed neighborhood, and x^(-e) contributes only finitely many powers of log x through e^4. These functions are definable in R_an,exp.

Near x=1 use the regular-singular scalar equation of stage 138,

    [theta_x^5-x prod_l(theta_x+a_l)] F_j=0, 0<=j<=4.

It is regular singular at x=1: after dividing by its leading ordinary derivative coefficient, each lower derivative coefficient has at most a simple pole there. Its indicial roots are 0,1,2,3,3/2. To see the indicial equation directly, set t=1-x. The leading part of the scalar operator on t^rho is contributed by (1-x) theta^5 and -(5/2)x theta^4: their lowest-order coefficient is a nonzero multiple of rho(rho-1)(rho-2)(rho-3)(rho-3/2), since theta=-(1-t)d/dt. All other terms have higher order. Regular-singular Frobenius theory gives convergent expansions as finite sums of real powers of t times nonnegative integer powers of log t times analytic functions at t=0. The exponents are real here; no unbounded oscillatory factors arise. Taking real coefficients if needed, each such expansion is definable in R_an,exp on a small positive one-sided interval. Real analyticity on the intervening compact interval makes the functions restricted analytic there after rescaling. Finitely many such pieces cover (0,1).

The first derivatives and quotients used to define T_j and the pair (alpha,beta) are definable as well, because definable differentiable functions have definable derivatives (express the derivative by the limit formula) and the denominators are nonzero by stages 158 and 160. Real constants such as pi are allowed as parameters. Images under definable maps are definable. This proves global definability of Gamma, not just of its compact subarcs.

The algebraic part Gamma_alg in the Pila–Wilkie theorem is empty. In fact Gamma is the graph of an analytic function of alpha, with alpha injective. Any positive-dimensional connected semialgebraic subset must contain an interval in the alpha coordinate and give a semialgebraic graph there. Such a graph has a nonzero polynomial relation (the standard algebraicity of an analytic semialgebraic function). One can also see this directly: a semialgebraic graph with empty plane interior is a finite union of sign conditions in polynomials; each nonempty sign condition in the graph must include at least one polynomial equality, since strict inequalities alone describe an open set. The product of those nonzero polynomials vanishes on the graph. The relation on the interval contradicts section 3. The algebraic part is therefore empty.

For a rational pair (r,s) define H(r,s)=max of the absolute reduced numerators and positive reduced denominators. Pila–Wilkie applied to Gamma now proves

    for every epsilon>0, # { (alpha,beta) in Gamma intersect Q^2 :
                              H(alpha,beta)<=B } = O_epsilon(B^epsilon).

The implied constant may depend on the fixed family and epsilon. This is a global estimate for the entire open ordinary real interval; no bounded parameter interval needs to be imposed. By the injectivity of the coefficient map from stage 160, the same bound holds for the number of distinct real parameters whose rational coefficient pair has height <=B. Restricting to rational parameters cannot increase this count. The Hodge interpretation holds with the prior period/rational-basis dependencies. The rational changes of coordinates in stage 160 identify rational projective lines with rational normalized pairs; c_4 is nonzero for every double zero by the monotonicity of T_2. One could transfer height estimates to that fixed rational projective basis by fixed multiplicative constants.

This result does NOT show that the curve has finitely many rational points in total, provide effective constants, bound the unknown height of a hypothetical Hodge vector at a specified rational x, or show that the two marked points are absent from Gamma(Q). Counting by the height of the coefficient pair is distinct from counting by the height of the parameter. In particular there is no claimed density-zero conclusion among rational parameters ordered by parameter height alone. A pointwise arithmetic input is still necessary.

## 5. Verification and limitations

Run node audit/stage162-beta-tilt.mjs from the repository root. The exact rational script verifies the two moment shifts, first product moment, central second-moment shift and the leading correction 140/81. The same function was executed in the JS tool runtime: PASS, five counted checks. The analytic asymptotic argument is the proof for all sufficiently large L, not an extrapolation from numerical sampling. The theorem on rational points uses the stated external results and the explicit definability and nonalgebraicity arguments. No full historical regression, CI run, independent period reconstruction or referee review. Both ordinary invariant Hodge ranks remain 0 or 1. No general Hodge proof or counterexample, novelty or priority claim.

Research decision: the global arithmetic counting bound is a genuine restriction but cannot by itself decide either of the two remaining special points. Further progress requires a relation between parameter height and coefficient height, or a pointwise arithmetic obstruction; merely sharpening a counting exponent or evaluating more digits cannot supply that input.

Files: this handoff, the exact beta-tilt audit and README summary.
