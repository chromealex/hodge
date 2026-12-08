# HODGE — stages 179–180: explicit polynomial branch pullbacks and arithmetic costs

Base: 73aefba73fa09dad606d57ee9a2161ac29fe1f8f (stage 178).

Scope. Replace the existential pullbacks of stage 178 by explicit algebraic polynomials, working in z=T^6 instead of T and using the five normalized hypergeometric series A_j(z). Prove convergence strictly beyond the evaluation point, retain functional independence via independent geometric monodromy, and bound coefficient denominators and conjugate sizes. Also identify a nonarchimedean obstruction to simply evaluating the constituent Taylor series at the same endpoint. These are constructive analytic/arithmetic statements, not a linear-independence theorem for the three marked values. Earlier period identities and SO5 geometric monodromy are dependencies. Neither ordinary invariant Hodge rank is determined.

## 1. Stage 179: explicit branch maps

Let z_* be 1331/8 or 125/27, and set d=101 or 5 respectively. Put

    rho=(z_*-1)^(1/d)>0,
    b_+=rho exp(-i*pi/d), b_-=rho exp(+i*pi/d),
    a_+=1-b_+, a_-=1-b_-,
    phi_+(s)=1-(1-a_+ s)^d,
    phi_-(s)=1-(1-a_- s)^d.

Both maps have degree d and algebraic coefficients; phi(0)=0 and phi(1)=z_* since b_+^d=b_-^d=1-z_*. For 0<s<1 the line from 1 to b_+ has argument strictly between -pi/d and 0, so its d-th power has negative imaginary part, and phi_+(s) has positive imaginary part. The lower path is its conjugate. In particular these are the two intended continuations past z=1, without additional winding around z=0. Choosing the positive sixth root at the real endpoint identifies them with the upper and lower T continuations in stage 178. The use of z instead of T is important: the finite exceptional points in this coordinate are 0 and 1, rather than six distinct conifold points.

The only finite preimage of 1 is 1/a_+ or 1/a_-, of multiplicity d. The zeros are

    s=(1-zeta_d^k)/a_+ or (1-zeta_d^k)/a_-, k=0,...,d-1.

The zero at s=0 is simple, and all others have modulus at least 2 sin(pi/d)/|a_+|. We prove that on the closed disk |s|<=R the only preimage of 0 or 1 is this ordinary starting zero for the normalized analytic germs A_j.

Use 157/50<pi<22/7 and the elementary Taylor inequalities 2(1-cos t)<=t^2 and sin t>=t-t^3/6 for t=pi/d. Since rho>1,

    |a_+|^2=(rho-1)^2+2 rho(1-cos(pi/d))
            <=(rho-1)^2+rho(pi/d)^2.

All the following strict radical and modulus bounds reduce to rational inequalities:

| z_* | d | rho < | abs(a_+) < | R |
|---|---:|---:|---:|---:|
| 1331/8 | 101 | 1063/1010 | 621/10100 | 201/200 |
| 125/27 | 5 | 4/3 | 4/5 | 5/4 |

For the radical bound raise the indicated rational upper bound to d and compare with z_*-1. For the modulus bound substitute that upper bound for rho and 22/(7d) for pi/d in the preceding inequality. Both columns satisfy R times the modulus upper bound <=1 and strictly less than 2*[157/(50d)-(22/(7d))^3/6]. Since the modulus bounds themselves are strict, this proves R|a_+|<1 and R|a_+|<2 sin(pi/d) even in the second row where the first rational product equals one. The audit checks these inequalities entirely by integer arithmetic. Both inequalities continue to hold for a slightly larger radius by strictness.

Let A_j(z) be the normalized Taylor series of stage 128, G_j(T)=T^j A_j(T^6). The scalar generalized hypergeometric equation for A_j has no finite singularities other than 0 and 1, and its specified germ is analytic at 0. Its pullback by phi has no singular point in |s|<=R except the center, where the composition is analytic. Ordinary analytic continuation on the punctured disk has trivial monodromy for this germ (the sole generator is a small loop about the center, where the germ is analytic), so the composition is single-valued and holomorphic on the entire disk and a neighborhood. This does not rely on the image of the disk being injective. Consequently A_j(phi_+(1)) and A_j(phi_-(1)), interpreted by their Taylor compositions at s=0, are precisely the two desired branch values.

## 2. Transfer the quadratic relation and retain independent monodromy

Define U_j(s)=A_j(phi_+(s)), V_j(s)=A_j(phi_-(s)) and

    C0(s)=(i/2)(U_0 V_4-V_0 U_4),
    C1(s)=(i/2)(U_1 V_3-V_1 U_3),
    C2(s)=-(U_2-V_2)^2/4.

All three have convergent Taylor series on disks strictly larger than the tabulated radii. At s=1 their values equal T_*^(-4) times Z0,Z1,Z2 of stage 177, because all complementary indices add to four, and the difference with index two is squared. The common nonzero factor therefore cancels in the necessary rational Hodge relation

    r0 C0(1)-4 r1 C1(1)+(3 sqrt(3)/8) C2(1)=0.

If retaining the derivative condition, use the T-derivative of the original expressions, with T*d/dT acting on T^j A_j(T^6) as T^j*(j+6z*d/dz)A_j(z). This is not the derivative with respect to s of the two independently substituted expressions. The value relation alone is sufficient as an exclusion target.

These specific maps retain the geometric independence mechanism of stage 178. The two sets of finite preimages of 1 are distinct since a_+ is nonreal. Further, 1/a_+ is not a zero of phi_-: otherwise a_-/a_+=1-zeta_d^k for some k. The left side has modulus one, while a root of unity zeta with |1-zeta|=1 must be a primitive sixth root (its real part is 1/2). Neither d is divisible by six. The conjugate assertion holds for 1/a_-. This argument concerns the distinguishing local points; the two sets of preimages of zero need not be disjoint.

Work on the finite cover adjoining sixth roots of both phi_+ and phi_- on the base minus their finite zeros, their preimages of 1, and infinity. On this cover multiply U_j and V_j respectively by phi_+^(j/6) and phi_-^(j/6) to recover the two normalized G period vectors. Each individual pullback has connected geometric monodromy SO5 by the earlier connected-group theorem and the finite-index property of a nonconstant algebraic map of curves (remove branch points to get finite covers). Finite base change retains these connected groups. At the distinguishing point s=1/a_+ a small loop has monodromy (g^d,1), where g is conjugate to a conifold reflection of the T-family. Indeed the plus z-map winds d times around 1, the sixth root is locally analytic there, and the other map takes an ordinary nonzero value. The small loop lifts closed to the sixth-root cover, since neither function has a zero or pole there. The reflection has order two and d is odd. It is noncentral, with eigenspace dimensions one and four. The joint connected monodromy therefore cannot have graph Lie algebra, by precisely the Goursat and normalizer argument in stage 178. It contains SO5 times SO5.

At any ordinary basepoint the two normalized G period vectors are nonzero isotropic vectors for the constant anti-diagonal form of stage 136, and their joint orbit is Zariski dense in the product of two isotropic cones. The map back to U_j,V_j at that basepoint multiplies each coordinate by a fixed nonzero algebraic-function value. The three quadratic polynomials C0,C1,C2 are linearly independent on this product orbit even with these separate diagonal scales: evaluate on the two pairs (e0,e4), (e1,e3) to isolate the first and second polynomial, respectively; evaluate on (e0+e2-3e4,e0) to get a nonzero third polynomial (the first two may also be nonzero). These pairs are isotropic in the normalized G coordinates; the diagonal scales do not affect the isolation or the nonvanishing of the third entry. As in stage 178, specialization of a hypothetical functional linear relation at an ordinary basepoint and analytic continuation contradict this dense orbit. Thus the three explicit functions are linearly independent over C(s). The argument is geometric monodromy, not arithmetic independence of their values.

## 3. Stage 180: explicit G-function arithmetic bounds

Write z_*=a/b in lowest terms, so b=8 or 27, and K_d=Q(rho,exp(i*pi/d),i,sqrt(3)). Its degree is at most 4*d*phi(2d), hence at most 40400 and 80 respectively for these prime d (here phi is Euler's totient). This is an upper bound rather than a computation of the exact field degree. The field contains the two branch polynomials and the relation coefficients. Since (b*rho)^d=b^(d-1)*(a-b) is integral, b*rho and b*a_+, b*a_- are algebraic integers. The coefficient of s^k of phi has denominator dividing b^k in the sense of algebraic integers.

For all j=0,...,4 the coefficients h_(j,n) of A_j are positive rational numbers, h_(j,0)=1, and

    h_(j,n)/h_(j,n-1)
      = (j+6(n-1)+1)^5 / prod_(k=0)^4 (j+6n-k).

This follows directly from the Picard-Fuchs recurrence of stage 128. Each denominator factor strictly exceeds the repeated numerator factor, so 0<h_(j,n)<=1. For p not dividing 6 the number of terms divisible by p^r in any one of the arithmetic progressions of length n differs from n/p^r by less than one; the count is floor or ceiling. There are five numerator progressions (counting multiplicity) and five denominator progressions. Thus v_p(h_(j,n)) >= -5 floor(log_p(6n+4)). All factors have magnitude <=6n+4. For p=2,3 the denominator terms are distinct positive integers <=6n+4, so their valuation is bounded by that of (6n+4)!, which is at most 6n+4. Put d_m=lcm(1,...,m). These observations prove that

    D_N=6^(6N+4) d_(6N+4)^5

clears all A_j Taylor coefficients through N. This is a conservative sufficient common denominator, not asserted minimal. It grows at most exponentially by the elementary lcm bound used in earlier stages.

For the rational polynomial psi(w)=1-(1-w)^d, write A_j(psi(w))=sum c_(j,n) w^n. Its coefficient of order n involves only h_(j,k) for k<=n, with integer multipliers, hence D_n clears c_(j,n). The actual U_j,V_j coefficients are c_(j,n) a_+^n or c_(j,n) a_-^n, so b^n D_n clears them in the algebraic-integer sense. For their products at total order n, the powers of b add, and the powers of 6 in the two bounds add to 6n+8, while both lcm factors divide d_(6n+4). Thus one common sufficient clearing factor for every C_j coefficient through N is

    4 b^N 6^(6N+8) d_(6N+4)^10.

For a conjugate-size bound, every embedding of K_d sends rho to a root of the same binomial with modulus rho and sends the roots of unity to roots of unity. Hence |sigma(a_+)|, |sigma(a_-)|<=1+rho<3. On |s|<=1/(12d), the binomial theorem gives |sigma(phi(s))|<=(1+1/(4d))^d-1<=exp(1/4)-1<1/2 (e.g. bound the exponential by its geometric majorant). Then the positive coefficient estimate for A_j gives |sigma(U_j)|, |sigma(V_j)|<=2. The C_j have modulus <=4 on these disks in every embedding, including the square-of-difference case. Cauchy's inequality gives a conjugate coefficient bound 4*(12d)^n. Differential finiteness follows from algebraic pullback of the rational hypergeometric systems and the tensor/product construction. This establishes the G-function conditions constructively, with explicit albeit coarse arithmetic constants; no unknown period constants occur in the Taylor coefficients.

These arithmetic estimates do not certify a sufficiently small independent integer form at s=1. In particular a common denominator bound is not a Padé determinant theorem. The small radius for all conjugates and the field-degree upper bounds illustrate why making the selected complex branch converge does not automatically make a Diophantine inequality effective.

## 4. A nonarchimedean warning for the explicit maps

There is a specific obstruction to evaluating the constituent Taylor series simultaneously at all places. At the prime p=2 for z_*=1331/8 or p=3 for z_*=125/27, normalize the valuation by v_p(p)=1 on the coefficient field. Since v_p(z_*-1)=-3, every extension of the valuation has v_p(rho)=-3/d and v_p(a_+)=v_p(a_-)=-3/d (the other term 1 has valuation zero). For A_0 the numerator factors 6(n-1)+1 are p-units and each denominator block contains 6n. Therefore v_p(h_(0,n))<=-n; the original A_0 Taylor series has p-adic convergence radius at most p^(-1).

In fact the two explicit constituent series U_0 and V_0 do not converge at s=1 at these places. To see it, d is prime to p. The formal inverse of w->psi(w)=1-(1-w)^d is w=1-(1-z)^(1/d), with p-integral coefficients (binomial polynomials of a p-adic integer are p-integral, by continuity from nonnegative integers). On any disk of radius <1 this inverse converges and has absolute value <=|z|. If the rational series A_0(psi(w)) had radius greater than p^(-1), composing with this inverse on a disk of radius strictly between p^(-1) and min(1,that radius) would give an analytic series A_0(z) on a larger disk than its established radius bound, a contradiction. Thus its radius is at most p^(-1). Substituting w=a_+ s or a_- s makes the radius at most p^(-1-3/d)<1. Both Taylor series therefore diverge at the desired endpoint in this nonarchimedean norm. This is a proof about the constituent series, not about all three quadratic combinations: cancellations might change their radii, and other continuation or comparison methods are not excluded. In particular a complex equality cannot be treated as a simultaneous p-adic equality just by using these polynomial compositions.

## 5. Quantitative specialization: applicability audit

We checked the current publisher abstract of David, Hirata-Kohno and Kawashima, Linear independence of values of hypergeometric functions and arithmetic Gevrey series, Acta Arithmetica, DOI 10.4064/aa251128-5-7, published online 2 December 2026; also the primary abstract of their earlier arXiv:2203.00207, which states independence of specified contiguous generalized hypergeometric values at sufficiently small scaled algebraic arguments under parameter hypotheses. These are theorems for particular hypergeometric families, not a general lifting theorem for arbitrary products of differently pulled-back hypergeometric series. The explicit C_j are sums of products of two such compositions, and the required values of the original functions lie beyond the origin disk. No matching contiguous-family theorem with a verified threshold has been obtained.

We also checked the primary abstracts of Fischler and Rivoal, arXiv:1701.09051 and arXiv:1811.08758 (inside and outside the convergence disk). Their lower bounds concern growing families of coefficient-divided auxiliary functions, not the span of the three prescribed values. Even an unbounded dimension of that larger family would not imply independence of this fixed triple. We checked the abstracts, not the full proofs, and do not claim that all available transcendence techniques have been exhausted. Neither cited theorem is invoked in the proof of the explicit maps or arithmetic bounds. Rescaling the variable would rescale its convergence radius and coefficient bounds as well, so it is not an independent small-argument estimate.

The remaining sufficient special-value theorem would assert independence of C0(1), C1(1), C2(1) over Q(sqrt(3)), or just exclude the particular rational relation and derivative of stage 177. No such theorem has been obtained. The explicit pullbacks remove an existence gap from stage 178 and give concrete analytic and arithmetic input for future work, but do not change either invariant rank. No claim of an ordinary rational Hodge vector being absolute, a counterexample, or a proof of the Hodge conjecture.

## 6. Verification

Run node audit/stage180-explicit-pullback.mjs from the repository root. The exact rational audit checks the two certified disk bounds, degrees, selected prime valuations, the coefficient recurrence and denominator divisibility through order 18 for all five A_j and both chosen degrees, and the rational compositions in w. It was executed in the JS tool runtime with PASS. The all-order proofs of convergence, geometric monodromy, arithmetic bounds and nonarchimedean obstruction are the arguments above, not numerical extrapolations. No full historical regression, CI run, independent period reconstruction or referee review. No numerical evaluation of the three special values and no independence certificate at s=1.

Files: this handoff, the exact rational audit and README summary.
