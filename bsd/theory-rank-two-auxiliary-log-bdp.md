# BSD — primitive base lattice, nonzero derived logarithm and the integral BDP main conjecture for E_34

Continuation of theory-rank-two-auxiliary-mixed-height.md at 15c9e70a. We independently replay the rational cyclotomic height and logarithm, prove 5-saturation of the known base points, and check the extra logarithmic hypothesis of Theorem 7.4 of Calonge Fabregat (November 2026). This permits the use of the stated integral anticyclotomic main-conjecture theorem for this concrete triple. It does NOT prove the general rank-two converse or the archimedean comparison, and the source is a preprint whose full proof has not been independently audited.

## 1. Exact independent base replay

Keep E:y^2=x^3-1156*x, F=Q(sqrt(-111)), p=5 and the earlier points P=(306/8,6936/64), Q=(850/9,69360/81). Algebraic rank two, complex rank two, ordinary p-adic order two, the auxiliary rank-one twist and the splitting/class-number conditions were already certified in earlier stages. The mixed vector (in our anticyclotomic normalization, pairing P,Q against the known minus point S) is v=(0,4) mod 5 from the executed quadratic-field calculation at 15c9e70a. It is an input to the new replay, not recomputed by this new script.

Use Mazur–Stein–Tate, Computation of p-adic heights and log convergence, Documenta Math. Extra Volume Coates (2006), 577–614, section 2.8 and Algorithm 3.4, DOI 10.4171/dms/4/17, https://www.wstein.org/papers/pheight/ . The section 2.8 and Algorithm 3.4 text excerpts were checked via web search. The normalized rational quadratic height for a point R with good connected reduction and formal at 5 is log_5(sigma(t)/d)/5, where d is the positive square root of the reduced denominator of x(R), t=-x(R)/y(R), and sigma is the integral ordinary sigma function. The short model is minimal as justified in the previous note. For t in 5 Z_5, sigma(t)/t in 1+25 Z_5 gives the same height residue modulo 5 if sigma is replaced by t. We use the polarization with factor 1/2, and the sign convention of that formula.

The new script rank-two-auxiliary-log-check.mjs uses only rational BigInt arithmetic (no quadratic-field ideal operations). It independently checks the curve equation, exact tripled doublings, the actual nonsingular or formal reduction at both bad primes 2 and 17, the square denominator, and the 5-adic unit parts. The exact point count at 5 is 8. For the inputs P,Q,P+Q respectively, the output is
    unit(t(8R)) mod25 = 14,9,23,
    unit(d(8R)) mod25 = 4,14,8,
    H_Q(R) mod5 = 2,4,4.
Here each t and d has valuation 1 and the heights have been divided by 64 to undo multiplication by 8. Thus the rational cyclotomic pairing on P,Q is
    H_Q=[[2,4],[4,4]] mod5, det H_Q=2 mod5.
The field-norm cyclotomic height over F restricted to rational points is twice the rational height, so this independently matches the earlier H_F=[[4,3],[3,3]] mod5. No external CAS cross-check is claimed.

## 2. Full 5-adic plus lattice

In this normalization the rational cyclotomic pairing takes integral values on E(Q) tensor Z_5. Indeed any rational point can first be multiplied by a common prime-to-5 integer killing both its reduction group at 5 and the bad component groups. Here #E(F_5)=8 and the Tamagawa numbers at 2 and 17 are prime to 5 (in particular the potentially good additive component groups have order at most 4). The local sigma/denominator formula then gives an integral normalized logarithm: log_5(Q_5*) is contained in 5 Z_5. Division by the square of a prime-to-5 integer preserves integrality. Polarization divides by 2, a 5-adic unit. Hence the pairing extends integrally to the full completed lattice.

Write L=E(Q) tensor Z_5 and L'=Z_5 P+Z_5 Q. Both are free of rank two (the rational rank was certified, and the rational torsion is 2-primary, alternatively the counts at 5 and 3 are 8 and 4). The change-of-basis matrix from a Z_5-basis of L to P,Q has determinant of valuation a>=0. Integrality of the pairing on L implies v_5(det H_{L'})>=2a. The computed determinant is a unit, so a=0, L'=L. In particular P,Q need not generate the full integral Mordell-Weil group over Z, but they do generate its 5-adic completion. This saturation argument uses integrality of the actual normalized height, not merely nondegeneracy of an arbitrary rational pairing. Over F, the plus lattice of E(F) tensor Z_5 equals L: the conjugation idempotent (1+tau)/2 sends an F-point to half its trace, a rational point tensored with Z_5.

## 3. Formal logarithm on the primitive radical

For a good integral model the formal logarithm is the integral of the invariant differential in the parameter t. Its linear coefficient is 1 and its coefficient of t^j lies in (1/j) Z_5, so for t in 5 Z_5 every term of degree j>=2 is divisible by 25 (j-v_5(j)>=2). Consequently log_E(R) = t(R) mod25 for formal R. Dividing by 8 gives the global elliptic logarithm on the two known points:
    lambda(P)/5=14/8=3 mod5,
    lambda(Q)/5=9/8=3 mod5.
The exact rational replay checks these and the sum. All coordinates refer to the same invariant differential dx/(2y); changing it by a nonzero scalar does not change the nonvanishing conclusion.

Let v=(v_1,v_2) be the actual anticyclotomic mixed vector in the earlier integral normalization and with the actual minus point S. Its two components are integral with v_1=0 and v_2=4 modulo 5. Thus q=v_2 P-v_1 Q is primitive in L, and generates the saturated radical line in L. The actual Q_v of the source may differ by a nonzero scalar because the source uses its own height normalization and a generator of the minus Mordell-Weil group; the line is unchanged. The logarithm on q has exact valuation 1:
    lambda(q)/5=4*3=2 mod5.
In particular the extra hypothesis log_E(Q_v)!=0 is satisfied, and it holds at both p-places because the radical is in the rational plus space. More generally if an integral vector D on this line is nonzero and s=v_5(D) in the full Mordell-Weil lattice, then v_5(lambda(D))=1+s. This follows by writing D=t q, t in Z_5, and the primitivity of q. It does not compute s.

For comparison the fine logarithm kernel in L is generated by a primitive vector reducing to P-Q. In the actual normalized basis the formal contraction is proportional to (3,2) mod5. Its height is 2 mod5, and the radical q has height 2 mod5 as well. In particular the two lines are distinct and the cyclotomic form is nonisotropic. This is a genuine fixture, not a random matrix; the new replay checks the rational heights and logarithms, using the previously computed v.

## 4. Integral anticyclotomic main conjecture on the fixture

Read Miquel Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, actual text of Hypotheses 5.1, Theorem 5.9, equations (6.1), (7.2), Theorem 7.4, Corollary 7.5 and Theorem 7.6. Section 9.3(1) explicitly leaves the archimedean formula open. For this single curve-field-prime triple H1–H6 are satisfied by the earlier certificates. Crucially H1 is satisfied here because the complex base rank was already certified independently, not because of any p-adic implication. Section 3 now verifies the extra formal-logarithm premise of Theorem 7.4. Applying the stated results gives:

- The Bertolini–Darmon–Prasanna p-adic L-function has exact augmentation order two.
- The algebraic leading-term formula of Agboola–Castella holds up to a p-adic unit, using the algebraic primary Sha (Corollary 7.5).
- The integral characteristic-ideal equality char(X_Gr)=(L_p^BDP) holds over the unramified coefficient Iwasawa algebra (Theorem 7.6(2)). The Greenberg conditions are relaxed at the chosen p-place and strict at the conjugate, NOT the ordinary Selmer conditions of the earlier plane comparison.

These are applications of the stated theorems of a recent preprint; we checked the statements and premises, not the full proofs or original proof of Burungale–Castella–Skinner used there. We do not independently prove their main conjecture or imply that the exact complex leading-term formula holds.

The explicit reciprocity formula (7.2) also gives an intrinsic valuation reduction. Write D^0=c_E^{-1} D for the Manin-normalized derived class of that paper, and write s0 for the valuation of its coordinate relative to the primitive q in L tensor Q_5 (not necessarily an integral vector before the normalization is justified). The unit root alpha has residue a_5=-2=3 mod5, so 1-alpha^{-1} is a unit. The other root beta=5/alpha has valuation 1, hence v_5((1-beta^{-1})/(1-alpha^{-1}))=-1. By Section 3 and the square of (7.2),
    v_5([Y^2] L_p^BDP)=2*s0
in the source's normalization. The formula concerns D^0, not the integral class D, and cannot be used to claim a numeric conductor-gap bound until s0 and the valuation of the Manin constant are known. Neither the absolute normalization nor either valuation has been computed. This exact relationship is useful for subsequent actual BDP computations.

## 5. Research decision and handoff

The extra hypothesis of Theorem 7.4 is now verified arithmetically, and the 5-adic base lattice is certified saturated. This is the end of the present concrete consistency test. The complex rank of the example was already known from exact intervals; the new main-conjecture consequence does not establish a general comparison. The actual preprint explicitly identifies the archimedean formula as an open question; its Theorem 7.4 uses H1 and cannot prove H1. Computing additional digits of the radical or checking more small curves would not remove that logical barrier.

- Added and executed rank-two-auxiliary-log-check.mjs, an independent rational base height and formal logarithm replay. All checks passed; the mixed vector is previous input, not a new independent mixed-height calculation.
- Proved 5-saturation, primitive radical with exact logarithm valuation, and the stated BDP consequences via the preprint. No actual derived-class coefficient, integral universal-norm index, BDP coefficients, or exact primary Sha size computed.
- No repository-wide suite, external CAS or full independent proof audit. No general rank-two converse, real/p-adic quotient comparison, full BSD leading-term formula, or proof of BSD.
- Next: if continuing on the actual general BSD problem, work on a genuinely new archimedean reciprocity identity, and separately audit the arithmetic inputs needed to drop H1. Do not treat further known-theorem applications to this already verified example as progress toward proving that missing implication. No originality claim.
