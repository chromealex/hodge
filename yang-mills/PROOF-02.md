# Stage 02 — time-weighted comparison

Assumptions and operator: exactly Stage 01, PROOF.md A–C. This is a refinement using classical single-site comparison, not a new block comparison theorem or a novelty claim. It remains at fixed spacing. No continuum construction is used.

## 1. Sharp bounded likelihood oscillation estimate

For probability densities p and q proportional to exp(F) and exp(F+delta) relative to a common measure, put D=osc(delta). For any event A with 0<p(A)<1, the ratio of posterior to prior odds is E_p[exp(delta)|A]/E_p[exp(delta)|A^c], between exp(-D) and exp(D). Thus |q(A)-p(A)| <= tanh(D/4): for an odds multiplier R>=1 the maximum difference over prior probability u is max_u [Ru/(1-u+Ru)-u]=(sqrt(R)-1)/(sqrt(R)+1), attained at u=1/(1+sqrt(R)). The complementary event handles decreases, and null/full events give zero. Taking the supremum yields the total variation bound in the convention sup_A |q(A)-p(A)|.

Stage 01 showed D<=4 beta n_ij for a change of one neighboring link j sharing n_ij terms. Therefore c_ij<=tanh(beta n_ij)<=n_ij tanh(beta), by the addition formula and induction. With t=tanh(beta), the spatial row budget is 12t, and the forward and backward temporal row budgets are each t. Periodic time N>=3 avoids ambiguity between the two time neighbors. Hence ordinary comparison applies when 14t<1, or beta<atanh(1/14). Spatial extents >=2 are sufficient; repeated incidences are counted with multiplicity.

## 2. Time-weighted paths

Let 0<r<1 satisfy s=t(12+r+r^{-1})<1. On a time circle of N>2n slices, label each influence edge by its time increment d in {0,+1,-1}. A path from slice 0 to slice n has lifted displacement D=n+kN for an integer k, so |D|>=n.

For each of the two tilted matrices C^+ and C^- give an edge its original influence times r^{+d} and r^{-d} respectively. Both have row sums bounded by s. For a path with D>=n, its original weight is at most r^n times its C^- path weight; for D<=-n use C^+. Thus the sum of weights of all paths from a fixed starting link to slice n is at most 2 r^n/(1-s), by summing both matrix geometric series. Paths in the Dobrushin conditional comparison sum are a subset of these paths, so the estimate remains valid with boundary links removed.

Apply exactly the conditional comparison and trace limit in Stage 01 C, now with the weighted path bound. For a bounded real eigenfunction observable f=psi/h on a fixed spatial slice, normalized as there, we obtain

    (lambda/lambda0)^n <= 2 ||f||_infty (sum_i osc_i f) r^n/(1-s).

Take the N->infinity limit at fixed n and spatial lattice first. Then take n-th roots as n->infinity. The finite prefactor drops out, so lambda/lambda0<=r. This is uniform in spatial volume (though the correlation prefactor is not). Restriction to gauge-invariant states preserves the result.

The condition s<1 is equivalent to r+r^{-1}<B, B=1/t-12. For 0<t<1/14, B>2. Taking the infimum of admissible r gives

    lambda/lambda0 <= r_* = 2/(B+sqrt(B^2-4)),
    a Delta >= -log(r_*) = acosh(B/2).

The equality case for r_* follows by a limit of strictly admissible r, not by using a divergent comparison series. As beta->0, r_*~beta, unlike the unweighted estimate 14 beta. At beta=atanh(1/14) the bound vanishes. It does not extend to weak coupling.

## 3. Exact certificate, no floating point needed

For x>=0 let R(x)=x(15+x^2)/(15+6x^2). Direct differentiation gives

    R'(x) - (1-R(x)^2) = x^6/(15+6x^2)^2 >= 0.

With y=tanh(x), y'=1-y^2, R(0)=y(0)=0. The difference satisfies (R-y)' + (R+y)(R-y)=x^6/(15+6x^2)^2. The integrating factor is positive, proving R>=y (strict at x>0).

For rational beta=p/q>0, the code computes R exactly as a rational t_upper. If 14 t_upper<1, it searches the dyadic grid r=k/2^bits in (0,1] for the smallest k with

    t_upper (12+r+r^{-1}) < 1.

Multiplication by positive denominators gives an exact integer test. On (0,1] the left side is decreasing, so bisection is valid. The accepted r is a rigorous upper bound on the transfer eigenvalue ratio under the paper argument. If a coarse grid returns r=1, the certificate only gives zero as a lower bound. Refine bits to obtain positive bounds; the analytic result still holds. The reported rational lower bound is 1-r, since -log(r)>=1-r. The checker recomputes all rational fields and validates the strict inequality and adjacent failed grid point. A failed certificate does not imply absence of a mass gap.

This checks arithmetic witnesses, not the mathematical proof itself. Neither the inequality derivation nor the Stage 01 spectral bridge has yet been formally checked in Lean.

## 4. Block-comparison target

The next stage must replace individual-link oscillations by actual conditional-block influence bounds (Rebeschini–van Handel, Comparison Theorems for Gibbs Measures, J. Stat. Phys. 157 (2014), 234–281, https://arxiv.org/abs/1308.4117). A proposed block coefficient is not certified merely by Monte Carlo estimates. Required: a uniform conditional coupling estimate, explicit boundary overlap budget, and weighted time-path comparison, with a proof of applicability to the auxiliary ensemble. Gauge degrees and periodic boundary conditions must remain explicit.

The UV trajectory beta(a)->infinity still leaves the entire admissible interval. The Clay problem remains open: https://www.claymath.org/millennium/yang-mills-the-maths-gap/
