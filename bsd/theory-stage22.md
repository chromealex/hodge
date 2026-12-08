# BSD theory stage 22 — rank-independent quadratic interpolation at three equal-period critical weights

## Status

Stage 21 was independently replayed on the user's Mac, with exact agreement. Here we leave the solved rank-two control and prepare a finite independent arithmetic test for genuinely unresolved curves. The new result is a three-critical-value reduction of the two-variable quadratic initial-form problem, including a proof of the required lower-order vanishing which does not assume finite Sha or Mordell–Weil rank two. We also independently compute actual cyclotomic jets for 12 rank-one-lower-bound curves outside the already solved 440-curve cohort (using the stage47 snapshot); nine have a nonzero quadratic coefficient modulo 5. We have NOT yet computed the three normalized two-variable critical values for any of these nine curves. No new rational point, global Kummer comparison, or rank equality follows from the present stage.

## 1. Sources and conventions checked

- Bannai–Kobayashi, Algebraic theta functions and the p-adic interpolation of Eisenstein-Kronecker numbers, Duke Math. J. 153 (2010), 229–295, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163 . Theorem 3.11 on preprint p.44 (strict critical range k>l>=0), its unramified-character proof and Corollary 3.12 on p.46, and Proposition 3.13 on p.47 were visually inspected. These give the interpolation, Euler factors, common p-adic period, and cyclotomic comparison. We use this paper's normalization, not merely an unnormalized Hecke L-value.
- Agboola–Howard, Ann. Inst. Fourier 56 (2006), 1001–1048, https://doi.org/10.5802/aif.2206 . pp.1002 and 1029 visually inspected. Theorem 2.1.1 uses Katz interpolation with the same critical range, and Proposition 2.4.9 states the no-nonzero-pseudo-null-submodule result for the ordinary CM Selmer dual. The conjugate constituent has the analogous property. The introduction states the equality of the ordinary characteristic ideal and the central-twisted Katz branch after extension to the unramified coefficient ring. Relabel the prime if needed so that the chosen CM embedding and the ordinary constituent agree; use their convention in Remark 1.1.8 for inversion. Inversion or swapping the two split local coordinates is an invertible integral change of the leading form, not a way of fixing an arbitrary weight-dependent normalization.
- Burungale–Tian, rank-one p-converse for CM elliptic curves at good ordinary p>3, Invent. Math. 220 (2020), 621–645, DOI 10.1007/s00222-019-00929-7; rank-zero converse, Ann. Math. 203 (2026), 1–13, https://annals.math.princeton.edu/2026/203-1/p01 . The ordinary rank-one implication is also stated in Burungale–Skinner, Appendix A, Theorem A.3, https://people.math.harvard.edu/~alpoge/papers/integers%20expressible%20as%20the%20sum%20of%20two%20rational%20cubes.pdf . The prior stage23 argument uses these together with ordinary cyclotomic control and Rubin's main conjecture. The present computation uses only the saved rank bounds and base symbols as arithmetic inputs. No proof of these external theorems is claimed.

## 2. Lower-order vanishing without assuming the desired rank

Let R=Z_p[[X,Y]], M the dual of an ordinary CM constituent over the two-variable extension, and F a characteristic generator. Assume the base rational p-primary Selmer corank is at least two. This is a Selmer statement, not an assertion about rank or Sha.

The CM components of the base Selmer group over K=Q(i) are interchanged by conjugation; restriction from Q and invariants under the order-two group identify either component, as a group, with the full rational-base Selmer group. Restriction to K_infty is injective by the global absence of p-torsion (stage19, or AH Lemma 1.1.2 and inflation-restriction). It preserves Selmer conditions. Thus M/(X,Y)M tensor Q_p has dimension at least two. Only this injection is required, not exact control over K_infty at all places.

Localize at P=(X,Y). The ring R_P is a two-dimensional regular local ring with residue field Q_p. Because M is torsion and has no nonzero pseudo-null submodule, all its associated primes have height one: an element with a height-at-least-two annihilator prime would generate a nonzero pseudo-null submodule. Hence M_P has depth at least one, since its maximal ideal is not associated. By Auslander–Buchsbaum it has projective dimension at most one. A minimal presentation is therefore a square matrix of size r, where r=dim_Q_p M_P/PM_P>=2: the equality of the two free ranks follows by tensoring with the fraction field, and all matrix entries lie in PR_P by minimality. The determinant generates the characteristic ideal locally, as seen by further localization at each height-one prime of this regular local UFD. It lies in P^r R_P.

The ideal P^2 contracts to (X,Y)^2 in R, since its quotient is the free Z_p-module with basis 1,X,Y and any denominator outside P has a nonzero constant term acting injectively on this quotient. It follows that F has zero constant and linear terms EXACTLY, not just modulo p. A unit multiple over the unramified coefficient ring has the same property. This deduction uses neither Mordell–Weil rank two nor finite Sha. The stage20 height theorem was unnecessary for this vanishing.

When the cyclotomic quadratic coefficient is a unit (stage21's control and period-unit normalization, now applied to good split nonanomalous curves), it follows that the augmentation order is exactly two and its primitive mod-p initial degree is two. Alternatively, the three-value test below can establish that the degree-two part has a unit coefficient without any appeal to a one-variable jet. A failure to find a unit is inconclusive.

## 3. Three critical values with one common period

For K=Q(i), choose the two local principal-unit generators (1+p,1) and (1,1+p) via the ray class description (class number one, Gaussian units of order four). Use X,Y for their augmentation coordinates in THIS section, not the cyclotomic and anticyclotomic axes of stage20. Put s=p-1, and form the three Hecke characters with infinity types (k,-l):

    (k,l) = (1+4s,0), (1+3s,s), (1+2s,2s).

They all satisfy k>l>=0 and have k+l=1+4s. In the central branch write the characters on ideals prime to fp as psi times the powers (k-1,-l) of the two algebraic local coordinates. Equivalently, on Gaussian principal ideals write phi((a))=epsilon(a)*a^k*bar(a)^(-l) when psi((a))=epsilon(a)*a. Since the powers differ from the central character by multiples of p-1 (also of 4 for split p), the finite tame branch is unchanged and the unit ambiguity cancels. The ratios extend as characters of the two pro-p local unit factors; the finite conductor divides f. In the corresponding local reciprocity convention their augmentation evaluation points are

    X=(1+p)^(k-1)-1, Y=(1+p)^(-l)-1.

If the inverse reciprocity convention is used, apply it consistently to all three points and to the main conjecture; their tangent coordinates merely change sign.

Define V_j to be the *full* normalized algebraic interpolation value L_p(phi_j)/Omega_p^(k_j+l_j) of BK Theorem 3.11, with the two prescribed Euler factors, factorial and period at the same embedding. For unramified p-character its Gauss factor is 1. Since all three weights have the same sum, V_j are exactly evaluations of ONE series G=Omega_p^(-1-4s) L_p(psi * varying character), where Omega_p is a unit. Thus no numerical approximation to Omega_p is needed to recover the projective quadratic form. The common scalar must be a unit; do not replace these values by three independently scaled L-values. Matching the normalization of a future arithmetic evaluator to this Katz branch remains a required check.

By section 2, G starts in degree two. Write its quadratic form A X^2+B XY+C Y^2. The point coordinates lie in p Z_p, so modulo p^3 all higher terms vanish. Divide each V_j by p^2 and reduce modulo p; the results are evaluations of the quadratic form at (X/p,Y/p) modulo p. These three tangent directions are (-4,0),(-3,1),(-2,2), independently of the prime. They are distinct in projective space for every p>=5. The 3x3 matrix of evaluations has rows (16,0,0),(9,-3,1),(4,-4,4) and determinant -128; in particular only powers of 2 occur. Thus the linear system is invertible at every allowed odd prime.

At p=5 the weights are (17,0),(13,4),(9,8). The normalized residues X,Y modulo 125 are (80,0),(85,105),(115,110); the tangent directions are (1,0),(2,1),(3,2) modulo 5. With r_j=V_j/25 mod 5 the equations are

    A=r_0,
    4A+2B+C=r_1,
    4A+B+4C=r_2.

A nonzero anisotropic solution certifies the initial-form condition of stage19 for the genuine ordinary characteristic series up to a common unit. If coefficients are first supplied over an unramified extension, normalize by one nonzero coefficient and verify the ratios descend to F_p before the F_p projective test; the arithmetic main conjecture explains why this should hold in the matched branch. The current integer-residue checker accepts only F_p inputs. Any projective root or zero form is inconclusive, and not a proof of a homogeneous flat.

When anisotropy holds, AH Proposition 2.4.9 makes the characteristic generator an actual annihilator as in stage21. Since p-1>2, the valuation proof eliminates all nontrivial finite-order zeros, and the same no-rank-growth/injective-capitulation argument applies without assuming finite Sha. This would advance the ray-field descent step but still would not supply global Kummer approximants.

## 4. Explicit algebraic target and precision accounting

For the common period convention Gamma=f*Omega in BK, let A_Gamma=area(Gamma)/pi. For the unramified characters above put S_j=(2*pi/sqrt(|d_K|))^l L_f(phi_j^(-1),0)/Omega^(k+l). In the Gaussian class-number-one case the Hecke series can be decomposed into all unit residue classes a modulo f and lattice translates (each ideal has four generator choices). With the BK Eisenstein–Kronecker convention e^*_{l,k}(z,0)=sum over gamma of conjugate(z+gamma)^l/(z+gamma)^k, interpreted by analytic continuation when necessary, this gives

    S_j = N(f)^l/4 * sum_(a mod f)^* epsilon(a)^(-1)
                             e^*_(l,k)(a*Omega,0;Gamma)/A_Gamma^l.

Indeed the rescaling by Omega converts the Hecke sum to the lattice sum, and 2*pi/sqrt(|d_K|)=pi for K=Q(i). The area identity A_Gamma=N(f)*|Omega|^2/pi gives the displayed factor. This is an exact algebraic target using the normalized Eisenstein–Kronecker numbers. For the third weight k-l=1 the original series is not absolutely convergent; one must use analytic continuation / the normalized theta expansion, not a truncated lattice sum.

The full interpolation value in section 3 is S_j times

    (-1)^(k+l-1) (k-1)! (1-phi(p)/p) (1-phi^(-1)(pbar)),

where p and pbar are the two primes, and the embedding is the one for which v_p(psi(p))=1. The factor involving pbar removes the Euler factor omitted by BK Theorem 3.11. This assumes the true conductor divides f and L_f removes all factors at f, as above. The two displayed factors are p-units here: k>1, and l>0 except at the first weight, where nonanomalous reduction gives the second factor a nonzero residual value. At p=5 the factorial valuations at the three weights are 3,2,1. Consequently a separately computed S_j need not be integral; do not reduce it modulo 125 before accounting for its denominators. If the total multiplier has valuation h, absolute precision p^(3-h) for S_j suffices to obtain V_j modulo p^3, provided the multiplier and the negative-valuation parts are also evaluated to sufficient precision. This is a precision requirement, not an assertion that the denominators are already certified.

The unresolved computational work is to evaluate these exact torsion-point Eisenstein–Kronecker sums, including the conductor and all local factors, and prove their absolute p-adic precision. The saved global finite residue moments from stages07–08 are not these numbers. No numerical approximation, height formula requiring rank two, or assumed value for a missing coefficient was substituted.

## 5. Actual arithmetic target selection and controls

Stage47 already records that the old 440-curve cohort has all ranks matched; it would be misleading to treat its historical rank-one cases as unresolved now. Use the stage47 global snapshot instead. Of its rows with rank lower bound one, upper bound two, and n prime to 5, select the twelve smallest n. Reuse the saved primitive 48 Manin weights, independently implement the exact quadratic twist and ordinary modular-symbol cylinder sums at depth two, count E_n(F_5), check the total mass identity and replay E_34 as a regression. The center is exactly zero in all twelve cases; nine have nonzero quadratic residue mod 5:

    n       coefficient
    10011   2
    10329   4
    10491   3
    10562   4
    10619   4
    10649   4
    11211   4
    11234   4
    11297   1

The other three (10434,10699,11523) need higher precision or a different prime. Zero mod 5 is not a vanishing-order proof. The nine are selected because stage23's theorem-based method applies at good ordinary p=5: the stored central-vanishing even-sign family, nonzero quadratic coefficient, rank bound and rank-one converse force Selmer corank two, regardless of whether a second rational point has been found. The base corank lower bound suffices for section 2. These rows have no saved analytic second-derivative certificate in stage47; no complex analytic rank-two claim is made. The checker reads the stage47 certificates; it does not independently replay the original Monsky point certificates or establish the analytic sign afresh.

For the three-point interpolation itself, exact synthetic controls exhaust every quadratic form at p=5,13,17, and a deterministic subset at p=29,37. Tests include a common unit and higher-degree terms and check recovery of all three coefficients, not only anisotropy. Total 7921 quadratic forms passed; one invalid non-divisible input is rejected. This is an executed algebraic regression, not a computation of actual Katz values.

Replay:

    node bsd/theory-stage22-check.mjs

The calculation was executed in isolated JavaScript and the artifacts were uploaded. Standalone Mac replay is pending. The next task is the actual algebraic EK evaluation, beginning with n=10011 and the three weights at p=5. The central unresolved global-point origin of the generalized Kato class is unchanged. No general BSD proof, novelty/priority claim, or numerical completion percentage is asserted.
