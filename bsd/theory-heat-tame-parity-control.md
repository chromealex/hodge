# HEAT-043 — parity and finite-quotient control in tame cyclic layers

Continuation of HEAT-042 at c0cbe01bb8dc3aa5dd514bdfd212f1f3e55a5eac. Goal: remove the base-finiteness assumption from corestriction surjectivity and determine the possible residual augmentation orders. This is a deduction from HEAT-042, not a proof of its inherited CM/period inputs.

## 1. Statement

Use all hypotheses and conclusions (1)–(4) of HEAT-042, including a nonzero actual residual theta element of order r, 2 <= r <= p-1. Additionally assume E/Q has root number +1 (as for E34 and E210); no finiteness of the base Sha is assumed. Let S_j = Sha(E/L_j)[p^infinity], D_j its maximal divisible subgroup, F_j=S_j/D_j, d=corank_Zp Sha(E/Q)[p^infinity]. Write s=dim_Fp Sha(E/Q)[p]. All these primary groups are cofinitely generated, by the finite p-Selmer group and Pontryagin duality.

Then:

1. All adjacent corestrictions S_j -> S_(j-1) are surjective, and restriction identifies D_(j-1) with D_j; corank D_j=2d.
2. On finite quotients there is an exact sequence
   0 -> (Z/p)^(2r-4-2d) -> F_j -> F_(j-1) -> 0.
   The induced restriction on F is injective and cor res=[p].
3. r is even, s is even, and s <= r-2. In particular no actual residual order 3 can occur under these hypotheses.
4. v_p |F_j|=v_p |F_0|+(2r-4-2d)j. If d=r-2 then all F_j vanish, even without assuming that S_0 is finite. Thus if r=4, either S_0 is finite with s<=2 or d=2 and S_j is purely divisible of corank four at every level. This last dichotomy does not rule out either case.

The conclusion about r is an arithmetic consistency constraint, not a new unconditional prime of Sha vanishing.

## 2. Surjectivity without base finiteness

By HEAT-042, res:S_(j-1)->S_j is injective, cor res=[p], and the kernel of cor is elementary of dimension k=2r-4. The divisible groups are of the form (Qp/Zp)^a. The injection gives corank(D_(j-1)) <= corank(D_j), since images of divisible groups are divisible. The finite kernel of cor gives the reverse inequality: cor on D_j has finite kernel and image in D_(j-1). This follows by dualizing to a map of finite-rank free Zp-modules. Thus coranks agree. An injective map of divisible p-primary groups of equal finite corank is onto (its dual is a surjection of free Zp-modules of equal rank). Hence res identifies D_(j-1) and D_j, and cor on D_j is [p] after that identification. It is surjective, with kernel D_j[p].

The induced restriction of finite quotients is injective: if res(x) is divisible, it is the image of a divisible element, and injectivity upstairs gives x divisible. The Cassels–Tate pairing on each F_j is perfect alternating. By restriction/corestriction adjointness, injection of the induced restriction implies surjection of the induced corestriction. Together with surjection on D this implies surjection upstairs. More explicitly, lift the desired finite quotient class and correct its image by a divisible element.

For a class in ker(cor:F_j->F_(j-1)), take a lift x in S_j. Since cor(x) belongs to D_(j-1), subtract a divisible element with that same corestriction. The resulting lift lies in ker(cor:S_j->S_(j-1)). The kernel of this lift map is D_j[p]. Consequently the finite-quotient kernel is an elementary group of dimension k-corank(D_j). No use of BSD finiteness or nondegeneracy of a p-adic height was made here.

## 3. Quadratic self-twist and parity

Let c be complex conjugation on the dihedral extension L_j/Q, M_j=L_j^<c> (a fixed field, not asserted totally real), so L_j=M_j(i). Since p is odd, restriction from M_j identifies its primary Sha with the + eigenspace on S_j: the degree-two restriction/corestriction identities give inverse (1/2)cor on invariants. The CM endomorphism [i] on E/L_j is an automorphism and c[i]c^-1=[-i], so it interchanges the + and - eigenspaces isomorphically. Thus S_j is abstractly two copies of Sha(E/M_j)[p^infinity]. The same holds for maximal divisible groups and finite quotients. In particular corank D_0=2d and every F_j has order a fourth power of p: the primary finite quotient of Sha(E/M_j) has square order by its perfect alternating Cassels–Tate pairing. The same pairing implies its p-rank is even, by the usual decomposition of a finite symplectic abelian p-group into paired cyclic factors.

By Dokchitser–Dokchitser's p-parity theorem over Q, rank E(Q)+d is even because the root number is +1. Rank E(Q)=2 implies d even. The exact sequence of section 2 therefore gives
    2r-4-2d = v_p |F_j| - v_p |F_(j-1)| = 0 mod 4.
It follows r is even. This uses parity over Q only, not over M_j. The integer s is even as well: the exact sequence of p-torsion for Sha(E/Q) and its divisible subgroup is surjective onto the p-torsion of the finite quotient (subtract a divisible p-preimage), so s=d+dim F_Q[p], both even.

Finally res:S_0[p]->ker(cor:S_1->S_0) is injective by cor res=[p]. The source has dimension 2s by the quadratic self-twist, so 2s<=2r-4. For d=r-2 the finite-quotient kernel vanishes and cor on F_1 is an isomorphism. Res on F_0 is then also an isomorphism (finite groups of equal order), so their composition [p] is an automorphism of F_0. A finite p-group on which [p] is invertible must vanish. Exactness then gives F_j=0 for all layers. For r=4 the even nonnegative d<=2 gives the stated dichotomy.

## 4. Prior art and limits

Standard inputs: Tim and Vladimir Dokchitser, On the Birch–Swinnerton-Dyer quotients modulo squares, Annals of Mathematics 172 (2010), 567–596, Theorem 1.4/4.19 (https://annals.math.princeton.edu/2010/172-1/p11 ; https://arxiv.org/abs/math/0610290), publisher abstract and arXiv abstract inspected 2026-12-09; theorem also reported in the indexed theorem excerpt. Cassels–Tate pairing modulo the divisible subgroup and restriction/corestriction adjointness are classical; see Tom Fisher, The Cassels–Tate pairing and the Platonic solids, Proposition 2.16 (https://doi.org/10.1016/S0022-314X(02)0038-0), indexed proposition inspected; Morgan and Smith, Field change for the Cassels–Tate pairing and applications to class groups (https://doi.org/10.1007/s40993-024-00545-2), indexed Theorem 1.1 and Corollary 4.9 description. No external PDF opened as a document. The elementary divisible/finite-group argument and quadratic descent are standard techniques.

Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two (https://manvirjaswal.github.io/papers/congruent-rank-two/), indexed introduction inspected, including Theorems 1.1–1.2 and Corollary 1.4(ii); it already explicitly uses p-parity for root number -1 and obtains p-rank bounds at inert primes via a different critical value. Full text search via direct opening failed, so no claim of novelty for evenness or for the specialized bounds. The specialized application of the HEAT-042 kernel to arbitrary finite tame layers is a candidate deduction, priority pending; no claim of worldwide priority. Neither Jaswal's Fitting theorem nor quaternion formula is used.

## 5. Handoff and verification

Changed files: this note, heat-tame-parity-control-check.mjs (synthetic exact group arithmetic fixtures), ORIGINAL-PROOFS.md (candidate entry). The companion model checks the exact finite-quotient maps, adjointness of the alternating forms, elementary kernels and arithmetic parity for sample p and exponents; it is not a test of the actual CM theta values, nor a formal proof checker. An inline execution of the same model algorithm in the connector JavaScript runtime returned {"status":"PASS","checks":1472,"fixtures":24}. The committed .mjs file itself and the full repository suite were not separately executed. No new unconditional prime of Sha vanishing; the uniform nonvanishing/normalization problem and the bad-17 computation are not closed by this step. Next target: a genuine uniform bound or nonvanishing on the actual theta, rather than a larger prime census. In particular, proving that some admissible q has r<4 for every good p would suffice by HEAT-042 and the even-order constraint, but this is not proved here.
