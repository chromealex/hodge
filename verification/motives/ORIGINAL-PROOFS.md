# Motivic route: possibly-new statements with proofs

For the independent reviewer (verification/PROOFS-REVIEW.md). Each item says what it uses, how
new it is likely to be, and how to check it. Context: [MOTIVES.md](MOTIVES.md).

---

## M1. Nodal monodromy of the sextic Dwork pencil acts on every character block

**Setting.** X_t: F_t = Σ x_i^6 − 6t Π x_i = 0 in P^5, G = {ζ ∈ μ_6^6 : Πζ_i = 1}/diag (order 1296),
U = {t : t^6 ≠ 1} ⊂ A^1. For a character ψ of G let V_ψ ⊂ H^4(X_t, C) be the ψ-isotypic part.

**Statement.**
(a) For each k, X_{ζ^k} has exactly 1296 singular points, all ordinary double points, forming one
free G-orbit.
(b) The local monodromy T_k at t = ζ^k acts on every V_ψ as a reflection: exactly one eigenvalue −1,
the rest +1. In particular every V_ψ is nonzero (1296 blocks, total dimension 2606 = 2605 + 1).
(c) On every persistent block of rank 1 (360 of them) the global monodromy is the character ε with
ε(loop around ζ^k) = −1 for all k. On every persistent block of rank 2 (360 of them) there is no
nonzero monodromy-invariant vector.
(d) Consequently, no nonzero persistent class outside the 30 rank-3 blocks is invariant under
π_1(U), so the "rational total space" argument (global invariant cycles of a linear system have
algebraic Hodge classes, MOTIVES.md §4) proves none of them. The minimal base change for the rank-1
part is the genus-2 curve w² = t^6 − 1, whose total space is birational to the double cover of P^5
branched along Π_k X_{ζ^k} = {F_0^6 = (6Π x)^6}.

**Proof.**
(a) ∂F_t/∂x_i = 6x_i^5 − 6tΠ_{j≠i}x_j. Multiplying by x_i, a critical point has x_i^6 = tΠx for all
i, so all x_i ≠ 0 (if one coordinate vanished, all would) and all x_i^6 are equal. Normalise
x_0 = 1: x_i^6 = 1 and Πx = 1/t. With t = ζ^k this gives x_1,…,x_5 ∈ μ_6 with one product
condition: 6^4 = 1296 points. G acts by coordinatewise multiplication followed by renormalising x_0;
this is free and transitive (checked in the script). In the chart x_0 = 1, after scaling row and
column i by x_i, the Hessian of F_1 becomes 30I − 6(J − I) = 36I − 6J on C^5, with determinant
36^4·6 ≠ 0; the same holds at t = ζ^k after the substitution x_0 ↦ ζ^{-k}x_0 that maps X_{ζ^k} to X_1.
So all are ordinary double points.
(b) Picard–Lefschetz for a fourfold: vanishing cycles δ_p (p a node) have δ_p² = 2, disjoint nodes
give δ_p·δ_q = 0, and T_k = Π_p s_p with s_p(x) = x − (x·δ_p)δ_p. The Gram matrix of the δ_p is 2I,
so they are independent; their span V_van is G-stable and, by (a), isomorphic to the regular
representation C[G]. Hence H^4 = V_van ⊕ V_van^⊥ with T_k = −1 on V_van and +1 on V_van^⊥, and each
ψ occurs in V_van exactly once. So T_k|V_ψ is a reflection and V_ψ ≠ 0.
(c) Rank 1: T_k = −1 on V_ψ for every k. Rank 2: these blocks are the eigenspaces Katz identifies
with irreducible hypergeometric local systems with disjoint parameter lists (Katz, *Another look at
the Dwork family*, Thm 5.3; ESDE 8.4.2), and none of the rank-2 persistent ones is Kummer-induced
(script output), so their pull-back to the t-line stays irreducible. An invariant vector would span
a trivial rank-1 subsystem, contradicting irreducibility of a rank-2 system.
(d) Immediate from (c). Total space: over w² = t^6 − 1 the family is
{(x,t,w) : F_0(x) = 6tΠx, w² = t^6 − 1}; for x outside the base locus t = F_0/(6Π) is determined, and
w' = w(6Π)^3 satisfies w'² = F_0^6 − (6Π)^6. ∎

**Checks.** `python3 verification/motives/dwork_node_monodromy.py` (asserts (a), the 1296 nonzero
blocks and the rank split 360/720/90 of the 1170 persistent classes). Consistency: families I, II, C
of verification/CYCLE-SPAN.md live over covers whose discriminants vanish only at t^6 = 1
(λ² − 2tλ + 1, α^6 − 2t³α³ + 1, r³ − 3t²r − 2), and the S_3 closure of the type-C cubic has genus 4
(Riemann–Hurwitz with six transpositions), as in the README.

**Novelty.** (a) and (b) are standard Picard–Lefschetz plus a count; probably implicit in the Dwork
literature (Katz, Candelas–de la Ossa–Rodriguez-Villegas for quintics). The project-level content is
(d): the cheap total-space route is closed for Dwork, so any motivic proof must go through
non-rational branched covers.

**Open within M1.** The 30 rank-3 blocks are Kummer-induced; on the t-line they may split into
three rank-1 pieces. Whether one of those pieces is trivial (then algebraic for free) is not
decided here. Their count (90) matches family I; the character-by-character match is not checked.

---

## M2. Hodge classes on Hodge-locus components through Fermat are motivated

**Statement.** Let S be the moduli (or a smooth parameter space) of smooth degree-d hypersurfaces in
P^{n+1}, n even, 0 ∈ S the Fermat point, α_s a rational Hodge class on X_s, and Z an irreducible
component of the Hodge locus of α through s. If 0 ∈ Z, then α_s is motivated in André's sense,
hence absolute Hodge; Z is defined over Q̄; and if X_s is defined over a number field K, the l-adic
realisation of α_s is Galois-invariant after a finite extension of K.

**Proof.** Take the normalisation Z̃ → Z and the pulled-back smooth projective family. α extends to
a flat section over Z̃ that is Hodge everywhere (definition of the Hodge locus; Cattani–Deligne–
Kaplan for algebraicity of Z). At 0 the class is a Hodge class on a Fermat hypersurface, which is
motivated (Shioda–Katsura: the Fermat motive lies in the category generated by Fermat curves and
abelian varieties; André: Hodge classes there are motivated). André's deformation principle
(motivated version of Deligne's Principle B) transports motivatedness along Z̃. Motivated ⇒ AH
(André). AH ⇒ Q̄-definability of the locus (Voisin 2007) and potential Tate (Deligne). ∎

**Novelty.** Folklore; recorded because it is what makes the stage-34 arithmetic test usable on the
atlas: a class whose two-prime potentially-Tate test fails cannot lie on any component through
Fermat. Not new mathematics.

---

## R1 (reduction, conditional). Variational HC along a curve from B of one 5-fold

**Statement.** Let C → S be a smooth curve through 0, π: Y → C the pulled-back family, Ȳ a smooth
projective compactification with Ȳ → C̄. If α is a flat class over C that is algebraic on X_0 and
B(Ȳ) holds (or HC holds for H^4(Ȳ)), then α_s is algebraic on every smooth fibre.

**Proof sketch.** HC(H^4(Ȳ)): by Deligne's global invariant cycle theorem and semisimplicity,
α_s = i_s^*γ for a Hodge class γ on Ȳ; γ algebraic ⇒ α_s algebraic. B(Ȳ): André's argument,
written out in Charles–Schnell (arXiv:1101.3647): the pseudo-inverse of i_0^* built from Λ_Ȳ and
the polarisation is algebraic, so γ = (i_0^*)^+ α_0 is algebraic, and ker i_s^* is independent of s.
∎ Known; stated so the reviewer can see exactly which 5-folds M1 forces on us.
