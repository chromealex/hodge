# BSD — canonical cyclotomic quotients, trivial primary Sha and the cross-prime unit obstruction

Continuation of theory-rank-two-determinant-square-descent.md at dab3bc2b. This note completes a missing normalization of the earlier modular-symbol certificates. It proves triviality of the specified primary Sha groups for two actual curves, obtains residues of the canonically normalized quotients, and separates the information supplied by all characteristic ideals from the missing rational determinant comparison. No general rank-two converse is claimed.

## 1. Canonical modular-symbol normalization

Write E_D:y^2=x^3-D^2*x, D positive even squarefree. The earlier exact symbol algorithm at 4abd508e and its independent replay at 46399f18 used the level-32 plus symbol B_1 with B_1(0)=1, and B_D(r)=sum_{u mod 4D} chi_D(u) B_1(r+u/(4D)). Here chi_D is the primitive even quadratic character of fundamental discriminant 4D. The real part of the Fourier-integral modular symbol for E_1 at r=0 is L(E_1,1). The ordinary Neron-normalized plus symbol at r is that real part divided by the full real Neron period Omega_1. This is the convention in Calonge Fabregat, arXiv:2611.09192v1, section 3.1, equations (3.1), and the Mazur–Swinnerton-Dyer measure used in the previous notes.

The exact normalized central value for E_1:y^2=x^3-x is 1/8. Source: LMFDB 32.a3 (Cremona 32a2), https://www.lmfdb.org/EllipticCurve/Q/32/a/3, BSD invariants, which records rank zero, analytic Sha order 1 (exact), real period about 5.24411510858, Tamagawa product 2 and torsion order 4. Using the exact analytic order and the formula defining it gives L(E_1,1)/Omega_1=2/16=1/8; it is not an inference from rounding the displayed decimal values or an assumption of BSD in rank two. This base value is an external exact database input; it is not independently recomputed by the new script.

By the Fourier twisting identity and the positive real quadratic Gauss sum tau(chi_D)=sqrt(4D)=2 sqrt(D), one has
    B_D(r)=tau(chi_D) * Re(integral for f_D at r)/L(E_1,1).
Indeed each translated Fourier term has character sum tau(chi_D)*chi_D(n), and the real plus projection is compatible with the even character. No conductor coprimality assumption with level 32 is necessary for this identity. The curves are given by globally minimal models (as checked in earlier notes): at odd bad primes the discriminant valuation is 6, at 2 for even D it is 12 and a reduction by 12 would imply good reduction, contrary to the conductor. The positive real isomorphism scales the differential by 1/sqrt(D), so Omega_D=Omega_1/sqrt(D), using full real periods in both cases. It follows that
    B_D(r) = (2 sqrt(D) * Omega_D / L(E_1,1)) * [r]^+_D
           = 16 * [r]^+_D.
In particular the ordinary measure and its power series computed from B_D are exactly 16 times the usual Neron-normalized measure and power series, since the ordinary unit-root regularization and Teichmueller projection are linear. This resolves the nonzero scalar ambiguity left explicitly open in 4abd508e and 46399f18. A simultaneous sign convention change in symbol orientation cancels because B_1(0)=1; the interpolation at the central value fixes the plus normalization for nonzero central values and the Fourier twist fixes it for the rank-two twists.

At odd p the factor 16 is a unit. The canonical quadratic coefficients for the earlier exact raw moments are therefore:
    E_34 at p=5: c2=3/16=3 mod5;
    E_210 at p=13: c2=8/16=7 mod13.
The earlier raw residues modulo p^2 are 8 and 60 respectively, so the corresponding canonical residues are 13 mod25 and 46 mod169 (multiplication by 16 gives 8 and 60 modulo the indicated modulus). The new test uses the modulo-p raw values from the previous executed modular-symbol replay; it does not rerun that algorithm.

## 2. Exact regulator certificates and saturation

The new script rank-two-canonical-quotient-check.mjs independently computes the rational height residues on the two known bases. It uses exact BigInt rational arithmetic, the sigma-function height at first precision and the actual reduced square denominator of x. The height formula is the Mazur–Stein–Tate normalization
    h(P) = log_p(sigma(t(MP))/d(MP))/(p*M^2)
with t=-x/y, d the positive square root of the reduced denominator of x, and M prime to p. The integral odd sigma function has sigma(t)/t in 1+p^2 Z_p at a formal point. Thus the residue is the Fermat quotient of the unit part of t/d, divided by (p-1)*M^2. The script checks the curve equation, exact point multiplication, all bad-place nonsingularity conditions (including the identity at infinity), and positive formal valuation at p. It independently counts E(F_p). See the earlier source audit at c88a904a and Mazur–Stein–Tate, Computation of p-adic heights and log convergence, Documenta Math. Extra Volume Coates (2006), 577–614.

For E_34 use the two triangle parameters (9,8),(25,9), M=8 and p=5. For E_210 use (5,2),(6,1), M=20 and p=13. The triangle formula and both algebraic ranks were certified earlier. The resulting matrices of the polarized height with diagonal h(P) and polarization (h(P+Q)-h(P)-h(Q))/2 are
    E_34: H0=[[2,4],[4,4]] mod5, determinant 2;
    E_210: H0=[[5,2],[2,2]] mod13, determinant 6.
The E_210 computation is new for this specific p and basis; it is not the earlier height calculation on the 51-digit specialization.

For each curve the normalized height is integral on the entire free Mordell–Weil lattice: #E(F_p) is prime to p (8 or 20), and all bad reductions are potentially good additive with component orders at most 4, so a prime-to-p multiplier sends any point into the formal group and good components. Then the normalized logarithm of t/d is integral. A unit determinant on the two known points forces their index in the full free lattice to be prime to p, by the index-squared rule. Thus the displayed determinants compute the regulator residue of the full p-adic lattice, not just of an unknown nonsaturated subgroup.

For the exact normalization of equation (3.1) of Calonge Fabregat, section 2.8 of Mazur–Stein–Tate and the source's section 2.1/2.5 height conventions give H=-2p H0 on the rational points (the sign has no effect on a rank-two determinant). In T=gamma^(s-1)-1, gamma=1+p, Reg_gamma=det(H)/log_p(1+p)^2. Since log_p(1+p)/p=1 mod p, Reg_gamma=4 det(H0) mod p. The unit root alpha reduces to a_p modulo p; it is not 1 because both primes are nonanomalous. The new exact replay gives:
    E_34,p=5: Reg_gamma=3, (1-alpha^-1)^2=1, c2=3, q_p=1 (mod5);
    E_210,p=13: Reg_gamma=11, (1-alpha^-1)^2=1, c2=7, q_p=3 (mod13).
All computations executed successfully in a JavaScript isolate. These are residues of the actual normalized p-adic quotients; no exact rational equality or real coefficient is asserted.

## 3. Primary Sha vanishing

The integral ordinary CM main conjecture of Rubin gives equality of the characteristic ideal of the ordinary cyclotomic Selmer dual with the canonically normalized L_p. The Schneider–Perrin-Riou leading-term theorem gives, at exact rank order and nondegenerate height, the valuation of its leading term as the sum of the valuation of the normalized regulator and the usual Euler, Tamagawa, torsion and primary Sha factors. See Calonge Fabregat arXiv:2611.09192v1 section 3.1, actual text including equation (3.1) and the paragraph following it, which states the CM-specific conclusion v_p(q_p)=v_p(#Sha[p^infinity]); and Stein–Wuthrich, Algorithms for the arithmetic of elliptic curves using Iwasawa theory, Math. Comp. 82 (2013), Theorem 6.1 p.1776, https://wstein.org/papers/mcom2649-iwasawa-alg.pdf (PDF index 19 visually checked). The latter article's non-CM computational hypotheses are NOT used for the CM main conjecture; the leading-term theorem is the cited general ordinary result, and the CM application is explicitly stated in section 3.1 of the former source.

Both primary Sha groups were already proved finite by the earlier order-two certificate and ordinary theory. The Tamagawa numbers and rational torsion orders are prime to the chosen p (potentially good additive components, full rational 2-torsion and torsion order four). Thus the displayed q_p are units and
    Sha(E_34/Q)[5^infinity]=0,
    Sha(E_210/Q)[13^infinity]=0.
Together with the earlier exact 2-descent results, both curves also have trivial 2-primary Sha. This does not claim that their other primary groups vanish or that the full Sha is finite. We do not infer vanishing in all finite cyclotomic layers merely from vanishing at the base: the earlier theorem only proves finiteness there.

## 4. What information can descend across primes?

Fix a rank-two CM curve E, and let S consist of the split ordinary primes at which the p-adic order is two and the regulator is nonzero. Put C=prod_l c_l(E), t=#E(Q)_tors, and q_p as in (3.1). For each p in S the ideal equality and leading-term theorem determine v_p(q_p)=v_p(C/t^2)+v_p(#Sha(E/Q)[p^infinity]). This says nothing about the exact p-adic unit part. If a positive rational scalar q common to all these local realizations exists, then these equalities restrict its valuations. Even the existence of a single rational q with these prescribed valuations at every prime in S is not automatic: a rational number has only finitely many nonzero prime valuations, whereas finite primary groups separately do not imply finite full Sha. If the full Sha is finite, A_E=(C/t^2)*#Sha is a rational candidate with the same valuations, but the ratio q_p/A_E is only known to be a p-adic unit. This is precisely the gap noted in the introduction to the source.

Even assuming the squareclass assertion of the earlier derived-class formula at every split ordinary prime, the local data (valuation and squareclass) cannot establish equality of the actual coefficients. For any p, all values A_E*u_p^2 with u_p a p-adic unit have the same valuation and squareclass as A_E. These vary over an uncountable set. This statement concerns the logical information in the ideals and squareclasses; it is not an assertion that arbitrary such values are realized by actual elliptic L-functions.

There is also a global ambiguity even if a common positive rational q is separately assumed: multiplying q by ell^2 for an inert rational prime ell outside S leaves every valuation and squareclass in S unchanged. For example ell=3 if S consists only of split primes of Q(i). It changes the rational determinant and its real realization. More generally the ratio of two positive rational candidates with matching valuations at every p in S is supported outside S, and the squareclass tests only constrain its class modulo rational squares. This complements the density criterion of dab3bc2b: that criterion detects a rational squareclass conditional on rationality, not a unique positive rational number. If ALL prime valuations were known and positivity established, uniqueness of a rational number would follow from prime factorization. But even then one would still need to identify the actual p-adic coefficients, not merely their valuations, and independently compare with the complex second derivative. Neither full Sha finiteness nor the exact q_p=A_E for rank two is proved by this observation.

## 5. Handoff

- Resolved the exact factor-16 modular-symbol period normalization using the level-32 exact central quotient and quadratic Gauss sum. The exact base quotient is an external database input; no new rank-zero computation.
- Executed independent rational BigInt height checks for E_34 and E_210; certified full p-adic lattice saturation at 5 and 13 respectively, canonical q_p residues, and trivial primary Sha at the specified primes by the established ordinary CM theorem and leading-term formula.
- Proved the explicit local and rational ambiguity of determinant descent from ideal and squareclass data alone. This is a restriction on such a proof strategy, not an obstruction to a future actual cross-realization theorem.
- No full repository suite, external CAS cross-check, actual full Sha order or exact p-adic quotient beyond the computed residues. No proof of q_p=q_infty, rationality of the determinant, general rank-two converse or BSD.
- Next: a genuine common realization of a determinant class with its complex central Taylor coefficient is still required. More independent primary calculations can certify arithmetic invariants but cannot substitute for that theorem. No novelty or priority claim.
