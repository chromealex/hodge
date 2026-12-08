# BSD — all-direction rank input and ramification cost of abelian splitting

Follow-up to theory-stage30-conjugate-splitting-countermodel.md at 478ecd33. The purpose is to verify the existing mixed-direction Mordell–Weil bound and to obtain a quantitative consequence that does not impose a fixed ramification set or normality over Q. We find a clear published formulation of the rank input, but still cannot inspect Greenberg's original lecture chapter. The deduction below explicitly identifies this literature input. It neither supplies abelian splitting fields nor excludes the divisible subgroup of Sha. No new rank equality, numerical experiment, code test, machine-formalized proof, or originality claim is made.

## 1. Source status

R. Gajek-Leonard, J. Hatley, D. Kundu, and A. Lei, On a conjecture of Mazur predicting the growth of Mordell–Weil ranks in Z_p-extensions, Math. Res. Lett. 32 (2025), 1877–1912, DOI 10.4310/MRL.260113175711. Author-hosted published PDF https://www.math.union.edu/~gajekler/GHKL.pdf . Printed p.1878 (PDF index 1) visually inspected. In its introductory paragraph discussing the CM case, the article reports bounded Mordell–Weil rank in every non-anticyclotomic Z_p-extension of the CM field. That statement has no stated assumption of finite Sha. The introductory assertion is distinct from the sufficient conditions for non-CM cases in the article's own main theorems, which do assume finite Sha in certain cases. We take the CM rank statement in this published formulation as the arithmetic input to the corollary below.

The article refers to Greenberg, Introduction to Iwasawa theory for elliptic curves, IAS/Park City Math. Ser. 9 (2001), 407–464, Theorems 1.7–1.8, DOI 10.1090/pcms/009/06. We checked the author's research page and attempted his actual linked Park.ps (https://sites.math.washington.edu/~greenber/Park.ps), and the AMS endpoints, but were unable to retrieve the original chapter for direct inspection. The 1999 LNM chapter with a similar title is not the same source. Thus we have better published confirmation of the cited result and the absence of a stated Sha-finiteness assumption in that formulation, not an independent verification of the original proof. The previous countermodel is not a counterexample to this arithmetic rank theorem.

A. Agboola and B. Howard, Anticyclotomic Iwasawa theory of CM elliptic curves, Ann. Inst. Fourier 56 (2006), 1001–1048, DOI 10.5802/aif.2206, https://web.math.ucsb.edu/~agboola/papers/bisi_aif_2006.pdf , printed p.1002 (PDF index 2 visually inspected). This gives the two-variable ordinary CM Selmer cotorsion theorem of Coates and the even-sign anticyclotomic cotorsion deduction. These are valid independently of Sha finiteness. Conjugation gives the other CM constituent.

P. Monsky, On p-adic power series, Math. Ann. 255 (1981), 217–227, Theorem 2.6. For the precise statement see K. F. Lai, I. Longhi, K.-S. Tan, F. Trihan, Pontryagin duality for Iwasawa modules and abelian varieties, https://arxiv.org/pdf/1406.5815 , Theorem 3.2.5 on p.11 (PDF index 10 visually inspected). Its assertion on finite-order zeros is used, not a purported restriction on the number of arithmetic points.

## 2. Uniform capitulation bound on the two-variable tower, taking the published rank input

Fix E=E_n:y^2=x^3-n^2*x over Q, K=Q(i), p>=5 a good split prime, and even analytic sign of E/Q. Let K_infty/K denote the Z_p^2-extension with Galois group Gamma. By the rank statement just quoted and the even-sign anticyclotomic result, take as input that E has bounded Mordell–Weil rank in each Z_p-extension of K. We do NOT infer from this that the rank is bounded throughout K_infty. Translated character flats can produce additional growth.

The stage19 uniform ray-tower capitulation argument now supplies a fixed c>=0 such that every p-primary xi in H^1(K,E) splitting in a finite subextension of K_infty is killed by p^c. We give the mechanism for clarity.

The full p-primary Selmer dual over K_infty is finitely generated torsion over Z_p[[Gamma]] by Coates and conjugation, and therefore admits a nonzero actual annihilator f (multiply annihilators of a finite generating set). Every finite Mordell–Weil character occurs in the zero set of f, up to inversion of characters, by the finite-layer restriction injection and Kummer exactness as in stage19. There is no p-primary rational point torsion over a Galois p-extension of K: both residual split CM characters have values in F_p^* and are nontrivial at their respective connected primes. They cannot become trivial after restricting to a subgroup of p-power index.

Monsky gives a finite union of proper flats covering the character support. Enlarge points to lines, and invert the flats if needed. A line has the equation chi(gamma_i)=zeta_i for a primitive gamma_i in Gamma. If zeta_i has exact order p^a>1, Phi_(p^a)(gamma_i) annihilates every character on that line; its augmentation is p. For a homogeneous line zeta_i=1, every Mordell–Weil eigenvector on it descends rationally to the corresponding fixed Z_p-extension of K, by taking invariants. Boundedness of rank in that tower implies stabilization of its rational point spaces at some finite level. Therefore only finitely many nontrivial Mordell–Weil characters on this line can occur across all finite fields. For each of these characters choose a group element on which its value has nontrivial exact order p^b, and use Phi_(p^b) of that group element. Each such factor has augmentation p. The product A of the finite list of factors kills every nontrivial Mordell–Weil character over every finite M in K_infty; epsilon(A)=p^c for one fixed c. No assumption of the absence of pseudo-null submodules is needed, since f was an actual annihilator.

If xi splits in M, write G=Gal(M/K) and use inflation-restriction to represent xi by a cocycle d in H^1(G,E(M)). The finite torsion subgroup B of E(M) has prime-to-p order, so its H^1 under G vanishes and the map to H^1(G,E(M)/B) is injective. The rationalization of d is a coboundary by averaging, hence has no invariant component. The image of A in Z[G] therefore kills the projected cocycle pointwise in the torsion-free lattice. Since G is abelian, group-ring action on H^1 is by augmentation: for h in G, h*d(g)-d(g)=(g-1)d(h). Thus p^c xi=0. This reproves the required stage19 conclusion. It is a deduction from the published all-direction rank input, not a new proof of that input. The constant c is not made effective.

## 3. Quantitative cost for arbitrary abelian splitting fields

Let xi in H^1(K,E) have exact order N=p^m. Suppose it splits over a finite abelian p-extension L/K, with no restriction on the ramified primes. Put d=v_p([L:K]). Let M=L intersect K_infty and t=v_p([L:M]). Since cor res is multiplication by degree, p^t res_M(xi)=0. Thus the preceding bound implies
    p^(t+c) xi=0,
and consequently
    t >= max(0,m-c).                                      (1)
In particular if d=m+k, then
    [M:K] <= p^(k+c).
This bound holds without L being normal over Q. It shows that the unramified-outside-p part of a nearly minimal splitting field cannot account for the increasing order of the class.

The maximal abelian pro-p extension of K unramified outside the primes over p is exactly K_infty. Indeed K has class number one and unit group of order four, prime to p. The pro-p ray class limit is the product of the principal unit groups at the two split p-places, each isomorphic to Z_p. The full extension therefore has Galois group Z_p^2, with no additional finite torsion factor. The fixed field of the subgroup generated by inertia at all places v not above p in Gal(L/K) is the maximal subextension of L unramified outside p, which is exactly M. Hence these inertia subgroups generate Gal(L/M).

For each ramified v not above p put e_v=|I_v|. They are powers of p. Because the extension is abelian and the residue characteristic is not p, local class field theory identifies inertia with an image of the residue-field multiplicative group: higher local units have residue-characteristic-power finite quotients and do not contribute. Thus
    e_v divides (Norm(v)-1).
Since the inertia subgroups generate Gal(L/M) and commute, their product maps onto this group. Combining with (1),
    product_(v not above p) e_v >= p^t >= p^max(0,m-c).    (2)
Equivalently the sum of the tame inertia exponents is at least m-c. This is a necessary ramification condition rather than a bound on the number of ramified primes. One prime with large residue-field unit group could supply much of the contribution. If L/K is cyclic, the subgroup generated by its inertia subgroups has order equal to the largest of their orders; for m>c, at least one v not above p must satisfy
    e_v >= p^(m-c),  Norm(v) >= p^(m-c)+1.

For every fixed finite ramification set S, the right side of the inequality product e_v <= product_(v in S, v not above p) p^v_p(Norm(v)-1) is bounded independently of m. Thus no class of arbitrarily high order can split in abelian fields with that fixed support, not even with arbitrarily large field degrees. This conclusion needs the all-direction arithmetic input in section 2; it is stronger than the earlier quadratic-degree bound that relied only on the two pure towers.

## 4. Root discriminant lower bound

Write rd(L)=|disc(L/Q)|^(1/[L:Q]). In a finite Galois extension L/K, tame ramification at v contributes to the relative discriminant the exponent [L:K]*(1-1/e_v). Thus the relative discriminant formula and rd(K)=2 yield
    rd(L) >= 2 * product_(v not above p, e_v>1) Norm(v)^((1-1/e_v)/2).
The omitted factors over p are at least one. Each e_v>1 is at least p, and Norm(v)>=e_v+1>e_v. Consequently
    rd(L) >= 2 * (product_(v not above p) e_v)^((1-1/p)/2)
          >= 2 * p^((1-1/p)*max(0,m-c)/2).               (3)

The argument extends to any finite abelian splitting extension L/K, not necessarily of p-power degree. Take its maximal p-power subextension L_p/K. The index [L:L_p] is prime to p. Corestriction shows that the p-primary class already splits in L_p, and absolute root discriminant cannot decrease under extension (relative discriminant norm is at least one). Apply (3) to L_p. For fixed E,p and growing period N=p^m, this gives the lower bound of order N^((1-1/p)/2), up to a fixed positive multiplicative factor. This is independent of normality over Q and of any a priori ramification support. We are not claiming this lower bound for arbitrary nonabelian splitting fields.

## 5. What is still missing

Neither the earlier period-index equality nor the existing unconstrained small-discriminant splitting-field theorem guarantees an abelian field. They cannot be combined directly with (3), which is specifically a bound on abelian splitting fields. Even a theorem ensuring some abelian points at each depth would not guarantee bounded root discriminant. We have not proved such an upper bound or the existence of the requisite fields. We also have not established the original Greenberg proof independently; the new quantitative deductions explicitly rest on the stated published rank result.

The all-prime objective remains open. This note identifies a concrete necessary arithmetic cost of abelian capitulation, not an exclusion of a copy of Q/Z in Sha. No new rank equality or proof of general BSD follows. Retain the stop rule of theory-stage30.md: further work must supply an independent missing arithmetic input, not merely rename or strengthen necessary conditions and count them as progress through the conjecture.
