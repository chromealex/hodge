# HODGE — stages 137–138: reciprocal-coordinate Barnes connection and elimination of zeta(3)

Base: 88ce2d87091bef47ccc3112d106bb906b2d41aa6 (stage 136).

Scope. We derive an explicit exact connection formula for the remaining real period ratios at x=1/z, INSIDE the origin convergence disk, using one common Frobenius generating series. The formula removes the gamma constants, and a second elimination removes zeta(3) from a necessary special-value relation for a hypothetical ordinary rational invariant Hodge vector. This is a new bounded-complexity relation involving convergent rational-coefficient G-series and log and pi, not a proof of their special-value independence. The proof uses stages 36, 128 and 136 as inputs; both ordinary invariant ranks remain 0 or 1.

## 1. Stage 137: exact Barnes connection on the upper branch

Use G_j(T)=T^j A_j(T^6), j=0,...,4, a=(j+1)/6, z=T^6>1, x=1/z in (0,1). The prescribed upper path from T=0 continues above the positive real conifold and gives the upper boundary value on z>1, as in stage 136. Put D_j^*=prod_b Gamma(b)/Gamma(a)^5 for the four denominator parameters b=(j+6-k)/6, k=0,...,4 except j. By the Barnes formula for generalized hypergeometric functions (NIST DLMF 16.5.1, checked in this session, https://dlmf.nist.gov/16.5.E1), shift the integration variable s to w=s+a. Complete the denominator by the missing Gamma(w+1-a) and use Gamma(w+1-a) Gamma(a-w)=pi/sin(pi(a-w)). Since arg(-z)=-pi on the upper boundary, the factor exp(i*pi*(a-w))/sin(pi*(a-w)) is cot(pi*(a-w))+i. Thus

    G_j(T)/D_j^* = (pi/T) * 1/(2*pi*i) integral
        Gamma(w)^5 / prod_(l=1)^5 Gamma(w+l/6)
        * z^w * (cot(pi*(a-w))+i) dw.

A common vertical line Re(w)=c with 0<c<1/6 separates the original Barnes pole sequences for all five j. This formula uses the boundary value of the Barnes integral: the gamma quotient decays as |Im(w)|^(-5/2) in the vertical strip, and the cotangent plus i is bounded on the line (away from poles). For z approaching a fixed real z>1 from the upper half-plane the integrands are dominated by an integrable function: at Im(w)>0 the cotangent plus i supplies the compensating decay when needed; the residual phase can be bounded for arg(z) in a sufficiently small upper interval. Hence passage to the boundary is legitimate. In particular no divergent origin series at z>1 is used.

Shift this common contour to the left. The apparent cotangent poles at w=a-k, k>=1, are canceled by the zero of 1/Gamma(w+1-a); the only remaining poles on the left are w=-n, n>=0, of order at most five. For rigor, choose new lines Re(w)=-N-1/12, avoiding all these poles and all cotangent poles. By reflection of the gamma factors, the quotient becomes the product of a bounded ratio of sines and prod_l Gamma(1-w-l/6)/Gamma(1-w)^5, which is O(|1-w|^(-5/2)) by the uniform gamma ratio asymptotic in the right half-plane. The cotangent factor is bounded there too. The integral on the new line tends to zero as N tends to infinity because z>1 and |z^w|=z^(-N-1/12). Horizontal boundary terms vanish for each finite shift by the same vertical-strip bounds. This justifies summation of the repeated-pole residues. The DLMF discussion of repeated poles in section 16.11 (https://dlmf.nist.gov/16.11) also distinguishes this situation from the distinct-exponent formula; we do not use a formula assuming simple poles.

With epsilon=w+n define

    S(epsilon,x) = sum_(n>=0) x^n
        prod_(l=1)^5 (l/6-epsilon)_n / (1-epsilon)_n^5,
    F(epsilon,x) = x^(-epsilon) Gamma(1+epsilon)^5
                  / prod_(l=1)^5 Gamma(l/6+epsilon) * S(epsilon,x).

Write F_k=[epsilon^k] F. At each pole, multiplying the integrand by epsilon^5 gives the corresponding summand in F, since the n-fold backward gamma products have cancelling signs. The cotangent is periodic under the integer shift n. Summing residues therefore gives the exact connection

    G_j(T)/D_j^* = (pi/T) [epsilon^4]
             F(epsilon,x) * (cot(pi*(a-epsilon))+i).

Interchange of coefficient extraction and the sum is justified uniformly on |epsilon|=1/12: every Pochhammer factor ratio has modulus at most one, since at index k>=0 its numerator is bounded by k+5/6+1/12=k+11/12 and its denominator below by k+1-1/12=k+11/12. The series converges absolutely for |x|<1 and uniformly for epsilon in this disk and x in compact subsets. Gamma prefactors are holomorphic there, and x^(-epsilon) uses the real logarithm for x>0. All the F_k are real on the interval. This also proves the exact conifold jump form of stage 136 by a different connection argument: Im(G_j/D_j^*)=(pi/T)F_4. At our two points F_4!=0 by the certified nonzero Im G_j of stage 132.

Set L_j=Re G_j/Im G_j, D_0=L_0-L_4 and D_1=L_1-L_3 as in stage 136. For complementary a and 1-a, the difference of the two cotangents is cot(pi*a-pi*epsilon)+cot(pi*a+pi*epsilon), an even function of epsilon. Let U=pi^2 F_2/F_4 and V=pi^4 F_0/F_4. If c=cot(pi*a), the coefficients of epsilon^0, epsilon^2, epsilon^4 in the even difference are

    2c, 2c(1+c^2) pi^2, (2/3)c(1+c^2)(2+3c^2) pi^4.

This follows by differentiating cot with operator -(1+c^2)d/dc, including the factor 2/4! for the fourth derivative. Taking c=sqrt(3) and c=1/sqrt(3) respectively yields

    D_0/(2 sqrt(3)) = 1+4U+(44/3)V,
    sqrt(3) D_1/2 = 1+(4/3)U+(4/3)V.

These two exact formulas are valid at BOTH test arguments x=8/1331,27/125. Their approximate values were cross-checked during development by a separate evaluation of the convergent reciprocal hypergeometric series and agree with the prior upper-branch continuation; that floating-point check is only a sanity check, not part of the proof. The actual certified nonvanishing needed below is obtained from outward intervals.

## 2. A nonzero Wronskian and the coefficient of F_4

Write a=D_0/(2 sqrt(3))-1, b=sqrt(3) D_1/2-1, and dot for theta_T=T d/dT=-6x d/dx. The previous formulas imply (a,b) is an invertible linear transform of (U,V) with rational coefficients. The new exact certificate extends the stage-132 interval continuation to compute

    a dot(b)-b dot(a).

It is in [1.915612,1.915613] at z=1331/8 and [177.026154,177.026155] at z=125/27. The code recomputes L_j and their derivatives via the quotient rule from the upper complex values and their theta_T derivatives, and uses an integer-square-checked enclosure of sqrt(3). It reuses the established analytic remainder proof for the 80 Taylor steps and 70-digit outward interval scale; no new transcendence statement is inferred from decimal approximations. The exact signs imply U dot(V)-V dot(U)!=0, and hence F_0 dot(F_2)-F_2 dot(F_0)!=0, since F_4!=0 and pi!=0. Note F_0 is strictly positive by the defining convergent positive-coefficient series at epsilon=0.

Normalize the nonzero real Hodge line in the rational Fourier coordinates as in stage 136. Put r_0=b_0/(sqrt(3) A), r_1=b_1/(sqrt(3) A) there. Both are rational exactly when the line is rational. The stage-136 equations

    sqrt(3) r_0 D_0 -27 sqrt(3) r_1 D_1 +12=0,
    sqrt(3) r_0 dot(D_0)-27 sqrt(3) r_1 dot(D_1)=0

are equivalent, at the marked point and with r_0,r_1 held constant when differentiating, to E=dot(E)=0, where

    E = A_4 F_4 + A_2 pi^2 F_2 + A_0 pi^4 F_0,
    A_4=r_0-9r_1+2,
    A_2=4r_0-12r_1,
    A_0=(44/3)r_0-12r_1.

To check the derivative equivalence divide the original first equation by 6, insert the two Barnes formulas, and multiply by the nonzero F_4. At a zero the extra derivative of the multiplier vanishes.

In any solution A_4 cannot vanish: otherwise the certified nonzero Wronskian of F_0,F_2 and the two equations force A_2=A_0=0. The latter two linear equations force r_0=r_1=0, contradicting A_4=0. This is a structural restriction on the relation, not another candidate-height bound.

## 3. Stage 138: isolate and eliminate zeta(3)

Normalize the common nonzero constant F(0,x)/S(0,x)=C=(2*pi)^(-5/2) sqrt(6), independent of x, and put f_k=F_k/C. Gamma multiplication and the Taylor expansion of log Gamma(1+epsilon) give, through degree four,

    F(epsilon,x)/C =
        exp(L epsilon - (5/2)pi^2 epsilon^2
                 +70 zeta(3) epsilon^3 -(43/12)pi^4 epsilon^4
                 +O(epsilon^5)) * S(epsilon,x),
    L=log(6^6/x).

Indeed the gamma ratio is C*6^(6 epsilon)*Gamma(1+epsilon)^6/Gamma(1+6 epsilon). The coefficients of its logarithm at degrees 2,3,4 are respectively (6-6^2)zeta(2)/2, -(6-6^3)zeta(3)/3, (6-6^4)zeta(4)/4. Insert zeta(2)=pi^2/6 and zeta(4)=pi^4/90. Define B_k as coefficients of

    B(epsilon,x)=exp(L epsilon -(5/2)pi^2 epsilon^2
                                -(43/12)pi^4 epsilon^4)
                   * S(epsilon,x).

Then f_0=B_0, f_1=B_1, f_2=B_2, f_4=B_4+70 zeta(3) B_1. This is an exact finite Taylor identity, not an approximation at the marked x.

For every real 0<x<1, B_1>0. Each positive n-th coefficient of S(0,x) has logarithmic epsilon derivative equal to minus sum_(l=1)^5 sum_(k=0)^(n-1) (1/(k+l/6)-1/(k+1)), which is greater than or equal to -6 log 6. The infinite sums equal 6 log 6 by the logarithmic derivative of the gamma multiplication formula (or the convergent digamma difference series). Thus the corresponding coefficient in B_1 is at least log(1/x) times the positive coefficient of S(0,x). Summing gives strict positivity. This argument also covers n=0.

It follows from E=0 and A_4!=0 that

    zeta(3) = -(A_4 B_4 + A_2 pi^2 B_2 + A_0 pi^4 B_0) /
                (70 A_4 B_1).

In particular, under the hypothetical rationality condition, zeta(3) belongs to the field over Qbar generated by pi, log(6^6/x) and the first five epsilon-coefficients of S at that x. The derivative condition eliminates even zeta(3): let W(P,Q)=P dot(Q)-dot(P) Q. Then

    A_4 W(B_4,B_1) + A_2 pi^2 W(B_2,B_1)
                   + A_0 pi^4 W(B_0,B_1)=0.

This relation has coefficients in Q for a rational Hodge vector, with A_4 nonzero, and its values involve only pi, one logarithm of a positive rational argument, convergent rational-coefficient series and their derivatives. This is a pointwise necessary condition, not an inference that zeta(3) is independent of such values.

The relation is not a functional identity for any fixed coefficients with A_4!=0. If it held identically on (0,1), B_1>0 would imply A_4 B_4+A_2 pi^2 B_2+A_0 pi^4 B_0 is a constant multiple of B_1. But as x tends to zero, S(0,x)=1+O(x) and its epsilon-coefficients of positive degree are O(x) (the n=0 coefficient is 1, use the uniform Cauchy bound). Thus B_k is asymptotic to L^k/k! for k=0,1,2,4, and the distinct logarithmic degrees make that identity impossible.

For clarity the coefficients S_k=[epsilon^k] S, k<=4, are G-functions at x=0. Their rational coefficient denominators have at most exponential growth in the common denominator for indices <=N: the unperturbed coefficient is the multinomial (6n)!/(n!)^6 times 6^(-6n); the epsilon expansion through degree four only introduces fixed powers of denominators of the integers <=6N, bounded by a fixed power of lcm(1,...,6N) (and fixed factorial factors). The elementary exponential lcm bound suffices. Cauchy on the epsilon disk gives an exponential coefficient bound. For differential finiteness use the generating series x^(-epsilon) S(epsilon,x), which satisfies the hypergeometric operator theta_x^5-x prod_(l=1)^5(theta_x+l/6) with inhomogeneous term (-epsilon)^5 x^(-epsilon). Through degree four the inhomogeneous term vanishes. Equivalently, on S replace theta_x by theta_x-epsilon, and compare coefficients to get a triangular rational differential system for S_0,...,S_4 and their jets. This establishes the G-function conditions and convergence; it does not supply a specialization theorem for them. The logarithm in B is an explicit separate function, not a power series at x=0.

## 4. Decision and verification

The literature search in this turn verified the publisher abstract of Fischler–Rivoal, Linear independence of values of G-functions, JEMS 22 (2020), 1531–1576, DOI 10.4171/JEMS/950, and Lepetit, On the linear independence of values of G-functions, JNT 219 (2021), 300–343, DOI 10.1016/j.jnt.2020.09.007. Their results concern growing auxiliary families of G-functions, not the fixed Wronskian relation above. No applicable theorem was found that excludes this specific relation at either x. In particular Apéry's irrationality of zeta(3) alone cannot exclude its membership in the field of G-values, log and pi described above. No claim of exhaustive literature review.

The new script audit/stage138-reciprocal-wronskian.mjs was executed in the JS tool runtime with PASS for the inherited sparse checks and the two strict Wronskian tests. Run node audit/stage138-reciprocal-wronskian.mjs from the repository root. The Barnes and zeta elimination are mathematical derivations above, not assertions tested by the script. The approximate reciprocal-series cross-check was not certified by interval arithmetic and is not included in the proof. No historical full regression or CI run, no independent expert review. Earlier rational-cycle and jump/real-line identifications remain dependencies. Neither ordinary invariant Hodge rank is determined; no general proof or counterexample of the Hodge conjecture, novelty claim or priority claim.

This is a concrete change in the special-value target: both arguments are now inside the disk of convergence, the gamma constants and zeta(3) are absent from the necessary relation, and one coefficient is necessarily nonzero. A genuine pointwise independence result for this specific relation would settle the remaining problem for each fiber. We have not proved it; neither increasing precision nor further equivalent criteria should be presented as that proof.

Files: this handoff, README summary and exact interval audit.
