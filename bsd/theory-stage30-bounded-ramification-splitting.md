# BSD — bounded-ramification Galois splitting: a quadratic period-degree obstruction

Follow-up to theory-stage30-minimal-abelian-splitting-audit.md at df3f9feb. We combine the known rank bounds in the two distinguished CM towers with corestriction in two independent directions. The result is a necessary quadratic degree lower bound for a class to split over an abelian p-extension of K normal over Q with fixed ramification support. Unlike the preceding regular-representation lemma, it applies even to splitting fields that are not of minimal degree. We do not prove existence of a splitting field in this class, rule out arbitrary splitting fields, or prove a new rank equality. No numerical experiment or formal proof-assistant verification was performed; no claim of mathematical priority is made.

## 1. Verified arithmetic input

Work with E=E_n:y^2=x^3-n^2*x over Q, K=Q(i), a fixed good split prime p>=5, and root number +1 of E/Q. Let K^+, K^- denote respectively the cyclotomic and anticyclotomic Z_p-extensions of K. Let K_infty=K^+K^-.

- H. Darmon and Y. Tian, Heegner points over towers of Kummer extensions, author PDF https://www.math.mcgill.ca/darmon/pub/Articles/Research/47.Tian/paper.pdf . Theorem 1.2 on printed p.2 (PDF index 1 visually inspected) states the Kato–Rohrlich bounded-rank theorem over the rational cyclotomic tower. Apply it to E and its quadratic twist by the character of K/Q; the rank over each finite cyclotomic layer of K is the sum of those two ranks by quadratic descent. Thus the ranks over K^+ are bounded. This does not rely on finite Sha.
- A. Agboola and B. Howard, Anticyclotomic Iwasawa theory of CM elliptic curves, Ann. Inst. Fourier 56 (2006), 1001–1048, DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/cm1-final.pdf . Printed pp.2 and 33 (PDF indices 1 and 32) were visually inspected. The introduction gives torsion of both ordinary CM Selmer duals over K^- in the even-sign case; Proposition A.5 gives the corresponding finite-layer control. For a finitely generated torsion one-variable Iwasawa module the Q_p dimensions of finite-layer coinvariants are bounded by its distinguished polynomial degrees. Control and the Kummer injection therefore give bounded Mordell-Weil ranks over K^-. This uses no finiteness of the base Sha.
- Section 1 of Agboola–Howard also describes K_infty as the unique Z_p^2-extension of K. The ray-class argument below proves the precise finite-torsion extension needed here.

We deliberately do not infer bounded ranks throughout the compositum K_infty from bounded ranks in the two axes. Mixed characters are not controlled by those two statements alone. The following proof uses only the individual towers.

## 2. Uniform capitulation bound in each pure tower

For either tower K^s (s=+ or -), write K^s_j for its unique degree-p^j layer. Since the ranks are nondecreasing bounded integers, choose c_s>=0 such that they are constant for j>=c_s.

There is no p-primary torsion in E over any finite Galois p-extension of K. As in earlier notes, the two residual CM characters have values in F_p^*, each nontrivial at the corresponding connected prime's inertia group by good ordinary reduction and the determinant. Restricting to a subgroup of p-power index cannot kill either nontrivial prime-to-p character. Thus E(L)[p]=0 for every such extension L.

We claim that for every j the kernel of restriction
    H^1(K,E)[p^infinity] -> H^1(K^s_j,E)
is killed by p^c_s. For j<=c_s this follows from corestriction or further restriction to K^s_c_s. For j>c_s, set F=K^s_c_s, L=K^s_j and G=Gal(L/F). The free Mordell-Weil group E(L)/tors is fixed by G: its rationalization equals that of E(F), because the ranks are equal and the inclusion is injective. The finite torsion group has prime-to-p order. Its H^1(G, tors) vanishes by averaging, and H^1 of G with the trivial free abelian module is Hom(G, E(L)/tors)=0. The long exact group cohomology sequence therefore gives H^1(G,E(L))=0. Inflation-restriction shows that H^1(F,E)->H^1(L,E) is injective. Any class from K killed in L is consequently killed in F; corestriction from F gives the stated uniform bound.

The bound applies to the whole p-primary Weil–Chatelet group, in particular Sha. The constants c_+,c_- exist for this fixed E,p. We have not made them effective, and do not claim that they are zero.

## 3. Fixed ramification support and conjugation-stable fields

Let S be a fixed finite set of finite places of K, closed under complex conjugation and containing the primes above p. Let F_S be the maximal abelian pro-p extension of K unramified outside S. Class field theory gives
    Gal(F_S/K) ~= Z_p^2 plus a finite p-group T_S.

For completeness, take the inverse limit of ray class groups supported on S and their p-primary parts. The class number of K is one and its global units have order four, prime to p. At the two split p-places the principal local units are each Z_p. At each place v of residue characteristic different from p the pro-p part of the local unit group is finite (the higher principal units are pro-residue-characteristic). Hence the ray-class limit has the indicated form; its torsion subgroup is finite. Quotienting by that torsion gives the compositum of all Z_p-extensions of K, which is K_infty: the cyclotomic and anticyclotomic directions are independent, with complex conjugation acting respectively as +1 and -1, and their product exhausts the two-dimensional quotient. Put t_S=v_p(|T_S|). Thus [F_S:K_infty]=p^t_S, independent of any splitting field chosen below.

Take a finite abelian p-extension L/K unramified outside S, and assume L is normal over Q (it is preserved by complex conjugation). Put M=L intersect K_infty and t=v_p([L:M]), so 0<=t<=t_S.

The quotient Gal(M/K) of Gal(K_infty/K)=Z_p^2 is stable under the involution of complex conjugation. Since p is odd, the projections (1+c)/2 and (1-c)/2 preserve its defining closed subgroup and decompose the quotient into its two eigensummands. Each is a quotient of one Z_p factor, hence cyclic. It follows that
    M=M_+ M_-,
where M_+ is the degree-p^a layer of K^+ and M_- is the degree-p^b layer of K^-, for some a,b>=0. Their intersection is K. In particular
    v_p([L:K])=t+a+b,
    v_p([L:M_+])=t+b,
    v_p([L:M_-])=t+a.

Normality over Q is essential: a general abelian extension of K in K_infty can correspond to a mixed direction and need not contain a large layer of either pure tower.

## 4. Quadratic period-degree lower bound

**Proposition.** Let xi in H^1(K,E) have exact order p^m and split over an L as in section 3. Then
    v_p([L:K]) >= 2m - t_S - c_+ - c_-.

Proof. Restrict xi to M_+. Its restriction further to L is zero by hypothesis. Corestriction from L to M_+ gives
    p^(t+b) res_(M_+/K)(xi)=0.
By section 2 the restriction kernel in this pure tower is killed by p^c_+, hence
    p^(t+b+c_+) xi=0.
Likewise p^(t+a+c_-) xi=0. Exact order p^m gives
    m<=t+b+c_+,
    m<=t+a+c_-.
Adding and using a+b+t=v_p([L:K]) proves
    2m<=v_p([L:K])+t+c_++c_- <= v_p([L:K])+t_S+c_++c_-.
This is the assertion.

Equivalently, if C represents xi and has an L-point under these restrictions, then
    [L:K] >= p^(2m)/(p^(t_S+c_++c_-)).
This is a necessary lower bound on field degree, not on discriminant or the canonical height of any given point. It also applies to nonminimal splitting fields. It is unconditional for the specified class of fields and curve hypotheses; no Katz initial-form calculation, new character nonvanishing hypothesis, or rank-two assumption enters it.

For a period-sized extension [L:K]=p^m, this gives m<=t_S+c_++c_-. Thus a tower of classes of growing periods cannot be split by minimal-degree abelian p-extensions normal over Q with a fixed set of ramified primes. This is stronger than merely noting that a minimal extension must have every rational character in its Mordell-Weil representation (previous audit), because the pure-tower rank estimates are established here and because the bound covers nonminimal fields too. We do not claim a uniform bound when S or p changes.

## 5. Consequence for general abelian fields of bounded ramification

There is a further restriction that does not require L itself to be normal over Q. Assume xi is the restriction of a p-primary class over Q (the case of interest in the project), so it is invariant under complex conjugation. Restriction preserves its exact p-power order because [K:Q]=2 is prime to p.

Let L/K be any finite abelian p-extension unramified outside S splitting xi, d=v_p([L:K]), and L^c its conjugate. The conjugate extension also splits xi. Their compositum N=LL^c is an abelian p-extension of K, normal over Q, unramified outside S and splitting xi. Write i=v_p([L intersect L^c:K]). Since the extensions are Galois over K,
    v_p([N:K])=2d-i.
Apply the proposition to obtain
    i <= 2(d-m)+t_S+c_++c_-.

In particular, for minimal degree d=m the intersection of L with its conjugate has bounded degree p^(t_S+c_++c_-), even as m grows. Such a field cannot be conjugation-stable at arbitrarily large m. This describes what mixed splitting fields would have to look like; it does not rule them out. There is no contradiction from passage to the compositum, because its degree can grow quadratically already.

## 6. Status and stop rule

This argument excludes one concrete class of candidate minimal splitting fields at high primary depth, and gives necessary degree and intersection bounds for more general ones with fixed ramification. It neither supplies splitting fields in the allowed class nor proves an upper bound on the degrees needed there. Period-index equality supplies splitting fields of degree p^m with no guarantee of abelianity, normality over Q or fixed ramification. It cannot be combined directly with the lower bound. Nor does the canonical-height gap provide those missing properties.

Accordingly no independent exclusion of Q/Z in Sha, no new rank equality, and no proof of BSD have been obtained. The broad sequence of alternative approaches has not yielded a viable construction of the missing arithmetic input. Record the present precise limitation, and retain the stop rule of theory-stage30: do not claim an advance on the conjecture by generating more equivalent criteria. Any further proof attempt needs a genuine independent new theorem controlling splitting fields or global point origin.
