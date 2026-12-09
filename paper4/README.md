# Paper 4: Complete intersection cycles and the Hodge conjecture for monomial deformations of the Fermat quartic sixfold

- Source: `sixfolds.tex`, PDF `sixfolds.pdf` (pdflatex, twice; works in the cloud container).
- 2026-12-09 restructure: Theorem A = complete-intersection cycles + Kloosterman, 183/183 components, 52419 classes (old Theorem D, Sec. 3 now). Old A/B/C renamed B (QB) / C (joins) / D (QS). Kloosterman wording fixed per review (Hodge locus = branch of deformations of (X,Z), Remark 4.15). Spreading lemma moved to Preliminaries. Project-internal wording removed.
- Theorem A = fano6 Proposition QB (verification/fano6, reviewed: correct, open set rank Q0; spreading lemma added).
- Theorem B = derived DC-3, Theorem 4.3 (J3) = derived DC-2: reviewed, no errors (main b9619df). Reviewer edits applied: explicit blow-up construction instead of arXiv 2106.06117; dimension check 1641.
- Theorem C counts: verification/fano6/combined_d4.py (40365/52419, 126/183, 990 obstructed in the remainder). Recomputed in fano6 with own union code, but J3 mask is the derived thread's code: NOT independently recounted.
- Pending: sextic sixfold (d=6, 771 components) QB counts from the Mac.
- Novelty: methods known (Vial, Laterveer, Shioda–Katsura, Buskin/Huybrechts/Varesco); statements not found in a search (2026-12-09).
