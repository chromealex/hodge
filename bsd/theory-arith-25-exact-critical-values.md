# BSD-ARITH-25 — exact evaluation of three critical Hecke residues at p=271

Base 2ff6bdaddf26a0dbc81da82a2b3556b21830c44c. This stage evaluates the actual normalized critical values of ARITH-21–24, not just raw torsion moments. We use algebraic Taylor coefficients and exact arithmetic, bypassing explicit computation of the Teichmuller average and Coleman functional. The source's deep arithmetic implication remains an inherited input. The test prime is within the source's claimed range, not a new prime beyond that range.

## 1. Verified source and normalization

Manvir Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, 9 December 2026, DOI 10.5281/zenodo.24993588, author PDF https://manvirjaswal.github.io/papers/congruent-rank-two/jaswal-rank-two-congruent.pdf . The actual 114-page PDF was opened; visually inspected zero-based pages 8,35–40,46. Equation (6.1) defines u, (6.4) defines R_j(Q), the proof of Lemma 6.2(i) supplies the expansion via zeta derivatives, and printed p.47 (proof of Proposition 6.4) gives the weighted sum S_j=4f V_j for D>0. Lemma 6.3(ii) gives ell_j(Z_Q)=R_j(Q), hence the calculation evaluates the desired functional on its actual input. We need not explicitly compute e_Delta or the regularizing exponential. Theorem 1.2 and Lemma 6.6 give the arithmetic implication from valuation 2; no independent proof of these deep inputs is asserted. The source labels the inert numerical range calculation as lacking a proved error bound (printed p.3); our calculation for p=271 uses exact residues instead. Source declaration https://hexagonmath.org/2612.00903v1 labels the work primarily AI-generated without human understanding of its parts; independent mathematical review is therefore particularly important.

E=E34:y^2=x^3-Dx, D=1156, f=136, p=271. For j=1,2,3 the normalized V_j is as in (6.2), with u as in (6.1). Fix Q0 a generator of the free rank-one (Z[i]/f)-module E[f]. With Q_c=[c]Q0 and chi(c)=conjugate(psi^0(c)), set S_j=sum_c chi(c) R_j(Q_c) over units c. If Q0 is replaced by [b]Q0 for a unit b of Z[i]/f, reindexing multiplies every S_j by chi(b)^(-1), a fourth root of unity independent of j. We compute V_j up to this common normalization; valuations are unaffected. No identification of our generator with the real-period generator is claimed.

## 2. Direct exact coefficient algorithm

Use the formal differential ring Q[x,y,e]/(y^2-x^3+Dx), derivation delta(x)=2y, delta(y)=3x^2-D, delta(e)=-x. At a prime-to-p torsion point Q let e=E_1^*(Q) initially. Under holomorphic Taylor shift z, e(z)=zeta(z_Q+z)-pi*conjugate(z_Q)/area-normalization, so its derivative is -x(z). In particular this is a formal variable with the specified derivation, NOT an assertion that the real-analytic E_1^*(Q) is a rational function on the whole elliptic curve.

Define P_k by P_0=1, P_(k+1)=delta P_k+e P_k. The formal expansion of the sigma ratio in Lemma 6.2(i) gives P_k/k! as the coefficient of z2^k in the exponential factor (differentiate the exponential successively in the second variable). For k=2,3,4,

    P_2=e^2-x,
    P_3=e^3-3ex-2y,
    P_4=e^4-6e^2x-8ey-3x^2+2D.

The factor z2/sigma(z2) equals 1+O(z2^4); at k=4 its extra term is a constant independent of z1, annihilated by any positive z1 derivative. Therefore for j=1,2,3 exactly

    R_j(Q)= j! (p/u)^j / ((pj)! (j+1)!) *
             (delta^(pj) P_(j+1))(x(Q),y(Q),E_1^*(Q)).

The formula follows directly from (6.4); this avoids computing the high-index regularized two-variable coefficients or summing their divided terms. For all p>=7 and j=1,2,3, v_p((pj)!)=j. Thus the prefactor is a p-adic unit after cancellation, and the computation of the integral polynomials delta^(pj)P_(j+1) modulo p^m and evaluation in integral torsion coordinates suffices at the SAME precision p^m. No precision is lost by division by a nonunit in the implementation. All factorials are exact integers and their p-powers are removed before inverting.

## 3. Algebraic E_1^*(Q) at torsion points

For a point Q of exact order f=136, use the Weierstrass zeta addition law, which also holds for E_1^* since the subtracted real-linear function is additive. If s(P,Q) is the chord slope, or tangent slope when P=Q, then

    E_1^*((k+1)Q) = E_1^*(kQ)+E_1^*(Q)+s(kQ,Q).

Since (f-1)Q=-Q, oddness gives

    E_1^*(Q) = -(1/f) sum_(k=1)^(f-2) s(kQ,Q).

At every primitive point, all terms are regular and have unit denominators: k=1 uses tangent with nonzero reduced y; for 2<=k<=f-2 the reduced kQ is neither Q nor -Q, because prime-to-p torsion specializes injectively. Thus we compute E_1^*(Q) in the finite unramified coefficient ring by ordinary exact arithmetic. This formula uses no complex periods or numerical recognition.

At p=271, Frobenius over F_(p^2) is [-271] by CM, and -271=1 mod 136. The entire f-torsion is rational over the quadratic unramified extension. Starting from the verified finite-field generator ((220,92),(109,81)) in pair notation a+bi, lift x,y via the curve equation and the equation y([68]Q)=0. Its derivative in x is 68(3x([68]Q)^2-D)/(2y(Q)), a unit because [68]Q reduces to nonzero 2-torsion and Q has nonzero y. Hensel's lemma gives the unique f-torsion lift. The script explicitly checks this equation, [136]Q=O, and that the full 136-by-136 CM grid has 18496 distinct reductions. All 8192 primitive points are accounted for. Gaussian unit orbits have size four; under [i], R_j transforms by -i, since its total holomorphic weight is (p+1)j+1 and 4 divides p+1. The weight chi transforms by i, so we can evaluate one representative and multiply by four. The finite character is computed with the primary multiplier and Jacobi symbol (34/Norm c) of (2.1).

## 4. Executed exact results

The script bsd/arith-critical-value-check.py was executed locally at precision 4, then replayed by replacing precision=4 with precision=5. Both finished successfully. The precision-five output reduces to the precision-four output for all three V_j. Pair notation means a+bi in Z[i]/p^m; a common fourth root of unity remains as noted above.

    modulus=5393580481 = 271^4
    lifted Q=((4515200867,3192899599),(2801050418,333679129))
    weighted central sum S_0=(0,0)
    raw moment M_1 modulo p=(0,97) (agrees with ARITH-24)
    S_1=(0,2176056830)
    S_2=(0,3449964416)
    S_3=(0,1333908883)
    V_1=(0,2879254405)
    V_2=(0,3496305687)
    V_3=(0,3304037149)
    exact valuations=(2,2,2)

At precision 5, modulus=1461660310351:

    V_1=(0,612353848758)
    V_2=(0,710055348698)
    V_3=(0,968754943248)

The same-unit normalized residues V_j/(i*p^2) mod p^2 are 39205,47607,44989, respectively. Using the ARITH-22 interpolation (conditional on its analytic coefficient-tail bound), we obtain b_2/(i*p^2)=48148 mod p^2, b_3/(i*p^3)=238 mod p, and b_4=0 mod p^4. In particular b_2 has valuation 2, as does each V_j. The unit ambiguity does not affect any of these valuation statements. S_0=0 at both precisions, and the first moment agrees with the prior calculation, useful checks on the weighting and torsion data. No floating-point error, no guessed algebraic denominators.

## 5. Arithmetic conclusion and limitations

Theorem 1.2 of the cited preprint, if correct, gives Sha(E34/Q)[271]=0 from v_271(V_1)=2, hence the whole 271-primary group is zero without a prior assumption of its finiteness. This is a genuine computed critical-value witness for the source's criterion. It independently certifies that valuation calculation at a prime in the published claimed finite range, NOT the deep theorem itself, not a new primary beyond the range, and not an all-prime result.

The algorithm is exact and uses the fixed torsion scheme with a simple polynomial derivation, but the derivative order pj grows with p. It does not show that the coefficient is a fixed nonzero integer modulo all sufficiently large p. No new uniform nonvanishing estimate. Do not infer this from three nonzero values at a single prime. Future work: seek structural identities for the weighted derivative evaluation, especially its normalized p^2 digit, rather than enlarging the finite census without a uniform mechanism.

## 6. Reproduction, novelty and handoff

Run python3 bsd/arith-critical-value-check.py; standard Python library only. To reproduce the consistency check, replace precision=4 with precision=5 in a temporary copy and compare the residues modulo 271^4. Both runs executed in the local container. No repository-wide test suite. This is a specialized independent exact computation and explicit direct polynomial evaluation formula derived from the source's expansion, not a claim of a new general critical-value theorem. Priority unverified and no comprehensive novelty audit or expert review. No global proof of Sha finiteness or BSD.
