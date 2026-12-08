# BSD — finite derived Heegner congruences and the archimedean augmentation obstruction

Continuation of theory-rank-two-complex-cyclotomic-rigidity.md at 4febbe72. We return to the missing higher-rank archimedean comparison, rather than producing more rank-two examples. We derive a finite-level congruence for the actual derived cohomology class under the hypotheses of its construction, and prove why ordinary real Heegner heights and a canonical finite-level division do not by themselves recover that class. No new higher Gross-Zagier theorem is claimed.

## 1. Source scope

Miquel Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, actual text checked at Theorem 4.2, Lemma 5.2, section 5.4, section 5.5 immediately before Theorem 5.7, Theorem 5.9 and Questions 9.3(1). The author explicitly asks for an archimedean identity for the derived Heegner or elliptic-unit class. Theorem 5.9 is a p-adic identity under the hypotheses of section 5.1; it is not the requested archimedean formula. In particular we do not assert that those auxiliary-field hypotheses have all been verified for E_210 or E_34.

The setup of section 5.5 is a norm-compatible regularized Heegner cohomology class kappa in H^1_Iw(F_infty^a,T_p E) with kappa(0)=0. Under its hypotheses it is divisible by T_a=sigma-1 and has a compatible quotient kappa', whose augmentation D=kappa'(0) belongs to E(F) tensor Z_p. These are inputs from the cited construction, not proved by the group-ring argument below. The divisibility is stronger than vanishing of the bottom specialization alone for an arbitrary inverse system. We use exactly the stated divisibility, not a division by an arbitrary finite-level augmentation element.

## 2. Finite congruence and precision

Fix an odd prime p, an elliptic curve over a number field F with E(F)[p]=0, and a Z_p-extension F_infty/F with topological generator sigma. Write F_n for its degree M=p^n layer, G_n for its Galois group, and use sigma also for its image in G_n. Let T=T_p E. Suppose norm-compatible classes z_n,y_n in H^1(F_n,T) satisfy z_n=(sigma-1)y_n and y_0=D. Thus corestriction from F_n to F sends y_n to D. These are the properties just recalled for the derived Heegner construction when its hypotheses hold.

Put N_n=sum_(j=0)^(M-1) sigma^j and K_n=sum_(j=0)^(M-1) j*sigma^j in Z_p[G_n]. Direct cyclic reindexing gives
    K_n*(sigma-1)=M-N_n.
The standard restriction-corestriction formula gives N_n*y_n=res(D). Consequently the exact identity in H^1(F_n,T) is
    K_n*z_n=M*y_n-res(D),
and reducing modulo M gives
    res(D)=-K_n*z_n mod M.
It is important that the restriction on the left is included, and that this equality is a congruence of cohomology classes, not an equality of actual rational points. It does not require finite primary Sha over every anticyclotomic layer. In particular the y_n need not be known to be Mordell-Weil classes at every layer. If the z_n are the Kummer images of regularized Heegner points, the right side is obtained by the weighted sum of those points in their p-adic completion.

The class D modulo M is uniquely determined by the right side. Indeed E(F_n)[p]=0: if its finite set of p-torsion had nonzero elements, its cardinality would be divisible by p; a p-group action has number of fixed elements congruent to total cardinality mod p, contradicting E(F)[p]=0. Hence E(F_n)[p^n]=0 as well. By inflation-restriction the map H^1(F,E[p^n])->H^1(F_n,E[p^n]) is injective. The exact sequence T --M--> T -> E[p^n] identifies H^1(F,T)/M with a subgroup of H^1(F,E[p^n]), and likewise over F_n. It follows that restriction on the quotients by M of H^1(T) is injective. When D belongs to E(F) tensor Z_p, the Kummer exact sequence injects its quotient by M into H^1(F,E[p^n]) and the same uniqueness applies to its Mordell-Weil lattice coordinates. One can equivalently use saturation of base points under p-division in F_n: if M P is fixed, then M*(gP-P)=0 forces P fixed, since E(F_n)[M]=0.

Thus any finite layer n recovers D mod p^n, provided the actual z_n and the exact reduction maps are computed. If one of these residues is nonzero, D is nonzero. Compatible residues at all levels determine D in the base p-adic Mordell-Weil lattice. This is a finite precision criterion of the type used in derived Heegner computations, not a claim of novelty in the Kolyvagin derivative operator or a method to compute z_n from complex derivatives. The formula is independent of the arbitrary choice of a finite-level solution y_n, provided the known norm-compatible lift exists; changing y_n by an invariant integral element changes its trace by M times that element (or use uniqueness of restriction mod M). It is not a proof of the existence of the lift.

## 3. What real finite-level division can and cannot recover

Let V be any real finite-dimensional representation of the cyclic group G of order M equipped with a positive definite G-invariant symmetric form h, e.g. E(F_n) tensor R with the absolute Neron-Tate pairing. On V define e_0=N/M, the orthogonal projection onto V^G. The operator sigma-1 is invertible on ker(e_0) and zero on V^G. For z of trace zero its unique solution q of (sigma-1)q=z in ker(e_0) is
    q=K*z/M.
Every solution is q+w with w invariant. In particular the canonical orthogonal solution has trace zero, regardless of the trace of the original solution. For any solution y one has the exact identity
    h(y,y)=h(q,q)+h(N*y,N*y)/M^2.
Thus the real orthogonal primitive removes exactly the invariant component that the derived specialization seeks to retain. The problem is not an ordinary numerical precision loss.

For additional clarity, complexify V and extend h to a Hermitian form. The character projections e_chi=(1/M)sum_g conjugate(chi(g))*g are pairwise orthogonal. For every nontrivial chi,
    e_chi*q=e_chi*z/(chi(sigma)-1).
It follows that
    h(q,q)=sum_(chi!=1) h_C(e_chi*z,e_chi*z)/|chi(sigma)-1|^2.
Even complete knowledge of the nontrivial character heights on this finite level, of the type furnished by ordinary Gross-Zagier when its hypotheses hold, gives only the real norm of q, not the invariant component of y. Adding an arbitrary real invariant vector to y changes its trace and generally its height but leaves z and every one of its character heights unchanged. For compatible solutions in an inverse system of rational or real representations, such an ambiguity also persists if no integral condition is imposed: a fixed invariant vector w in the base changes level n by res(w)/p^n, whose trace to the preceding level is the corresponding change there. This is precisely where a p-adic integral structure matters. We do not claim that a real solution exists for the actual p-adically regularized Heegner points: their coefficients lie in Z_p and cannot in general be interpreted as real scalars.

There is also a group-ring explanation. For a finite cyclic group and its integral augmentation ideal I, I/I^2 is cyclic of order M, generated by sigma-1: the relation (1+T)^M-1 has linear term M*T. In a real or rational group ring M is invertible, so I=I^2; equivalently the group algebra is semisimple and I is an idempotent summand. In the completed integral Iwasawa algebra Z_p[[T]], the augmentation quotient (T)/(T^2) is instead free of rank one over Z_p. The p-adic class is extracted through the compatible integral torsion quotients, not a first derivative in a finite real group algebra. At a fixed real layer an analytic lift of a finite group-ring polynomial in a real variable is not canonical: adding a multiple of X^M-1 leaves its character values unchanged but changes its derivative at X=1. These elementary statements do not rule out an archimedean formula involving a new arithmetic cycle or additional controlled height data.

## 4. Galois symmetry of heights

Over an imaginary quadratic F, E(F) tensor R splits into plus and minus eigenspaces for complex conjugation. Every ordinary real Neron-Tate pairing is Galois-invariant, so the two eigenspaces are orthogonal: h(P,Q)=h(P,-Q)=-h(P,Q) for P plus and Q minus. In contrast the anticyclotomic p-adic height changes sign under conjugation, and its mixed block is precisely the one used in the determinant in the cited section 5.4. Consequently simply replacing that anticyclotomic mixed pairing by an ordinary real height produces a zero block, and cannot preserve the rank-three cubic determinant coefficient used in Theorem 5.9. This rules out a literal substitution of real height in that specific formula, not all higher-rank height constructions.

## 5. Remaining research task

The new congruence offers a concrete way to certify the p-adic derived vector using finite Heegner data and injective restriction. It still does not evaluate the complex second derivative. An archimedean formula must contain new information beyond finite real orthogonal primitive heights, such as a genuinely different arithmetic cycle or a comparison controlling the invariant trace component. The earlier finite complex and ordinary p-adic certificates establish rank equality independently on two particular cyclotomic towers, not this new comparison. The auxiliary extension here is anticyclotomic and must not be confused with those cyclotomic towers.

Handoff: proven exact group-ring identity, injectivity and finite precision statement under the stated norm-compatible cohomological lift; proven real orthogonal primitive ambiguity and height symmetry. The companion JS regression runs exact integer tests on synthetic regular representations, not actual Heegner points or real L-values. No full repository suite, formal proof assistant, independent proof of the cited preprint, computation of derived Heegner points, general complex comparison or BSD proof. The group-ring formulas are elementary, no priority claim. Next: if pursuing this route, choose an auxiliary field satisfying the hypotheses of section 5.1 and verify actual derived-class residues; a new cross-realization input remains indispensable even if all these residues are computed.
