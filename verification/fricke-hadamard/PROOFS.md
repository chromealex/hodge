# Fricke-Hadamard: new statements for review (paper6 v2, 2026-12-14)

Paper: `paper6/cm-fixed-point.tex` (21 pp). The JNT-submitted text is unchanged in `submissions/jnt-cm/`.

| id | statement (paper label) | type | how checked |
|---|---|---|---|
| FHG-1 | Sign rule: r_i = λ^{-2} h(z_i), so r_1 h(z_2) = r_2 h(z_1) (Prop. `prop:signrule`); forced degeneration if h(z_1)h(z_2) < 0 (Cor. `cor:forcing`) | proof | AESZ 258 (−1/512 apparent), hypergeometric (1/2)^4 (+1/256 conifold), six L*X (−z* apparent) |
| FHG-2 | Lemma `lem:blocksym`: s ↦ 1/(cs) with gauge s^{-1} is a symmetry of every θ²−s(aθ²+aθ+b)+cs²(θ+1)²; s ↦ −1/(cs) is one iff a=b=0 | proof | direct computation |
| FHG-3 | Lemma `lem:weightone`: a swap block with a smooth fixed fibre has r_X<0 and κ_X=−r_X, and the fibre has CM by Q(√r_X); the fixing involution of L has r=κ=+1 | proof (weight-1 Thm A) | τ(s*) table (`blocktau.py`), 7/7 |
| FHG-4 | Prop. `prop:product`: Φ_V² = r_X r_Y, similitude κ_X κ_Y | proof | — |
| FHG-5 | Thm `thm:dichotomy` + Cor. `cor:census`: r>0 (any two sporadic blocks) ⇒ no regular fixed point; a smooth one is an attractor over Q(√r) (Λ² class). L⁺⋆X⁻ ⇒ CM by K_X | proof | 21/21 products: both fixed points are zeros of the leading coefficient (6 conifolds + 30 apparent, `minus_exps.txt`); D*D t=1 split over Q; E*F t=1/48 split over Q(√3) (LLL, `results/fricke/h_9101*`, `h_9102*`) |
| FHG-6 | Thm `thm:Cgen`: Schoen models X_t = S_L ×_{P^1} φ_t^* S_X for all 7 L*X; HC for the CM class; K = K_X | proof (reuses Thm C) | Euler factors at 43 primes (`fit_all.py`, `census_traces.txt`); LLL: T² = −1152, −192, −518400, −3456 (A, C, D, F); controls empty |
| FHG-7 | Five new CY operators L*A, L*B, L*C, L*D, L*F (not in CYDB up to z ↦ λz), integral mirror maps | computation | `guessop.py`, `instanton.py`, CYDB JSON (614 ops) |

K_X for all blocks is now rigorous (reviewer, main 04376df: verification/proofs-review/fhg_block_cm_field_check.py): E_{s*} has CM over a field of degree <=2, so class number <=2; Hasse–Witt congruence (Stienstra–Beukers) + Deuring at 106 primes leaves one field per block. Paper §blocks updated. Irreducibility of V is no longer assumed in Thm dichotomy (Prop product supplies rationality/square/similitude). Open, not claimed: L*B at z=1/432: Euler factors vanish for all p ≢ 1 mod 12 (a second Q(√−3) endomorphism?), and there is no period test (complex conifolds).

## FHG-8 (new, 2026-12-14): L*B at z=1/432 is a CM point of full CM type (numerical/arithmetic, NOT proved)
- Conifolds of L*B (AESZ id 9002) are z=e^{±πi/3}/432; normalising the Γ-class basis on the loop around e^{πi/3}/432 (hodge_aesz.py, env CONARG=1.0472) gives ζ(3)-coefficient λ=4/3 (Im of monodromy < 1e-56). Earlier failure: the sort by |z| picked the apparent point -1/432 (same modulus), whose loop encloses 0.
- LLL at 60 digits (results/fricke/h_9002_1_432_arg.txt): 4 rational Hodge classes in V⊗V (ω, sym B1,B2, antisym B3); control z=1/500: only ω.
- lb_cm.py: T_k=ω^{-1}B_k commute; S_i=-5T1+4T2, S_i^2=-6^8; S_{-3}=-T1+8T2, S_{-3}^2=-3(2^4 3^4)^2; T3^2=3·216^2; S_i S_{-3}=-7776 T3. So End_Hdg ⊇ Q(ζ12).
- lb_euler.py (operator p-adic Frobenius): p=13,37,61,73 (≡1 mod 12): char poly irreducible, polredabs x^4-x^2+1 = Q(ζ12); 15 other p<=71: x^4+bx^2+p^6, (x^2+p^3)^2 for p≡11 mod 12.
- Algebraic: Q(i)-part (Thm Cgen). Open: a correspondence for S_{-3}; HC for V⊗V ⇔ S_{-3} algebraic.

## FHG-9 (new, 2026-12-14): Hecke character for L*B at z=1/432 (numerical)
- Roots of Frobenius at p=13,37,61,73 lie in F=Q(ζ12); valuation pattern (e,h,g,c)=(3,2,1,0) at all four, so infinity type 3e+2h+g (G[2]=e, G[1]=h fixes √-3, G[4]=g fixes i, G[3]=c).
- lb_eps_data.py + lb_eps_fit.py: ε on (O_F/6)^* fitted on 46 prime ideals p<=71 + units: unique solution [3,2,0] on idealstar(K,6,2) generators.
- lb_hecke.py: tr Ind χ = Hasse-polynomial trace (desc.py) for all 122 primes 7<=p<700, 0 mismatches (105 primes not used in fit).
- Not a tensor product over Q (b=200 at p=5 vs ±150). Route to a theorem: Faltings–Serre–Livné for σ over Q(i) (V=Ind σ by Thm Cgen). Not done.
- fields_LX.py: for L*A,C,D,F the fields Q(π_p) (p<50, operator Frobenius) are 13/12/12/13 distinct, consistent with End_Hdg=K_X.

## FHG-10. L⋆B at z*=1/432: L(V,s)=L(Ind χ,s) is a theorem (Faltings–Serre–Livné)

Statement: V^ss ≅ χ⊕χ^g⊕χ^h⊕χ^c as Gal(Q̄/F)-reps, F=Q(ζ12), χ the Hecke character of FHG-9
(infinity type 3e+2h+g, ε exponents [3,2,0] mod 6). Proof: Livné Thm 4.3 over F for the
T-eigen 2-dim piece W⁻ (labelled by Katz–Messing + Mazur Newton≥Hodge), S={2,3},
(F_S^×/F_S^×2)^∨ ≅ F_2^4, all 15 nonzero classes covered by 40 prime ideals above
p∈{13,37,61,73,97,193,313,337,409,433}; rigorous Frob traces over F_p and F_{p²} by
Grothendieck–Lefschetz on explicit models (trV.py); residual 2-adic image a 2-group (resid.py,
isog.py, chichecks.py); determinant via Serre algebraic Hecke characters. Dossier and scripts:
livne/LIVNE-LB.md. Status: REVIEWED CORRECT (7403f3b), fixes applied.

## FHG-11. Tate conjecture for X̂×X̂ at the CM points of L⋆A, L⋆C, L⋆D, L⋆F

Statement (paper Thm thm:Dgen): for X∈{A,C,D,E,F}, Thms D and E (FH-3/FH-4) hold at z*=1/(16c_X) with K_X:
End_{G'}(V_ℓ)=K_X⊗Q_ℓ, Tate for X̂×X̂ over every finite F'/Q(t*), and HC ⇔ End_Hdg(V)=K_X.
Input: exact Euler factors at 20 primes (tate/FIELDS.txt): a_p rigorous F_p traces (desc.py), c_p from
F_{p²} traces by Grothendieck–Lefschetz on explicit semistable models (tate/trVX.py; Tate normal forms
E_6(c), E_5(c) with c=-r/(r+1), -r, 8r-1 (A,C,F) and c=-r (D), Hasse-matched in tate/models.py, up to constant
twist). Checks: |α|=p^{3/2}, irreducible, 2+2 over K_X, no root-of-unity ratios, fields pairwise distinct
per X; 18/18 agree with operator p-adic Frobenius (tate/crosscheck.py). Status: REVIEWED CORRECT (0fd1f1f), text fixes applied.

## FHG-12. L⋆B at 1/432: model V ≅ H¹(E_i)⊗N_ω, and no fibred correspondence for S_{-3}

Paper Prop prop:LBmodel: (1) if End_Hdg(V)=Q(ζ12) (numerical), then V ≅ H¹(E_i)⊗N_ω as Q-HS (CM type forced:
i-pattern τ,−τ,τ,−τ, √−3-pattern a,a,−a,−a); (2) unconditionally V_ℓ ≅ M_ℓ over a finite F'/F (infinity
type of ψ_i∘N·ψ_ω²∘N = 3e+2h+g = type of χ); (3) an algebraic correspondence realising (1) gives HC for V⊗V
(Murasaki/Imai for products of elliptic curves). Search (s3/hecke_search.py): fibred correspondences
(isogeny degrees n on L, m on B, n,m ≤ 12) — only the T component (1,9). S_{-3} remains NOT algebraic.
Status: REVIEWED CORRECT (f1c128d), citation + wording fixes applied.
