# HODGE — stages 203–204: explicit spinor coordinates and the differential monotonicity of W

Base: 6dca385f541c7385089445aa382a6bef41b3f0cf (stage 202).

Scope. Interpret the single-number necessary condition W of stage 202 as a coordinate of the maximal isotropic Hodge plane, in an explicit spinor chart. Derive a second root and an equivalent two-coordinate rationality condition, and exploit horizontality to prove a strict global differential inequality and endpoint bound for W. This identifies the relevant projective periods without asserting the existence of an algebraic spin motive or a numerical period theorem. Earlier rational period and polarization comparisons, the rank-five residue flag calculation, and the moment and endpoint estimates of stages 158–164 and 198–202 remain dependencies.

## 1. Stage 203: a rational quadratic chart for the period plane

Retain the moments and the normalized truncated generating series H(e)=M(e,x)/M_0(x) of stage 202. Introduce a dimensionless formal variable z=pi*e; all coefficient operations below are modulo z^5. Define

    K(z)=1-5*z^2+(16/3)*z^4,
    k(z)=sqrt(K(z))=1-(5/2)*z^2-(11/24)*z^4,
    k(z)^(-1)=1+(5/2)*z^2+(161/24)*z^4,
    J(z)=k(z)*H(z/pi).

The square root is the unique formal one with constant coefficient 1. In these coordinates the bilinear form of stage 202, divided by its common nonzero pi^4 factor, becomes the constant split symmetric pairing

    <X,Y>=[z^4] X(z)Y(-z)
         = X0 Y4-X1 Y3+X2 Y2-X3 Y1+X4 Y0.

Indeed k(z)k(-z)=K(z), and the change to z removes the displayed powers of pi in the pairing. In terms of the normalized rational period covector P_j/P_0 of stage 194 the coefficients of H(z/pi) are i^j P_j/P_0; multiplication by k(z) then makes an invertible linear change with algebraic coefficients in Q(i). In particular this is an algebraic coordinate change on the normalized period line, not a division by unknown transcendental basis constants. The normalization by P_0 is valid on the real interval because M_0>0.

Use D=-x d/dx=d/dL and write primes for D. Put mu=m/pi, with m=T_1=log(6^6/x)+u, so mu>0 and mu'>0 by stage 158. The period and its first derivative span a totally isotropic two-plane F. It is the maximal isotropic Hodge plane (untwisted F^3) after the pairing and coordinate identification above. The normalized series J has first coefficients

    J0=1,
    J1=mu,
    J2=(m^2+b)/(2*pi^2).

There is therefore a unique normalized frame of F

    v1=J'/mu',   v0=J-mu*v1,

whose first two coordinate pairs are respectively (0,1) and (1,0). Set r=(v1)_2 and a=(v0)_2. Write (v0)_3=b_chart, to distinguish it from the logarithmic coefficient b of stage 200. Isotropy of v0,v1 and orthogonality between them force

    v0=(1,0,a,b_chart,-a^2/2),
    v1=(0,1,r,r^2/2,b_chart-a*r).

Introduce tau=b_chart-a*r/2. Every complex triple (a,r,tau) gives a totally isotropic plane in this affine chart, and every such plane has exactly one such triple. In particular

    r=(m+f/2)/pi,
    a=(b-m^2-f*m)/(2*pi^2),
    W=-2*a,

using f=b'/m' of stage 200. Thus the number W is one explicit affine coordinate of the maximal isotropic plane.

For clarity, the spinor interpretation is completely visible algebraically. The ten Plucker coordinates p_ij=(v0)_i(v1)_j-(v0)_j(v1)_i, in lexicographic order, are

    (1, r, r^2/2, tau-a*r/2,
        -a, -tau-a*r/2, a^2/2,
        -r*tau, a*tau, tau^2).

These are exactly an invertible linear recombination of the ten quadratic monomials in (1,a,r,tau). Homogenize them in four projective coordinates (s0,s1,s2,s3), with a=s1/s0, r=s2/s0, tau=s3/s0. The resulting map is a quadratic Veronese embedding of P^3 followed by an invertible linear coordinate change. Its image is contained in the maximal-isotropic Grassmannian, because on the dense open s0!=0 the explicit frame above is isotropic and the Grassmannian is closed. Conversely its image contains the whole open Plucker chart p01!=0. The maximal-isotropic Grassmannian in a nondegenerate five-space over an algebraically closed characteristic-zero field is irreducible: SO5 acts transitively on its isotropic two-planes by Witt extension, correcting the determinant by a reflection in a nonisotropic vector orthogonal to the target plane. Hence the image is the entire Grassmannian. This proves the claimed projective spinor chart directly, without invoking an arithmetic spin comparison. The four coordinates (1,a,r,tau) are spinor projective coordinates in this explicit normalization, in the sense of the quadratic embedding just constructed.

If the previously proposed polarized spin Hodge comparison with a four-dimensional symplectic weight-three structure is established, this chart describes its corresponding projective top period line via the usual Spin5/Sp4 identification; an additional rational or algebraic choice of spin basis may change the coordinates by a projective algebraic transformation. No such arithmetic spin comparison is established or used in the present result. In particular the chart alone does not make these values periods of a weight-one abelian variety.

## 2. A second root and the exact rationality condition

In dimensionless variables the two ordinary Hodge orthogonality equations of stage 160, with c4 normalized to one, are equivalent to a linear functional annihilating both v0,v1. Indeed the scalar function is [z^4]H(z/pi)+alpha*[z^2]H(z/pi)+beta*[z^0]H(z/pi). Multiplication by k^(-1) rewrites the functional on J as

    lambda(J)=J4+(alpha+5/2)*J2+
                        (beta+5*alpha/2+161/24)*J0.

The derivative equation is lambda(J')=0, with alpha,beta held constant in differentiation. Consequently

    alpha+5/2=a-b_chart/r=a/2-tau/r,
    beta+5*alpha/2+161/24=a*tau/r.

The denominators here are valid on the entire real ordinary interval. In fact J2=T_2/(2*pi^2)-5/2, and r=J2'/mu'=T_2'/(2*pi*m')>0 by stage 158. This is equivalent to r=(m+f/2)/pi. The two displayed equations uniquely specify the normalized middle Hodge line in the real candidate space S of stage 160.

Set W_2=4*tau/r. The two roots of the quadratic of stage 202 are exactly

    W=-2a,  W_2=4*tau/r.

Their sum and product are

    W+W_2=-(30+12*alpha)/3,
    W*W_2=-(161+60*alpha+24*beta)/3.

The original rational Hodge condition is therefore equivalent to rationality of both the sum and the product of these two specified spinor-chart ratios. In particular if a Hodge line is rational, then W and W_2 are either both rational or the two conjugate roots of a quadratic over Q. Conversely either of these alternatives (with W,W_2 algebraically conjugate in the quadratic case) implies that alpha,beta are rational. This is an exact refinement of the necessary degree bound of stage 202. It emphasizes that a single quadratic W alone is not sufficient for rationality.

At the two marked parameters the inherited strict B>0 bounds of stage 200 give W*W_2<0. We prove below that W>0 globally, so W_2<0 at both points. This sign does not contradict quadratic conjugacy; positive and negative conjugates of a real quadratic number are possible. We make no arithmetic exclusion from this observation.

## 3. Stage 204: the horizontal differential relation

The normalized lift satisfies J=v0+mu*v1 and J'=mu'*v1 by definition. Differentiating the first identity therefore gives the exact vector identity

    v0'+mu*v1'=0.

In coordinate two it gives a'+mu*r'=0. In coordinate three it gives b_chart'+mu*r*r'=0, hence b_chart'=r*a'. In terms of tau the resulting differential equations are

    a'=-mu*r',
    tau'=(r*a'-a*r')/2.

The latter is the explicit contact relation on this spinor chart, equivalently 2 d(tau)-r d(a)+a d(r)=0 along the period curve. Both are consequences of the horizontal lift, not assumed extra equations on a general curve of isotropic planes.

The derivative r' cannot vanish at any x in (0,1). Otherwise the first relation forces a'=0 and b_chart'=0; then v1'=v0'=0 by the frame formulas. Differentiating J'=mu'*v1 yields J''=mu''*v1 at that point. This contradicts the linear independence of the top residue and its first two derivatives at every smooth ordinary point, established by the invariant residue Jacobian calculation in stage 160. Multiplying the residue by a nonzero analytic function, using the fixed invertible algebraic coordinate change and changing from the original parameter to L do not alter this independence. Thus no extra nondegeneracy hypothesis on r is needed.

Near the cusp, analyticity of S_j at x=0 with S_0(0)=1 and S_j(0)=0 for j>0 yields

    u,b,f=O(x),   u',b',f'=O(x),
    m=L+6 log 6+O(exp(-L)),
    r=(L+6 log 6)/pi+O(exp(-L)),
    r'=1/pi+O(exp(-L)).

Here derivatives of the analytic x-series are controlled by their convergent Taylor expansions at zero, and m'=1+O(x). Hence r'>0 for large L. By continuity and the established nonvanishing, r'>0 on the whole real ordinary interval. Since mu>0, we obtain the global inequalities

    W' = -2*a' = 2*mu*r' > 0.

In particular W is strictly increasing with L, strictly decreasing with x, and

    W(x) ~ log(1/x)^2/pi^2 as x->0+.

Because r is strictly increasing with nonzero derivative, W is a real analytic function of r along this interval. In this coordinate the exact differential identities become

    dW/dr=2*mu,
    d^2 W/dr^2=2*mu'/r'>0.

Thus the curve of W versus the second spinor coordinate r is strictly convex, with a specific positive slope. This is stronger than an asymptotic derivative estimate. It is not a scalar algebraic differential equation or an arithmetic specialization theorem. No such scalar equation yielding a degree bound for the actual number W is obtained.

Finally determine the lower endpoint. The stage-164 limits at x->1- are alpha->-5 and beta->16/3. Throughout (0,1) the discriminant of the quadratic for W is 48*Q_*(1,alpha,beta)>0 by the positive polarization norm of the middle Hodge line, so the two roots do not coincide. The large-L asymptotics of W and alpha show that W is the larger root there: W~L^2/pi^2, -A/6~L^2/(3*pi^2), where A=30+12alpha. By continuity W stays the larger root everywhere. The endpoint quadratic is 3W^2-30W+11=0. Therefore

    lim_(x->1-) W(x)=5+8*sqrt(3)/3,
    W(x)>5+8*sqrt(3)/3 for 0<x<1.

In particular the claimed positivity follows and all the previous chart divisions are valid. The strict inequality uses global monotonicity, not a numerical estimate. The conifold endpoint itself is excluded from the smooth Hodge problem.

## 4. Arithmetic status

The single-number obstruction is now expressed in terms of actual geometric projective spinor coordinates of the Hodge plane. We have exact formulas for the two required ratios, a quadratic conjugacy criterion, and a horizontal differential relation with global monotonicity. None of these proves that W has degree greater than two over Q at x=8/1331 or 27/125. A monotone strictly convex analytic function can take rational or quadratic values at algebraic arguments. Nor does an affine chart on a homogeneous space identify the numerical periods with periods of an abelian variety. An arithmetic spin comparison or a special-value theorem would need independent justification. The local p-adic group and formal-period results cannot be substituted for that missing numerical step.

In particular no invariant rank has been determined (both remain 0 or 1), no bound on a hypothetical class denominator is obtained, and no general Hodge conjecture proof or counterexample is claimed. Rather than add more chart changes, a subsequent useful step would have to exploit the horizontal equation to obtain a genuine pointwise result, or establish an arithmetic realization to which an existing special-value theorem applies. We do not assume such a theorem exists in this setting.

## 5. Verification

Run node audit/stage204-spinor-chart.mjs. The exact rational audit checks the square-root and inverse coefficients, the isotropic frame and its ten Plucker coordinates, the Hodge kernel equations and both quadratic roots, the differential lift and W identity in five illustrative fixtures. Executed in the JS tool runtime: PASS, 37 counted checks. The all-input chart, rationality, derivative and endpoint proofs are the mathematical derivations above; the finite fixtures are only consistency checks. Earlier residue, polarization, period and endpoint comparisons are explicit dependencies and were not independently rebuilt. No new numerical period values, full historical regression, CI run or referee review.

Files: this handoff, the exact chart audit and README summary.
