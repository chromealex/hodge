# PROOFS — o-minimal thread (possibly new statements, for independent review)

| id | statement | status | novelty (honest) |
|---|---|---|---|
| OM-1 | Sextic fourfolds: every positive-dimensional Hodge-locus component is atypical; HL_pos is a finite union of maximal special subvarieties. Numbers: h(H^4_prim) = (1,426,1751,426,1), 427 > 426, level of so(H^4_prim) = 3. | KNOWN | Baldi–Klingler–Ullmo, Invent. Math. 2024 (2107.08838), hypersurface corollary. Our part: the numerical check only. |
| OM-2 | Green's density criterion for a weight-4 Q-sub-VHS W with F^4 W = 0 (O-MINIMAL.md §3), and the exact form of the criterion at the Fermat point (matrix [a,m] -> lambda_{6-(a+m)}). | proof written, standard | Folklore: Voisin HTCAG II Prop. 5.20 adapted. Not new. |
| OM-3 | Exact typical/atypical split of the VHS over all 123 monomial components (`pieces.py`, `summary22.txt`). Dwork pencil: 270 (2,2)-directions in typical pieces (dense jump loci), 280 + 30 in atypical non-invariant pieces, 1 in the atypical invariant block; total 580 non-invariant matches README stages 31–32. | computed, exact at Fermat | New as an explicit table (as far as we found); method is standard. Low–moderate. |
| OM-4 | For the component dim 9, |P| = 605 (S begins x0^4x1^2, x0^3x1^3, x0^2x1^4): every non-persistent piece has c(W) > 9. Granting big monodromy on each piece, all further Hodge classes on its members live on finitely many maximal positive-dimensional sub-loci (BKU geometric ZP) plus isolated points. | conditional (big monodromy not computed) | Application of known theory; the specific component is ours. |
| OM-5 | o-minimality/BKU cannot certify completeness of the atlas: finiteness is ineffective; Baldi–Urbanik 2406.16628 algorithm exists but is infeasible here. | assessment | — |

Not claimed: any finiteness of zero-dimensional Hodge loci (Zilber–Pink for points is open); any new HC case.
