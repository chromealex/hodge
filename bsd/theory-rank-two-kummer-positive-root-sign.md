# BSD — positive torsion-field root sign and parity of centered Kummer orders

Continuation of theory-rank-two-kummer-functional-equation.md at b0d992c7. We determine the common root sign left unevaluated in that note, for positive EVEN squarefree congruent-number parameters and every good split auxiliary prime. We then derive divisibility of the intermediate-field order differences. This settles the sign question for the actual E_34,p=5 and E_210,p=13 fixtures but not their auxiliary central nonvanishing, let alone the original rank-two converse.

## 1. Setup and references

Let E=E_D:y^2=x^3-D^2*x, D positive even squarefree, K=Q(i), p>=5 split and good, L=K(E[p]), and T=Gal(L/K)=(F_p^*)^2. As in earlier notes, the two known rational points are independent modulo p for the construction of M and M_w. No independence premise is needed for the root sign of L itself.

Write xi for the unitary CM Hecke character of K attached to E, with xi^c=xi^(-1), and xi_L=xi o N_(L/K). The convention of the previous note is to write central order at 1 for the algebraic Hecke character psi=xi*N^(1/2), and center 1/2 for xi. Artin factorization over the abelian field L/K gives the completed functional equation as the product of those of xi*eta, over all characters eta of T (use the corresponding conductor-discriminant and archimedean factors, or just compare the orders and parities for the factorization of incomplete L-functions). The latter suffices: omitted factors are nonzero at the center, and nonself-paired twists have equal orders.

References checked in this turn:
- Karl Rubin, Elliptic Curves with Complex Multiplication and the Conjecture of Birch and Swinnerton-Dyer, Theorem 5.15(i)-(iii), p.19, https://swc-math.github.io/aws/1999/99RubinCM.pdf (actual PDF page index 18 visually inspected). The formula identifies the action of a finite idele on CM torsion with multiplication by the Hecke value divided by its component at the torsion prime; on local units away from p it is just the Hecke value, which is a unit of Z[i].
- V. Limbachia, Fourier Analysis on Number Fields and Hecke's Zeta Functions — Tate's Thesis (2020 exposition), Proposition 5.5.1(iii)-(iv), p.39, https://renaissancenerd.github.io/assets/Tate_s_thesis.pdf (actual PDF page index 38 visually inspected). Use the usual local duality W(chi)W(chi^-1)=chi(-1) for the trace additive character and the unramified twisting formula W(chi nu)/W(chi)=nu(varpi)^(a(chi)+d), where d is the local different exponent.
- Standard conductor formula N(E_D)=16D^2 for even squarefree D (also used in earlier exact symbol and rank notes). The formula is recorded in Peng's MIT notes at https://math.mit.edu/~hao_peng/skyscraper.pdf#page=1930, Remark 21.6.3.7, and N=|disc K|*Norm(f_psi) is the standard conductor formula for automorphic induction of the CM character. See Peter Humphries' explanation at https://mathoverflow.net/questions/222242/conductor-of-a-cm-elliptic-curve-and-its-gr%C3%B6ssencharacter/222245. The latter is a reference for the standard formula, not a proof audit. In the proof below the only conductor datum used is a(xi_(1+i))=4, obtained from v_2(N)=6 and |disc K|=4. We also give a weaker sign argument not depending on that datum.

## 2. Positive root sign over the full torsion field

Choose a generator of the character group of F_p^*, and write the T-characters as eta_(a,b), with exponents in Z/(p-1). The functional-equation involution is (a,b)->(-b,-a), since complex conjugation exchanges the two CM coordinates. Nonfixed pairs have equal central orders and make an even contribution to R_L=ord_(s=1)L_L(s,psi o Norm).

Fixed characters are eta_a=eta_(a,-a), with a modulo p-1. Set h=(p-1)/2. The character eta_h is the quadratic character of the determinant, since a character of order two has inverse equal to itself. By the Weil pairing the determinant is the mod-p cyclotomic character; hence eta_h is the restriction to K of the quadratic Dirichlet character of conductor p (the Legendre character). Denote it by nu. It is the quadratic character of K(sqrt(p))/K, and corresponds as a Hecke character to the Legendre character composed with norm to Q. It is even because p=1 mod4. The involution a->a+h partitions the p-1 fixed characters into h pairs, h even.

We claim W(xi eta_a nu)=W(xi eta_a) for each a. Here each is conjugate-inverse under c, hence each global root number is a sign. Proof by places of K:

(a) Distinct conjugate finite places. The two trace additive characters correspond under conjugation. Since the local characters at the two places are inverse under that identification, the pair of local root numbers multiplies to (xi eta_a)_v(-1), by local duality. After twisting by nu the ratio of pair products is nu_v(-1)=1: at places outside p the character is unramified, while at the split places above p it is the even Legendre character. This holds regardless of ramification of eta_a at p.

(b) Finite places over inert odd rational primes. The local nu is trivial: it is unramified, and on a uniformizer q its value is (q^2/p)=1, since the norm to Q_q is q^2. Hence no change even at bad inert primes.

(c) The unique prime v above 2. It is fixed by c, with local different exponent d=2, since K=Q(i). The quadratic character nu is unramified there, with value (2/p) on a uniformizer, whose norm to Q_2 is 2. The local conductor of xi is 4 by N(E)=4 Norm(f_psi) and v_2(N)=6. For a finite local unit u at v, Rubin's formula gives the CM action on both p-torsion components as the reductions of xi_v(u) in the two embeddings of Z[i]. Indeed u is away from p, so its components at the two p-primes are 1, and psi(u) belongs to Z[i]^*={1,-1,i,-i}. Its norm weight is 1. Writing the two reductions as t,t^-1, eta_a(u) is obtained from t^(2a) using the chosen character generator. Its value on the group of fourth roots is a power xi_v(u)^(2ka) for a fixed odd k (an automorphism of the fourth roots, determined by the character generator and the choice of CM coordinate). Even if the reciprocal Artin convention is used, only the sign of that exponent changes. Thus (xi eta_a)_v(u) is xi_v(u) raised to an odd exponent. On a group of exponent four this has exactly the same kernel as xi_v. In particular its conductor exponent is 4, for every a. The unramified twist formula gives the local sign ratio
    nu_v(varpi)^(4+2) = (2/p)^6 = 1.
No evaluation of a ramified Gauss sum is required.

(d) The complex archimedean place. The finite-order character nu is trivial there, so no change.

This proves pairwise equality of signs. Each pair of fixed twists therefore contributes an even sum of central orders, and the nonfixed pairs likewise contribute even sums. It follows that
    R_L = 0 mod 2,    W(xi_L)=+1.
This last implication uses only the functional equation of xi_L, with c-conjugate-inverse character, and the product of the Hecke factors, not any assumption about the base rank. A weaker proof of W(xi_L)=+1 can avoid knowing the exact conductor exponent at 2: the unit-character kernel argument shows it is the SAME exponent a(xi) for every eta_a, so the common ratio of signs of each pair is a fixed +/-1. The number h of pairs is even. The product of the ratios is therefore +1 regardless of that exponent. For even D the more precise pairwise equality above is available. All of these arguments refer to the complex functional equation, not the p-adic L-function.

## 3. Consequences for one-point and two-point Kummer fields

Under the mod-p independence premise, use the full affine extension M/K and the one-point intermediate fields M_w from b0d992c7. The common sign theorem proved there says that the p+1 self-paired rank-one translation twists have signs W(xi_L). By Section 2 all of those signs are +1. Thus their central orders r_w^* are even. No rank-two translation twist is self-paired, and all are paired with equal central order. The rank-one one-row representations are likewise in pairs with equal orders.

Let q=p-1, and write A_1=sum_(rank B=1) dim(rho) r_rho, A_2=sum_(rank B=2) dim(rho) r_rho, as in the previous note. Each one-row rank-one pair contributes 2q times an integer. Each fixed two-row proportional rank-one representation has dimension q^2 and even order, so its contribution is a multiple of 2q^2. Each rank-two pair contributes 2q^2 times an integer. As all the Hecke L-functions are entire and the omitted finite factors are nonzero at the center, all orders are nonnegative. It follows that
    A_1 in 2q*Z_(>=0),   A_2 in 2q^2*Z_(>=0).
The one-point-field decomposition gives, for each w,
    R_(M_w)-R_L in 2q*Z_(>=0),
and the full two-point difference R_M-R_L lies in 2q*Z_(>=0). The additional contribution R_M - sum_w R_(M_w)+p R_L is A_2, hence a nonnegative multiple of 2q^2. In particular R_L, every R_(M_w), and R_M are even.

For the centered residue statistic of 3438324f and b0d992c7:
    Res_(s=1) D_f(s) = ((p-1)A_1-A_2)/(p^3 (p-1)^2)
                     belongs to (2/p^3)*Z.
It can have either sign or be zero as far as the functional-equation constraints alone are concerned. Indeed setting all noninflated formal orders to zero is consistent with all these parity conditions, as is increasing one fixed order by two or increasing a rank-two pair by one each. This observation concerns the formal constraints and does NOT claim existence of elliptic curves realizing arbitrary orders.

For E_34 at p=5 all six fixed rank-one translation twists have sign +1, the possible increments R_(M_w)-R_L are nonnegative multiples of 8, the rank-two contribution is a multiple of 32, and the residue lies in (2/125) Z. For E_210 at p=13 all fourteen fixed twists have sign +1, the possible increments are nonnegative multiples of 24, the rank-two contribution is a multiple of 288, and the residue lies in (2/2197) Z. These are exact theoretical consequences, not numerical evaluations of their orders.

## 4. Decision and handoff

The sign route has now answered the actual common-sign question left open at b0d992c7. It supplies NO forced positive growth of the central orders over the one-point fields. The minimal order allowed for each self-paired rank-one auxiliary twist is zero, and paired rank-two twists have no parity restriction beyond equality of their orders. This is compatible with the elementary fact that adjoining division points of already known rational points does not add their directions to the rationalized Mordell-Weil group; they were present already. It does not show that there are no other new points or that all auxiliary analytic orders are zero.

The original untwisted order still cancels from the centered statistic. Knowing the finite group, all functional-equation signs and all these divisibilities does not yield an upper bound of two for that order. In particular one cannot turn sign +1 into nonvanishing. The nonvanishing results for anticyclotomic Z_p characters over imaginary quadratic fields (e.g. Rohrlich/Jia as discussed in Li–Xu, On the Mordell-Weil rank of certain CM abelian varieties over anticyclotomic towers, DOI 10.1016/j.jnt.2026.06.001, introduction and Theorem 1.1 excerpt checked) concern different families from these characters over L. We do not apply them here.

- Proved the positive global sign over L, pairwise equality of signs of the fixed torsion-field twists for even D, and quantized the centered residue and intermediate-field increments.
- Verified Rubin and the Tate-thesis exposition by actual PDF screenshots. Other conductor and nonvanishing references consulted at statement level. No originality claim or full independent source proof audit.
- This is a theoretical stage, with no numerical L-values, explicit division-field polynomials, new test script, repository-wide suite or formal proof-assistant verification.
- Research decision: stop trying to derive a rank-two converse solely from finite Kummer functional equations. The remaining analytic nonvanishing problem is not an issue of group-theoretic classification. Any further step must produce genuinely new control of central orders or a rank-sensitive real reciprocity formula. No general rank-two converse, full Sha finiteness, complex/p-adic comparison or BSD proof.
