# BSD — symplectic residual extensions and a small-prime obstruction to pure geometric lifts

Base 68db40dcbb81a27f42bea2a21dd5a45d3cd7d9cc. We change direction from class-group ranks to residual symplectic Galois representations. There is an unconditional construction of a four-dimensional representation for each strict class, with a unique normalized central lifting class for fixed cocycle and with finite-flat underlying representation at p. The very natural proposal of realizing these as p-torsion of abelian surfaces with fixed bad places fails already at Frobenius 3 for every good p>=11, including for the known strict point classes. This is a genuine limitation of that geometric realization, not a proof of Sha finiteness. No new primary vanishing or bound on d_p.

## 1. Strict classes over Q and notation

Let E=E34:y^2=x^3-1156x, p odd good (p!=17), V=E[p], omega the mod-p cyclotomic character, e:V x V->F_p(1) the alternating nondegenerate Weil pairing in additive notation. Let S={2,17,p,infinity} and G_S the Galois group of the maximal extension of Q unramified outside S. Let C be the subgroup of H^1(G_S,V) whose restriction to H^1(Q_v,V) is zero for v=2,17,p. Away from S it is unramified. It lies in the usual p-Selmer group by good-reduction Kummer theory. At the real place all H^1 vanish as p is odd.

This is the rational strict Selmer group relevant to the earlier class quotient. Over K=Q(i) the earlier good split and inert calculations identify everywhere unramified classes with the strict Kummer group, since the local unramified conditions at p and the bad primes are zero (also at the opposite split p-place the Frobenius minus one is a unit). Conversely the classes in C restrict to these strict classes. Restriction over K/Q of degree two identifies C with the conjugation-invariants of the strict group over K, since two is invertible, including locally. In the split case the two constituents are interchanged; in the inert case multiplication by i interchanges the plus and minus eigenspaces. Thus dim_Fp C=d_p, the selected class rank over F_q. In particular C contains a nonzero strict rational point Kummer class for every such p by the rank-two local row (kernel dimension at least one), without assuming Sha finite. We inherit these earlier descent and actual rank facts; no new rank bound.

## 2. A concrete nonabelian lifting problem

Set W=F_p(1) direct sum V direct sum F_p as a vector space, with pairing

    B((a,v,b),(a',v',b'))=a*b'-b*a'+e(v,v').

The block diagonal action D(g)=diag(omega(g),rho_V(g),1) has similitude omega. For c in V and z in F_p(1) define

    N(c,z)(a,v,b)=(a+e(c,v)+z*b, v+c*b,b).

Direct substitution gives B(Nx,Ny)=B(x,y), and

    N(c,z)N(c',z')=N(c+c',z+z'+e(c,c')),
    D(g)N(c,z)D(g)^(-1)=N(rho_V(g)c,omega(g)z).

The commutator is N(0,2e(c,c')), nontrivial in general since p is odd. For a cocycle c:G_S->V the expression R(g)=N(c(g),z(g))D(g) is a representation exactly when

    z(gh)=z(g)+omega(g)z(h)+e(c(g),rho_V(g)c(h)).

The obstruction is the cohomology class of the displayed cup 2-cocycle in H^2(G_S,F_p(1)); a solution exists iff this class is zero. This uses actual cochains, not just trace deformations.

For c in C the obstruction restricts to zero at all places in S, since c is locally a coboundary and cup products descend to cohomology. Poitou-Tate identifies the kernel of H^2(G_S,mu_p)->sum_(v in S) H^2(Q_v,mu_p) with the dual of the corresponding H^1 localization kernel for F_p. That latter kernel is zero: a character to F_p trivial locally at all S and unramified outside S would define an everywhere unramified cyclic extension of Q, impossible by class number one (including the real place). Thus the obstruction vanishes already in G_S cohomology, so we obtain a continuous representation unramified outside S, with similitude omega, preserving the flag

    0 < F_p(1) < F_p(1) direct sum V < W.

Its quotient W/F_p(1) is the extension 0->V->W/F_p(1)->F_p->0 with class c. This statement works for every strict class, not merely those coming from rational points. It does not construct an irreducible automorphic lift. In fact the same cohomological existence proof works for arbitrary usual Selmer classes using isotropy of local Kummer images under the Weil pairing, but the following local normalization is proved only in the strict case.

## 3. Fixed local normalization and finite flatness

At each finite v in S conjugate the local action by an N(b_v,0) so that its c-coordinate vanishes (possible since c is a coboundary there). The remaining z-coordinate is a local H^1(Q_v,mu_p) class. Changing a global solution z by a global mu_p-cocycle adds its localization to these classes. Local choices of b_v may be fixed once; in this example V^(G_Qv)=0 at all three places by the inherited inertia and nonanomaly checks, so b_v is uniquely determined by the cocycle and there is no ambiguity from invariant vectors.

By Kummer theory H^1(G_S,mu_p)=Z[1/(34p)]^*/(Z[1/(34p)]^*)^p, since the S-integer ring is a PID. Its basis over F_p consists of 2,17,p (the sign is a pth power). Choose this central twist to make the valuation of the local z-class zero modulo p at each of 2,17,p. The adjustment is possible and unique in cohomology because the three basis valuations are the three coordinate vectors. At 2 and 17 the local unit group is p-divisible (the residue unit orders are 1 and 16 and the principal units are pro-residue-characteristic). Hence the local normalized z-class is zero there, and the entire local representation is conjugate to the diagonal action D. At p the normalized z-class is represented by a p-adic unit.

Since c has been locally killed, at p the representation is the direct sum of E[p] and an extension of F_p by mu_p given by this unit Kummer class. Such a unit extension has a finite flat model over Z_p killed by p: over the component labeled j in Z/p use the equation X^p=u^j, with multiplication including the factor u^(-1) when the sum of indices crosses p. The unit u ensures X invertible and finite free rank p on each component. E has good reduction at p, so E[p] is finite flat there as well. This proves finite flatness of the underlying local representation (not a claim about a principal polarization or an abelian-surface model). For fixed cocycle c all normalized central solutions differ by a global coboundary by the same S-unit valuation calculation; this is uniqueness up to central conjugacy for fixed c, not uniqueness of arbitrary deformations.

## 4. A uniform obstruction to the suggested abelian-surface lift

Every constructed representation, including the trivial class and strict classes from actual points, has the same semisimplification mu_p + V + F_p. At any good l different from p its characteristic polynomial is

    (X-1)(X-l)(X^2-a_l(E)X+l) mod p.

Thus usual characteristic polynomials of Frobenius cannot distinguish the strict Kummer classes. Nontrivial extension data is essential, not a different trace congruence.

Suppose an abelian surface A/Q has good reduction at 3 and A[p] is isomorphic to such a representation for p>=11 (p!=17). No assumption on irreducibility of A or principal polarization is needed. Its characteristic polynomial at 3 is X^4-s X^3+c X^2-3s X+9 with s,c integers. By the Weil theorem its roots have complex absolute value sqrt(3), and by reciprocal pairing it factors over R as (X^2-a X+3)(X^2-b X+3), with real a,b in [-2sqrt(3),2sqrt(3)], s=a+b, c=ab+6. This also covers real roots with even multiplicity, as follows from the real Weil polynomial of an abelian variety over a finite field. Hence |s|<=4sqrt(3)<7 and s is an integer.

E34 has a_3=0, verified by counting four points over F_3. The required residual polynomial is (X-1)(X-3)(X^2+3) = X^4-4X^3+6X^2-12X+9. Therefore s=4 mod p and c=6 mod p. For every p>=11 the integer |s-4|<=10 forces s=4. Now a,b in [-2sqrt(3),2sqrt(3)] with sum four have product between 8sqrt(3)-12 and 4 (minimum at the endpoints of the allowed interval, maximum at a=b=2). Thus

    8sqrt(3)-6 <= c <= 10,

so c belongs to {8,9,10}. No such c is 6 mod p for p>=11. Contradiction.

This proves no abelian surface with good reduction at 3 realizes this residual type for p>=11, independently of whether c is zero or nonzero. In particular no abelian surface with good reduction outside {2,17} can do so. The conclusion even rules out realizing only the given semisimplification. It does NOT prove absence of characteristic-zero automorphic GSp4 lifts of other weights or ramification, nor of more complicated motives, nor of the underlying strict classes: at least one such class is known from the rational points. This is a direct falsification of the proposed uniform pure abelian-surface realization route, not a missing modularity theorem to be assumed. The local finite-flat property alone cannot impose purity of weight one globally.

## 5. Exact checks and sources

Replay node bsd/heat-symplectic-strict-lift-check.mjs. Exact arithmetic verifies the symplectic pairing on a basis for all p^3 unipotent elements at p=3,5,7,11, the multiplication formula on every pair of translation vectors with deterministically chosen central entries, and diagonal similitude action on a basis. Enumerates all 63 integer pairs satisfying the outer real-Weil inequalities at 3, verifies the three coefficients with trace four, and checks congruence filters at several small primes. These are finite algebra/inequality checks, not computations of global cocycles or proof assistant verification. The uniform obstruction follows from the short inequality proof above, not extrapolation. Total counted checks: 106699. No full repository suite, no numerical Sha result, no independent expert review.

Source audit on 2026-12-09: Milne, Arithmetic Duality Theorems, I.4.10 (standard finite-S Poitou-Tate statement; secondary reading-list explanation retrieved at https://teoyujie.org/essays/mathematics-reading-list/arithmetic-duality-theorems/; original book not independently opened); indexed Poitou-Tate statements of Schmidt's arithmetic-scheme article and Ciperiani-Stix global duality corroborate the framework. Andrew Snowden, Lecture 8: Elliptic curves over DVRs, https://websites.umich.edu/~asnowden/teaching/2013/679/L08.html (indexed Kummer finite-flat unit construction); the unit model is also given explicitly above. Zieve's indexed Lemma 2 in Mathematics of Computation gives the real-Weil inequalities for surfaces via Rück; here only necessary inequalities are used and derived from the reciprocal root pairing. Local Kummer isotropy is standard (The Failure of Galois Descent for p-Selmer Groups of Elliptic Curves, Remark 4.5, indexed publisher text). No PDF was opened as a document. Heisenberg parabolics, Galois cohomological lifting obstructions, finite flat Kummer extensions and Weil polynomials are classical. No exhaustive novelty audit; record the specialized construction and explicit obstruction, not a claim of unprecedented theory.

The remaining independent arithmetic goal d_p<=2 is untouched. In particular a finite-dimensional Hecke trace space cannot count extensions between fixed residual constituents, and the simple pure geometric-lift approach is false even for strict point classes. Do not treat further equivalent formulations as a uniform proof. No new primary component closed.
