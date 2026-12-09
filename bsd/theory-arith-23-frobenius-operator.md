# BSD-ARITH-23 — supersingular Frobenius blocks and exact differential-order obstruction

Base b99f096ac5badd9c8cfce4bdcc435846bf2f2370. We test the proposed Frobenius reduction of the high indices in ARITH-22. We establish an integral block formula and exact order for ordinary invariant derivatives on E34. This is an unconditional algebraic lemma, but its application to the regularized Kronecker coefficients has NOT been established. In particular we do not claim a uniform Sha bound, any new primary closure, or a proof of BSD.

## 1. Scope and actual sources

Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two (9 Dec 2026), author page https://manvirjaswal.github.io/papers/congruent-rank-two/ : retrieved its indexed text containing Theorems 1.1 and 1.3, the extended Theorem 1.5 and open uniformity discussion. The direct PDF URL from ARITH-21 was not accessible in this turn, so we did NOT independently re-audit equations (6.2)–(6.5); those remain inherited hypotheses. The claimed finite range p<=840000 is not an all-prime theorem. For supersingular interpolation background: Bannai–Kobayashi–Tsuji, On the de Rham and p-adic realizations of the elliptic polylogarithm for CM elliptic curves, Ann. Sci. ENS 43 (2010), 185–234, DOI 10.24033/asens.2119, https://arxiv.org/abs/0711.1701 ; retrieved abstract and indexed introduction (definition 0.1 and the distinction between ordinary two-variable measures and supersingular distributions). The classical restricted Lie algebra identity for invariant derivatives is also stated in the indexed text of Liedtke–Schroer, The Neron model over the Igusa curves, https://www.math.uni-duesseldorf.de/~schroeer/publications_pdf/p-torsion-resubmit.pdf#page=12, and in Voloch's MathOverflow answer https://mathoverflow.net/questions/217875/the-p-th-power-of-the-invariant-derivative-on-an-elliptic-curve-in-characteris . No full PDF analysis was performed here. The proof below derives the required special identity directly.

## 2. Integral derivative and CM vanishing

Let p>=7 be inert in Q(i), R=Z_p[i] (unramified), A=R[x,y]/(y²-x³+1156x). This smooth affine elliptic model is p-torsion-free, and its reduction is geometrically integral. Put delta(x)=2y, delta(y)=3x²-1156. It is well defined by the curve equation and is the invariant derivation dual to dx/(2y); it extends over the elliptic curve, and preserves every localization of A. Write bars for reduction modulo p.

In characteristic p the p-fold composite of a derivation is a derivation by the binomial Leibniz rule; since delta is translation invariant, so is bar(delta)^p. The space of invariant vector fields is one-dimensional, so bar(delta)^p=c bar(delta). The automorphism i acts by (x,y)->(-x,iy), and its pullback T satisfies T delta T^(-1)=-i delta, as can be checked on the generators. Hence conjugating the identity gives (-i)^p c bar(delta)=(-i)c bar(delta). For p=3 mod 4 the scalars (-i)^p and -i differ, so c=0. Thus

    delta^p(A) subset p A.

This is the classical zero Hasse invariant identity, with direct CM proof. It holds on integral affine opens and their localizations, not only after evaluating at a point. Define the R-linear operator B_p=delta^p/p on A. It is integral by the identity. Its reduction B acts on A/pA independently of the lift of the input since B_p is R-linear and preserves A.

## 3. Exact action on Frobenius powers

For f,g in A, the Leibniz rule gives

    B(bar(f)^p bar(g)) = bar(f)^p B(bar(g)) - (bar(delta)bar(f))^p bar(g).      (1)

Proof: for 1<=k<p, delta^k(f^p) belongs to pA (reduce first and differentiate a p-th power); all middle binomial coefficients binom(p,k) also belong to pR. Thus the middle terms in delta^p(f^p g)/p vanish modulo p. For the remaining term delta^p(f^p)/p, expand over the p factors of f. The tuple of derivative counts (k_1,...,k_p) has sum p. If one count is p and the rest zero, the sum is p f^(p-1) delta^p f, zero after dividing by p and reducing. The tuple with all counts one gives (p!/p)(delta f)^p = -(delta f)^p mod p by Wilson. Every other tuple has all counts <p and is not constant; under cyclic permutation its orbit has p members, each contributing the same product and multinomial coefficient divisible by p. Such an orbit vanishes after division by p. This proves (1).

In particular, for every l>=1,

    B^l(bar(f)^p) = (-1)^l (bar(delta)^l bar(f))^p.

Proof by induction using B(1)=0 and (1); p is odd. This IS a uniform Frobenius reduction on p-th powers. It does not evaluate B on arbitrary functions by low derivatives alone.

## 4. Integral divided powers and their exact order

For 1<=l<p, delta^(pl)=p^l B_p^l, and v_p((pl)!)=l by Legendre. Wilson's theorem on the l blocks of p consecutive factors gives

    (pl)! / p^l = (-1)^l l! mod p.

Thus delta^(pl)/(pl)! preserves A and its reduction is ((-1)^l/l!) B^l. More generally delta^n/n! preserves A for every n<p², by writing n=pl+r, delta^n=p^l B_p^l delta^r and v_p(n!)=l. This alone is not a statement about all coefficients of a regularized theta section, which also involves additional functions and normalization.

The reduced operator B has algebraic differential order exactly p, and B^l has order exactly pl for 1<=l<p. Here order is defined by iterated commutators with multiplication operators. The upper bound follows from delta^(pl) being a characteristic-zero differential operator of order <=pl; dividing by p^l preserves the zero commutators over the torsion-free ring and then modulo p.

For the lower bound write M_f for multiplication by f in A/pA. Equation (1) gives

    [B,M_(f^p)] = -M_((bar(delta) f)^p).

As B is a derivation on Frobenius powers and the right side is a multiplication operator commuting with M_(f^p), iterating the commutator with M_(f^p) exactly l times on B^l gives

    ad_(M_(f^p))^l(B^l) = l! (-1)^l M_((bar(delta) f)^(pl))

with the convention ad_M(P)=[P,M]. This identity follows by the derivation property of ad_M on compositions: each of the l factors B must be differentiated once, because ad_M²(B)=0. It is nonzero for f=x, since bar(delta)x=2y is nonzero in the domain and l! is a unit. In characteristic p, ad_(M_f)^p=ad_(M_(f^p)) (the commuting left and right multiplication operators obey the binomial identity). Hence ad_(M_f)^(pl)(B^l) is nonzero. Any differential operator of order <=pl-1 has this commutator zero. The order is therefore exactly pl.

Consequently there is no expression for B_p^l modulo p as an ordinary differential operator of bounded order independent of p acting on ALL regular functions (for fixed positive l and all sufficiently large inert p). This conclusion concerns algebraic differential operators only. It does NOT prohibit special identities for chosen functions, evaluation-only formulas, formulas using Frobenius or Hasse derivatives of varying order, or finite algebraic invariants for the actual weighted sums.

## 5. Relation to ARITH-22 and precise next problem

ARITH-22 uses W_l(p) = weighted sum of regularized coefficients K^o_(pl,l+1) at fixed 136-division points. One might hope to identify the first index pl with ordinary invariant divided derivatives of bounded complexity. The lemma shows how to reduce an ordinary such derivative to l normalized Frobenius blocks and why its operator order does not collapse. We have NOT proved that the regularized coefficients are just these derivatives of a fixed rational function, nor that all other terms vanish under the character sum. Their second index, connection, and weight-dependent regularization matter. In particular no equality between B^l applied to a rational function and W_l(p) is asserted.

Concrete next target: use the algebraic de Rham Kronecker section / connection to separate terms that are Frobenius powers (on which (1) is explicit) from terms in the other p-basis components, and prove a character-weighted cancellation or evaluate the surviving terms. A p-basis decomposition of the function field in characteristic p has p components, not bounded dimension across p. Merely moving the computation into a fixed torsion number field does not bound the degree of the operator. If no such cancellation is available, this route does not establish a fixed global integer N_E. A computation of a real W_l(p) would be useful to verify any proposed formula, but another finite formal census is not a proof of uniformity.

## 6. Actual verification and priority

The Python script arith-frobenius-operator-check.py was executed in the actual container. It uses sparse polynomial arithmetic in the curve ring modulo powers of p, with the exact rule y²=x³-1156x, not floating point. Across p=7,11,19,23,31,43,47,59: 656/656 checks of delta^p=0 mod p for tested functions, equation (1) on polynomial inputs, higher block powers, exact divisibility and factorial units, and a nonzero commutator. These tests are checks on the actual curve's coordinate ring, not actual critical L-values or Selmer groups. The infinite-prime assertions have the algebraic proofs above. No repository-wide suite or expert review. The restricted Lie algebra and divided-power background are classical, and the block identities/order calculation are specialized deductions; priority has not been established by a comprehensive literature search. No actual W_l(p) evaluated, no new Sha primary closure, no uniform nonvanishing, no BSD proof.
