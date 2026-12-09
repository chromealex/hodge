# QM — Hamiltonian / quantum-mechanical statements for the SU(2) gap programme

Date 2026-12-09. Branch research/yang-mills, baseline 95183a1. Companion to HAMILTONIAN-QM-ROUTE.md (Russian survey and verdicts). Full statements and proofs for the independent reviewer. Status of every item: **PROOF REVIEW OPEN**. Nothing here proves (BP), (IR) or a mass gap on R^4.

Notation as in BLOCK-POINCARE-TO-IR.md: `mu` is the periodic SU(2) Wilson measure on a 4D lattice torus, `𝔅` a translation-invariant family of blocks (link sets), `E_B f = E_mu[f | U_{B^c}]`, `∂B` the links outside `B` sharing a plaquette with `B`. (BP) with constant `C` means `Var_mu f <= C sum_B E_mu[Var_B f]`.

---

## QM-0 Lemma (commutation of separated block expectations)

If `B ∩ (B' ∪ ∂B') = ∅` and `B' ∩ (B ∪ ∂B) = ∅`, then `E_B E_{B'} = E_{B'} E_B` on `L^2(mu)`, and `E_B E_{B'}` is an orthogonal projection (so `(I-E_B)(I-E_{B'}) = (I-E_{B'})(I-E_B) >= 0`).

*Proof.* By the product form of the Wilson density, `E_B f(eta) = ∫ k_B(dxi | eta_{∂B}) f(xi, eta_{B^c})` with a kernel depending only on `eta_{∂B}`. Then
`E_B E_{B'} f(eta) = ∫ k_B(dxi | eta_{∂B}) ∫ k_{B'}(dzeta | (xi,eta)_{∂B'}) f(xi, zeta, eta_rest)`.
Since `∂B' ∩ B = ∅`, the inner kernel is `k_{B'}(dzeta | eta_{∂B'})`, independent of `xi`; since `∂B ∩ B' = ∅`, the outer kernel does not see `zeta` either. The double integral is therefore symmetric in the order of integration, which gives `E_{B'} E_B f`. A product of two commuting orthogonal projections is an orthogonal projection, and `(I-E_B)(I-E_{B'})` is again a product of two commuting orthogonal projections. QED.

So the adjacency relation of BLOCK-POINCARE-TO-IR.md (`B' ∩ (B ∪ ∂B) ≠ ∅`, symmetrised) is exactly the non-commutation graph.

---

## QM-1 Proposition (BP is the spectral gap of a frustration-free quantum lattice Hamiltonian)

Let `nu` be the product Haar measure and `rho = d mu / d nu > 0` (bounded above and below at finite volume and `beta`). The unitary `W : L^2(mu) -> L^2(nu)`, `W f = rho^{1/2} f`, maps `P_B := I - E_B` to `Pi_B := W P_B W^{-1}`. Then:

1. each `Pi_B` is an orthogonal projection on `L^2(nu) = ⊗_e L^2(SU(2))`, acting nontrivially only on the links of `B ∪ ∂B` (a local operator: it acts on the tensor factors of `B` with coefficients that are multiplication operators in `U_{∂B}`);
2. `Pi_B` and `Pi_{B'}` commute when the blocks are non-adjacent (QM-0);
3. `H_mu := sum_B Pi_B >= 0` has `rho^{1/2}` as a zero-energy ground state annihilated by every term (frustration-free, Rokhsar–Kivelson type), and the ground state is unique;
4. (BP) with constant `C` holds iff `spec(H_mu) ⊂ {0} ∪ [1/C, ∞)`.

*Proof.* `P_B` is the orthogonal projection onto the complement of `L^2(mu; U_{B^c})` in `L^2(mu)`, so its unitary conjugate is an orthogonal projection. Explicitly `Pi_B g = g - rho^{1/2} E_B(rho^{-1/2} g)`, and `E_B` integrates `U_B` against `k_B(·|U_{∂B})`, which involves `U_B`, `U_{∂B}` only; multiplication by `rho^{±1/2}` cancels outside the plaquettes touching `B` (the factors of `rho` not containing links of `B` commute through `E_B`), giving (1). (2) is QM-0 conjugated by `W`. For (3): `P_B 1 = 0` for all `B`, so `Pi_B rho^{1/2} = 0`; uniqueness: `<f, sum P_B f>_mu = 0` forces `E_B f = f` for every `B`, i.e. `f` is a.e. independent of `U_B` for each `B`; since the blocks cover all links and `mu` is equivalent to `nu`, `f` is a.e. constant. (4): `<f, sum_B P_B f>_mu = sum_B E_mu[Var_B f]` because `P_B` is an orthogonal projection and `E_mu |P_B f|^2 = E_mu[Var_B f]`; so (BP) is the statement `<f, H f> >= C^{-1} ||f - E f||^2`, i.e. the stated spectral gap. QED.

*Reading.* The Clay gap is thereby reduced (via BLOCK-POINCARE-TO-IR.md, Theorem 3, and IR-WEAKEST-FORM.md, Theorem A) to a lower bound, uniform in the lattice spacing and the volume, on the spectral gap of an explicit frustration-free quantum lattice Hamiltonian built from projections. This is the precise point where the quantum spin-system toolbox (finite-size criteria, martingale method) can be applied. The Kogut–Susskind Hamiltonian is **not** frustration-free, so those tools do not apply to it directly; `H_mu` is the right "quantum mechanics" for the Euclidean problem. (Standard construction: stochastic-matrix / Rokhsar–Kivelson form of a reversible Markov generator. STANDARD.)

---

## QM-2 Theorem (Knabe-type finite-size criterion, D dimensions, O(1/n) threshold)

**Setting.** Let `T = (Z/N Z)^D` index a family of orthogonal projections `P_x` (`x ∈ T`) on a Hilbert space (any dimension). Let `𝒩 ⊂ Z^D \ {0}` be finite, symmetric (`v ∈ 𝒩 ⇔ -v ∈ 𝒩`), with `r = max_{v∈𝒩} ||v||_∞`, and assume `P_x P_y = P_y P_x` whenever `y - x ∉ 𝒩 ∪ {0}` (mod `N`). Put `H = sum_{x∈T} P_x`. Assume frustration-freeness: `ker H ≠ {0}`, equivalently `ker H = ∩_x ker P_x`. For `n` with `r < n` and `N >= n + r`, let `R_w = w + {0,…,n-1}^D` (`w ∈ T`) and `H_w = sum_{x ∈ R_w} P_x`, and

    gamma_n = inf_w  min( spec(H_w) \ {0} ),     theta_n = sum_{v ∈ 𝒩} ( 1 - prod_{i=1}^D (1 - |v_i|/n) ).

**Theorem.** `H^2 >= (gamma_n - theta_n) H`. Hence, if `gamma_n > theta_n`, then `spec(H) ⊂ {0} ∪ [gamma_n - theta_n, ∞)`.

Note `theta_n <= (1/n) sum_{v∈𝒩} ||v||_1`.

*Proof.* (a) Since `H_w >= 0` has spectrum in `{0} ∪ [gamma_n, ∞)`, `H_w^2 >= gamma_n H_w`. Each `x` lies in exactly `n^D` windows, so `sum_w H_w = n^D H` and

    sum_w H_w^2 >= gamma_n n^D H.                                             (1)

(b) For `x, y ∈ T` let `N(y - x) = #{w : x, y ∈ R_w}`. Because `N >= n + r`, for `v` with `||v||_∞ <= r` (taken as the representative of `y - x` with smallest sup norm) `N(v) = prod_i (n - |v_i|)`; for other `v` we only use `0 <= N(v) <= n^D`. Expanding,

    sum_w H_w^2 = sum_{x,y} N(y-x) P_x P_y,      H^2 = sum_{x,y} P_x P_y,

so

    n^D H^2 - sum_w H_w^2 = sum_{x≠y} (n^D - N(y-x)) P_x P_y.

Split the pairs. For `y - x ∉ 𝒩` (and `≠ 0`), `P_x P_y = P_y P_x` is a product of commuting projections, hence `>= 0`, and its coefficient is `>= 0`; grouping each unordered pair, this part is `>= 0`. For `y - x = v ∈ 𝒩`, group `(x,y)` with `(y,x)` (coefficient is even in `v`):

    sum_{x} sum_{v∈𝒩} (n^D - N(v)) P_x P_{x+v} = (1/2) sum_x sum_{v∈𝒩} (n^D - N(v)) {P_x, P_{x+v}}.

For projections `P, Q`: `(P + Q)^2 = P + Q + {P,Q} >= 0`, so `{P, Q} >= -(P + Q)`. Therefore this part is

    >= -(1/2) sum_x sum_{v∈𝒩} (n^D - N(v)) (P_x + P_{x+v}) = - sum_x P_x sum_{v∈𝒩} (n^D - N(v)) = - n^D theta_n H,

using the symmetry of `𝒩` to move the shift. Altogether `n^D H^2 >= sum_w H_w^2 - n^D theta_n H >= n^D (gamma_n - theta_n) H` by (1). Divide by `n^D`. The spectral statement follows: for `lambda ∈ spec(H)` we get `lambda^2 >= (gamma_n - theta_n) lambda`. QED.

*Remarks.* (i) The argument is Knabe's (J. Stat. Phys. 52 (1988) 627) with the counting defect of non-equal pair multiplicities absorbed by the crude bound `{P,Q} >= -(P+Q)`; it is dimension-free and needs no finite local dimension. The sharp D-dimensional thresholds `~ 1/n^2` of Lemm–Mozgunov (1801.08915), Lemm (1902.07141) and Lemm–Xiang (2112.07756) need weighted windows and nearest-neighbour bond terms; adapting them to block terms is done in QM-7 below. Status: STANDARD / RELATED (we expect this O(1/n) variant to be folklore; not claimed new). (ii) Numerical sanity check: `knabe-lemma-test.py` (random rank-1 projector chains, L=10, n=2..5; Ising-chain heat-bath, L=12, n=2..6, beta=0.1..1): the inequality `gap(H) >= gamma_n - theta_n` held in all 40 cases, with a positive bound in 5 of them (all Ising, beta <= 0.3).

---

## QM-3 Corollary (finite-box criterion for (BP), uniform in a)

Apply QM-2 to `P_B = I - E_B` on `L^2(mu_{j,v})`, blocks of BLOCK-POINCARE-TO-IR.md (cubes of physical side `ell`, translated by `ell/2`; block index lattice `T`, `D = 4`). By QM-0 the non-commutation offsets are contained in `𝒩_2 = {||v||_∞ <= 2} \ {0}` (closed cubes at offset 2 share a face; at offset 3 they are `ell/2 >= 2a` apart and `∂B` has width one lattice spacing). Frustration-free: `1 ∈ ker`. Numerically, `theta_n(𝒩_2) = 2501.9/n` at `n = 10`, `2994.6/n` at `n = 1000`, and `<= 3000/n` always. (With closed cubes of side `ell` translated by `ell` — also an admissible BP family: they cover every link, adjacent cubes share faces, cubes at offset 2 are `ell >= 2a` apart — the offsets are `𝒩_1 = {||v||_∞ <= 1}\{0}` and `theta_n <= 216/n`. This geometry is preferable and is used in QM-7 and QM-T2.)

The window Hamiltonian `H_w` commutes with conditioning on `F_w = σ(U_e : e ∉ ∪_{B∈R_w} B)` and decomposes over boundary conditions `eta`: on the fibre `L^2(mu(·|eta))` it is the block heat-bath generator of the conditional Wilson measure in the finite region `Q_w = ∪_{B∈R_w} B` (a cube of physical side `(n+1) ell/2`) with frozen exterior `eta`, and its kernel on each fibre is the constants (the blocks of `R_w` cover `Q_w`; `mu(·|eta)` is equivalent to Haar). Hence

    gamma_n = ess inf_{w, eta} lambda_1( local block dynamics in Q_w with boundary eta ).

**Corollary.** Suppose there are `n` and `gamma > theta_n` such that for all `j` (lattice spacing), all boundary conditions `eta`, and all window positions, the conditional Wilson measure in the physical cube `Q` of side `(n+1) ell/2` satisfies the local block Poincaré inequality

    Var_{mu(·|eta)} f <= gamma^{-1} sum_{B ⊂ Q, B ∈ R} E_{mu(·|eta)} [Var_B f].        (LBP_n)

Then (BP) holds for every periodic torus with at least `2n` block positions per direction (all large `v`), uniformly in `j`, with `C = 1/(gamma - theta_n)`. Consequently (BLOCK-POINCARE-TO-IR.md Theorem 3; IR-WEAKEST-FORM.md Theorem A) the Sussman limit has a mass gap in almost every pure phase.

*Proof.* QM-2 with the identification of `gamma_n` above and QM-1(4). QED.

*What this does and does not do.* It replaces an infinite-volume, uniform-in-volume statement by a statement about one finite physical box — but (a) uniform over all boundary conditions, (b) uniform in the lattice spacing inside the box (still a continuum problem), (c) with a box of `n >= 3000/gamma` blocks per side. By PHYS-1, `ell` must be at least the correlation length, so the box is thousands of correlation lengths: fully non-perturbative. A weighted (Lemm–Xiang-type) version lowers this to `n ~ c/sqrt(gamma)`: see QM-7 (`c ≈ 33` for `𝒩_1`).

---

## QM-4 Corollary (U(1) consistency: the criterion is not abelian-blind)

If (BP) fails uniformly in `j` for some model (e.g. 4D U(1) Wilson at weak coupling, Coulomb phase, Fröhlich–Spencer / Guth: massless photon; or the free field), then for every `n` and every `gamma > theta_n` there are `j`, a window and boundary conditions violating (LBP_n). In particular `liminf_j gamma_n(j) <= theta_n` for every `n`.

*Proof.* Contrapositive of QM-3 (the torus may be taken with `>= 2n` block positions). QED.

So the criterion passes the U(1) filter in the required sense: it cannot be verified for a gapless abelian theory, and any proof of (LBP_n) with `gamma n > 3000` must use non-abelian input. For the massive free field with block size `ell ~ 1/m` the local gap is `O(1)`, so the criterion is satisfiable in a massive phase; for the massless free field with Dirichlet-type boundary the local gap of `n^4` blocks is `~ c/n^2`, below `theta_n`. (Heuristic sanity remarks, not used.)

---

## QM-5 Remark (Kogut–Susskind strong coupling: uniform gap, but abelian-blind and not extendable)

Kogut–Susskind: `H = (g^2/2a) sum_e C_e + (2/(g^2 a)) sum_p (1 - (1/2) tr U_p)` on the gauge-invariant subspace of `⊗_e L^2(SU(2))`, `C_e = -Δ_e` the Casimir (Laplacian on the link group). Stages 45–47 (PROOF-45, PROOF-47) proved, for `t = kappa*lambda < 3/128`, a volume-uniform gap and an isolated plaquette band. This is a special case of Yarotsky, CMP 2006 (math-ph/0412040: relatively bounded quantum perturbations of classical lattice systems with unique ground state — uniqueness, gap stability and exponential clustering), and parallels the Euclidean strong-coupling cluster expansion (Osterwalder–Seiler 1978). The proof uses only (i) a positive Casimir gap of the first nontrivial gauge-invariant sector, (ii) boundedness and locality of the magnetic term. Both hold verbatim for compact U(1) (Casimir `n^2`, smallest gauge-invariant nontrivial loop = plaquette, gap `4 g^2/(2a)`) and for Z_2. Hence the strong-coupling gap is **abelian-blind**: 4D compact U(1) is gapped at strong coupling but massless in its Coulomb phase. Any continuation from strong coupling ("gap stability", Bravyi–Hastings–Michalakis, Yarotsky, Del Vecchio–Fröhlich–Pizzo–Rossi) is a perturbative statement on an open coupling region and cannot by itself exclude a transition; for SU(2) the absence of a transition between strong coupling and the scaling region is exactly the open problem. In lattice units the physical gap must scale like `m a → 0` as `g → 0`, so no estimate built around the electric vacuum can be uniform in `a`. No new content; recorded to close the route.

## QM-6 Remark (Lieb–Robinson)

For the Kogut–Susskind Hamiltonian, the electric part is a sum of commuting on-site (link) terms and the magnetic part is bounded and finite range, so Lieb–Robinson bounds hold with velocity controlled by the magnetic coupling (Nachtergaele–Sims–Young, arXiv 1810.02428; on-site unbounded terms: Nachtergaele–Raz–Schlein–Sims / 1410.8174). Then gap ⇒ exponential clustering of ground-state correlations (Hastings–Koma, Nachtergaele–Sims). This is the converse of what we need; the Euclidean chain already gives (IR) ⇒ gap (IR-WEAKEST-FORM.md). For the stochastic Hamiltonian `H_mu` of QM-1 the analogous finite-speed statement is Lemma 1 of BLOCK-POINCARE-TO-IR.md. STANDARD.

---

## QM-7 Theorem (weighted windows: O(1/n^2) threshold with the UNWEIGHTED local gap)

Added 2026-12-09 (task QM-T1). Adapts the key step of Lemm–Xiang (arXiv 2112.07756, Lemma 3.2: a translation-eigenvector has uniform energy density) to arbitrary finite-range projection terms.

**Setting.** As in QM-2 (projections `P_x`, `x ∈ T = (Z/N)^D`, commuting for offsets outside the finite symmetric set `𝒩`, frustration-free), and in addition **translation covariance**: there is a unitary representation `τ_y` of `T` with `τ_y P_x τ_y^* = P_{x+y}`. Let `c : Z^D -> [0,∞)` be supported in `{0,…,n-1}^D`, not identically zero, `|c| = sum_u c(u)`, `K(v) = sum_u c(u) c(u+v)` (so `K(-v) = K(v) <= K(0)`), and

    A = min_{v ∈ 𝒩} K(v)  (assume A > 0),       B = sum_{v ∈ Z^D} (K(v) - A)_+ .

Let `gamma_n` be the (unweighted) local gap as in QM-2, and `N >= 2n`.

**Theorem.** `min( spec(H) \ {0} ) >= kappa (gamma_n - tau_n)`, where `kappa = |c|^2 / (n^D A)` and `tau_n = n^D B / |c|^2`.

*Proof.* (a) Operator upper bound. Put `W_w = sum_x c(x - w) P_x`. Then `sum_w W_w^2 = sum_x sum_v K(v) P_x P_{x+v}` and `A H^2 = sum_x sum_v A P_x P_{x+v}`, so

    sum_w W_w^2 - A H^2 = (K(0) - A) H + (1/2) sum_{v≠0} (K(v) - A) sum_x {P_x, P_{x+v}}.

For `K(v) >= A` use `{P,Q} <= P + Q` (from `(P-Q)^2 >= 0`): the `v`-term is `<= (K(v) - A) H` after the shift `x -> x - v` and `K(-v) = K(v)`. For `K(v) < A` we have `v ∉ 𝒩` (choice of `A`), so `{P_x, P_{x+v}} = 2 P_x P_{x+v} >= 0` and the term is `<= 0`. Hence

    sum_w W_w^2 <= A H^2 + B H.                                               (1)

(b) Test vector. Let `lambda = min(spec(H) \ {0})`, `ε > 0`, `E` the spectral projection of `H` on `[lambda, lambda + ε]`. It commutes with all `τ_y`; decomposing `ran E ≠ {0}` under the finite abelian group `T` gives a unit vector `phi ∈ ran E` with `τ_y phi = χ(y) phi`. Then `e := <phi, P_x phi>` does not depend on `x`, `<phi, H phi> = N^D e =: λ' ∈ [lambda, lambda+ε]`, `<phi, H^2 phi> <= (lambda + ε) λ'`.

(c) Local lower bound. Let `Pi_w` be the projection on `ker H_w` (unweighted window Hamiltonian). Since `c >= 0` and `P_x >= 0`, every vector of `ker H_w = ∩_{x∈R_w} ker P_x` is annihilated by `W_w`, so `W_w Pi_w = 0` and `<phi, W_w phi> = <(1 - Pi_w) phi, W_w phi>`. Cauchy–Schwarz: `<phi, W_w phi> <= ||(1-Pi_w) phi|| ||W_w phi||`. Also `H_w >= gamma_n (1 - Pi_w)`, so `||(1-Pi_w)phi||^2 <= <phi, H_w phi>/gamma_n = n^D e / gamma_n`, while `<phi, W_w phi> = |c| e`. Therefore

    <phi, W_w^2 phi> = ||W_w phi||^2 >= gamma_n |c|^2 e / n^D     (if e > 0; trivial if e = 0).

(d) Sum (c) over the `N^D` windows and compare with (1) in the state `phi`:

    gamma_n |c|^2 N^D e / n^D <= A (lambda + ε) λ' + B λ'.

Divide by `λ' = N^D e > 0` (if `e = 0` then `λ' = 0`, impossible since `λ' >= lambda > 0`): `lambda + ε >= (|c|^2/(n^D A)) gamma_n - B/A = kappa (gamma_n - tau_n)`. Let `ε -> 0`. QED.

**Numbers** (product profile `c(u) = prod_i phi(u_i)`, quadratic `phi(t) = n + (n-1)t - t^2` as in Lemm–Xiang; D = 4; computed by `weighted-threshold.py`):

| offsets | n | kappa | tau_n | n^2 tau_n |
|---|---|---|---|---|
| `𝒩_1` (closed cubes, stride `ell`) | 20 | 0.60 | 2.10 | 839 |
| | 50 | 0.52 | 0.40 | 1000 |
| | 100 | 0.50 | 0.106 | 1059 |
| | 400 | 0.49 | 0.0069 | 1104 |
| `𝒩_2` (stride `ell/2`) | 100 | 0.51 | 6.55 | 65496 |
| | 400 | 0.49 | 0.433 | 69276 |

Flat weights reproduce an O(1/n) threshold (`n tau_n ≈ 175` for `𝒩_1`), consistent with QM-2. Sine profile is similar to quadratic (`n^2 tau_n ≈ 1217`).

**Consequence for QM-3.** With closed cubes of side `ell` at stride `ell` (translation covariance holds on the periodic torus when `ell/a` divides the side), (LBP_n) with local gap `gamma > tau_n ≈ 1100/n^2` in one physical cube of side `n ell` gives (BP) with `C <= 1/(kappa (gamma - tau_n))`, `kappa ≈ 0.5`. For example `gamma = 0.5` needs `n ≈ 47` (QM-2 alone needed `n ≈ 430`); `gamma = 0.1` needs `n ≈ 105`.

*Check.* `qm7-test.py`: periodic Ising chain, single-site heat-bath, L = 12, beta ∈ {0.1, 0.3, 0.6}, n = 3..6, flat and quadratic weights: bound holds in 24/24 cases and is within 10–35% of the true gap (e.g. beta = 0.6, n = 6, quadratic: bound 0.147, gap 0.166).

Status: STANDARD / RELATED (Lemm–Xiang technique transplanted to block terms; the general-range operator bound (1) with `A = min_𝒩 K` is our bookkeeping). PROOF REVIEW OPEN.
