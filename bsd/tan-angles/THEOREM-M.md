# HEAT-057. Theorem M: one constant for the mixed (cyclotomic tame × anticyclotomic tame) form

Status: proof sketch on paper (conditional, same inputs as Jaswal §§3–5) + numerical test of its cyclotomic corollary.
Not reviewed. No base case: does NOT prove Tan's conjecture.

## Setting
E = E34, K = Q(i), p ≥ 5 split in K (p ≡ 1 mod 4), p ≠ 17. q admissible (Jaswal (1.2)). r a prime, r ≡ 1 mod 4,
r ≡ 1 mod p, p ∤ #E(F_r), r ∤ 2·17. Γ_r = Gal(K(μ_r)^{(p)}/K) ≅ Gal(Q(μ_r)^{(p)}/Q) (r split, K ∩ Q(μ_r) = Q),
G = Γ_r × G_q, L = K(μ_r)^{(p)}·L_q. Mixed theta element A_{r,q} ∈ C[G]: χ(A) = L^{(rq)}(ψ·Ξ_χ, 1)/Ω for every χ of G.
Mixed Mazur–Tate pairing on E(K)/p: h_χ = χ(σ_r)·h_r + χ(σ_q)·h_q.

## Step 1 (height algebra, proved). For P, Q ∈ E(Q): h_r(P,[i]Q) = 0 and h_r([i]P,[i]Q) = h_r(P,Q) (complex conjugation
acts trivially on Γ_r); h_q(P,Q) = h_q([i]P,[i]Q) = 0 and h_q(P,[i]Q) = −h_q([i]P,Q) (conjugation inverts G_q; [i]* = −[i]).
On the 𝔭-part (basis Q_k = P_k − ι[i]P_k, ι² = −1 in Z_p) paired with the 𝔭̄-part:
    det h_χ = 4x²·det A_r − y²·s_q²,   x = χ(σ_r), y = χ(σ_q),   A_r = (h_r(P_k,P_l)),  s_q = 2 j_q.
Two anticyclotomic directions give −(s_q y_q + s_ℓ y_ℓ)²: exactly Jaswal Prop. 5.2's (j_q t_q + j_ℓ t_ℓ)².

## Step 2 (Fitting, as Jaswal Prop. 3.1). Kataoka's theorem applies to the finite abelian L/K verbatim: L/K is unramified
outside {r, q}, linearly disjoint from K(E[p^∞]); at λ_r, λ̄_r Frobenius acts on E[p] by ψ(λ_r) ≢ 1 (p ∤ #E(F_r)), so the
correction factor is trivial. Hence Ã_{r,q} generates F̄_p ⊗ Fitt(Sel_p(E/L)^∨) (𝔭-part). [to check line by line]

## Step 3 (null directions → zero set; variant of Lemma 5.1). Assume Ш(E/Q)[p] = 0 (so Z/IZ has dimension 2).
For χ ≠ 0 with det h_χ = 0, the null space of h_χ on Y_K is ≥ 1-dimensional, so Z_χ ≅ κ[t]/(t) ⊕ κ[t]/(t^d), d ≥ 2
(or both ≥ 2 if h_χ = 0). Then pr_χ Fitt_R(Z) = Fitt(Z_χ) ⊂ (t³), i.e. the class Q of Ã in I²/I³ satisfies
Q(χ(σ_r), χ(σ_q)) = 0. [uses Bertolini–Darmon null-space description for the cyclic L_χ/K, ramified at r and q]

## Step 4 (Tan's Lemma 3.18 in degree 2). If det A_r is a non-zero square and s_q ≠ 0, the form 4x²det A_r − y²s_q² has
two distinct F_p-rational zero lines; a binary quadratic form vanishing on both is a multiple:
    Q = Υ_{r,q} · (4·det A_r·t_r² − s_q²·t_q²),  Υ ∈ F_p (Lemma 2.2(iv) argument).   In particular: no t_r·t_q term.

## Corollary (the content). Projecting to G_q and to Γ_r (Lemma 5.3 analogues, Euler factors ≡ #E(F_r), #E(F_q) mod I):
    #E(F_r)·M2(A_q) = −Υ s_q²,     #E(F_q)·M2(θ_r) = 4Υ·det A_r    (θ_r = classical Mazur–Tate element of E34 at r).
With Jaswal (1.4) this gives  M2(θ_r) = C_{34,p} · #E(F_r) · det A_r  (up to a fixed normalisation factor):
**Jaswal's anticyclotomic constant equals the constant of the classical rank-2 Mazur–Tate refined conjecture at tame r.**
So Tan's conjecture for E34 ⇔ the classical Mazur–Tate refined conjecture for E34/Q at one tame prime r with det A_r a non-zero square.

## Numerical test of the corollary (mt-cyc/): M2(θ_r) ≡ κ·#E(F_r)·det A_r (mod p)
θ_r from the level-18496 Manin table (mt.c), A_r from Jaswal-type tame heights h_r(X) = log_r(Ψ_p(Y)/d_X), X = 2P (ht.gp).
p = 5, 7, 11, 13, 19, 23; all primes r < 1500/3000 with r ≡ 1 mod p, p ∤ #E(F_r): M0 = M1 = 0 always;
**κ ≡ −1 mod p in all 189 cases with det A_r ≠ 0**, and M2 = 0 exactly when det A_r = 0 (39 cases); r of both residues mod 4 used. One rational constant
for all p and r, consistent with C = 1/2 via a fixed factor −2 (period/height normalisations).

## What remains (the wall)
Both constants are universal numerically but neither is proved for any p: the classical tame Mazur–Tate refined conjecture
in rank 2 is itself open. Theorem M moves the problem to a more classical statement (cyclotomic, over Q, modular symbols),
where tools exist only in rank ≤ 1 (Darmon, Kurihara, Burns–Kurihara–Sano). Gaps to write out: Step 2 (Kataoka for L),
Step 3 (Bertolini–Darmon for L_χ ramified at r and q), normalisation factor −2.
