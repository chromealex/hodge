# BSD — the limiting mean Euler product, its double zero, and central nonvanishing criteria

Follow-up to theory-constructive-genus-three-coupled-norm-type-ii.md at 43b6eecb. This stage changes analytic direction. We establish the exact order of the zero at 1 of the analytic continuation of the limiting mean Euler product. We derive an exact second-derivative formula and two precise transfer criteria (a mollified first moment and a moving-shift ratio). We also identify why locally uniform convergence of the uncompleted mean across the center is not a suitable target under GRH. These are results about the model and conditional criteria, NOT central nonvanishing of the actual infinite family. No proof of GRH, BSD or any new analytic rank-two specialization is claimed.

## 1. Family and fixed-prime input

Retain the rectangular prime-tuple family F_X of theory-constructive-genus-three-cm-prime-averages.md and theory-constructive-genus-three-explicit-formula-criterion.md. Thus a=47 mod 840, n=11 mod 840, m=210a, sqrt(X)/4<=m<=sqrt(X)/3, sqrt(X)/16<=n<=sqrt(X)/12; the seven candidates a,n,m-n,m+n,3m-n,3m+n,3m^2+n^2 are distinct positive primes outside {2,3,5,7}. The resulting D is squarefree with eleven prime factors, comparable to X^4, conductor C_D=16D^2 comparable to R=X^8, root number +1. The preceding algebraic result gives rank two and trivial 2-primary Sha, and the rank-zero/rank-one theorems imply that its analytic rank is an even integer at least two.

The two fixed elliptic curves are E:y^2=x^3-x, E':y^2=x^3+27x, with respective traces a(p),b(p). The previous geometric result gives Jac(C) isogenous over Q to E^2 x E' for C:y^2=t(t^2-1)(9t^2-1)(3t^2+1). For p>=11 put
    d_p=p-6-(-3/p), S_p=-2a(p)-b(p), m_p=S_p/d_p,
    B_p=a(p)*m_p.
Here d_p is the number of admissible projective directions. In particular |m_p|<=1, and m_p=O(p^(-1/2)) by Hasse as p tends to infinity. The fixed-modulus limiting distribution of chi_D(p)=(D/p) among prime tuples is (1+m_p)/2 at +1 and (1-m_p)/2 at -1, with independence of these signs in the limit for any FIXED finite set of primes. This is the prior result using the Achenjang–Woo preprint arXiv:2611.16062v1 and its stated region extension. We retain that external analytic input as a hypothesis for claims about actual limiting averages; we have not independently reconstructed the preprint's proof. The Euler-product factorization below itself only uses the explicitly given local model and standard fixed-curve L-function results.

Let a_D(k) be the arithmetic-normalized coefficients of L(E_D,s). For each fixed k the prime candidates all grow, so its primes other than 2,3,5,7 are eventually good. The fixed primes 2,3,5,7 have additive reduction throughout, and positive powers have coefficient zero. For p>=11 and j>=0, the limiting expected coefficient at p^j is a_E(p^j) times m_p if j is odd and times 1 if j is even. This follows by quadratic twisting and the prime-power recurrence. Independence at distinct fixed primes determines a multiplicative real sequence A(k) of limiting coefficients. We do not assume convergence for k growing with X.

## 2. Exact model Euler factor and genuine limiting average to the right

For p>=11, set x=p^(-s), y=p*x^2. The mean local generating function is
    A_p(s) = (1+m_p)/(2(1-a(p)*x+y))
             +(1-m_p)/(2(1+a(p)*x+y))
           = (1+y+B_p*x)/((1+y)^2-a(p)^2*x^2).
At p=2,3,5,7 the factor is 1. Thus the model is
    A(s)=product_(p>=11) A_p(s).
It is absolutely convergent as a Dirichlet series for Re(s)>1: the linear term in x is B_p=O(1); the terms of degree j>=2 are bounded by (j+1)p^(j/2)|x|^j and their absolute sums are O(p^(1-2 Re(s))) on any fixed closed sub-half-plane strictly to the right of 1. This also proves locally uniform convergence there. At real s>1 each local factor is strictly positive, since its two possible denominators equal |1-chi*alpha_p*p^(-s)|^2 with alpha_p a root of modulus sqrt(p) and chi=+/-1; the weights are nonnegative and sum to one.

For the ACTUAL mean F_X(s)=mean_(D in F_X) L(E_D,s), the fixed-prime limit proves
    F_X(s)->A(s) locally uniformly for Re(s)>3/2,
provided the stated fixed-modulus prime-value asymptotic holds. Indeed |a_D(k)|<=tau(k)*sqrt(k) uniformly in D by Hasse and multiplicativity (bad additive factors are zero). This majorant has an absolutely convergent Dirichlet series in that region, so fixed-k convergence extends to the full series by dominated convergence. This does not prove convergence in 1<Re(s)<=3/2 or at s=1: the improvement to absolute convergence of the MODEL uses cancellation in A(k) that is not known uniformly in the actual finite averages.

## 3. Exact factorization and central double zero of the model

Use unitary-normalized fixed automorphic forms f,g of E,E', with normalized Satake parameters u_p,v_p and u'_p,v'_p of modulus one and product one at p>=11. Write lambda_p=a(p)/sqrt(p), nu_p=b(p)/sqrt(p). Put
    R_ff(s)=L^(S)(s,f x f), R_fg(s)=L^(S)(s,f x g),
    Z(s)=zeta^(S)(s), T(s)=R_ff(s)/Z(s)
where S={2,3,5,7}, and the superscript denotes removal of these local factors. The tensor-product local parameters of R_ff are u_p^2,1,1,v_p^2, while those of T are u_p^2,1,v_p^2 (symmetric square). This is an identity of Euler factors, so it avoids any separate symmetric-square cuspidality assertion for the CM form.

We claim
    A(s)= R_ff(s)^(-2) R_fg(s)^(-1) T(2s-1) H(s),
where H is an Euler product of local corrections, absolutely and locally uniformly convergent in Re(s)>3/4, with H holomorphic and nonzero in a neighborhood of s=1 and H(1)>0.

Proof: fix sigma0>3/4. The Hasse bounds and d_p=p+O(1) give
    B_p=-(2lambda_p^2+lambda_p*nu_p)+O(1/p).
For large p, uniformly for Re(s)>=sigma0, the expression of section 2 yields by Taylor expansion of the logarithm about 1
    log A_p(s)= B_p*p^(-s)+(lambda_p^2-1)*p^(1-2s)
                    +O(p^(-2sigma0)+p^(1-3sigma0)+p^(2-4sigma0)).
Indeed a(p)^2*x^2=O(p^(1-2sigma0)), B_p*x=O(p^(-sigma0)), and y=O(p^(1-2sigma0)); expand log(1+y+B_p*x) and subtract log(1+2y+y^2-a(p)^2*x^2). The error bound follows by multiplying these small quantities, with the denominator's y^2 included in the error. The logarithm of R_ff,p(s)^(-2) R_fg,p(s)^(-1) has linear term -(2lambda_p^2+lambda_p*nu_p)*p^(-s) and error O(p^(-2sigma0)). The logarithm of T_p(2s-1) has first term (lambda_p^2-1)*p^(1-2s) and error O(p^(2-4sigma0)). Consequently the logarithm of the correction H_p=A_p*R_ff,p^2*R_fg,p/T_p(2s-1) is
    O(p^(-1-sigma0)+p^(-2sigma0)+p^(1-3sigma0)+p^(2-4sigma0)).
All four exponents are strictly less than -1. This proves normal absolute convergence of the large-prime correction logarithms and a holomorphic, nonvanishing tail in Re(s)>3/4. At any finite prime the denominators are nonzero there by the Satake modulus-one bounds and |alpha_p|=sqrt(p); numerator zeros of A_p are possible away from the real point 1, so we assert nonvanishing of the full H only near 1. At s=1 the factors of R_ff,R_fg,T are positive real: complex conjugation pairs each parameter with its conjugate, real parameters are +/-1, and each factor (1 +/- 1/p) is positive. Together with A_p(1)>0, every H_p(1)>0. The absolutely convergent product is strictly positive. This proves the claim and supplies meromorphic continuation of A into Re(s)>3/4 via the fixed L-functions wherever their quotients are defined; only a small neighborhood of 1 is needed.

The standard Rankin–Selberg simple-pole theorem gives a simple pole of R_ff at 1 with nonzero residue r. This residue is positive because the local factors are positive on the real axis to its right. Since E and E' have distinct good-prime traces at 5 (-2 versus 4), the fixed forms are not equivalent, and their real coefficients and trivial central characters make them self-contragredient. Shahidi's nonvanishing theorem on the unitary line Re(s)=1 gives R_fg holomorphic and nonzero there, in particular at 1. Removing finitely many local factors does not change these statements at 1, since those factors are regular and nonzero there (for these elliptic forms the bad factors also satisfy the standard local bounds). Its value R_fg(1) is positive by continuity from real s>1, where the factors are positive. As Z(s) has a simple pole with positive residue z_S=product_(p in S)(1-1/p), T(s)=R_ff(s)/Z(s) is holomorphic at 1 with value r/z_S>0.

References checked: the Rankin–Selberg pole/nonvanishing statements in the unitary normalization in J. Thorner and A. Zaman, Standard zero-free regions for Rankin–Selberg L-functions via sieve theory, https://link.springer.com/article/10.1007/s00209-018-2136-8 (introductory discussion of the Langlands–Shahidi result), and the classical Jacquet–Shalika pole theorem. These are fixed-curve results, independent of GRH for the varying family. No new automorphic nonvanishing theorem is asserted.

It now follows exactly that
    A(s)=K*(s-1)^2+O((s-1)^3),
    K=H(1)*T(1)/(r^2*R_fg(1))=H(1)/(z_S*r*R_fg(1))>0.
In particular A''(1)=2K>0. This is a true double zero of an analytic continuation of the limiting mean obtained on Re(s)>3/2, but NOT yet a zero-order statement for the actual limiting mean at the boundary. The argument does not use a conjectural value of K or any numerical cancellation.

## 4. Fixed finite Euler-factor mollifiers

For a fixed finite set J of primes >=11, eventually all these primes are good on every tuple of F_X. Define the finite local inverse mollifier
    M_D(s)=product_(p in J)(1-a_D(p)*p^(-s)+p^(1-2s)).
Then M_D(1)>0 and is bounded above and below by positive constants depending only on J, by |a_D(p)|<=2sqrt(p). The modified mean of M_D(s)L(E_D,s) converges locally uniformly in Re(s)>3/2 to
    A^(J)(s)=A(s)/product_(p in J) A_p(s).
This follows either by removing exactly those local factors in the absolutely convergent Euler products, or by the same coefficientwise dominated convergence argument. The finite factors are nonzero at 1, so A^(J) has an exact double zero with coefficient K_J=K/product_(p in J) A_p(1)>0. Because L(E_D,1)=L'(E_D,1)=0 exactly, the actual mollified second derivative equals M_D(1)*L''(E_D,1). This supplies a nonzero model target for a finite-prime mollified moment, not a proof that the actual moment equals it. A mollifier growing with X would require new uniform estimates and is not justified by this argument.

## 5. Exact second-derivative smoothed sum

Write Y_D=sqrt(C_D)/(2*pi), and
    H_D(z)=Y_D^z*Gamma(1+z)*L(E_D,1+z).
By the positive functional equation H_D is entire and even (it is the completed L-function divided by Y_D). At z=0 it has order at least 2 and H_D''(0)=L''(E_D,1). Let
    V(y)=(1/2)*integral_(y)^infinity exp(-u)*log^2(u/y) du.
Then the exact derivative formula is
    L''(E_D,1)=4*sum_(k>=1) a_D(k)/k * V(k/Y_D).
For example obtain it directly from the Mellin formula in theory-constructive-genus-three-analytic-rank.md and interchange the absolutely convergent coefficient sum with the integral on y>=1. Substitute u=k*y/Y_D, and multiply by the completion factor's inverse at the center. Equivalently use Mellin inversion V(y)=(1/(2*pi*i))*integral_(Re z=c) Gamma(1+z)*y^(-z)/z^3 dz with c>0; it follows from the Mellin transform of (log u/y)^2/2 on u>=y and the gamma integral. Shifting the even completed function's contour across 0 gives the same factor 4 (residue H_D''(0)/2, opposite integrals equal by evenness and z^(-3)). The kernel is positive, smooth, and exponentially decreasing at infinity: for y>=1, log(u/y)<= (u-y)/y gives V(y)<=e^(-y)/y^2.

In this family Y_D is comparable to X^4. A sufficient condition for infinitely many rank-two members, WITHOUT GRH, is a nonzero lower bound in absolute value for the first mollified moment mean_X M_D(1)L''(E_D,1) for unbounded X. For positive-proportion nonvanishing one may additionally bound its second moment: if liminf |mean|>=c>0 and limsup mean |M_D(1)L''|^2<=C<infinity, Cauchy–Schwarz gives liminf proportion of nonzero derivatives >=c^2/C. These conditions are not established. The exact sum above identifies the first moment to estimate, and the model has candidate nonzero coefficient K_J, but the variable length Y_D and coefficient correlations at k growing with X remain uncontrolled. Do not equate A^(J)''(1) to the limit of actual mollified second derivatives. Even formally replacing k coefficients by their model in a growing smoothing sum requires a separate estimate. The literature on mollified derivative moments in other averaging regimes does not supply such an estimate for this thin prime-tuple family: e.g. M. Jobrack, Non-vanishing of the derivative of L-functions at the central point, J. Number Theory 209 (2020), 49–82, https://doi.org/10.1016/j.jnt.2019.08.016 (published abstract checked) concerns first derivatives and large-weight cusp forms.

## 6. Moving-shift criterion and a warning about ordinary normal convergence

Here is a different precise sufficient condition that does not require estimating derivatives directly, but DOES assume GRH on the family. For h>0 the completed function H_D(h)>0: L(E_D,1+h) has no real zero on that ray by GRH and is positive in its absolutely convergent range; the completion factor is positive. The even entire function H_D has order at most one by the standard order bound for completed elliptic L-functions. Pair its noncentral zeros under GRH at +/-i gamma, gamma>0, with multiplicities. Hadamard factorization gives
    H_D(h)=c_D*h^r_D*product_(gamma>0)(1+h^2/gamma^2),
    c_D>0.
The paired product converges because sum_gamma gamma^(-2)<infinity (standard order bound); the remaining exponential polynomial has degree at most one and is constant by evenness. Hence H_D(2h)>=2^r_D H_D(h). In particular all rank >=4 curves satisfy ratio >=16, while rank two gives >=4. No sign inequality of this kind is asserted without GRH.

Put R=X^8 and h=κ/log R with fixed 0<κ<2 log 4. Suppose a new estimate proved the two moving-shift means
    F_X(1+h)=K*h^2+o(h^2),
    F_X(1+2h)=4K*h^2+o(h^2).
These are far stronger than the fixed-coefficient convergence proved earlier. The completion multiplier Y_D^h*Gamma(1+h)=exp(κ/2)*(1+O_κ(1/log R)) is uniform because C_D/R is bounded above and below; at 2h it is exp(κ)*(1+O_κ(1/log R)). Positivity under GRH allows these uniform relative errors to be taken outside the mean without cancellation issues. Consequently
    mean_X H_D(2h)/mean_X H_D(h) -> 4*exp(κ/2)<16.
If P2_weight(X) is the proportion of total positive H_D(h)-weight supported on curves of analytic rank two, the pointwise ratios imply
    mean H_D(2h)/mean H_D(h) >=16-12*P2_weight(X).
Thus liminf P2_weight >= (16-4 exp(κ/2))/12>0. In particular rank-two members exist for arbitrarily large X, hence infinitely many distinct D since D is comparable to X^4. This is a weighted proportion, not a count proportion. Neither the moving-shift estimates nor GRH have been proved. They require errors o((log R)^(-2)) at these specific shifts, not just o(1).

Finally, attempting to transfer the model by locally uniform convergence of the uncompleted means across s=1 is not an appropriate strategy under GRH. Suppose, to illustrate, F_X converged to A on a real point 1+h0 with h0>0 sufficiently small and A(1+h0)>0 (as proved for the model). The functional equation implies
    L(E_D,1-h0)=Y_D^(2h0)*Gamma(1+h0)/Gamma(1-h0)*L(E_D,1+h0).
Choose h0<1. The gamma ratio is positive, and by GRH all terms on the right are nonnegative. Since Y_D comparable to X^4, F_X(1-h0) is at least a constant times X^(8h0)*F_X(1+h0), and diverges. Thus convergence to the analytic model at that right-hand point would force unboundedness on the reflected left-hand point. In particular, under GRH, convergence to the model locally uniformly in any disk centered at 1 is impossible. This is a normalization obstruction, not a contradiction to the model double zero or to possible pointwise derivative convergence. Central moment estimates or moving-shift estimates require special treatment of the functional-equation contribution.

## 7. Handoff and verification

- New symbolic results: exact limiting mean Euler factors; absolute convergence of the coefficient model for Re(s)>1; Rankin–Selberg factorization with holomorphic nonzero correction at 1 and exact positive double-zero coefficient; preservation under fixed finite local mollifiers; exact positive smoothing kernel for the actual second derivative; a GRH-conditional moving-shift rank-two criterion with a weighted proportion bound, and an obstruction to locally uniform uncompleted convergence across the center.
- Exact arithmetic sanity checks on 74 primes 11..397: 1,554 rational power-series coefficient identities (orders 0..20), 74 rational mean local-factor identities and 74 checks of positivity/tensor factorization at s=1. All PASS. Standalone script bsd/genus-three-mean-euler-product-check.mjs is included. These checks are not a test of the analytic continuation or actual central moments. The model theorem is proved symbolically using standard Rankin–Selberg results.
- Source limitations: the actual fixed-modulus limit still depends on the Achenjang–Woo prime-value asymptotic and stated region extension used earlier, not independently proved here. No repository-wide test suite or formal proof checker was run.
- Next: a conductor-length estimate for the actual mollified first moment, or a uniform moving-shift estimate at h comparable to 1/log R. We have not proved either, nor analytic rank two infinitely often, odd-primary Sha finiteness, full leading-term BSD or general BSD. No originality claim.
