# HODGE — stages 133–134: four-term support exclusion at the physical gamma root

Base: 87b85dfc87a51a3a1957b8531e9a74a4fd3aa938 (stage 132).

Scope: extend the complex sparse-support exclusion from supports of size at most three to the only possible symmetric support of size four, at the actual gamma normalization required by a rational Betti Hodge class. The proof uses the specified rational Fermat-cycle basis and path from stages 36, 128 and 132. It is independent of coefficient height and does not assume absoluteness or arithmetic monodromy. It does NOT prove nonvanishing of every four-term resultant at arbitrary complex roots. In fact we exhibit a sign change showing why such a stronger statement cannot hold for all conjugate-paired complex coefficients. The full-support rationality problem remains open.

## 1. Stage 133: a real determinant polynomial

Use the normalized functions H_j(s)=s^j A_j(z s^6), j=0,...,4, of stage 132, with z=t_*^6 and t_*>0. Continue along its specified upper path from s=0 to 1. Put x_j=H_j(1), y_j=H'_j(1), and C_j=(x_j,y_j) in C^2. The actual Hodge equations in the rational-cycle normalization require

    sum_j b_j q^j C_j = 0,    q=t_*/R,
    R=Gamma(1/3)^6/pi^3.

Indeed the common scalar in the Fermat gamma formula can be divided out, as in stage 128; t_*^j comes from converting the origin solutions in T to those in s. The coefficient vector b is the scaled Fourier transform of the rational cycle vector c, with scales

    (k_0,k_1,k_2,k_3,k_4)=(27/4,-162,1152,-2304,512).

Rationality of c implies b_(4-j)/k_(4-j)=conj(b_j/k_j), and b_2 is rational. Consequently the support is symmetric. The only possible four-element support is {0,1,3,4}; in this case

    b4=(2048/27) conj(b0),    b3=(128/9) conj(b1).

These statements follow directly from the Fourier transform on sixth roots; they are not numerical properties of the Hodge line.

In fact let q be any nonzero complex number, q=r exp(i theta), r>0. Multiply the equation by exp(-2i theta) and set u_j=b_j r^j exp(i(j-2)theta). Then

    u4=alpha conj(u0),    u3=beta conj(u1),
    alpha=(2048/27) r^4, beta=(128/9) r^2.

Put v=beta, so alpha=3 v^2/8. The equation for support {0,1,3,4} is

    u0 C0 + alpha conj(u0) C4 + u1 C1 + v conj(u1) C3 = 0.

Write u0=a+i b and u1=c+i d. In real coordinates (Re first component, Im first component, Re second component, Im second component), its four real columns are

    C0+alpha C4, i(C0-alpha C4), C1+v C3, i(C1-v C3).

The determinant D_z(v) of these columns is a real polynomial of degree at most six. For each of the two test parameters the coefficient of degree six is nonzero by the certificate below. The determinant is obtained by multilinearity from sixteen column choices; no polynomial approximation to its dependence on v is used.

A nonzero paired coefficient vector at a common root requires D_z(v)=0. Conversely if D_z(v)=0 for v>0 then there exists a nonzero real kernel vector (a,b,c,d). Undo the scaling with q=sqrt(9v/128)>0 to obtain complex coefficients b0,b1,b3,b4 with exactly the specified conjugation ratios. Because the two-column minors from stage 132 are nonzero, neither pair can vanish (otherwise the equation would reduce to just two columns with nonzero q). This converse gives coefficients in C with the required real-conjugation symmetry, not necessarily in Q(zeta_6), and does not claim existence of a rational Betti candidate.

## 2. Stage 134: a rigorous bound on the physical radius

We need only a coarse inequality on the actual R, not an approximation or transcendence assertion about it.

    Gamma(1/3)=3 integral_0^infty exp(-u^3) du > 13/5.

The inequality is certified by integrating the odd Taylor polynomial sum_(k=0)^51 (-u^3)^k/k! on [0,2] and discarding the positive tail beyond 2. Taylor's integral remainder for exp(-x) on x>=0 shows that its odd-order Taylor polynomial is a lower bound everywhere. The resulting exact rational lower bound is

    3 sum_(k=0)^51 (-1)^k 2^(3k+1)/(k! (3k+1)),

whose outward enclosure lies in [2.678860,2.678861], and is strictly larger than 13/5. Using the classical bound pi<22/7 gives

    R > R0=(13/5)^6*(7/22)^3.

Thus for the actual q=t_*/R and u=t_*^2, the positive v=(128/9)*u/R^2 obeys

    v < (128/9)*u/R0^2.

The integer cross-multiplication in the certificate checks v<4/5 for u=11/2 and v<1/4 for u=5/3. No floating point input or gamma-library call is used.

The new script is an extension of stage 132's outward-integer Taylor continuation, with the same five normalized solutions, scale 10^70, Taylor order 180, and 80 steps. It reruns the five nonzero coordinates, ten pair minors and two three-term strict imaginary sign tests at each fiber. Its analytic error proof is in stage 132: every step checks a singularity-free disk of radius two and the jet-system majorant M=4, and propagates Cauchy remainder bounds at each step. The new determinant coefficients are computed by exact interval operations on the endpoint values. The code uses all 24 permutation terms in each of the 16 column-choice determinants. The following are outward intervals with endpoints multiplied by 10^6:

| coefficient degree | z=1331/8 | z=125/27 |
|---:|---|---|
| 0 | [273145,273146] | [1018594,1018595] |
| 1 | [-1,1] | [-1,1] |
| 2 | [-393774,-393773] | [-8864358,-8864357] |
| 3 | [122055,122056] | [5843150,5843151] |
| 4 | [-12777,-12776] | [-1225096,-1225095] |
| 5 | [-1,1] | [-1,1] |
| 6 | [359,360] | [137196,137197] |

No exact vanishing of the coefficients at degrees one and five is needed or asserted. Their small certified enclosures suffice. Evaluate by outward interval multiplication on the entire indicated closed range of v, with all powers separately enclosed. The result is

| z | v range | D_z(v) enclosure |
|---|---|---|
| 1331/8 | [0,4/5] | [0.015897,0.335732] |
| 125/27 | [0,1/4] | [0.459786,1.109927] |

These bounds are uniform over those real intervals. In particular D_z(v)>0 at the actual gamma root; the four real columns are independent and every solution in the four-term support is zero. This proves exclusion of the only possible four-term support for an ordinary rational Hodge vector without any coefficient-height restriction. Combining with stage 132 proves that any hypothetical nonzero ordinary rational invariant Hodge vector has ALL five Fourier components nonzero in the specified transported rational basis. This is stronger than finite-height exclusion but is not absence of a full-support rational vector.

## 3. Why the full four-term resultant claim is stronger and not proved

The same certificate gives D_(1331/8)(1) in [-0.010991,-0.010990] and D_(125/27)(1) in [-3.090513,-3.090512]. At v=0 both constant terms are positive. Continuity yields a positive real root of each determinant in (4/5,1) and (1/4,1), respectively. By the converse in section 1 these roots give nonzero four-term conjugate-paired complex coefficients and a common nonzero root of the gamma-free resultant. Their coefficients are not established to be algebraic or rational-cycle Fourier transforms. Thus positivity for every v>0 cannot be used to exclude the entire real coefficient family, and a fortiori our calculation does not prove nonvanishing for all rational coefficient vectors and arbitrary resultant roots. It excludes the physical root and indeed all roots with the smaller certified modulus. The sign-change control tests this distinction.

The five-term case has a real central coefficient b2 in addition to the two conjugate pairs. At the physical root the four columns just proved independent form an invertible real matrix, so any real paired-coefficient solution is uniquely determined by its central coefficient. Equivalently, on normalizing the nonzero central coefficient to one, solving that four-by-four linear system gives a unique point in R^4. Rational Betti descent is equivalent to the two reconstructed complex paired coefficients (with the known rational scales undone) belonging to Q(zeta_6). To see sufficiency, the five-point Fourier transform is invertible, and on the rational vector space the conjugate-paired output consists of two Q(zeta_6) coordinates and one Q coordinate. Both spaces have dimension five over Q; the injective rational Fourier map is therefore an isomorphism onto this space. Necessity is direct. This is another description of the existing unresolved projective rationality problem, not an exclusion of that point. Real paired solutions always exist in full support at these parameters; dimension or real positivity alone cannot decide their rationality.

## Verification and limitations

Run from the repository root:

    node audit/stage134-fourier-four-term.mjs

The same new JavaScript certificate was executed in the tool runtime with PASS for both parameters, including the inherited 34 sparse checks, the determinant coefficient enclosures, the rational lower gamma bound, the physical-radius inequalities, uniform determinant positivity, and the negative values at v=1. The proof uses certified numerical-analytic inequalities, not a search over rational candidates. The original rational-cycle and residue identifications are explicit dependencies and were not reconstructed here. No full historical regression, CI, independent referee review, or actual rationality proof for the full-support point. Both ordinary invariant Hodge ranks remain 0 or 1. No general Hodge conjecture proof or counterexample is claimed.

Next: do not seek to exclude the real full-support line (it necessarily exists) or continue checking more finite-height cases as if that establishes irrationality. The remaining substantive target is a pointwise irrationality or comparison theorem for at least one of the normalized paired Fourier coordinates. Without such a theorem the two rank questions stay open.

Files: this handoff, the exact interval certificate and README summary.
