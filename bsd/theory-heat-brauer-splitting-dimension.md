# BSD — exact period-index and dimension cost of geometrically rationally connected Brauer splittings

Continuation of de94f6ce8d08ef67c222d960c8aa39eccbbb303f, integrated on de94f6ce8d08ef67c222d960c8aa39eccbbb303f. The objective is a uniform annihilator for Sha(E34/Q), not a new local prime test. The previous arithmetic-surface stage considered finite étale and generically finite covers. This stage gives an exact period-index calculation for the normalized Brauer class of any Sha torsor, and a sharp dimension bound for rationally connected splitting varieties at prime order. It distinguishes bounded dimension alone (always attainable) from bounded dimension with nonzero controlled Euler characteristic. It does NOT construct the latter uniformly, bound Sha, or establish new primary vanishing. These are deductions from classical theorems, not a worldwide originality claim.

## 1. Normalized Brauer class and exact index

Let E/Q be any elliptic curve with origin O; in particular take E34:y^2=x^3-1156x. Let xi in Sha(E/Q) have exact order n>1 and let C_xi denote its smooth projective genus-one torsor. Put F=Q(E). The standard identification

    Br(E)_O := ker(O^*:Br(E)->Br(Q)) ~= H^1(Q,E)

is functorial under extensions of the ground field. Indeed Tsen's theorem gives Br(E_Qbar)=0, the degree map on Pic(E_Qbar) splits by O, H^1(Q,Z)=0, and the section splits the pullback of base cohomology. The Hochschild–Serre low-degree sequence thus gives the identification (the section also forces the differential into H^3(Q,G_m) to vanish). Identify E with its dual via the principal polarization; an inverse convention changes only the sign of xi. Let beta_xi be the unique normalized Brauer class corresponding to xi. It has order n. The injection Br(E)->Br(F) for a regular integral curve shows that alpha=beta_xi|_F also has period n.

Cassels' period-index theorem for locally soluble genus-one torsors gives a Q-rational divisor of degree n on C_xi. Recall why: the Picard torsor of degree n has a rational divisor class, since n xi=0; the obstruction to representing it by an actual line bundle lies in Br(Q), and vanishes at every place because C_xi has a local point everywhere. Brauer–Hasse–Noether makes this obstruction zero. On the smooth proper curve the actual degree-n line bundle admits an effective rational divisor by genus-one Riemann–Roch. Every closed point degree is divisible by n, since its residue field kills xi and restriction/corestriction multiplies by its degree. Hence this effective divisor consists of a single closed point of degree n. Its residue number field L splits xi and has [L:Q]=n. No cyclic or Galois condition on L is claimed.

By the functorial identification and the normalization at O, beta_xi becomes ZERO (not just constant) on E_L. Because E is geometrically integral, F_L=L(E) is a field extension of F of degree n. It splits alpha. In the other direction the order of alpha divides the degree of every finite splitting field by restriction/corestriction. The standard central-simple-algebra period-index facts imply

    per_F(alpha)=ind_F(alpha)=n.                        (1)

Here ind denotes the degree of the central division algebra representing alpha, equivalently the gcd of degrees of finite splitting fields. Equation (1) holds for every xi in Sha, not merely for the odd part or rank-two curves; no arithmetic-surface comparison at real places is needed to prove it on the generic curve. For those classes of Br(X) giving normalized Sha classes in the earlier arithmetic-surface comparison, this is directly the corresponding function-field index. This is the characteristic-zero number-field counterpart of the familiar period-index observation for elliptic surfaces over finite fields (Lieblich, Remark 2.1.1.4); we do not claim priority for this deduction.

## 2. Index bounds for arbitrary smooth projective splitting varieties

Let Y be any smooth projective geometrically integral F-variety, of dimension d, such that alpha becomes zero in Br(F(Y)). This condition is weaker than a bounded-degree generically finite splitting alteration: Y may have positive dimension over F and arbitrary projective degree. By regularity Br(Y) injects into Br(F(Y)), so the pullback of alpha to Br(Y) is zero. For every closed point y in Y the restriction to its residue field is zero, so

    n | [k(y):F],   hence n | ind(Y),

where ind(Y) is the gcd of degrees of closed points. Let

    T_d = product_(primes ell<=d+1) ell^floor(d/(ell-1)).

Set T_0=1. The Todd class of degree d, multiplied by T_d, is a polynomial with integral coefficients in the Chern classes of the tangent bundle. Hirzebruch–Riemann–Roch, valid over the characteristic-zero field F, gives

    T_d chi(Y,O_Y) = deg(T_d td_d(T_Y)).

The right side is the degree of an integral zero-cycle class in CH_0(Y), so ind(Y) divides it. Thus

    n | T_d chi(Y,O_Y).                                 (2)

The same proof with ch(V) td(T_Y) gives an integral bound for other coherent Euler characteristics after clearing the relevant universal denominators, but no such additional bound is needed here. Formula (2) is the standard index/Euler-characteristic argument of Riemann–Roch (compare Haution's published degree estimates); it is not a new index theorem.

If Y is geometrically rationally connected, characteristic-zero vanishing gives H^i(Ybar,O)=0 for i>0 and H^0(Ybar,O)=Fbar. By coherent base change chi(Y,O)=1. Consequently

    n | T_d, and (ell-1) v_ell(n) <= d for every prime ell. (3)

In particular, for a class xi of prime order p, the smallest possible dimension of a smooth projective geometrically rationally connected splitting F-variety is EXACTLY p-1. The lower bound is (3). For the upper bound use the Severi–Brauer variety of the central division algebra of degree p supplied by (1): it has dimension p-1, becomes projective space after algebraic closure, and splits alpha over its function field. This exact minimum is valid conditional only on the existence of the individual xi; it does not assert existence of any nonzero xi for E34. For composite n we only claim the lower bound max_(ell|n) (ell-1)v_ell(n) and the upper bound n-1 from the degree-n division algebra. No equality is asserted for composite n.

## 3. What a fixed-dimensional construction would actually have to achieve

A hypothetical uniform construction of rationally connected splitting Y_xi of dimension at most d_0 would imply T_(d_0) Sha(E/Q)=0, by (3), and hence finiteness since the fixed-order Sha subgroup is finite. More generally, suppose for every xi a smooth projective splitting variety exists of dimension <=d_0 with nonzero coherent Euler characteristic of absolute value <=H. Then (2) gives the common annihilator

    D=T_(d_0) lcm(1,...,H).

This uses no restriction on the degree of a chosen multisection and is independent of p. However there is NO such construction here, and a bound on dimension alone is not enough. Indeed the constant-base-changed genus-one torsor

    Y=C_xi x_Q F

is smooth projective geometrically integral of dimension one. It splits alpha: its function field identifies with Q(C_xi)(E), and xi becomes zero over Q(C_xi) because the torsor acquires its generic rational point. Again normalization at O forces beta_xi to be zero over that field. But chi(Y,O)=0. Thus a family of fixed-dimensional splitting varieties, even all genus-one torsors of a fixed elliptic curve after base change, already exists without any finiteness theorem. It evades (2) exactly because its Euler characteristic vanishes.

In particular, if a splitting curve over F has genus g!=1 then (2) yields n | 2(1-g), whereas the genus-one construction has no nonzero bound. Any proposed rationally connected splitting surface (d<=2) would annihilate the relevant classes by T_2=12; any uniform threefold construction gives T_3=24. These are hypothetical consequences, not results for E34. The standard Severi–Brauer construction attains the minimal dimension p-1 for prime p, so using those varieties directly provides no uniform dimension bound for unknown large-period classes.

## 4. Source audit and stopping rule

Actual web search in this turn:
- Tom Fisher, Visibility of Tate-Shafarevich Groups, indexed Theorem 2.7 and proof excerpt at https://www.dpmms.cam.ac.uk/~taf1000/papers/visibility.pdf#page=4 : Cassels/Lichtenbaum period=index for locally soluble elliptic torsors over number fields. The proof is recalled above and does not rely on an unreviewed rank-two conjecture.
- Max Lieblich, Twisted sheaves and the period-index problem, Compos. Math. 144 (2008), 1–31, DOI 10.1112/S0010437X07003144, indexed Remark 2.1.1.4 in the publisher PDF excerpt: the analogous period-index equality for elliptic surfaces over finite fields. Also Lieblich, Period and index in the Brauer group of an arithmetic surface, J. Reine Angew. Math. 659 (2011), 1–41, DOI 10.1515/crelle.2011.059, actual abstract retrieved. Its period-index bounds do NOT bound the periods themselves.
- Huybrechts–Mattei, Splitting unramified Brauer classes by abelian torsors and the period-index problem, Math. Ann. 392 (2025), 2913–2932, DOI 10.1007/s00208-025-03161-2, actual open-access publisher text/abstract and Theorem 1.2 retrieved. Their base is algebraically closed and their uniform bound is an exponent in ind | per^e, not a uniform integer bound on per. Their fixed-abelian-scheme torsors are not rationally connected. Neither feature allows direct application to Sha(E34/Q).
- Olivier Haution, indexed introduction at https://ems.press/content/serial-article-files/26214#page=2 explicitly states dim X >= (p-1)(v_p(ind X)-v_p(chi(X,O_X))) for smooth projective varieties; Markus Rost, Degree formula, indexed Lemma 7.1 at https://www.math.uni-bielefeld.de/~rost/data/degree.pdf#page=10 states the Todd denominator used above. These are standard results. The deduction (2)-(3) has been written out instead of invoking a theorem over a Henselian field with algebraically closed residue field that does not apply to F.
- Indexed Proposition 6.3.12 of Bielliptic surfaces over arbitrary ground fields, https://d-nb.info/1375603507/34#page=114, provides the normalized Br(E) identification, with the same spectral-sequence proof as above. Standard Tsen and Hochschild–Serre facts are used.
PDF-linked sources were indexed text excerpts, not PDF documents opened for analysis. No exhaustive novelty audit, no claim of worldwide originality. No numerical computations or tests performed; the result is purely theoretical. The bad-17 certification has not been restarted or verified.

Research decision: bounded-dimensional torsor splitting is already available and cannot be counted as progress toward a uniform annihilator. A nonzero bounded coherent Euler characteristic is the precise extra condition needed in this construction, and producing it for arbitrary classes would already control their orders. This route currently supplies no unconditional bound on the actual Sha of E34. The next attempt must construct new arithmetic data controlling periods, rather than merely reformulate the condition as the existence of a splitting variety. Overall Sha finiteness and BSD remain unproved.
