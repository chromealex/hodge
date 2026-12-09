# PROOF-AR80 — Epsilon-factor cancellation, determinant recovery and the neutral-tensor barrier

## Scope and main result

Retain the notation of AR74–79. The curve of AR76, over M and hence E=L(mu_q), is the smooth projective model of
 C_kappa: Y²=d*(kappa²*u^(2q)+b*kappa*u^q+1),
where q is an odd prime, d*kappa != 0 and b² != 4. In the Beal application kappa=R(nu)/h for a candidate virtual unit or kappa=R/h for actual scale ratios. The first three results hold more generally over ANY number field containing the coefficients and mu_q. They do not require a certified compatible class, the local equation at q, or AR63.

We prove that at every place of E, the root number of the full Jacobian is +1, for every kappa, including all bad places. The same holds after every further finite extension of E. Thus the proposed full-Jacobian functional-equation sign test over E is incapable of distinguishing or excluding mixed classes. We also identify the Kummer character directly in each sector's determinant, prove invariance of neutral tensor constructions, and evaluate the finite sums in the rank-one epsilon factors at q from AR79. No global analytic continuation, automorphy, BSD parity theorem, or incompatibility of L-values is assumed or proved.

## 1. Twist identity and exact determinant

Work in characteristic zero with a cohomology prime distinct from the residue characteristic at the place in question, using an algebraically closed coefficient field. Rotation rho:(u,Y)->(zeta_q*u,Y) is defined over E. Its action decomposes H^1(C_kappa) into the nontrivial eigenspaces V_j(kappa), 1<=j<q, each of dimension two, as in AR76. These are Galois-stable sectors. The cup product is a nondegenerate alternating Galois-equivariant pairing with values in the Tate line (write it as T to avoid a convention about arithmetic or geometric Frobenius). Since rho preserves it, it pairs only sectors whose indices sum to zero. Consequently
 V_(q-j)(kappa) = V_j(kappa)^vee tensor T
as representations. This is a duality assertion, not an isomorphism of the two labelled twisted sectors.

For the untwisted model C_1, the reflection s:(u,Y)->(1/u,Y/u^q) is defined over E and extends to the smooth projective curve. It is an involution, conjugates rho to rho^-1 and preserves the cup product. Its restriction exchanges V_j(1) and V_(q-j)(1). The pairing B_j(v,w)=<v,s w> on V_j(1) is nondegenerate, alternating and equivariant with target T. For example B_j(w,v)=-<s v,w>=-<v,s w>, using s²=1 and invariance. Since the sector has dimension two, its determinant character is exactly T.

Choose theta^q=kappa^-1. The geometric isomorphism C_1 -> C_kappa is (v,Y)->(theta*v,Y). Conjugating this isomorphism by Galois gives a rotation; on sector j its cocycle acts by the jth power of a single order-dividing-q character chi. Fix the convention for chi to be the scalar twist on sector 1 (the inverse convention changes all signs at once). Thus as full Galois representations, not merely equalities of traces at good primes,
 V_j(kappa) = V_j(1) tensor chi^j,
 det V_j(kappa) = T tensor chi^(2j).
The Kummer character is recovered from the ratio det V_j(kappa)/det V_j(1) by raising it to the inverse of 2j modulo q. This works since q is odd prime and j!=0 mod q. In particular at a good prime split in the cyclotomic field it recovers the residue twist from the determinant of a SINGLE labelled Frobenius sector. No nonvanishing trace assumption is needed for this recovery. The representation statement is stronger than the trace comparison of AR76 but carries the same Kummer information.

The cohomology-to-Weil–Deligne construction respects these pairings and twists, including monodromy at places of bad reduction. We use only the functorial duality, not a claim that the representation is unramified or potentially good at every place.

## 2. All local full-Jacobian root numbers are +1 over E

At a finite place normalize the Weil–Deligne weight by the positive square-root norm character so that the Tate line becomes trivial. Write W_j for the resulting normalized sector, and W(.) for the phase of a local epsilon factor using the same nontrivial additive character. Duality gives W_(q-j)=W_j^vee and det W_j=chi^(2j). The classical local epsilon-factor duality identity is
 W(V,psi) W(V^vee,psi) = det V(-1),
where -1 is evaluated through local reciprocity. It applies also to Weil–Deligne representations; taking phases removes positive norm factors. Epsilon factors are multiplicative on direct sums. Because chi has odd order dividing q, chi(-1)=1: the image of an element of order dividing two under an odd-order character is trivial. Hence
 W(W_j,psi) W(W_(q-j),psi)=1.
All sectors occur in disjoint pairs, since q is odd. Taking their product proves
 W(Jac(C_kappa)/E_v)=1
at every finite place, without any restriction on its reduction, conductor, or kappa. The argument does not require the individual W_j to be real or self-dual. It is the product of each dual pair that is forced to be +1.

Since E contains a nonreal root of unity, all its infinite places are complex. The local Jacobian sign at a complex place is (-1)^g with g=q-1 even, so it is +1 there too. The algebraic pairings and twist identity restrict to every extension of E, and the same proof applies at all its places. Therefore the product defining the global root number is +1 over E and every further number-field extension. If a global functional equation is available, this is its expected central sign; no analytic continuation or actual order of vanishing is asserted here. It cannot force nonexistence of a point. Nor does an even sign imply that the Mordell-Weil rank is zero.

This is a structural obstruction to the full root-number strategy suggested in AR79. It is not a theorem that every individual sector sign, central value or root number over a smaller field is independent of kappa.

## 3. Extension to smaller local fields with odd cyclotomic image

Let H be any nonarchimedean local field of characteristic zero over which the coefficients d,b,kappa are defined. Let H'=H(mu_q). Write G for the image of its cyclotomic action on the nontrivial labels, a subgroup of F_q*. The orbits of G on F_q* are its cosets (up to using the inverse action, which gives the same orbits). Each orbit block of normalized H^1 is the induced Weil–Deligne representation from a single rank-two sector over H': the labels are permuted transitively, the stabilizer is the Weil group of H', and the monodromy operator preserves each sector.

Its determinant is the determinant of the permutation representation squared times the transfer of the rank-two determinant over H'. The first factor is trivial (the rank is even), the latter has order dividing q by section 1. Hence every orbit block has determinant equal to 1 at -1. If -1 is not in G, each orbit O is distinct from -O, and these two orbit blocks are dual by cup product. The same epsilon-factor argument gives full root number +1 over H. Equivalently, since F_q* is cyclic, the criterion holds when [H':H] is odd. This includes some places over L without adjoining mu_q. At the exponent prime in AR79, L_v is unramified over Q_q and the cyclotomic degree is q-1, which is even; this supplementary criterion does NOT compute that root number. More generally the self-paired orbit case is not settled by this argument.

## 4. Projective and neutral-tensor barrier

For each j, projectivizing V_j(kappa) removes the scalar chi^j. Likewise the adjoint representation End^0(V_j(kappa)) is isomorphic to End^0(V_j(1)), since the character cancels between a representation and its dual. These are exact representations over E, not merely equal conductors or traces. For a tensor product made of sectors V_j and their duals, its twist exponent is the signed sum of the indices modulo q. If that sum is zero then the entire tensor product is independent of kappa over E. The same is true of direct sums and functorial subquotients specified by twist-independent maps on such neutral tensor products, not arbitrary independently chosen subspaces.

In particular, tensoring opposite sectors after their common weight normalization removes the twist. The geometrically normalized periods, projective monodromy, adjoint representations and neutral tensors do not distinguish mixed classes; the paired full root numbers do not distinguish them either. Nonneutral determinants and labelled Frobenius sectors retain the Kummer character exactly. This does not prove that all motivic tools are useless: e.g. arithmetic ranks, actual cycle classes, central values, and relations with a separate Frey representation may still supply nontrivial information. It does show why a new necessary restriction must involve information beyond these neutral constructions and their signs. No implication about Beal can follow merely by reconstructing the known twist.

## 5. Explicit finite local Gauss sums at q

For the singular branch, use the local cluster model from AR79. Let U0 be the unramified completion at q before the cyclotomic extension, H'=U0(mu_q), pi=zeta_q-1 and k its residue field, of cardinality Q=q^f. Use xi=exp(2*pi_complex*i/q) for a fixed complex root of unity, and tr:k->F_q. The valuation of rational q in H' is q-1>=2. Therefore modulo pi² the Teichmueller representatives of k add as well as multiply: choose them in U0, so that addition errors are divisible by rational q. Every unit modulo pi² is uniquely represented by x~*(1+pi*t~), x in k*, t in k.

By AR79, the two tails are separately fixed by the Weil group over H' (their distinct residue centers cannot be exchanged by Frobenius since each branch radicand belongs to U0). Their one-dimensional character lines in each rotation sector are Weil-stable. Compact-type reduction implies zero monodromy here. On units the weight-normalized rank-one character theta of such a line is the product of the tame quadratic character eta (from sqrt(pi)) and an order-dividing-q character of conductor at most two. The latter is trivial on Teichmueller units and has form xi^tr(c*t) on the first principal-unit quotient, for unique c in k. In other words
 theta(x~*(1+pi*t~))=eta_k(x)*xi^tr(c*t),
where eta_k is the residue quadratic character. When c=0 the conductor is 1, otherwise it is 2. The unramified part remains encoded in theta(pi); we do NOT determine that phase from inertia alone.

Choose the additive character psi to have conductor zero (trivial on the valuation ring and nontrivial on pi^-1 times that ring), with self-dual Haar measure. Since q is zero modulo pi², its evaluations on these two levels have the form
 psi(x~/pi²)=xi^tr(A*x), psi(x~/pi)=xi^tr(B*x)
for unique A,B in k, B!=0. The second assertion follows from nontriviality at the first level. For a weight-normalized rank-one character use Tate's normalized Gauss sum formula with unitary phase theta(pi)/|theta(pi)| if needed. Let u_theta denote this phase. For conductor a the formula is
 W(theta,psi)=u_theta^a * Q^(-a/2) * sum_(z in (O/pi^a)^*) theta(z)^(-1) psi(z/pi^a).
This fixes the additive and reciprocity conventions for the formulas below.

If c=0, the result is the tame Gauss sum
 W(theta,psi)=u_theta * Q^(-1/2) * G(B),
 G(B)=sum_(x in k*) eta_k(x) xi^tr(B*x).
In particular G(B)^2=eta_k(-1)*Q, the classical quadratic Gauss sum identity.

If c!=0, the double sum is
 sum_(x in k*) eta_k(x) xi^tr(A*x) *
   sum_(t in k) xi^tr((B*x-c)*t).
The inner sum is Q if x=c/B and zero otherwise by finite-field additive orthogonality and the nondegenerate trace pairing. Consequently the exact wild formula is
 W(theta,psi)=u_theta² * eta_k(c/B) * xi^tr(A*c/B).
Thus the wild factor separates into a uniformizer phase squared, a quadratic residue sign and an additive phase. The corresponding factor for the inverse character replaces c by -c and u_theta by its inverse. Their product is eta_k(-1), consistently with local duality. In the tame case the product for the dual is also eta_k(-1) by G(B)^2. In a rank-two sector there are two tail lines, and the pairing with its opposite sector recovers the product +1 established in section 2.

This calculation supplies a closed form for the finite sum part of the epsilon factors from AR79, for any residue degree f. It does not evaluate the actual c and u_theta for every arithmetic candidate. One needs local reciprocity and the unramified Frobenius actions to compute those individual phases. In particular the conductor distinction at lambda=7 in AR79 does not imply a distinction of the full root numbers over E.

## 6. Verification and provenance

The verifier performs exact finite-field SL2 determinant, scalar recovery, dual characteristic-polynomial, adjoint and cyclotomic orbit checks. It also checks the tame and wild Gauss sum formulas in the integer coefficient representation Z[xi]/Phi_q, over prime fields and quadratic residue extensions, including F_121. These are synthetic finite-field identities, not actual root-number or L-function computations for number fields. The local/global cancellation theorem follows from the proved representation identities and standard epsilon-factor theory, not from extrapolation of the tests.

Classical references: Tate's thesis (local epsilon factors and Gauss sums), reprinted in Cassels–Frohlich, Algebraic Number Theory (1967); Matthew Bisatt, Explicit root numbers of abelian varieties, Trans. AMS 372 (2019), 7889–7920, DOI 10.1090/tran/7926 (published abstract and sections 2–3 background located); Root numbers and parity phenomena, BLMS DOI 10.1112/blms.12931 (web article section 2); standard local duality as stated in the supplementary exposition https://openmaths.org/courses/LG-GAL/local-l-factors-and-epsilon-factors.html section 5 (this exposition identifies itself as AI-authored; the classical theorem, not its originality, is used). The formulas are elementary applications of these standard facts and the reflection of AR75. No claim of originality for local duality, scalar twist, Gauss sums or the determinant induction identity. The specific application to this mixed descent is PRIORITY UNRESOLVED. No full literature audit or independent mathematical review.

No new family is excluded. No actual compatible AR72 virtual unit, AR69 Hecke certificate, global L-function, or rational point classification computed. The full-root-number proposal over E is closed negatively: it provably cannot discriminate the candidates. A future step should attack the concrete fixed-core arithmetic or seek an independent relation to a Frey representation, rather than pursue neutral tensors and paired signs as a new obstruction.
