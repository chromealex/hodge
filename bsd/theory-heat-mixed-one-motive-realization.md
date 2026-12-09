# BSD — bounded mixed 1-motive realization detects only point Kummer classes

Base a13e7e6a40ae4d94865172624bc49616e1729ca4. We investigate the mixed-motive direction suggested after the symplectic lift. The result is a uniform restriction on geometric realization, not a proof that every strict Selmer class has a bounded realization. It uses standard Deligne 1-motives (torsion-free lattice, semiabelian variety), not a category allowing an arbitrary finite Galois module as a torsion lattice. The latter would make the realization question vacuous. No new primary vanishing or bound on d_p.

## 1. Statement

Let E=E34:y^2=x^3-1156x over Q, and S a fixed finite set of rational primes containing 2 and 17. Fix integers g,B>=1. Consider all Deligne 1-motives M=[u:Y->G] over Q with rank Y<=B, where G is an extension of an abelian variety A by a torus T, dim A<=g, dim T<=B, and A has good reduction outside S. No bound on heights of u, on the semiabelian extension, or on fields of definition of individual lattice points is assumed. The finite Galois actions on Y and the torus cocharacter lattice need not be unramified outside S.

There exists a finite set of primes P(E,S,g,B), independent of the particular M and u, such that for every p outside it:

If a G_Q-module extension W with specified ends
    0 -> E[p] -> W -> F_p -> 0
is isomorphic to a G_Q-subquotient of M[p], then its class belongs to the image of
    E(Q)/pE(Q) -> H^1(Q,E[p]).

This holds without any local Selmer condition. In particular every such Selmer class maps to zero in Sha(E/Q)[p]. Conversely each point Kummer class has a realization of this type already in [Z->E], 1->P (A=E, T=0, trivial lattice rank one). This remains true if one additionally requires a 1-motive with good reduction outside S: a rational point of E extends over every good prime by properness. Thus for these bounded families, the realizable H^1 classes coincide exactly with the point Kummer subspace at all p outside the finite set.

## 2. Uniform finite exceptional set for weight separation

Choose a rational prime l outside S (take l=3 when 3 not in S, in particular S={2,17}). Add l to the excluded primes. The torsion realization of a Deligne 1-motive has functorial exact sequences

    0 -> T[p] -> M[p] -> [Y->A][p] -> 0,
    0 -> A[p] -> [Y->A][p] -> Y/pY -> 0.

The Galois actions on the integer lattice Y and on X_*(T) have finite image in GL_n(Z), n<=B, because the profinite Galois group acts continuously on a discrete finitely generated free group. Every prime divisor p of such an image order satisfies p-1<=B: Cauchy's theorem gives a matrix of order p, whose rational minimal polynomial includes Phi_p. Consequently Y/pY is semisimple for p>B+1 by Maschke's theorem. For every eigenvalue of any element of those finite images, its characteristic-zero value is a root of unity of order d with phi(d)<=B. The set D_B of such d is finite: the prime factor product gives phi(d)^2/d>=1/2, so d<=2 B^2. The same eigenvalue constraints hold after reduction modulo p.

At a lift of arithmetic Frobenius at l, eigenvalues on Y/pY satisfy x^d=1 for some d in D_B, and those of T[p]=X_*(T) tensor mu_p satisfy x^d=l^d. This holds even if the lattice or torus is ramified there. The elliptic Frobenius polynomial P_l(X)=X^2-a_l X+l has all complex roots of magnitude sqrt(l), so its resultants with X^d-1 and X^d-l^d are nonzero integers. Add the prime divisors of all those resultants and of l^d-1 to the exceptional set. Then E[p] cannot be a composition factor of either Y/pY or T[p], and F_p cannot be a composition factor of T[p]. Indeed composition factors of a representation contribute their Frobenius eigenvalues to the ambient characteristic polynomial, even without semisimplicity. At l=3, a_3=0 for E34, P_3(X)=X^2+3. If an eigenvalue alpha is shared with the lattice or torus, squaring alpha^d=1 or alpha^d=3^d gives (-3)^d=1 or (-3)^d=3^(2d) mod p. Thus in this particular case it suffices to exclude prime factors of 3^d-1 and (-3)^d-1 for d in D_B, in addition to 2,3.

For A, the Faltings-Zarhin unpolarized Shafarevich theorem supplies finitely many Q-isomorphism classes of A with the stated dim and good reduction bounds. Apply the residual semisimplicity and residual Hom theorem of Faltings-Zarhin to each of this finite list and to the pair (A,E). Enlarge the exceptional set so that simultaneously A[p] is semisimple and

    Hom_Q(A,E)/p -> Hom_GQ(A[p],E[p])

is surjective. No assertion for every p of a fixed pair is needed. Also enlarge the exceptional set so A[p] has no trivial composition factor: at l its Frobenius characteristic polynomial has value #A(F_l) at 1, nonzero and bounded by (1+sqrt(l))^(2g). At l=3 the simpler bound 8^g suffices. Exclude bad p of E, and retain the established absolute irreducibility of E[p] over Q for good odd p (full CM scalar image over Q(i), with conjugation interchanging the two distinct character lines over an algebraic closure). All exclusions depend only on E,S,g,B. The finite list of abelian varieties and its residual exceptional primes have NOT been computed, and no numerical upper bound for the complete P is claimed.

## 3. Extraction from an arbitrary subquotient, not just a filtered realization

Write V=E[p], and W=N/N' for G_Q-stable submodules N' subset N subset M[p], with its specified ends. The image of N intersect T[p] in W is zero: every composition factor of that intersection is a factor of T[p], whereas W has only V and the trivial character as factors, and the previous paragraph excludes both from T[p]. Hence after quotienting by the torus we may work in U=[Y->A][p], with a submodule N of U surjecting to W via f, and

    0 -> A[p] -> U -> Y/pY -> 0.

Let N_A=N intersect A[p]. Its image under f lies in V because there is no nonzero equivariant map from A[p] to the trivial module. Since V is irreducible, that image is zero or all of V. In the zero case f factors through the image N_Y of N in Y/pY, a semisimple module, so W is split and its extension class is zero.

In the nonzero case the map f|N_A:N_A->V is surjective. Extend it to an equivariant map F:A[p]->V by semisimplicity of A[p]. By the residual Hom surjectivity, F is reduction of an actual homomorphism a:A->E over Q. The composition N->W->F_p factors through a surjective linear map N_Y->F_p. Semisimplicity of N_Y allows us to select an invariant y in N_Y mapping to 1. Invariance means y lies in (Y/pY)^GQ. It lifts to an integral invariant y0 in Y^GQ: average any integral lift over the finite lattice image and multiply the sum by an integer inverse of its order modulo p.

Let U_y be the pullback of U to the trivial line F_p y in Y/pY, with the quotient identified with F_p by y->1, and N_y=N intersect U_y. The map N_y->F_p is onto and its kernel is N_A. Pulling back the geometric lattice morphism along Z->Y, 1->y0, identifies U_y with the p-torsion realization of [Z->A], with 1 mapped to the rational point P_A obtained by projecting u(y0) to A. This is the usual Kummer extension: preimages of 1 in the torsion sequence are the p-division points of P_A, and their Galois differences represent its Kummer class.

The pushout of the sequence for N_y along f|N_A identifies with W (it is a map of extensions inducing the identity on the outer terms). The pushout of U_y along F identifies with the same extension, because the inclusion N_y->U_y and the equality F|N_A=f|N_A induce a map of pushouts which is the identity on both outer terms, hence an isomorphism. The latter pushout is the Kummer extension of a(P_A) by functoriality. Thus the original W represents a rational point Kummer class. This argument makes no semisimplicity assumption on M[p] itself, and does not assume the initial subquotient respects the weight filtration. The conclusion is valid with the specified maps identifying V and F_p: the choices in the argument are made using those maps.

## 4. A special unrestricted-dimension consequence

Suppose instead that Y is any trivial Galois lattice, T is any split torus, and A=E^m for arbitrary m (or an abelian variety equipped with a Q-isogeny to E^m of degree prime to p). There are NO dimension bounds in this subfamily. For every good odd p the absolute irreducibility of E[p] separates V from all one-dimensional factors of Y/p and T[p]; the cyclotomic character is nontrivial, and A[p] is a direct sum of copies of V with no trivial factor. Moreover End_GQ(E[p])=F_p by absolute irreducibility and End_Q(E)=Z, so all maps from E[p]^m to E[p] lift to integer linear combinations of projections. If a prime-to-p isogeny is used, precompose with it and adjust using its dual inverse up to a prime-to-p integer to obtain the same residual Hom surjectivity. Section 3 now applies directly, with no Faltings exceptional set. Thus merely adding arbitrarily many copies of the original elliptic curve and split Tate/lattice pieces does not realize any non-point Kummer class at any such p.

For the previously constructed four-dimensional GSp4 representation R_c in theory-heat-symplectic-strict-lift.md, its quotient by the distinguished cyclotomic line is precisely the extension W_c. If R_c occurs as a subquotient of M[p], then so does W_c. Hence the theorem is a necessary condition on such a mixed geometric lift as well. We do NOT prove that R_c itself has a self-dual 1-motive realization even for point classes; the converse asserted in Section 1 concerns W_c.

## 5. Relation to the actual strict group and the unsolved step

The earlier strict descent identifies C_p, the strict classes at p and the bad places, with a vector space of dimension d_p. Its point Kummer subspace has dimension 2-delta_p, where delta_p is the rank (0 or 1) of the normalized local logarithm row of the known rank-two rational basis. This follows directly by taking the kernel on E(Q)/p of the local Kummer map at p; local Kummer classes at 2,17 are zero for odd good p, as in the earlier notes. Thus, for p outside the finite exceptional set, the realizable part of C_p has exactly dimension 2-delta_p. If every strict class at every sufficiently large p had a subquotient realization with fixed g,B,S, then d_p<=2 for those p and the earlier descent/parity would imply almost-all-p Sha vanishing (indeed C_p would be exhausted by point classes). No such universal realization has been proved; the existence statement would be independent and strong new arithmetic input. In the unrestricted split-isotypic family it is already equivalent to absence of the non-point classes being sought, not a proof of their absence. No exponent bound at the finitely many exceptional p follows from the theorem. No implication of full Sha finiteness without additional primary-finiteness information.

The theorem shows why passing from pure to mixed geometry is not, by itself, the required upper bound. Any hypothetical non-point class at large p can only be realized in the above form by leaving the fixed complexity/ramification family or violating a stated assumption. This does not imply such classes exist or that the more general motivic approach is impossible. In particular it does not bound the rank of the unrestricted strict Selmer group.

## 6. Exact checks and prior art

The companion heat-mixed-one-motive-weight-check.mjs computes D_B and the explicit weight-separation exceptional primes for l=3 and ranks B<=4, factoring the two indicated integers for each allowed order, then checks the corresponding modular inequalities for all primes <=500 not excluded. These checks are only about the weight separation step, not the Faltings-Zarhin list or any global realization. Results:
- B=0: orders 1; weight exclusions 2,3.
- B=1: orders 1,2; weight exclusions 2,3.
- B=2: orders 1,2,3,4,6; weight exclusions 2,3,5,7,13.
- B=3: orders 1,2,3,4,6; weight exclusions 2,3,5,7,13.
- B=4: orders 1,2,3,4,5,6,8,10,12; weight exclusions 2,3,5,7,11,13,41,61,73.
5862 counted checks PASS in the connector JavaScript runtime. No class groups, motives, or new Selmer components computed; no repository-wide test suite or formal proof-assistant verification.

Actual sources retrieved this turn (indexed excerpts, no external PDF opened as a document):
- Zarhin, A finiteness theorem for unpolarized Abelian varieties over number fields with prescribed places of bad reduction, Invent. Math. 79 (1985), 309–321, DOI 10.1007/BF01388976; theorem and abstract indexed at https://www.academia.edu/105928429/A_finiteness_theorem_for_unpolarized_Abelian_varieties_over_number_fields_with_prescribed_places_of_bad_reduction . Publisher text at https://doi.org/10.1007/s40993-026-00757-8 also explicitly states the Faltings-Zarhin unpolarized result.
- Zarhin arXiv:1001.3424, Theorem 4.4 indexed at https://arxiv.org/pdf/1001.3424#page=8, residual semisimplicity for all but finitely many primes. Colliot-Thelene/Skorobogatov, The Brauer-Grothendieck group, chapter 15 p.318 equations (15.6) and (15.7), indexed at https://www.imo.universite-paris-saclay.fr/~jean-louis.colliot-thelene/BGgroup_book.pdf#page=318, explicitly states residual Hom isomorphism for almost all primes and cites Zarhin 1985 based on Faltings. These are published inputs, not new theorems here.
- Jossen dissertation (2009), Definition 1.1.1 and 1.1.2 indexed at https://www.etd.ceu.edu/2009/jossen_peter.pdf#page=14, for the torsion-free Deligne 1-motive definition. The torsion realization exact sequences follow from the multiplication-by-p cone (equivalently the description by pairs of a lattice element and its division point), as used in the previous 1-motive audit. 
- Serre, Bounds for the orders of the finite subgroups of G(k), indexed Minkowski theorem at https://www.college-de-france.fr/media/jean-pierre-serre/UPL3821667391778701726_6___Bounds_for_the_orders.pdf#page=4 . We use only the elementary order-p minimal-polynomial argument and the elementary totient bound, not a stronger theorem.
The earlier project audit theory-stage30-adelic-one-motive-audit.md already explained why actual [Z->E] yields point Kummer classes and compatible polynomials alone do not realize them. The present specialized extension is the arbitrary-subquotient extraction with a finite exceptional set independent of u, T extension, and the allowed A, and the unbounded split-isotypic consequence. All cited general theorems are prior art. A comprehensive novelty search or independent expert review has not been performed. No worldwide priority claim. No new primary vanishing, no global Sha finiteness or BSD.
