# FHG-10: L(V,s) = L(chi,s) at the CM point z=1/432 of L*B (Faltings–Serre–Livné). Proof dossier.

Notation. F = Q(zeta12) = Q[y]/(y^4-y^2+1), K = Q(i) ⊂ F, Gal(F/Q) = {e,g,h,c} (g fixes i, h fixes sqrt-3, c = complex conj).
t* = 1/(12 sqrt3), z* = t*^2 = 1/432. E_L(s): y^2=x(x-1)(x-16s^2); E_B(r): x^2y+xy^2+z^3+((1-3r)/r)xyz = 0.
F_L, F_B = R^1 of these families (l-adic), W = F_L (x) phi^*F_B with phi(s) = t*/s, V = H^1(P^1_{\bar F}, j_*W), rank 4.
chi = algebraic Hecke character of F: chi((a)) = eps(a) a^3 h(a)^2 g(a), eps on (O_F/6)^* (lb_eps_fit.py; units OK).

**Theorem.** As G_F-representations, V^ss ≅ chi ⊕ chi^g ⊕ chi^h ⊕ chi^c (chi^s(P) := chi(sP)). Hence V^ss over Q(sqrt3) is
Ind(chi) ⊕ Ind(chi^h), L(V/Q(sqrt3), s) = L(chi,s) L(chi^h,s), and End_{G_F}(V^ss) ⊇ F ⊗ Q_l (Galois-side CM by Q(zeta12)).

Steps (scripts in this directory):
1. Good reduction. D = {0,oo,±1/4, t*/y1, t*/y2} (y_i roots of 27r^2-9r+1): all pairwise differences and all finite points have
   2-power norm (checked); disc E_L = 2^12 s^4(16s^2-1)^2, disc E_B = -(27r^2-9r+1)/r^3. So (P^1,D) and W are good over O_F[1/2],
   tame for residue char >= 5 (unipotent local monodromy; exponents of the blocks). V is unramified outside S = {primes over 2,3}.
2. T. sigma_L: E_L(s) ≅ E_L(1/(16s)), (x,y) -> (lambda x, (4s)^3 y), over Q(s). psi_B: E_B(r) -> E_B(1/(27r)) = Velu 3-isogeny
   with kernel (0,0), then 3-isogeny with kernel x=(6r-1)/r (cyclic: target j != j(E)), then iso with u^2 = -3r^2 (isog.py).
   16 t*^2 = 1/27, so beta(s)=1/(16s) is compatible with phi. T = H^1(beta, sigma_L^* (x) psi_B^*) is G_F-equivariant; T^2 scalar < 0
   (Thm Cgen, K_B = Q(i)). T acts on Gr_F^3..Gr_F^0 of H^3_dR by tau,-tau,tau,-tau (Thm A flag). W^- := T-eigenspace of the
   eigenvalue on Gr^0 = H^3(O) (de Rham Hodge degrees {2,0}); W^+ the other (degrees {3,1}); W^+ ≅ (W^-)^vee(-3) (polarisation).
3. Residual. F_L/2 is constant (2-torsion rational). H^1(P^1, j_*(F_B/2)) = 0 (MW = Z/3 so H^0=0; H^2 dual; chi = 2(2-4)+4 = 0 since
   all four B fibres I_9,I_1,I_1,I_1 have 1-dim mod-2 invariants). Hence V_{Z_2}/2 ≅ H^0(Q), Q = coker((j_*W)/2 -> j_*(W/2)), which is
   0 at s=0,oo,t*/y_i and E_B(±sqrt3/9)[2] at s=±1/4 (L fibre I_2). Over F the 2-division polynomials factor 1+2 (resid.py):
   G_F acts on V/2 through (Z/2)^2. So tr ≡ 0 and det ≡ 1 mod (1+i) on W^- (saturated sublattice).
4. Exact Euler factors. trV.py: Grothendieck–Lefschetz for j_*W over F_q, q = p, p^2, explicit stalks (a_L a_B; nodal fibres; (1+q) eps eps at
   s=0,oo). Reproduces the earlier traces. Char poly x^4 - a1 x^3 + e2 x^2 - p^3 a1 x + p^6 (symplectic). Primes p = 13,37,61,73,97,193,
   313,337,409,433 (p ≡ 1 mod 12), all 40 prime ideals P of F above them.
5. Labelling (compare.py). Roots lie in F, v_P-valuations {0,1,2,3} (ordinary). By Katz–Messing (char polys of Frob∘T^k agree for
   l-adic and crystalline H^3 of the Schoen model, good reduction at p) and Mazur (Newton ≥ Hodge for the T-eigen sub-F-crystal, Hodge
   degrees {2,0}), Frob_P on W^- has the roots with v_P ∈ {0,2}. Unit root sits in W^- (Katz: unit-root crystal ≅ Gr^0).
6. Comparison (compare.py): for all 40 P, tr and det of Frob_P on W^- equal chi(cP)+chi(hP) and chi(cP)chi(hP) exactly.
7. Kummer: Gal(K_S/F) ≅ (O_S^*/□)^vee ≅ F_2^4, generators zeta12, y-1, 1-y^3, y^3+y (sunits.py, h_F=1). The 40 P cover all 15 nonzero classes.
8. chi side (chichecks.py): chi chi^c = N^3 and chi^h chi^g = N^3 exactly; chi^c, chi^h ≡ 1 mod the prime over 2 (all 864 residues mod 6).
9. det: det W^- is an abelian, Hodge–Tate 2-adic character -> algebraic Hecke character eta; eta(P) = chi^c chi^h(P) at the 40 P gives equal
   infinity types, so psi = eta/(chi^c chi^h) has finite order, conductor on S, psi ≡ 1 mod 𝔪 -> order | 4; a nontrivial power of order 2 would be
   a quadratic character of Gal(K_S/F) nonzero on some covered class: contradiction. So det W^- = chi^c chi^h.
10. Livné (Thm 4.3) over F with E = F_𝔮: W^-ss ≅ chi^c ⊕ chi^h. With step 2 and 8: W^+ss ≅ chi ⊕ chi^g. QED.

## Review (main 7403f3b): CORRECT. Fixes applied
1. Step 5: Mazur replaced by weak admissibility of ker(T-λ) (p≥5, t_N=t_H=2) + small resolution of Schoen model over O_F[1/6].
2. Step 7 marked optional (Livné needs det only on the test set); Tate cited for HT ⇒ Hecke.
3. Step 8: Mackey; V defined over Q, the 4 characters form one Gal(F/Q)-orbit ⇒ V ≅ Ind_F^Q χ irreducible, L(V/Q,s)=L(χ,s) incl. factors at 2,3.
