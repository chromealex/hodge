# HODGE — stages 135–136: exact conifold jump, special-value independence, and the rational real subspace

Base: cfa2b2420fa5ff18480b53c69df59f08af92689f (stage 134).

Scope. This stage uses an exact connection calculation, not more precision or a search over rational vectors. The imaginary parts of the five normalized hypergeometric solutions at each test point are linearly independent over the algebraic numbers. This is a genuine special-value statement, but it does not imply the corresponding independence for the rational-cycle periods, whose normalization involves transcendental gamma factors. The exact jump also gives two rational linear restrictions on the original cycle coordinates and a gamma-free real two-ratio criterion. Neither ordinary invariant Hodge rank is determined.

## 1. Stage 135: conifold jump coefficients

Retain the five normalized solutions G_j(T)=T^j A_j(T^6), j=0,...,4, of stage 128 and its rational-cycle normalization from stage 36. Write Z=T^6, a_j=(j+1)/6. At Z=0 the function A_j is the 5F4 series with numerator a_j repeated five times and denominators (j+6-k)/6 for k=0,...,4 except k=j. Its parameter excess (sum of denominator parameters minus numerator parameters) is 3/2. All these coefficients are real and positive.

Here is a direct derivation of the leading singular coefficient at the conifold, which does not assume a special-value summation formula. For the coefficient d_{j,n} of Z^n, Stirling's gamma-ratio asymptotic gives

    d_{j,n} ~ D_j n^(-5/2),
    D_j = product_b Gamma(b)/Gamma(a_j)^5,

where b ranges over the four denominator parameters. Hence on the real interval Z<1 as Z tends to 1,

    (1-Z)^(1/2) A_j''(Z) -> sqrt(pi) D_j.

Indeed compare the coefficients of A_j'' to those of (1-Z)^(-1/2), which are asymptotic to n^(-1/2)/sqrt(pi). The limit follows by bounding the sufficiently large coefficients between (sqrt(pi)D_j +/- epsilon) times these binomial coefficients; finitely many initial terms disappear after multiplication by (1-Z)^(1/2). Both A_j and A_j' converge at 1 by the same coefficient asymptotic. Multiplication by Z^(j/6), analytic near 1 with value 1, therefore leaves this limit unchanged for G_j expressed in Z.

For clarity, the local basis at T=1 consists of four analytic solutions and one solution with leading exponent 3/2. This also follows directly from the previously established scalar equation

    (1-T^6) f^(5)=T*(f+31 T f'+90 T^2 f''+65 T^3 f'''+15 T^4 f'''').

It is regular singular at T=1. Its indicial polynomial is proportional to rho(rho-1)(rho-2)(rho-3)(rho-3/2). Substitution of an ordinary Taylor series in T-1 leaves the first four coefficients free: in the coefficient equation of degree n>=0 the coefficient of c_{n+4} is -(6n+15)(n+4)(n+3)(n+2)(n+1), nonzero. The regular-singular Frobenius convergence theorem gives four analytic solutions; the noninteger exponent has its usual convergent Frobenius solution since it differs from none of the integer exponents by an integer. In the coordinate Z-1 this latter solution is of the form (1-Z)^(3/2) times a real analytic function with value 1 at 1, on the real left interval. Thus the analytic continuation around 1 is a reflection, with no logarithmic terms. The limit just proved identifies the coefficient of this fractional solution in G_j as (4/3)sqrt(pi) D_j, because the second derivative of (1-Z)^(3/2) has leading term (3/4)(1-Z)^(-1/2).

The multiplication formula for Gamma gives

    D_j = (2*pi)^(5/2) * 6^(-j-1/2) * j! / Gamma((j+1)/6)^6.

To see this, insert the omitted denominator Gamma(1)=1 and multiply the five Gamma factors with arguments (j+2)/6 through (j+6)/6; insert also Gamma((j+1)/6) and apply the six-fold multiplication formula. All common factors are nonzero.

On the upper continuation path past T=1 the four analytic terms are real on the real interval, while the fractional term is purely imaginary on the right, with a sign independent of j. The path used at the two test points in stages 36 and 132 passes above only the positive real conifold and is homotopic to a small upper detour followed by the real segment: its height in T is t_*/8, less than sqrt(3)/2, the absolute imaginary coordinate of the nonreal sixth roots of unity. By uniqueness of continuation along the real ordinary interval T>1, there is one real analytic function J(T) such that

    Im G_j(T) = J(T) * j! / (6^j Gamma((j+1)/6)^6).

All derivative identities follow by differentiating along that interval. The factor J may vanish at other points; at both test points it is nonzero by the strict positive imaginary-part enclosures of H_2 in stage 132, since G_2(T)=T^2 H_2(1) there. No numerical approximation to the connection coefficient is used.

Put R=Gamma(1/3)^6/pi^3 as before. In particular

    R = 3 Im G_2(T) / Im G_1(T)

at either test point (and whenever the jump is nonzero). In the scaled H_j basis of stages 132–134 the right side is 3 t_* Im H_2(1)/Im H_1(1). This recovers the *same* gamma constant independently of the parameter. It shows why it is not valid to assume R algebraically independent of the continued G-values on both branches.

## 2. A special-value theorem from Chudnovsky

Chudnovsky's algebraic independence of pi and Gamma(1/3) (1976), also implied by Corollary 5 of Yu. V. Nesterenko, Modular functions and transcendence questions, Sbornik Math. 187:9 (1996), 1319–1348, implies that R is transcendental over Qbar. Indeed any polynomial relation for R clears powers of pi to yield a nonzero polynomial relation for pi and Gamma(1/3). The algebraic independence theorem is an external input, not proved here. The published English text of Corollary 5 and its historical remarks on p. 1321 were read via Math-Net (https://www.mathnet.ru/links/14cb2e3131de83d7fbb9a1cd521d43f3/sm158_eng.pdf); the attempted page screenshot redirected to the portal and was unavailable, so no page-image inspection is claimed.

Using the exact gamma identities in stage 128, write

    Gamma((j+1)/6)^6 = pi^3 K_j R^(2-j),
    K=(27/4,1,1,64/27,256/27),
    m_j=j!/(6^j K_j)=(4/27,1/6,1/18,3/256,1/512).

Then Im G_j(T)=(J(T)/pi^3) m_j R^(j-2). At either test point the common factor is nonzero. It follows that the five imaginary parts are linearly independent over Qbar: any algebraic-coefficient relation, multiplied by R^2 and divided by the common factor, is a polynomial of degree at most four in the transcendental R, with nonzero rational scale factors. In particular the five complex G_j values admit no nonzero linear relation with REAL algebraic coefficients, since taking imaginary parts would give the forbidden relation. These statements also hold at other ordinary points of the upper real interval where J(T) is nonzero.

This is not independence of the five complex G_j over all complex algebraic coefficients, and not independence of the gamma-scaled rational Betti periods. In particular the factors R^(2-j) in the actual Betti equations cancel the powers of R in the jump. No contradiction with a hypothetical rational Hodge vector follows solely from this theorem.

## 3. Stage 136: the real constraint and two exact rational equations

Use the nondegenerate form on the five normalized period coordinates G induced by the inverse Betti polarization (stage 128). It is constant and in this basis is proportional to the anti-diagonal form with entries (1,-4,6,-4,1). Here is a derivation avoiding a period-matrix computation. At Fermat the extra coordinate rotation x_0 -> zeta_6 x_0 preserves the cup form and acts on the residue basis by zeta_6^(j+1). Equivalently it rotates T and multiplies the holomorphic residue by zeta_6. Thus in the corresponding diagonal Fourier solution basis the pairing can have entries only for j+k=4. The same constant form is preserved in the normalized solution basis (the normalizations are constant diagonal rescalings). Let its anti-diagonal entries be B04,B13,B22,B13,B04. The identities B(G,G)=B(theta G,theta G)=0 follow from isotropy of the holomorphic line and its first derivative (stage 128). Substitution of G_j=T^j+O(T^(j+6)) and theta G_j=j T^j+O(T^(j+6)) gives

    2 B04+2 B13+B22=0,
    6 B13+4 B22=0.

Nondegeneracy and these equations give the stated form. In particular it can be chosen real.

Set L_j=Re G_j/Im G_j on a neighborhood of either test point. These are real analytic and also equal Re H_j/Im H_j at the endpoints. From the imaginary part of B(G,G)=0, the exact jump coefficients, and R^(j-2) R^(4-j-2)=1, obtain

    L_0 -27 L_1 +64 L_2 -27 L_3 + L_4 =0.

Indeed 3456 B_(j,4-j) m_j m_(4-j) gives the weights (1,-27,64,-27,1). This identity holds as a function on the real interval wherever the jump is nonzero, hence also for theta L. It does not depend on algebraicity of T.

For real original cycle coefficients c_i put S_j=sum_i c_i zeta_6^(i(j+1)). Write S_0=a0+i b0, S_1=a1+i b1, S_2=a2, S_3=conj(S_1), S_4=conj(S_0). The stage-36 period formula and exact jump show that the holomorphic period divided by a common nonzero function equals

    sum_j w_j S_j (L_j+i),   w=(1,-27,64,-27,1).

The reason is Gamma((j+1)/6)^6 * (6^j/j!) * Im G_j(T)=J(T). The scalar factor independent of j does not affect a double zero. Thus the two Hodge equations are precisely the vanishing of this sum and of sum_j w_j S_j theta L_j. Their real parts are two homogeneous equations in (a0,a1,a2), and their imaginary parts are equations in (a0,a1,a2,b0,b1). The real equations have the solution (1,1,1) by the displayed identity and its derivative.

In fact the two real equations have rank two at each test point. The full real four-by-five system has rank four: stage 134 proves invertibility on the four-dimensional subspace S_2=0 at the actual gamma normalization; the present division by a nonzero analytic function, differentiation by theta, and invertible Fourier scalings do not change this rank. If the two real equations were dependent, adding the two imaginary rows could give rank at most three. Hence every real solution has a0=a1=a2=A. Also A!=0 for a nonzero solution by the same four-column invertibility. In original rational-cycle coordinates the equality of the three real parts is equivalent to

    c1=2 c3,    c1=c2+c4.

This is obtained from the elementary doubled real Fourier coefficient rows and is independently checked in the small exact audit. Thus the actual real Hodge line lies in a fixed explicitly rational three-dimensional subspace of the original transported basis at both test points. These exact constraints are independent of coefficient height. They are compatible with existence of a rational point on that line; they do not prove one exists.

For the remaining imaginary equations put D0=L0-L4, D1=L1-L3 and let dots mean theta differentiation along the real interval. After division by A the system is

    D0 (b0/A) -27 D1 (b1/A) = -12,
    dot(D0) (b0/A) -27 dot(D1) (b1/A) = 0.

The constant 12 is the sum of the five weights. The determinant Delta=D0 dot(D1)-D1 dot(D0) is nonzero: otherwise the full system restricted to A=0 would admit a nonzero vector with only b0,b1, contradicting stage 134. Hence the exact remaining ratios are

    b0/A = -12 dot(D1)/Delta,
    b1/A = -12 dot(D0)/(27 Delta).

The rational Hodge-line condition is equivalent to both b0/(sqrt(3) A) and b1/(sqrt(3) A) being rational. Indeed the Fourier transform identifies the rational coefficient space with Q(zeta_6) x Q(zeta_6) x Q (as established in stage 134), and normalizing A to 1 leaves exactly the stated two rationality conditions. The gamma constant is absent from these formulas, but the analytic ratios still contain nontrivial period values. This criterion does not establish irrationality of either ratio.

## 4. Verification and limits

The new exact finite script audit/stage136-jump-weights.mjs checks the five jump-pairing weights, their sum, and the two rational linear restrictions using only integer arithmetic. It was executed in the JS tool runtime with PASS. The stage-132 interval certificate was also re-executed from the fetched source during this turn to verify the strict nonzero imaginary parts at both points (all its inherited assertions passed). We did not independently reconstruct the rational Fermat-cycle basis or re-run the full historical regression/CI. The connection proof is mathematical, not a result of a numerical test; it uses regular-singular Frobenius theory and the earlier geometric period identification. No independent referee review or priority claim.

This stage establishes a pointwise transcendence/linear-independence result for the *unscaled imaginary parts*, and a smaller rational ambient subspace for the actual Hodge line. It does not extend Chudnovsky's result to the two real ratios of section 3, does not transfer a complex equation to a p-adic comparison, and leaves both ordinary invariant Hodge ranks 0 or 1. The next meaningful target is a pointwise irrationality theorem for one of these two exact ratios; computing additional decimal digits would not suffice. The general Hodge conjecture remains open.

Files: this handoff, the exact arithmetic audit and README summary.
