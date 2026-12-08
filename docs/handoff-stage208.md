# HODGE — stages 207–208: exact Frobenius normalization of the spinor periods

Base: 73da49c3d9a487c8ca094c7a6d08c7dd48a9f4cb (stage 206).

Scope. Fix the previously unspecified constant basis change between the spinor chart and scalar Yang solutions, obtain rational Taylor recurrences and a G-function representation of the remaining pointwise conditions. The earlier real period normalization, geometric monodromy, spinor chart, and scalar exterior-square comparison remain dependencies. This is not a numerical special-value independence theorem.

## 1. Stage 207: normalized Frobenius series

Use theta=x*d/dx, D=-theta, and ell=log(6^6/x) on the real interval. The operator L4 of stages 58 and 206 has the form

    L4 = theta^4 + x A(theta) + x^2 B(theta),
    A(v)=-2v^4-4v^3-(337/72)v^2-(193/72)v-755/1296,
    B(v)=v^4+4v^3+(427/72)v^2+(278/72)v+715/768.

Work in Q[e]/(e^4). Define c_0(e)=1, c_-1(e)=0 and recursively

    (n-e)^4 c_n(e) =
      -A(n-1-e)c_(n-1)(e)-B(n-2-e)c_(n-2)(e), n>=1.

The factor n-e is a unit in the truncated parameter ring for n>=1. Let R(e,x)=sum c_n(e)x^n and R_j=[e^j]R for j=0,...,3. Equivalently use analytic coefficients in e on |e|<1/2 before truncating. The coefficients in the two-step recurrence are bounded uniformly in n on each smaller closed e-disk (ratios of polynomials of degree at most four), giving convergence on some common positive x-disk. Then

    L4 (x^(-e) R(e,x))=e^4 x^(-e),

so the first four parameter coefficients solve L4. The shifted Frobenius basis

    F_j(x)=[e^j] exp(e ell) R(e,x)

is also a solution basis. Its leading logarithmic polynomials as x->0+ are ell^j/j!, with remainders O(x*(1+ell)^3). They are independent by their distinct logarithmic degrees. Every solution of L4 on the chosen cusp branch is a unique linear combination of these four germs, and is determined by its leading polynomial in ell. In particular a solution which is O(x*(1+ell)^k) for some fixed k as x->0+ is zero. This also follows directly by selecting the highest nonzero coefficient in that linear combination.

The R_j extend holomorphically to |x|<1. The scalar equation has no other finite singularity there than zero. Continue the F_j around paths in the punctured disk. The monodromy about zero is precisely the shift of log x in their original expansion; subtract the lower logarithmic terms recursively from F_j to recover the single-valued R_j. Each extends across zero by its convergent Taylor series. Thus the series radii are at least one, in particular both marked arguments lie inside their disks. No boundary convergence assertion is needed.

## 2. Determine the actual spinor normalization

The spinor chart of stage 204 has coordinates (1,a,r,tau), with

    m=ell+u, f=(D b)/(D m),
    r=(m+f/2)/pi,
    a=(b-m^2-f*m)/(2*pi^2).

Here u,b,c are the first three logarithmic coefficients of S(e,x)/S_0(x), with the factorial convention of stage 200. All u,b,c,f are O(x) near zero; Dm=1+O(x). The normalized moment lift J of stage 204 has third coefficient

    J_3=(m^3+3mb+c+420*zeta(3))/(6*pi^3).

This follows by expanding the first three cumulants and multiplying by k(z)=1-5*z^2/2-11*z^4/24 modulo z^5. The 5*pi^2 term in the second cumulant cancels in J_3. The frame of stage 204 gives

    tau=J_3-(m/pi)*r^2/2-a*r/2.

Consequently as x->0+,

    r=ell/pi+O(x),
    a=-ell^2/(2*pi^2)+O(x*(1+ell)^2),
    tau=-ell^3/(12*pi^3)+70*zeta(3)/pi^3+O(x*(1+ell)^3).

By stage 206 there exist four independent L4 solutions y0,...,y3 with the spinor chart equal to (y0,y1,y2,y3)/y0. If the leading logarithmic polynomial of y0 had degree k>0, the product tau*y0=y3 would have leading degree k+3>3, impossible for an L4 solution at this cusp. Thus y0 is a nonzero constant multiple of R0. Rescale the four solutions by their common constant so y0=R0. The preceding asymptotics determine the other leading polynomials uniquely. This proves the exact identities on the cusp branch, hence by analytic continuation on the ordinary real interval,

    y0=R0=F0,
    y1=-F2/pi^2,
    y2=F1/pi,
    y3=-F3/(2*pi^3)+70*zeta(3)*F0/pi^3.

These are explicit connection coefficients for this chart. We do not claim that the full comparison matrix between the candidate arithmetic spin motive and the original rational Betti motive has algebraic entries. In particular the displayed constants involving pi and zeta(3) cannot simply be treated as algebraic.

Expanding F_j gives

    F1=ell*R0+R1,
    F2=ell^2*R0/2+ell*R1+R2,
    F3=ell^3*R0/6+ell^2*R1/2+ell*R2+R3.

In the notation of stages 202 and 204 the two roots are therefore

    W1=W=2 F2/(pi^2 R0),
    W2=(-2 F3+280*zeta(3)*R0)/(pi^2 F1).

The normalization is fixed, without an unspecified complex change of basis. Denominators do not vanish on the real interval: R0 is the first coordinate in the lifted chart which is globally defined by S0>0 and Dm>0; an explicit independent nonvanishing formula follows in section 3, and F1=pi*r*R0 with r>0 by stage 204.

Equating polynomial expressions in ell near zero also gives exact identities of analytic germs

    R1/R0=u+f/2,
    R2/R0=(u^2+fu-b)/2,
    R3/R0=u^3/6+fu^2/4-bu/2+bf/4-c/3.

For the third, insert the expression for J_3 and the chart formulas for a,r in tau; algebra gives -2*pi^3*tau+140*zeta(3)=m^3/6+f*m^2/4-b*m/2+bf/4-c/3. The powers of ell in each formula match; uniqueness of a polynomial in log x with analytic coefficient germs follows by monodromy, or by comparing the first nonzero Taylor coefficient. These identities are all-order consequences of the chart and cusp uniqueness, not fits to the finite audit.

## 3. Stage 208: exact square formula for R0

There is a useful identity without any logarithm or gamma constant:

    R0(x)^2 = S0(x)^2 * Dm(x)/(1-x)
             = (S0^2+S0*D S1-S1*D S0)/(1-x).

Here S_j are the reciprocal fifth-order series of stage 138. To justify the scale, work with the constant symplectic pairing omega on the four-dimensional scalar solution covectors E of stage 206. Let Y be the evaluation vector. The primitive fifth-order period vector is, up to a constant linear comparison, g Y wedge theta Y, with g=(1-x)^(3/2). Put K=omega(theta Y,theta^2 Y)=-omega(Y,theta^3 Y), using omega(Y,theta Y)=omega(Y,theta^2 Y)=0. The four jet covectors are independent; if K were zero the first covector would be orthogonal to the entire four-space, impossible. Differentiating the two expressions for K using the monic L4 yields

    theta K=-(A3/2)K,
    A3=4x/(x-1).

Hence K=constant*(1-x)^(-2) on the branch.

For completeness the scaling of the plane Plucker vector can be checked by the primitive-wedge endomorphism model. Send u wedge v to T_(u,v): w -> omega(u,w)*v-omega(v,w)*u. For p=Y wedge theta Y and q=Y wedge theta^2 Y, their commutator sends w to -2K*omega(Y,w)*Y. The commutator is an equivariant linear identification from Lambda^2 of the primitive five-space to the symplectic Lie algebra: it is nonzero by this formula, and the domain is the irreducible adjoint representation of SO5, with the same dimension ten as the target. Thus, in the projective coordinates of stage 204, p wedge q is proportional to K times the quadratic Veronese coordinates of Y. Differentiating the scalar gauge only adds a multiple of the first vector. The Plucker vector of the gauged period and its derivative is therefore proportional by a fixed constant to g^2 K=(1-x)*constant times the quadratic spinor coordinates.

Take the coordinate p01 of that Plucker vector in the dimensionless chart of stage 204, before normalization of the top residue by S0=M0. Its value for the unnormalized period and theta derivative is S0^2*theta(m/pi). The corresponding homogeneous spinor quadratic is y0^2, by the explicit Veronese chart. Both identifications are constant linear maps; the chosen orientation of theta versus D changes only the constant. At the cusp S0->1, Dm->1, R0->1. Comparing these limits fixes the constant and proves the displayed square identity. In particular S0>0, Dm>0 on the real interval by the earlier covariance proof, so R0 is positive there, with the sign fixed by R0(0)=1. This argument uses the exterior-square identity of stage 58, the scalar/period identification of stage 206 and the earlier polarization chart; no new arithmetic comparison is assumed.

## 4. The coefficient series are G-functions

There is an actual arithmetic conclusion about the four holomorphic coefficient series, distinct from the numerical independence of their values. By the exact quadratic pullback and Hadamard identity checked in stage 58, R0 is the normalized holomorphic L4 solution obtained from the coefficientwise product of

    (1-v)^(-1) * 2F1(a,1-a;1;v/(v-1)), a=1/6 and 1/3,

followed by the algebraic parameter substitution r=r(x) near zero and the rational gauge of that stage. Each Gauss series with rational parameters here is a G-function. For example its coefficients are products of generalized binomial coefficients with fixed rational upper parameters: primes not dividing the fixed denominators have nonnegative valuations by the p-adic binomial property, and primes dividing them have a lower bound linear in n by the factorial formula. Convergence bounds the archimedean growth. The rational substitutions and gauges preserve G-functions, as does the coefficientwise product (denominator bounds multiply and D-finiteness follows from the tensor product recurrence, or the exact stage-58 operator). Algebraic substitution by a power series vanishing at zero also preserves G-functions; the inverse branch r(x) of x=-4r/(1-r)^2 is algebraic and analytic there. These are standard G-function closure properties. Thus R0 is a nonzero G-function. The L4 local system is irreducible by the primitive exterior-square comparison and full connected SO5 group from stage 58; hence no proper lower-order rational differential operator annihilates R0. A lower-order equation would give a proper nonzero invariant subspace of its solution local system (remove any additional finite singularities first). Therefore L4 is its minimal operator, up to multiplication by a rational function.

Apply the Andre-Chudnovsky-Katz theorem on local bases of G-operators, as stated in Fischler and Rivoal, On the values of G-functions, Theorem 6, printed page 15, https://www.imo.universite-paris-saclay.fr/~stephane.fischler/gvalues.pdf (statement and page image checked). At the algebraic singularity zero it gives a basis with G-function coefficients multiplying rational powers and integral powers of a local logarithm. To see that the theorem applies to our particular Frobenius normalization rather than just an unspecified basis, compare that basis with the canonical Frobenius basis using the SAME determination of the logarithm (e.g. -log(-x) instead of -log x before the constant shift ell). The indicial polynomial is v^4; the explicit recurrence already gives the full solution basis with only integral nonnegative powers of x and powers of the logarithm up to three. Uniqueness of such expansions means any fractional-power or negative-power terms in the theorem's expressions cancel after collecting like powers. Their degree-zero-in-x logarithmic polynomials have algebraic coefficients, since the accompanying G-functions have algebraic Taylor coefficients and any integer shifts merely select other Taylor coefficients. Those four leading polynomials are independent, by the uniqueness proved in section 1. The transition matrix to the canonically normalized Frobenius basis is therefore algebraic. Extracting the coefficient of log^0 from its solutions expresses R_j as algebraic linear combinations of finitely many of the G-functions in the theorem, with possible integer shifts in x (negative shifts after subtracting the finite Taylor polynomials, which preserve the G-property). This proves R0,...,R3 are G-functions in this exact rational recurrence normalization. We do not claim effective common-denominator constants for them from this theorem. The logarithm shift by 6 log 6 and the other displayed transcendental constants occur only in the full solutions F_j and y_j, not in the rational Taylor coefficients R_j.

## 5. Arithmetic criterion and limits

For either fixed marked rational x, the necessary degree bound of stage 202 now gives the fully explicit relation

    (ell^2-pi^2*w0) R0(x)+2 ell R1(x)+2 R2(x)=0,
    w0 real algebraic of degree <=2 over Q.

The coefficient of R2 is exactly 2. A sufficient condition for exclusion is linear independence of these three specified G-values over Qbar(pi^2,ell). This is a stronger sufficient criterion than needed, not a proved property of the values. The logarithm argument is rational, but its logarithm is transcendental; the coefficients of this linear relation are not in general algebraic. Likewise the second root explicitly involves zeta(3). The theorem on local G-function bases does not assert numerical linear independence, either over the larger field or even over Qbar at these two fixed points. In particular the arithmetic normalization is a genuine removal of the unknown constant matrix in stage 206, not the desired numerical nonvanishing theorem. Both marked ordinary invariant Hodge ranks remain 0 or 1. No proof of the Hodge conjecture, counterexample, or claim of priority.

## 6. Verification

Run node audit/stage208-spin-frobenius.mjs. Exact rational truncated arithmetic computes the fourth-order parameter recurrence and the fifth-order hypergeometric coefficients independently, checks the square formula and the three ratio identities coefficientwise through x^12, and checks the leading scalar coefficient 755/1296. Executed in the JS tool runtime: PASS, 53 counted checks. The analytic leading-polynomial comparison and symplectic commutator argument are all-order proofs conditional on the earlier identifications; the finite series checks are consistency tests only. No numerical evaluation of marked periods, effective denominator estimate or special-value theorem. No historical full regression, CI run or referee review.

Files: this handoff, the exact Frobenius audit and README summary.
