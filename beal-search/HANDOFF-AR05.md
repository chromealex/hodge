# HANDOFF-AR05

Base 0ff3cd18aff673b575dd811760420066608a7834. Added exact relaxed-minimum compression: d>1 and d<N required for genuine descent (Catalan + AR04 height); any relaxed admissible pair can be replaced by an odd prime fourth power or cube of at most three odd prime factors and m<=63, preserving residues, coprimality, height nonincrease and first-term power. Exact minimum in relaxed set only. No global last-two-term power preservation. Candidate proof copied to separate dossier, PRIORITY UNRESOLVED. Known ingredients are not claimed original.

Regression in connector JS runtime (same logic as committed verifier; not independent Node): {"status":"PASS","inputs":23134,"positive":601,"divisors":332,"covered":332,"representatives":42,"threeFactorFixture":1157625}. Run node beal-search/verifyAR05.mjs. No external CAS, no solved signatures, no proof of Beal. Mac BNF untouched.

Next AR06: investigate valuation constraints on both mixed terms, or construct a different map; do not assume compressed pair preserves all powers. A failure of this relaxed test excludes AR04 descent in that orientation, not a hypothetical counterexample.
