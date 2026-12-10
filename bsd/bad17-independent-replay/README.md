# BAD17-IR — independent PARI replay of the unconditional bad-17 certificate (Sha(E34/Q)[17^inf]=0 without GRH)

Thread "Закрыть Ш(E34)[17^∞] без GRH", 2026-12-10. Own code (cypari2 / PARI 2.19.1, pure Python), written without
running or reusing the branch's JS verifiers. Purpose: an independent second implementation of every
numerical/arithmetic input of BSD-STRING-125 (and of the GRH question raised about cc30ab2).

## 0. Where GRH actually entered

In cc30ab2 the only GRH use was §2 of theory-heat-bad17-discriminant-descent.md (Poitou–Weil Gaussian bound for a
hypothetical degree-157216 unramified 17^3-extension). h(M)=1 for the degree-16 subfield was never GRH-dependent:
`bnfcertify` is unconditional (it certifies the class group AND the unit group of a bnf), and the branch also gives an
unconditional explicit-formula proof. STRING-125 (92f4f85) and the Weber certificate (b63b5c0) replace §2 by a unit-index
argument. This replay checks that argument end to end.

## 1. Chain of the unconditional proof (as in STRING-125), with what is re-checked here

K=Q(i), L=K(E34[1-4i]) (degree 32, |D_L|=2^72 17^23), M=L^<sigma> (degree 16, |D_M|=2^24 17^7), w_L=w_M=4.

(a) Descent (HEAT-037, reviewed logic): dim Sha(E34/Q)[17] = d_rho - 1 and d_rho >= 1, d_rho <= v17(h(L)).
(b) Analytic class number formula (unconditional): A := h(L)R(L)/(h(M)R(M)) = h(L) J R^-, J | 2^7 (relative regulator identity R(L)=J R(M) R^-).
(c) Explicit unit u = v_1/v_{-1} (tangent-function products over E0[17] + 4-torsion), orbit regulator R_u = I R^-, I=[Lambda^-:orbit].
(d) Friedman 1989, p.620 Cor.: R/w >= 0.0031 exp(0.241 d + 0.497 r1) => R(L) >= 4*0.0031*e^{7.712} > 27.7.
    With R(M) < 24 and J <= 128: I = R_u J R(M)/R(L) < 1.1e18.
(e) A/R_u = hJ/I is a rational with denominator < 1.1e18; if it is within 1/(160000*1.1e18) of 1/160000 it equals 1/160000,
    so I = 160000 h(L) J and v17(h(L)) = v17(I).
(f) Residue maps mod 289 at a degree-one prime q of F=K(E0[17],sqrt2): det of the negacyclic 8x8 log matrix has v17 = 1 => v17(I) <= 1.
(g) Hence v17(h(L)) <= 1, d_rho = 1, Sha(E34/Q)[17] = 0, Sha(E34/Q)[17^inf] = 0.

## 2. Results of this replay

| step | script | result | agrees with branch |
|---|---|---|---|
| L/K is the ray class field cut out by bnr mod (68), conductor (1+i)^4·(1-4i)·(1+4i), Gal = C16 | an.py | `rnfconductor` on the K-factor of the degree-32 polynomial: conductor (68), H index 16 | yes (HEAT-037 table) |
| hR_L from 15 Hecke L(1,chi) (PARI `lfun`, 60 digits) | an.py | 1343613742457.00121777784475988809441743918453… | inside branch interval [..987715, ..989904] |
| h(M), R(M) | hm.py | M: x^16-8x^15+…+1, disc 2^24 17^7, Cl trivial, R(M)=23.58866559010347947675967886119…, **bnfcertify = 1** (unconditional) | yes |
| A = hR_L/R(M) | (inline) | 56960142036.21202008331920021888268… | inside branch interval |
| R_u via PARI elliptic functions (`ellztopoint` on the square lattice; [i]z = iz checked) — no Rouché/root isolation | ru.py | 9113622725793923.213331072035021228579… | inside branch interval |
| A/R_u · 160000 − 1 | (inline) | −5.1e−61 (need relative error < 9e−19 for (e)) | yes: A/R_u = 1/160000 |
| u is a unit generating L (exact) | unit.py | char. poly of u over K rounded to Z[i][X]: max rounding error 3.5e−341 at 400 digits, monic, constant term 1, irreducible of degree 16; `nfisisom` of K[X]/(poly) with L: true. Poly saved: u_charpoly_over_Qi.txt | consistent with the theoretical S-unit + inertia argument |
| residue determinant mod 289 | sat.py (own F_q arithmetic, own choice of P, Q by [i]-eigenvalues 13 and 4) | q=295937: det = 204 (v17=1, same value as branch); **q=1336337: det = 255 (v17=1), new independent prime**; q=41617,115601,462401,665857: det ≡ 0 mod 289 (single-prime maps not injective; consistent: det ≡ 0 mod 17 always, as it must since v17(I)>=1) | yes |
| Friedman bound | literature | Friedman, Invent. Math. 98 (1989), p.620 Cor., as quoted in Pazuki arXiv:2201.02383 Thm 1.1 and arXiv:1406.0120 Thm 3.4: R/w >= 0.0031 exp(0.241d+0.497r1) | gives R(L)>27.7, matches branch's "R(L)>27" |

## 3. Verdict

Every numerical input of the unconditional bad-17 certificate (A, R(M), h(M), R_u, A/R_u = 1/160000, v17(det mod 289) = 1)
is reproduced by a second, independent implementation (PARI L-functions and elliptic functions instead of the branch's
BigInt interval code; PARI bnfcertify for M). The unit u is confirmed EXACTLY to be a unit of L. The only non-rigorous
element of this replay is that PARI's floating-point L-values / elliptic functions are not interval-certified; rigour
comes from the branch's interval verifier, and this replay agrees with it to 30+ digits and with a safety margin of ~40 orders of magnitude
in step (e). No GRH is used anywhere in steps (a)–(g).

Conclusion: Sha(E34/Q)[17^inf] = 0 unconditionally (modulo the reviewed HEAT-037 descent and classical inputs: CM
character/conductor, class number formula, Friedman's regulator bound). This coincides with Jaswal 2612.00903 Lemma 8.6
(v17(h(L)) = 1); not a new theorem, an independent certificate.

Not done: GRH-free bnfcertify of L itself (degree 32, root discriminant ~36.5: Minkowski/Zimmert bound far out of reach,
and not needed). A GRH `bnfinit(L)` was started in the cloud only as an optional consistency check (expected h = 68).
