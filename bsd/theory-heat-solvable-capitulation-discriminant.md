# BSD — bounded root discriminant and solvable prime-degree capitulation

Continuation of 0135fcae3230b9c3b258499a267e580aa752cece; integrated on 0135fcae3230b9c3b258499a267e580aa752cece. The objective is an all-prime bound for Sha(E34/Q), not a new local criterion. Previous stage30 notes studied abelian splitting fields and discriminant bounds. This note proves a uniform finiteness statement for prime-degree fields whose normal closures are solvable. It gives a global bound for the classes of prime order admitting splitting fields in this restricted class with bounded root discriminant. It does NOT prove that arbitrary Sha classes admit these fields, or prove Sha finiteness. The group-theoretic and class-field-theoretic ingredients are standard; no originality claim.

## 1. Precise statement and proof of the discriminant estimate

For a number field L write rd(L)=|disc(L)|^(1/[L:Q]). Let F/Q have odd prime degree p and M/Q be its normal closure with solvable Galois group G. Then

    rd(M) <= rd(F)^(p/(p-1)).                              (1)

Proof. The action of G on the p embeddings of F is faithful, transitive and primitive. The standard classification of solvable primitive groups gives a regular normal subgroup P=C_p and a subgroup of AGL_1(F_p); equivalently G=P semidirect C_m with m dividing p-1. One can obtain the needed statement directly: a minimal nontrivial normal subgroup of a solvable group is elementary abelian, its orbits in a primitive faithful action must form the single orbit, and an abelian transitive faithful permutation group is regular (all stabilizers agree and therefore are trivial). It consequently has order p. The centralizer of a regular cyclic subgroup in the permutation group is that subgroup, and its normalizer is the affine group.

Let V be the p-dimensional complex permutation representation and W the regular representation of G. For any subgroup H of G, normalized codimensions satisfy

    codim W^H / |G| <= (p/(p-1)) * codim V^H / p.           (2)

If H is trivial both sides are zero. If H meets P nontrivially, it contains P and is transitive, so codim V^H=p-1. The left side is 1-1/|H|, at most 1. If H meets P trivially and has order h>1, it injects into the cyclic group G/P, so is cyclic. A generator is a nonidentity affine transformation of multiplicative order h, with a unique fixed point. In coordinates centered there its remaining p-1 points fall into (p-1)/h orbits of size h. Therefore

    codim V^H=(p-1)(1-1/h),
    codim W^H / |G|=1-1/h,

and (2) is equality.

At each rational prime ell apply (2) to every lower-numbered ramification group H_i of a decomposition group in M/Q. The Artin conductor is the sum of codimensions with the nonnegative weights |H_i|/|H_0|. This includes the wild part, not just tame inertia. The conductor-discriminant formula identifies the conductor of the permutation representation V with disc(F) and that of W with disc(M). Thus

    v_ell(disc(M))/[M:Q] <= (p/(p-1)) v_ell(disc(F))/p.

Summing with log ell proves (1). No assumption about ramification at p or about the signature of F. For odd p the exponent is at most 3/2. The quadratic case is itself abelian and can be treated separately. The bound is much stronger than a general normal-closure discriminant estimate because the affine action has no element supported on only two points for large p. It is not asserted for nonsolvable prime-degree Galois closures.

## 2. Bounded root discriminant for abelian extensions of a fixed field

Let K be fixed and A/K finite abelian with Galois group C. Write the finite conductor ideal of A/K as f. Then

    Norm_K/Q(f) <= (rd(A)/rd(K))^(2[K:Q]).                 (3)

Here is a direct proof. At any finite prime v let U^0 be the local unit group, U^j the higher unit groups, and C_j their images under local reciprocity in C. If the conductor exponent of A/K is n>0, the nested groups C_0,...,C_(n-1) are nontrivial. For every j<n the fraction of characters of C nontrivial on C_j is 1-1/|C_j| >= 1/2. The conductor exponent of an individual character is the number of these j where its restriction is nontrivial. Summing over all characters and using the abelian conductor-discriminant formula gives

    v(discriminant ideal of A/K) >= |C|*n/2.

Multiply over v and use the relative discriminant identity

    rd(A)/rd(K) = Norm(discriminant ideal of A/K)^(1/[A:Q]).

This proves (3). For fixed K and bound on rd(A), there are only finitely many possible finite conductor ideals; there are only finitely many choices of infinite places. Each corresponding ray class field is finite and contains every abelian extension whose conductor divides its modulus. Hence there are only finitely many such abelian extensions (inside a fixed algebraic closure, or up to K-isomorphism). This proof makes no claim that bounded root discriminant alone bounds arbitrary number fields: infinite class field towers are a different situation.

For reference, the same argument inductively proves finiteness for Galois extensions of Q with bounded root discriminant and a fixed bound on derived length of the Galois group: their maximal abelian subextensions lie in a finite list by (3), and their extensions over those fixed fields have derived length one smaller. The induction may be stated for any fixed number field, since (3) applies over any fixed base. All intermediate root discriminants are at most the root discriminant of the top field by the relative discriminant formula.

## 3. Global finiteness for the restricted splitting-field family

Fix a real bound R>=1. Every F of odd prime degree with solvable normal closure and rd(F)<=R has, by (1), a normal closure M with rd(M)<=R^(3/2). The field K=M^P is cyclic over Q, and M/K cyclic of degree p. In particular M/Q has derived length at most two. Section 2 already proves finiteness of the possible M, and hence F. This is a genuine cross-prime finiteness assertion for number fields, without bounding their degree in advance.

For an effective finite description, every such K has finite conductor at most R^3 by (3) applied to K/Q, so it lies in one of the finitely many ray class fields of Q with finite conductor <=floor(R^3), including all real places in the modulus. Over each such K, M/K has conductor of norm at most R^(3[K:Q]), by (3) and rd(K)>=1. List those finitely many moduli with all real places included; let B_R be the compositum over all these K and moduli of the associated ray class fields, also including the quadratic fields of rd<=R. B_R/Q is finite. We do not calculate this typically very large compositum. The construction is independent of p and of the elliptic curve.

Now let xi be any class of prime order p in Sha(E/Q) admitting a splitting F of degree p satisfying the two restrictions. By inclusion F subset B_R (choosing embeddings in the fixed algebraic closure), res_(B_R/Q)(xi)=0. Thus

    [B_R:Q] xi=0.

In particular only finitely many primes can occur among such classes, and the subgroup generated by all of them is finite by finiteness of Sha(E/Q)[[B_R:Q]]. This is not a bound for classes not satisfying the restrictions. More generally the same annihilator kills any class that splits in one of the finitely many admissible fields, regardless of its order. It does not bound higher primary orders merely from the assertion that every order-p class splits in an admissible degree-p field.

## 4. Why the actual E34 problem is not solved

Cassels' period-index theorem for locally soluble genus-one torsors does supply splitting fields of degree p for every class of prime order p. It neither requires a solvable normal closure nor guarantees bounded root discriminant as p varies.

Lazar Radicevic, Capitulation discriminants of genus one curves, arXiv:2212.00838 (2022), gives a discriminant bound c(p) H_E^(2p-2) for some degree-p splitting field. Its p-th root is c(p)^(1/p) H_E^(2-2/p). No uniform bound on c(p)^(1/p) is asserted in the retrieved abstract or Theorem 1.3 excerpt, and the theorem gives no solvable-normal-closure guarantee. Even a future proof of uniform bounded root discriminant alone would not meet the two hypotheses of Section 3.

Thus the arithmetic implication is strictly stronger than simply bounding the degree of an individually chosen field, but an independent construction of the necessary fields is missing. In particular one cannot combine an arbitrary minimal-degree splitting field with (1) without first proving its normal closure solvable. The result gives no new vanishing of actual Sha(E34)[p] and no global annihilator for the entire Sha(E34/Q). The exceptional prime 17 computation has not been restarted or checked. No numerical experiment was performed.

## 5. Source audit

Actual web search on 2026-12-09:
- Radicevic, arXiv:2212.00838, https://arxiv.org/abs/2212.00838 (abstract retrieved), and the indexed Theorem 1.3 excerpt at https://www.academia.edu/114153139/Capitulation_discriminants_of_genus_one_curves . The dissertation abstract at https://doi.org/10.17863/CAM.69797 confirms the degree-n capitulation question. No full proof or new bound on c(n) was obtained. Earlier stage30 notes had already discussed this preprint; this note does not claim it as a new lead.
- Standard classification of solvable transitive groups of prime degree, https://mathoverflow.net/questions/24081/solvable-transitive-groups-of-prime-degree (retrieved answer states the affine classification); Section 1 includes an elementary proof of the special case instead of relying on the forum as a theorem source.
- Artin conductor and discriminant formula, https://openmaths.org/courses/NT-CFT/artin-l-functions-conductors-and-discriminants.html (retrieved exercise and explanation of regular and permutation representations). The local normalized codimension proof in Section 1 is explicit.
- Keith Conrad, History of class field theory, indexed Theorem 5.8, https://kconrad.math.uconn.edu/blurbs/gradnumthy/cfthistory.pdf#page=13 , states Hasse's conductor-discriminant product and the lcm of character conductors. Only the indexed excerpt was read; no PDF opened as a document. The estimate (3) follows directly from that formula and local reciprocity as written.

The standard ingredients and the deductions may already be known in number-field finiteness literature. No exhaustive novelty search or independent referee review is claimed. No proof of the missing simultaneous solvability and discriminant bounds, no proof of the desired annihilator of all Sha. Stop rule: do not count another necessary condition on splitting fields as a positive BSD milestone. If no independent uniform construction is available, the next concrete actionable problem remains completing the actual arithmetic certificate at the exceptional prime, or attacking the genuine global reciprocity identity rather than producing further equivalent formulations.
