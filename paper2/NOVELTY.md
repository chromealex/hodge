# Second paper: novelty check and open assumptions (2026-12-08)

Candidate content: (A) the Taylor-expansion criterion for persistent Hodge classes of monomial deformations of Fermat hypersurfaces (verification/PERSISTENCE.md); (B) the rational Hodge conjecture for very general members of the weighted Dwork pencils
(9): sum x_i^9 - 9t x0^2x1^2x2^2 x3x4x5 and (15): sum x_i^15 - 15t x0^4x1^4x2^4 x3x4x5
(persistent primitive rank 72 and 144, spanned by the triple family; verification/TRIPLE-FAMILIES.md). Recomputed today with persistence.py: 72 and 144.

## Literature

| Work | Content | Relation |
| --- | --- | --- |
| Movasati, arXiv:1602.06607, Thm 14; book "A course in Hodge theory" (2021) secs 13.9-17.11 | Explicit Taylor series of periods of monomial deformations of Fermat over (monodromies of) linear cycles | Same mechanism as (A). (A) is not stated there as a criterion, but an expert would call it a direct consequence. **(A) is likely folklore: present it as a lemma, not as the main result.** |
| Katz, Another look at the Dwork family (2009); Castano Dominguez, arXiv:1512.08390 | Weighted Dwork families sum x^d - lambda x^W: eigenspaces are hypergeometric; invariant part computed | Cohomology only, no cycles |
| arXiv:2608.18134 (HC for Fermat fourfolds of odd degree <= 199); Miranda-Movasati-Rufino-Villaflor arXiv:2609.27301 | HC at the Fermat points of degree 9 and 15 | Only t = 0; our result moves off the Fermat point |
| Delsarte / Klein papers (arXiv:2611.29763, 2508.15049) | Other monomial-type varieties, K3 pencils | Different varieties |

No statement of (B), or of any very-general Hodge-conjecture result for weighted Dwork pencils, was found.

## Assessment

(B) is probably new but modest: two small pencils (72 and 144 classes), one elementary family of surfaces. It is close to paper 1 (family I of the sextic is the k = 2 case). As a standalone paper it is thin. It becomes a reasonable second paper if combined with the two-parameter sextic family Fermat + s0 x4^3x5^3 + s1 prod (672 persistent; 648 reached so far by the other line of work, 120 of them only numerically), or with more complete weighted pencils.

## Open assumptions

1. Villaflor's formula at d = 9, 15: test with intersection numbers, as in paper/check_villaflor.py (plane self-intersection d^2-3d+3 = 57, 183).
2. Flatness of the triple family: hand proof in TRIPLE-FAMILIES.md; no machine check yet.
3. Torus transport with weights: g in mu_d^6 maps X_{delta t} to X_t with delta = prod g_i^{w_i}; to be written as in paper 1, Lemma 6.3.
4. Upper bound: Taylor criterion (now independent of Katz); its proof carries over verbatim to weighted monomials.

## Update (assumptions 1, 2 closed by computation; paper2/check_triple.py)

- Flatness: Singular over F_109 (d=9, 26 values of t, 31 branches) and F_181 (d=15, 26 t, 26 branches): regular sequence, degree 27 / 75, saturated.
- Villaflor at d=9: K = -1/9^7 from plane self-intersection 57; geometric lengths mod 73 and 109 match the formula, including nontrivial plane.triple = 9 and triple.triple' = 243.
- Decision (user, 2026-12-08): no standalone note; write paper 2 once the two-parameter sextic family reaches 672/672, combined with these pencils.

## Update (2026-12-09): two-parameter family complete, paper 2 drafted

- The other line of work reached 672/672 for Fermat + s0 x4^3x5^3 + s1 prod (main 696ed78, verification/cubic_lines.py). Re-run here: cubic_lines.py total (672, 672); exact IFT determinant 324 c om.
- Villaflor test extended to the new surface types (I-split limit, cubic-lines surfaces): paper2/check_villaflor_new.py, 25 more proper pairs, all agree (mod 109 and 157).
- No literature found on Hodge classes or cycles for this two-parameter family; the searches above (Dwork, monomial deformations, Delsarte) cover it.
- Draft: paper2/monomial-hodge.tex (+ PDF).
