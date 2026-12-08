# HODGE — stages 235–238: new spin Frobenius witnesses and a coefficient-field obstruction valid after every power

Base: 2fac7eff25e21e5a50dacd42a278888993504e29 (stage 234).

Scope. Test arithmetic realizations of the two hypothetical ordinary spin Hodge decompositions without requiring an explicit comparison of the putative individual endomorphism with a particular invariant line. Compute new parabolic trace witnesses at p=17,29 for the first parameter, and replay the older split-prime witnesses at 13,31. Prove a necessary condition on any common real coefficient field admitting quadratic Frobenius factors, valid after arbitrary powers of each Frobenius. This excludes certain compatible-system decompositions, not ordinary rational Hodge decompositions. The geometric identification of the parabolic spin system and the comparison of its good-reduction realization with the displayed trace formula (stages 58–60,64,169–170) remain explicit dependencies. The polynomial and finite-field computations themselves are exact.

## 1. Stage 235: additional split good-reduction parabolic traces

Use the weight-three rank-four parabolic spin object W on the parameter curve of stage 58. The rational parameter z=t^6 is related to the spin parameter r by

    r^2+(4*z-2)*r+1=0,

and the elliptic factors on the four-punctured projective v-line are

    E1(q): y^2=u^3-3*u+2-4*q,
    E2(q): y^2=u^3+(u+q/27)^2/4,
    q1=v/(v-1), q2=r/(r-v).

Here q in each elliptic equation is a parameter, not the cardinality of a finite field. For a finite field of cardinality Q of characteristic p>3, write chi for its quadratic character extended by chi(0)=0. The fiber trace functions a_i are minus the sums of chi of the corresponding cubic polynomials over all u. Each smooth fiber has one point at infinity. At v=0 and infinity the local invariant tensor spaces have dimension two. The nodal tangent signs are chi(3),chi(-3) for E1 at q=0,1 and 1,chi(-1/12) for E2 at q=0,1, respectively. Their products give the two inertia trace contributions (1+Q)chi(3)chi(-1/12) and (1+Q)chi(-3). This uses the nodal and tame invariant calculation of stage 60: the two tensor-inertia-fixed directions have graded Frobenius weights 1 and Q times the product of the nodal signs. At v=1 and r the local invariant spaces vanish since the additive finite-order factor has no fixed direction and the other factor is smooth. There is also no global invariant or coinvariant direction because the local monodromy at such a puncture has no eigenvalue 1.

The parabolic trace formula of stage 60 therefore reads

    Tr(Frob_Q|W) =
       -sum_(v != 0,1,r,infinity) a1(v/(v-1))*a2(r/(r-v))
       -(Q+1)*(chi(3)*chi(-1/12)+chi(-3)).

This counts the reduced parabolic local system, not the whole cohomology of Y. Identification with the good-reduction Frobenius on the geometric characteristic-zero spin realization uses the earlier tame-base-change and parabolic comparison inputs. The finite computation does not establish those geometric theorems.

For both marked parameters z, the witnesses below are split primes of the parameter quadratic with two distinct reciprocal r values, neither 0,1,-1. They are prime to the denominators and numerators of z, and z differs from 1 modulo p. The characteristic exceeds three. These conditions put the reduced parameter in the same smooth configuration locus for the elliptic factors; in particular the four punctures stay distinct. The new witnesses p=17,29 are at z=1331/8; p=13,31 are independently recomputed controls from stage 60. At each root calculate the trace over F_p and F_(p^2) by building an inverse table and a quadratic-character table in the actual finite field, then evaluating the above sum. For the quadratic field use F_p[d]/(d^2-D) with D a nonsquare. In the audit, each field element is an integer pair of base-p residues; all the ordinary Number integer operations in the small fields and sums are exact (p<=31, Q<=961), and subsequent polynomial arithmetic is BigInt. The inverse tables and character counts are checked. The trace over F_(p^2) is the square-Frobenius trace, not the square of the first trace.

## 2. Stage 236: the real trace polynomials

Put m=p^3, T=Tr F_p, T2=Tr F_p^2, B=(T^2-T2)/2. The symplectic weight-three Frobenius polynomial of W is

    P(X)=X^4-T X^3+B X^2-m T X+m^2.

The trace pairing with the reciprocal root m/X yields

    P(X)=X^2 f(X+m/X),    f(w)=w^2-T*w+B-2*m.

Its trace discriminant is Delta=T^2-4*(B-2*m). The independently computed traces, quartic coefficients and real square classes are:

| z | p | r mod p | T | T2 | B | Delta | squarefree part of Delta |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1331/8 | 17 | 11 | 132 | -5628 | 11526 | 10624 | 166 |
| 1331/8 | 17 | 14 | -132 | -5628 | 11526 | 10624 | 166 |
| 1331/8 | 29 | 23 | -150 | -31440 | 26970 | 109732 | 27433 |
| 1331/8 | 29 | 24 | 150 | -31440 | 26970 | 109732 | 27433 |
| 1331/8 | 31 | 14 | 243 | -67927 | 63488 | 43425 | 193 |
| 1331/8 | 31 | 20 | -243 | -67927 | 63488 | 43425 | 193 |
| 125/27 | 13 | 2 | -36 | -5152 | 3224 | 5976 | 166 |
| 125/27 | 13 | 7 | -36 | -5152 | 3224 | 5976 | 166 |
| 125/27 | 31 | 14 | 243 | -67927 | 63488 | 43425 | 193 |
| 125/27 | 31 | 20 | -243 | -67927 | 63488 | 43425 | 193 |

For each row, Delta is positive and nonsquare. Both roots w_+,w_- of f belong strictly to (-2*sqrt(m),2*sqrt(m)). This also follows directly from the exact integer checks T^2<16*m, B+2*m>0, (B+2*m)^2>4*T^2*m, and Delta>0: the vertex is inside the interval, the minimum is negative, and both endpoint values are positive. Thus the four roots of P are distinct and nonreal. They come in two complex-conjugate reciprocal pairs with common product m and distinct real pair sums w_+,w_-. These statements are direct consequences of the computed polynomials, independently of any general purity assertion.

A real quadratic factor of P must contain a pair of conjugate roots, since its coefficients are real and no root is real. It is therefore precisely one of X^2-w_+ X+m or X^2-w_- X+m. Over Q this is impossible since neither w is rational. There is no rational linear factor either, and any proper factorization of a quartic without a linear factor has degrees 2 and 2. Consequently P is irreducible over Q. The quartic field Q(root) is a CM field with maximal real subfield Q(w)=Q(sqrt(Delta)); the elementary factorization criterion just established will suffice without invoking a classification of CM fields.

The square classes are independent of the reciprocal sheet, even where T changes sign. In particular 10624=64*166 and 109732=4*27433 are the new discriminants; the controls are 43425=225*193 and 5976=36*166.

## 3. Stage 237: the obstruction survives all positive Frobenius powers

Finite extension of the parameter number field can replace a local Frobenius by a positive power, so irreducibility at a single power-one polynomial would be insufficient. The following all-powers argument closes that gap for the arithmetic factorization question.

For every row above the p-adic valuations of the coefficients of P in ascending order are exactly

    (6,3,1,0,0).

Indeed v_p(T)=0 and v_p(B)=1 by the exact arithmetic, while m=p^3. By the Newton polygon theorem the root valuations in an algebraic closure of Q_p are 3,2,1,0, each occurring once. They are distinct in a fixed embedding of the splitting field into Qpbar. Thus for any two distinct roots alpha,beta their ratio has nonzero p-adic valuation and cannot be a root of unity. In particular for every positive integer k all four kth powers of the roots are still distinct. Because the four original roots form a single orbit under Gal(Qbar/Q), their kth powers do also, with four different elements. The powered characteristic polynomial P^[k](X)=prod_(P(alpha)=0)(X-alpha^k) is monic, rational and irreducible of degree four. In fact Q(alpha^k)=Q(alpha) since the inclusion of fields has equal degrees. This is a theorem for every k, not an extrapolation from the finite checks.

The original nonreal conjugate pairs remain nonreal after every power: if alpha^k were real, its conjugate would equal it, contradicting distinctness. Their powered pair sums are

    S_0(w)=2, S_1(w)=w,
    S_k(w)=w*S_(k-1)(w)-m*S_(k-2)(w).

The recurrence is obtained by summing the kth powers of the roots of X^2-w X+m. The two values S_k(w_+), S_k(w_-) cannot coincide for k>=1, since both corresponding quadratic polynomials would then have the same two roots (their products are both m^k), contrary to distinctness of the four powered roots. Since the two values are conjugate over Q in the same quadratic field, each still generates precisely Q(sqrt(Delta)).

Hence over any subfield L of R containing Q, the following equivalence is exact, for every k>=1:

    P^[k] admits a quadratic factor over L
       <=> Q(sqrt(Delta)) is contained in L.

Necessity follows because a real quadratic factor must consist of a complex-conjugate pair of roots, whose sum is one of the powered sums just considered. Sufficiency follows by writing the factor with that sum and the product m^k. In particular an extension of the field of definition of the geometric spin variety, with arbitrary positive residue degrees at the chosen primes, does not remove this obstruction. A simultaneous sign twist also has no effect on the generated real field (it changes each powered trace by at most a sign). No fixed prime-to-p auxiliary comparison is necessary for these polynomial statements.

## 4. Stage 238: minimal real coefficient degree and precise conditional consequences

Suppose a single real number field L is required to admit a quadratic factor of each of the witness polynomials, with independently chosen powers k_p>=1 at the different primes. The theorem of section 3 gives the following necessary inclusions:

    z=1331/8:  Q(sqrt(166),sqrt(27433),sqrt(193)) subset L,
    z=125/27: Q(sqrt(166),sqrt(193)) subset L.

The displayed positive squarefree integers at each parameter have independent classes in Q*/Q*^2: they are pairwise coprime, and each nonempty product is nonsquare. The audit checks all nonempty products exactly. Their multiquadratic composita have degrees 8 and 4 respectively by the elementary theory of quadratic extensions (independent square classes give all independent sign automorphisms). Therefore the least possible real coefficient field degrees for this finite set of factorization constraints are 8 and 4. In fact the displayed composita suffice for these finite polynomial factorizations, by the reverse implication of section 3. This says nothing about the existence of compatible systems over those larger fields.

This yields explicit obstructions to two possible arithmetic realizations of hypothetical ordinary Hodge factors:

(A) Split case. The Hodge decomposition of stage 234 is W=A+B, with B(1) abstractly H^1 of an elliptic curve. If it can be realized by a rational rank-two arithmetic compatible subsystem of W, then its good local characteristic polynomials are rational quadratic factors of the spin Frobenius polynomials after any necessary finite extension of the base. This is impossible even at the common witness p=31, since every positive power polynomial is rationally irreducible. The same applies to a proposed elliptic arithmetic factor H^1(E)(-1) with matching local Frobenius polynomials, even if the comparison is posed only as polynomial matching rather than an explicitly constructed map. For an actual unramified subrepresentation at a witness place the corresponding factor has well-defined Frobenius there. The statement about polynomial matching assumes good local traces (or suitable good reduction after extension) for the elliptic factor. It does NOT prove that the abstract elliptic Hodge factor admits such an arithmetic realization, or is even defined over a number field.

(B) Nonsquare case. An ordinary real quadratic action makes W a two-dimensional vector space over a real quadratic F in Hodge theory. If the proposed arithmetic realization supplies rank-two compatible Frobenius factors with coefficients in this same F at the witness places (allowing independent positive powers, or different conjugate factors), the inclusion criterion requires F to contain the incompatible real trace fields. This is impossible on either marked fiber. In particular one need not identify the individual candidate Hodge line in a preselected l-adic basis to apply this particular necessary coefficient-field test: it is enough to produce compatible quadratic factors with the prescribed global coefficient field. This is a different sufficient arithmetic route from the two-prime line-preservation test. It is not automatic from a hypothetical action on the rational Betti Hodge structure; nor does an abstract local rank-two factor over Q_l or a locally embedded field by itself give the asserted rational or number-field-valued characteristic polynomials. Those additional comparison or compatibility assertions are precisely what would need proof.

The tests cover all powers and both reciprocal parameter roots. They do not turn an ordinary Hodge splitting or ordinary real multiplication into arithmetic compatible systems. No claim is made that the parameter quadratic field is the endomorphism field. The geometric comparison of W with the original Dwork block and its good reduction is retained as a dependency for applying the test to the original fourfold. Even proving that a compatible system decomposition over a real field of degree at most two cannot exist is not a proof of absence of the ordinary Hodge class. One should not invoke the Mumford–Tate conjecture, the Hodge conjecture, or an unrestricted ordinary-Hodge-to-etale transfer as though already proved.

## 5. Verification and limits

Run node audit/stage238-spin-frobenius-factor-fields.mjs. Executed exact finite-field and BigInt arithmetic in the JS tool runtime: PASS, 244 counted checks. The audit recomputes all ten split-root trace pairs (including the four new p=17,29 pairs), verifies the field and configuration tests, the real quadratic discriminants, strict root bounds, Newton polygon coefficient valuations and independence of the square classes. It also checks the powered pair-sum recurrence through k=8 as a finite consistency check. The all-powers conclusion is instead proved by distinct p-adic root valuations and the conjugate-pair argument above. No new proof of tame base change or the earlier spin-geometric comparison, no full historical regression, CI run or external referee review. No fresh literature search is claimed. No proof of the existence of a Hodge-compatible arithmetic rank-two decomposition, no determination of either ordinary invariant Hodge rank (both remain 0 or 1), no general Hodge conjecture proof or counterexample, and no priority claim.

Research decision: the next mainline needs to address the actual gap between abstract Hodge factors and arithmetic compatible systems, or find an independent geometric consequence of their existence. The new coefficient-field test supplies an explicit target, not a way of bypassing that gap by definition. Do not equate polynomial irreducibility at good reductions with ordinary Hodge irreducibility.

Files: this handoff, the finite-field trace and coefficient-field audit, README summary.
