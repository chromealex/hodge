# BSD — common Selmer lattices, persistent torsors, and the rank-defect problem

Continuation of theory-rank-two-zeta-tensor-motive-audit.md at 718d3e70. Instead of another finite coefficient computation, examine a possible common arithmetic realization suggested by Kezuka and Zagier. We prove elementary but exact integral criteria for common compact Selmer lattices, identify the finite-level classes not captured by such a lattice, and explain why algebraic points on marked torsors do not automatically supply the additional rational directions. These results do NOT prove the rank-defect formula or BSD.

## 1. Scope and actual source check

Y. Kezuka and D. Zagier, A Birch–Swinnerton-Dyer dichotomy, https://people.mpim-bonn.mpg.de/zagier/files/preprints/BSD_Dichotomy.pdf, Conjecture 1 on printed page 4 and Section 6 on pp.12–13. Actual PDF text and images of zero-based pages 2,3,11,12 checked this turn. Their conjecture separates three statements: independence of the primary divisible coranks t_p from p, equality of that common number with the analytic minus algebraic rank, and finiteness of the reduced Sha. In Section 6 they suggest an enlarged integral group with an extended height pairing and consider points over various Q-algebras and on locally soluble torsors. They explicitly do not have a candidate for this group; they also report Xiao's observation that the Galois coinvariants of algebraic points modulo torsion have only the rational Mordell–Weil rank. We do not present that observation as a new discovery.

The paper's conjecture is not a theorem; in particular one finite primary Sha group does NOT presently imply complex rank equality in general. See also Calonge Fabregat, arXiv:2611.09192, actual abstract checked this turn, which explicitly leaves the rank-two real/p-adic quotient comparison conjectural. Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, DOI 10.2969/jmsj/90699069, Theorem 7.8, p.911, PDF index 56 visually inspected: the determinant construction provides the Kato element on the p-adic side under its stated hypotheses, and the proof of Theorem 7.6 separately assumes Conjecture 4.8 for the real comparison. We do not infer that comparison or remove its order issue.

Throughout let E/Q be any elliptic curve, A=E(Q), r=rank A, D=Sha(E/Q), and D_p=D[p^infinity]. Every D_p is a cofinitely generated p-primary group (by the finite number field Selmer theorem and Kummer exact sequence). Thus D_p has maximal divisible subgroup D_p^div isomorphic to (Q_p/Z_p)^{t_p}, and finite reduced quotient F_p=D_p/D_p^div. The notation F_p in this note denotes that finite abelian group, NOT the residue field. This structure is recalled on p.3 of Kezuka–Zagier. No full Sha finiteness or prime independence is assumed.

## 2. Exactly which finite Selmer classes lift indefinitely?

Define C_p=lim_n Sel_{p^n}(E/Q) with transition induced by multiplication by p on E[p^{n+1}]->E[p^n]. Let A_p=A tensor Z_p, T_pD=lim_n D_p[p^n] with transition multiplication by p. The Kummer exact sequence at every finite level is
    0 -> A/p^n A -> Sel_{p^n} -> D_p[p^n] -> 0.
The transition on the left is ordinary reduction, not multiplication by p. The left transition maps are surjective, so inverse limits preserve exactness:
    0 -> A_p -> C_p -> T_pD -> 0.
The finite reduced quotient has zero Tate module, and T_pD=T_p(D_p^div) is free of rank t_p. Hence C_p is a finitely generated Z_p-module and this exact sequence splits as modules, not canonically. In particular its rank is r+t_p and its torsion subgroup is exactly the image of the p-primary rational torsion in A_p.

For each n>=1, evaluation of a Tate module sequence at its nth coordinate induces an isomorphism
    T_pD/p^n T_pD -> D_p^div[p^n].
Indeed the projection of any compatible sequence to the finite quotient F_p is zero: every coordinate is a p^k multiple of a later coordinate, and a fixed p-power kills F_p. On the divisible subgroup, the asserted isomorphism follows from D_p^div=(Q_p/Z_p)^{t_p} and the standard Tate module of Q_p/Z_p. Thus the image of the finite-level map from C_p is precisely the inverse image of D_p^div[p^n] in Sel_{p^n}. For full detail, reduce the compact exact sequence modulo p^n, which is still exact on the left because its quotient T_pD is free. Compare to the finite Kummer sequence. The left map A_p/p^n->A/p^n is an isomorphism; the right map is the displayed injection with image D_p^div[p^n]. The resulting diagram shows the middle map C_p/p^n C_p -> Sel_{p^n} is injective with the stated image. The quotient is F_p[p^n], since the map D_p[p^n]->F_p[p^n] is onto: for a lift whose p^n multiple belongs to D_p^div, subtract a divisible element with that same multiple. We have proved the canonical exact sequence
    0 -> C_p/p^n C_p -> Sel_{p^n}(E/Q) -> F_p[p^n] -> 0.
No choice of splitting of D_p enters this formula. It explicitly measures the loss when only a compact Selmer lattice is retained.

Consequences:
* A finite Selmer class has a compatible lift through all higher division levels exactly when its Sha image is divisible.
* The map above is onto at every n iff F_p=0. In particular when primary Sha is finite, the indefinitely liftable classes are exactly the Kummer images of rational points, even if primary Sha is nonzero.
* If d_{p,n}=log_p #Sel_{p^n}, then for every n,
      d_{p,n}=n(r+t_p)+log_p #A[p^n]+log_p #F_p[p^n].
  The increments d_{p,n+1}-d_{p,n} equal r+t_p once n exceeds the exponents of both finite groups. This is an elementary exact arithmetic characterization of the defect, NOT an effective stopping criterion for deciding stabilization from finite data and NOT a relation to a complex Taylor coefficient.

## 3. Necessary and sufficient conditions for an abstract common integral lattice

Here is a precise restricted version of a common arithmetic realization. Ask for a finitely generated abelian group S containing A, and for each prime p an isomorphism
    S tensor Z_p -> C_p
whose restriction to A tensor Z_p is the canonical compact Kummer inclusion. No period, height, canonical choice or functoriality is part of this restricted definition.

Proposition. Such a system exists if and only if t_p is independent of p. In that case S/A is a free abelian group of rank t, where t is the common corank.

Proof. If S exists, flatness of Z_p gives (S/A) tensor Z_p isomorphic to T_pD for every p. Hence the rank of S/A is t_p for every p. Any torsion of S/A would have a nonzero p-primary component for some p, contradicting the freeness of T_pD. Thus S/A is free. Conversely if all t_p=t, take the abstract group S=A direct sum Z^t, and choose at each prime a Z_p-linear splitting of the compact Kummer sequence and a basis of the free T_pD. These give the required isomorphisms. None is canonical. This proves only the claimed abstract existence criterion.

In particular, if D_p is finite for even one p, any such S must be A itself, and all primary groups must be finite. This does not imply the reduced groups F_q vanish for almost all q; that additional assertion is exactly the finite-support part of Kezuka–Zagier's conjecture. Nor does it imply equality with the analytic rank.

An additional requirement that the reductions S/p^n S recover the full finite Selmer groups by the canonical maps from Section 2 is much stronger: in addition to constant t_p, it forces F_p=0 for all p. Conversely under constant t_p and F_p=0 these maps are isomorphisms. Thus an abstract integral lattice alone cannot encode a nonzero finite reduced Sha contribution; a larger complex or an additional finite arithmetic term is required. This is an obstruction to confusing an extended regulator lattice with the entire Selmer system.

There is an immediate determinant consequence: the common lattice, if constructed, supplies a rational exterior line of rank r+t with each compact local realization. This gives no preferred real height on its additional directions, no canonical generator, and no theorem comparing its rank with the analytic order. The exact Kato zeta-element comparison from the previous stage concerns those further properties, not just abstract existence.

## 4. Persistent torsors cannot be split over one finite extension

For any finite extension L/Q, restriction and corestriction on H^1 of E satisfy cor res=[L:Q]. They preserve local triviality and therefore satisfy the same relation on Sha. Passing to primary Tate modules gives
    T_p Sha(E/Q) -> T_p Sha(E/L)
injective, since [L:Q] is a nonzero integer and the source is torsion-free. This does NOT claim that restriction is injective on finite-level Sha itself. It proves that genuine divisible defect directions survive every fixed finite base change.

More quantitatively let x be a nonzero vector of T_pD and let s>=0 be its largest integral p-divisibility exponent. For n>s, its nth coordinate in D_p^div[p^n] has exact order p^(n-s), by the Tate module evaluation isomorphism. If a number field L_n splits the torsor representing that coordinate (i.e. its restriction is zero in H^1(L_n,E)), then p^(n-s) divides [L_n:Q], by restriction-corestriction. Thus no fixed finite number field splits all coordinates of a nonzero Tate-module element. Each torsor individually has an algebraic point over some finite extension, but the splitting degrees must be unbounded. Taking a filtered union of splitting fields and taking the compatible inverse limit cannot be silently interchanged.

There is also an exact all-prime criterion: full Sha is finite iff there is one finite number field L/Q splitting every locally soluble E-torsor over Q. If Sha is finite, choose a finite splitting field for each of its finitely many classes and take their compositum. Conversely, if L splits every class then [L:Q] kills D, so D=D[[L:Q]] is finite by the finite Selmer group and the Kummer exact sequence. This strengthens the distinction between allowing different algebraic splitting fields for different torsors and a single uniform finite field. For a single primary group the corresponding criterion is likewise equivalent to its finiteness. This elementary implication does not provide such a uniform field.

## 5. Galois-invariant algebraic marked points do not supply a larger rational space

Use the marked-torsor group X of Section 6 in Kezuka–Zagier with the Q-algebra Qbar: equivalence classes of pairs (C,P), where C is a locally trivial E-torsor over Q and P is an algebraic point on C; equivalence is by E-equivariant isomorphisms over Q carrying the mark to the mark. The Baer sum of torsors with the sum of the marks gives the abelian group. The maps of their equation (6.3) give a Galois-equivariant exact sequence
    0 -> A -> E(Qbar) -> X -> D -> 0.
Indeed the kernel of the map to D consists of a trivial torsor with mark modulo rational translations, and each torsor has a point over Qbar. Galois acts on marks; on A and D it acts trivially. Tensoring with Q is exact and kills D, since D is torsion, so
    X tensor Q = (E(Qbar) tensor Q)/(A tensor Q)
equivariantly. We now check the rational coinvariants, extending the algebraic-point observation cited in the source to the marked torsors.

For a smooth rational representation V of the absolute Galois group (each vector fixed by an open subgroup), the averaging map V->V^G is well-defined: for a vector fixed by an open normal subgroup H, average its orbit using G/H. The result is independent of H by refinement, is linear, fixes invariants and kills differences gv-v. Conversely v minus its average is a rational linear combination of such differences. Hence invariants and coinvariants are canonically isomorphic. Averaging also proves exactness of invariants for these representations: lift an invariant vector in a quotient and average its lift. Smoothness holds here because every vector is a finite rational combination of algebraic points.

For V=E(Qbar) tensor Q the invariant space equals A tensor Q. To prove this without assuming descent of arbitrary rationalized points, multiply a vector by a nonzero integer to represent it by one point over a finite Galois extension L; averaging is then the normalized rational trace of that point, and the trace belongs to E(Q). Thus
    (E(Qbar) tensor Q)_G = A tensor Q,
    (X tensor Q)_G = 0.
The first equality is the rational coinvariant result already noted by Kezuka–Zagier; the second follows by their marked-torsor exact sequence and averaging. Consequently a rational-linear Galois-invariant map from algebraic marked-torsor points, respecting the above group law, to a trivial rational vector space is zero. A rational-linear Galois-invariant map from E(Qbar) tensor Q factors through the normalized trace to A tensor Q. Adding algebraic marks to locally soluble torsors in this particular way cannot supply additional rational regulator directions. This does not exclude constructions using adelic points, inverse limits of marked torsors with nonuniform splitting fields, nontrivial realizations, or new motivic data. In particular it is not an objection to the authors' general conjecture.

## 6. Consequence for the rank-two project and honest research boundary

Suppose E_D has known algebraic rank two and positive root number. The known rank-zero theorem and functional equation force central order a>=2 even. If a hypothetical discrepancy a>=4 exists, a-2 is at least two. The proposed rank-defect equality at just ONE prime would identify a-2=t_p. Consequently any independently certified finite primary Sha at that prime would exclude the discrepancy, without proving exact rationality or equality of the leading coefficients. This is a sufficient new theorem to target, but it is precisely the still conjectural order-sensitive bridge, not a consequence of Sections 2–5. Uniform primary coranks alone would not prove it.

Our concrete E34 and E210 examples already have independent rank equality and selected primary vanishing certificates. They therefore satisfy the proposed rank-defect formula at those selected primes; this is a check, not a proof of prime independence. The abstract lattice criterion explains why constructing a compatible rational realization for all compact Selmer groups would be meaningful, and why algebraic marked torsors alone will not accomplish it by ordinary Galois descent. Further finite computations of known q_p residues do not solve the open equality. We do not claim new progress on actual complex nonvanishing in arbitrary rank two here.

Handoff:
- Actual PDF source audit: Kezuka–Zagier's Conjecture 1 and Section 6 (four displayed pages inspected); BKS Theorem 7.8 (one displayed page inspected); Calonge Fabregat abstract. No full independent proof audit.
- Proved exact finite-level lifting sequence, abstract common integral lattice equivalence to primary-corank invariance, finite splitting-field criterion, persistence of nonzero Tate-module directions under finite extensions, and the rational marked-torsor coinvariant consequence.
- Theoretical stage: no new numerical tests or full repository suite, no new Heegner/Kato classes, no computation of higher primary groups, no proof of prime independence, rank-defect equality, full Sha finiteness or BSD. No originality claim; the proofs are elementary deductions from standard Kummer theory and the cited proposal.
- Next: target an independent order-sensitive comparison, for example a proof of the rank-defect equality at a single suitable prime for a genuinely uniform CM family, rather than relabel the conjecture as a proved lemma. The full problem remains open.
