# Novelty check and open assumptions (2026-12-08)

Claim to be published: the rational Hodge conjecture holds for a very general member of the sextic Dwork pencil
X_t : x0^6 + ... + x5^6 - 6t x0...x5 = 0 (all 1170 persistent primitive Hodge classes are algebraic, spanned by the flat families I, II, C).

This extends verification/LITERATURE.md with a second, deeper search. It is a web and arXiv search, not a specialist's verdict.

## What was searched

Hodge conjecture / algebraic cycles / Hodge loci for: the Dwork family and its quotients, deformations of Fermat varieties, hypersurfaces with large symmetry groups, the variational Hodge conjecture for (sums of) linear cycles, and recent (2025-2026) Fermat-case papers.

## Findings

| Work | Content | Does it give our theorem? |
| --- | --- | --- |
| Braun-Valandro, arXiv:2009.11873 | Fermat sextic fluxes; prod x_i is the only Greene-Plesser-invariant deformation; symmetric flux fixes 141 moduli, 285 flat directions | No. They state explicitly that the Hodge conjecture is known for the Fermat sextic but "we do not know if it is true in general" elsewhere in moduli. No cycles on X_t, t != 0 |
| Braun-Fortin-Lopez Garcia-Villaflor Loyola, arXiv:2401.00470 | Generators of Hodge cycles of the Fermat sextic; Hodge loci in the full 426-dim moduli | No. Cycles only on the Fermat fiber; deformation only at the tangent/Hodge-locus level |
| Movasati, arXiv:1411.1766 (Gauss-Manin connection in disguise) | Hodge loci through the Fermat point; mentions the Dwork family in final remarks and leaves it "to the reader" | No |
| Villaflor Loyola, arXiv:2001.01019 | Small-codimension Hodge-locus components through Fermat are linear-cycle loci, for d not in {1,2,3,4,6} | No; d = 6 explicitly excluded |
| Kloosterman, arXiv:2312.12363 | Hodge loci of combinations of two linear cycles, d = 3, 4 only | No |
| Dan-Kaur, arXiv:1612.00754 | Variational HC via semiregularity | No. A persistent class is not the class of a single semiregular cycle (single linear / Aoki-Shioda classes have non-persistent components; see README obstruction) |
| Miranda-Movasati-Rufino-Villaflor, arXiv:2609.27301; arXiv:2608.18134 | HC for Fermat varieties of many degrees | Fermat fiber only |
| Pastrana-Villaflor, arXiv:2611.29763 | HC for Klein hypersurfaces | Different varieties, no families |
| Diamond, arXiv:2603.29157 | Sextic fourfolds with an involution (Shioda construction) | Different family (f(x0,x1,x2)+g(x3,x4,x5) type), coniveau question |
| Katz (2009); Doran-Kelly-Salerno-Sperber-Voight-Whitcher, arXiv:1207.7175 | Hypergeometric decomposition / zeta functions of the Dwork pencil | Cohomology and point counts only, no cycles |
| Kim, arXiv:2604.27229 | Hodge structures of very symmetric hypersurfaces | No HC statement |
| Known cases survey, arXiv:2105.04695 | | No Dwork-type family listed |

Conclusion: no earlier statement or proof of the theorem was found, and the closest authors (Braun-Valandro) explicitly call the question open away from the Fermat point. Novelty is likely but can only be confirmed by a specialist (Villaflor Loyola, Movasati, Kloosterman).

## Assumptions not yet independently verified

1. **Villaflor Loyola's formula (arXiv:1812.03964, Thm 1).** Hypotheses: X smooth, I(Z) = (f_1,...,f_{n/2+1}). Z need not be smooth; the proof perturbs to smooth Z. Need to confirm it applies to our possibly singular / possibly non-reduced complete intersections with [Z] the fundamental cycle (scheme multiplicities), or check that the surfaces are reduced.
2. **Flatness of families I and II.** Regular-sequence arguments are written in docs/cycle-constructions.md, but only family C's was re-read; none was re-derived by machine (e.g. Hilbert polynomial at random t, also at branch points of the parameter covers).
3. **Katz's theorem.** Matching of Katz's eigensheaf indexing with Fermat characters, and the irreducibility criterion (ESDE 8.4.2 / Beukers-Heckman) for [6]^*H; plus the l-adic to topological comparison.
4. **Transport by torus elements of product delta != 1.** g maps X_{delta t} to X_t; requires pulling back the parameter cover along t -> delta t. Argued in docs/type-c-family.md section 2, not formalized.
5. **Characteristic-p evaluation.** Fermat-point coefficients evaluated mod a prime over p = 109 (nonzero mod p implies nonzero in char 0: fine), and type-C rank at t != 0 done over Q(t) exactly.
6. **Very general step** (countably many proper analytic Hodge loci): standard, but must be written carefully on the universal cover of P^1 minus {t^6 = 1, infinity}.

None of the above has had external review.

## Update (same day, while drafting)

- Assumption 1: Villaflor's Theorem 1 needs only X smooth and I(Z) = (f_1, f_2, f_3); Z may be singular, and the proof deforms to smooth Z, so [Z] is the fundamental cycle of the complete-intersection scheme. Our A_i form regular sequences, so this holds. Stated explicitly in the paper (Section 4).
- Assumption 2: the regular-sequence arguments for families I, II, C were re-read and are correct (written out in Prop. 5.2 of the paper). Not formalized by machine.
- Assumption 3 is no longer needed for the main proof: the paper uses the elementary Taylor-expansion argument (verification/PERSISTENCE.md) for the upper bound 1170 and keeps Katz only as a cross-check.
- Explicit determinants at t = 0 factor completely; paper/check_paper.py verifies them.

## Update 2 (closing assumptions 2, 4, 6)

- Flatness (2): proof written in Prop. 5.2, plus saturation (CM of dim 3), so I(S) = (A1,A2,A3) as Villaflor's theorem needs. Machine check paper/check_flatness.py (Singular, F_1009, 61 values of t incl. 0, 200 branches): Krull dim 3, degrees 12/6/12, saturated.
- Torus transport (4): Lemma 6.3 (pullback of the cover along t -> delta t, lift of the universal cover B~ -> T_g, flat algebraic section in P). Also fixed a gap in the old Prop. 6.4: the t = 0 classes lie in P because they extend to flat everywhere-algebraic sections, not merely because they are rational (2,2).
- Very general step (6): Prop. 3.1 (b) written with analyticity via a local frame of F^3, identity theorem on B~, countability.
- Prop. 3.1 (a) rewritten: real-class symmetry lambda_{6-a} = conj(lambda_a), Leray tubes for convergence, explicit Griffiths reduction factors.
- Remaining assumption: Villaflor's theorem itself (published, used as a black box) and the computer verification. External review still needed.

## Update 3 (assumption 1: Villaflor's formula)

Tested independently on our surfaces (paper/check_villaflor.py, Remark 4.2 of the paper): formula predicts S.S' = degS degS'/6 + K c(S,S') with one universal K. K fixed by plane self-intersection 21 gives K = -1/6^7. 33 properly intersecting pairs (planes, I, II, C and their torus/permutation translates) checked against Singular lengths mod 109 and 157: all agree, 17 with nonzero primitive pairing (incl. C.C' = 20, 28, 32). The formula is now used as a published theorem AND tested on exactly our type of cycles.
