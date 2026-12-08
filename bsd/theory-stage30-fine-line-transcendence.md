# BSD — transcendence of the fine line in a rational Mordell–Weil basis

Follow-up to theory-stage30-conjugate-katz-source-audit.md at c2ec1231. This note proves a necessary constraint on the coefficients in any genuine rational-point description of a nonzero generalized Kato class. It is an application of an established transcendence theorem, not a rank certificate or an exclusion of divisible Sha. No new arithmetic enumeration, code test, formal proof-assistant verification, or claim of originality is made.

## Sources and scope

- C. Fuchs and D. H. Pham, Some applications of the p-adic analytic subgroup theorem, Glasnik Mat. 51 (2016), 335–343, DOI 10.3336/gm.51.2.04, https://hrcak.srce.hr/file/250856 . Theorem 2.2, printed p.338 (PDF index 3), visually inspected, and its proof in section 3.2 read in extracted text. It gives linear independence over the algebraic tangent endomorphisms from independence over geometric abelian-variety endomorphisms for the indicated logarithms of algebraic points on a simple abelian variety. We use only linear independence, NOT algebraic independence of logarithms or a nonvanishing theorem for their polynomial combinations.
- F. Castella, Generalised Kato classes on CM elliptic curves of rank 2, February 13, 2026 version, https://web.math.ucsb.edu/~castella/Kato-Schoen.pdf . Printed p.6 (PDF index 5) visually inspected. Section 1.3 identifies the nonzero class with the fine line and states its logarithmic description up to scalar in Remark 1.3.1. Theorem C assumes finite primary Sha. Rubin's 1994 Theorem 5 cited in the remark was not obtained; the previous source limitation remains.
- A newly indexed contribution dated December 7, 2026, J. Wappler, The quadratic term of the Katz measure and the p-adic BSD quotient for rank-two CM elliptic curves over Q, https://hexagonmath.org/2612.00723v1 , has an abstract that explicitly starts with rank two and requires two independent rational points for its rank/finiteness corollary. Its host labels the text primarily AI-generated and declares that no part has been checked and understood by a human. It is not adopted as a theorem; only the landing page and indexed abstract were checked, not the proof. It supplies no independent arithmetic input in this note.

## 1. Independence of logarithms of rational points over algebraic coefficients

Let E/Q be the congruent-number CM curve y^2=x^3-n^2*x, with geometric endomorphism ring Z[i]. Fix an embedding of the algebraic closure Qbar into C_p and a nonzero invariant differential over Q. Let P_1,...,P_r in E(Q) be independent modulo torsion. We prove that their p-adic elliptic logarithms l_j are linearly independent over the embedded Qbar.

First the points are independent modulo torsion even under geometric CM endomorphisms. Indeed, suppose sum_j (a_j+b_j[i]) P_j is torsion for integers a_j,b_j. Apply complex conjugation on the algebraic points: it fixes each P_j and sends [i] to [-i]. Adding and subtracting the two relations implies that 2 sum_j a_j P_j and 2[i] sum_j b_j P_j are torsion. Since [i] is an automorphism and the points were independent modulo torsion, all a_j,b_j vanish.

Choose one nonzero integer multiple of all P_j placing them in the small local exponential neighborhood used in Fuchs–Pham. This is possible in the compact p-adic group E(Q_p) by passing into the formal group and then taking enough p-power multiples. Their logarithms u_j are the same fixed integer multiples of l_j. A relation with coefficients in End(E) acting on the tangent space would, by compatibility of logarithm and differential of an endomorphism, imply a torsion relation among the multiplied points: the kernel of the elliptic logarithm on E(K_v) is torsion, as follows from injectivity on a small open subgroup of the compact group and its finite index. Here K_v=Q_p for the split good p under study (one could also work in a finite local extension). The preceding CM independence excludes that relation.

E is simple of dimension one. Each u_j is in the domain of Theorem 2.2 of Fuchs–Pham because its exponential is an algebraic point. The theorem makes the u_j independent over the endomorphism ring of the one-dimensional algebraic tangent space, namely Qbar. Dividing by the common integer multiple proves the assertion for l_j.

In particular, for two independent rational points P,Q,
    log_E,p(P)/log_E,p(Q) is transcendental over Q.
Both logarithms are nonzero. This is linear independence, not a theorem asserting that the logarithms are algebraically independent.

## 2. Consequence for the fine Selmer line

Let S=Sel(Q,V_pE) and let W=E(Q) tensor Q_p, embedded by Kummer. Let W_alg be the image of E(Q) tensor (Qbar intersect Q_p) in W, with the fixed algebraic embedding above. On W, the local logarithmic functional is the Q_p-linear extension of the ordinary elliptic logarithm. Its restriction to W_alg is injective by section 1. Therefore
    ker(loc_p:S -> E(Q_p)^wedge tensor Q_p) intersect W_alg = 0.
This conclusion does not assume finiteness of Sha or that S=W. It is not a statement that localization is injective on the whole Q_p-vector space W.

Now impose the previous actual rank-two Selmer assumptions, with a known nontorsion rational point P and a nonzero generalized Kato class kappa spanning the one-dimensional fine line. Suppose, conditionally, that a second independent rational point Q exists. Then P,Q form a Q_p-basis of S by the rank bound from Kummer. Every nonzero vector on the fine line is a nonzero Q_p-multiple of
    log_E,p(Q)*delta(P) - log_E,p(P)*delta(Q).
Thus if kappa=a*delta(P)+b*delta(Q), both a,b are nonzero and
    a/b = -log_E,p(Q)/log_E,p(P)
is transcendental over Q. This ratio is independent of the normalization of kappa. No nonzero rescaling of the fine class can put both its coefficients in the algebraic coefficient field. In the actual rank-one possibility the fine line intersects W only in zero, by the nonzero logarithm of P.

The statement also rules out a stronger erroneous target sometimes implicit in attempted geometric descent: a nonzero fine class is never itself the Kummer class of a single rational point up to nonzero Q_p-scaling. This is so even if the algebraic rank is two. A geometric proof of rational origin must mean membership in the completed Mordell–Weil space, not in the algebraic-coefficient span of rational points. It could also produce two independent genuine rational points without expressing the fine class explicitly.

## 3. Limit and disposition

The transcendence condition is necessary for the rank-two description, not sufficient for the existence of Q. A hypothetical non-Mordell–Weil fine class has no such rational basis in which to compare coefficients in the first place. The theorem gives neither the second point nor an upper bound on the divisible Sha corank. It gives no nonvanishing of a p-adic regulator: linear independence of logarithms cannot justify that a nonlinear expression in them is nonzero.

The precise Kummer-origin gap, and the original source gap for Rubin's 1994 theorem, remain unchanged. Preserve the stop rule of theory-stage30.md. Do not report this necessary constraint as a proof of BSD or a new numbered proof milestone.
