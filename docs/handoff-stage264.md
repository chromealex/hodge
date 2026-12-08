# HODGE — stages 263–264: gamma-free radical field and a one-parameter conditional specialization bound

Base: 6dcfabeb285032b87f3ce6385331acd7530e7359. Scope: extract the remaining arithmetic problem from the pointwise gamma recovery of stage 262. The geometric period identification, conifold jump, real Hodge line and certified boxes of stages 136, 158, 160, 164 and 262 remain dependencies. No new special-value transcendence theorem is assumed.

## 263. A normalized split chart of the radical

At either marked z=T^6>1, let s=R/T and normalize A and B by dividing the j-th coordinate by m_j s^j (notation of stage 262), and the first row additionally by its nonzero common imaginary amplitude h. The first normalized row is L+i e, with e=(1,1,1,1,1) and L_j=Re G_j/Im G_j as in stage 136. Subtracting the appropriate multiple of the first row from the second removes its imaginary part; its nonzero real direction is r, proportional to the vector of theta L_j. This follows by the quotient rule with the common jump and theta=T d/dT, even though the diagonal normalization varies with T. The normalized complex plane is span(L+i e,r). The normalized imaginary plane from stage 262 is span(e,r).

After multiplying the form by the common scalar 3456/s^4 the form is
    <x,y>=sum_j w_j x_j y_(4-j), w=(1,-27,64,-27,1).
By stage 262,
    <e,e>=12, <L,e>=<r,e>=<L,r>=<r,r>=0, <L,L>=12.
Decompose e^perp into symmetric and antisymmetric parts under reversal. They are orthogonal. Write the symmetric part as (a,b,(27b-a)/32,b,a) and antisymmetric part as (c,d,0,-d,-c). Their norms are
    Q_sym=(3/16)(a-3b)(11a+15b),
    Q_anti=-2c^2+54d^2.
In particular the symmetric plane has an explicit rational split lightcone chart.

Normalize the real Hodge line of stage 136 by its nonzero real Fourier coefficient A0, writing S0=1+i sqrt(3)u, S1=1+i sqrt(3)v, S2=1 and conjugate complements. Here u,v are ratios, not the unnormalized coefficients of stage 164. The stage-158 boxes and the inverse map in stage 164 show both are nonzero and 12<27v/u<14, since A0/c4=3 beta/32>0. The coefficient functional on normalized period rows is sum w_j S_j times the respective coordinate, because k_j*m_j=w_j. Consequently the equation on r gives u c_r=27 v d_r. Its antisymmetric part is nonzero: otherwise theta(L0-L4) and theta(L1-L3) would both vanish, contradicting the nonzero determinant Delta of stage 136. Hence c_r!=0, and we normalize r to c_r=1. Put
    rho=d_r=u/(27v).
Then 1/14<rho<1/12 and the null relation forces the symmetric norm of r to be 2-54rho^2>0. Write
    t=a_r-3b_r, k=(16/3)(2-54rho^2).
Thus t!=0 and 11a_r+15b_r=k/t. Both symmetric coordinates of r are rational in rho,t (the linear change has determinant 48). Conversely rho,t are obtained from the normalized projective radical. Over the algebraic numbers the projective normalized radical field is exactly Qbar(rho,t).

The stage-262 unique-intersection argument recovers s from the original projective imaginary Plucker field E_I. Its rank-one radical is also recovered over E_I. After diagonal normalization the projective radical gives rho,t, so Qbar(s,rho,t) is contained in E_I. Conversely the original imaginary plane is obtained from span(e,r) by the diagonal m_j s^j, hence its projective bivector ratios belong to Qbar(s,rho,t). We obtain the exact equality
    E_I=Qbar(s,rho,t).
This isolates the gamma parameter without assuming it algebraically independent of either remaining coordinate.

## 264. A quadratic reconstruction and the arithmetic target

In the normalized plane choose the unique representative L+i e with antisymmetric first coordinate of L zero, by adding a real multiple of r. This gauge is defined because c_r=1. Let sigma=d_L. The physical coefficient equation becomes
    12+sqrt(3)*(2u c_L-54v d_L)=0,
so sigma=2/(9 sqrt(3) v), in particular nonzero. The Hodge condition is therefore equivalent to
    rho in Q and sqrt(3)*sigma in Q
for these actual two special values: the inverse formulas are v=2/(9 sqrt(3)*sigma), u=27 v rho. Rationality of these Fourier ratios is exactly the stage-136 rational descent criterion. This does not claim that either ratio is rational.

Write p=a_L-3b_L, q=11a_L+15b_L. The equations <L,L>=12 and <L,r>=0 in the gauge give
    p q=M=64-288 sigma^2,
    (k/t) p+t q=-576 rho sigma.
Set X=p/t, Y=t q. Then
    X Y=M, k X+Y=-576 rho sigma,
    k X^2+576 rho sigma X+M=0.
As k>0, X is algebraic of degree at most two over Qbar(rho,sigma), and the remaining coordinates are reconstructed by p=tX, q=(-576 rho sigma-kX)/t and the rational inverse symmetric change. The discriminant simplifies to
    D=-8192/3+73728 rho^2+12288 sigma^2
      =(8192/(81 v^2))*(2+u^2-27 v^2).
It is positive by the normalized real polarization of stage 163; neither root selection nor rationality follows from its positivity.

For an exact field statement, let F be the field generated over Qbar by E_I and the projective Plucker coordinates of the upper complex plane after gamma normalization (equivalently before, since s belongs to E_I). In that plane solve the linear equations <e,L+i e>=12i and c_(L+i e)=0, where c is the first antisymmetric coordinate. The solution is unique: r has first antisymmetric coordinate one and zero pairing with e; L+i e has pairing 12i. Thus the gauge-fixed vector is defined over F. Its sigma and X are recovered rationally from that vector and t. Conversely the normalized plane is reconstructed from rho,sigma,t,X, and E_I from s,rho,t. Therefore
    F=Qbar(s,rho,sigma,t,X),
    trdeg_Qbar F=trdeg_Qbar Qbar(s,rho,sigma,t).
The corresponding gamma-normalized field generated by the projective radical and normalized upper plane is exactly Qbar(rho,sigma,t,X), with transcendence degree equal to that of Qbar(rho,sigma,t). No independence of s from these three values is asserted.

If the actual Hodge line is rational, then rho and sigma are algebraic, and the gamma-normalized field has transcendence degree at most one; F has transcendence degree at most two. Thus a genuine pointwise lower bound of two for the normalized field (or three for F) at either marked point is sufficient to exclude a rational Hodge line there. It would also suffice to prove either rho or sqrt(3)*sigma irrational directly. The previous gamma transcendence yields only the lower bound one for E_I and does not give either desired bound. Conversely a low transcendence degree alone would not prove rationality. This is a fixed-value reformulation, not an invocation of generic SO5 monodromy or a claim that the field consists solely of single-branch G-function values.

A concrete limitation is that for fixed admissible rational u,v with positive norm, the two real roots X exist and t can vary over nonzero real values while satisfying all the displayed algebraic constraints, producing projective radical and normalized plane data with rational Hodge coefficient ratios. These are abstract geometric fixtures, not the actual analytic periods at a given parameter. Hence algebraic identities and positivity alone cannot deliver the missing lower bound. One must use the particular analytic specialization.

## Verification and boundary

Exact integer audit: 17935 counted checks in JS runtime, verifying the split metric and polarized pairing, the quadratic discriminant expansion and the interval signs using previous certified stage-158 boxes. The node entry point is supplied for reproduction. The field equalities follow from explicit algebraic reconstruction and the historical pointwise uniqueness theorem, not finite interpolation. No new continuation, full regression, CI, or external review. Neither ordinary invariant rank has been determined. No new proof of a transcendence lower bound after removing gamma normalization; no general Hodge conjecture proof.
