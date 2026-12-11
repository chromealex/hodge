# BAKER3Q: an explicit exponent bound for x^3 + y^q = 2

## Theorem

Let q be a prime with **q > Q0 = 1.79·10^9**. Then the equation x^3 + y^q = 2 has no
solution in integers x, y with |y| > 1. The only solution with |y| <= 1 is (x, y) = (1, 1).

Two versions are proved:

* **Unconditional bound (Baker method only, using just |y| >= 5): q < 8.41·10^9.**
  Source: `baker3q_t0_log5.out`.
* **Sharpened bound: q < 1.79·10^9.** This uses the congruence sieve of Section 7, which
  shows |y| > 10^5 whenever q > 31. Source: `baker3q_t0_log1e5.out` together with
  `sieve_1e5.out`.

Matveev's theorem alone, applied once to three logarithms, gives q < 2.9·10^15. Everything
below that comes from the Mignotte–Voutier three-log kit, from two-log bounds (Laurent,
Gouillon) and from the sieve.

Notation: z := -y, so the equation reads x^3 - 2 = z^q. Put t := log|z|, θ := 2^{1/3},
K := Q(θ), and L := Q(θ, ω), where ω = e^{2πi/3}.

## 1. Field data (checked with PARI; `baker3q.py` §1)

* K = Q(θ) has disc -108, signature (1,1) and class number 1 (`bnfcertify` = 1). Its
  torsion is {±1}. The fundamental unit returned by PARI is 1 - θ = -ε^{-1}, where
  **ε = 1 + θ + θ^2** (ε = 3.8473...). The identity (θ - 1)ε = 1 holds.
* The primes 2 and 3 are totally ramified: 2O_K = (θ)^3 and 3O_K = (1+θ)^3, because
  (1+θ)^3 = 3ε.
* L = Q(θ, ω) has degree 6 and is totally complex. Its only roots of unity are the 6th roots
  of unity, so w = 6.
* Let σ be the embedding θ ↦ ωθ. Its complex conjugate is σ̄: θ ↦ ω̄θ. Define
  β2 := σ(ε)/σ̄(ε). Then |β2| = 1, Arg β2 = φ2 = 1.179808826..., and β2 has minimal
  polynomial x^6+12x^5+51x^4-20x^3+51x^2+12x+1, which is irreducible. Hence
  **h(β2) = (1/2) log ε = 0.673688674...**. For every n ≠ 0, β2^n has six distinct
  conjugates (their absolute values are ε^{±3n/2}, 1, 1), so Q(β2^n) = L.

## 2. Reduction to a linear form

**Lemma 1 (elementary).** Every solution with q ≥ 5 has x odd, gcd(z, 6) = 1 and |z| ≥ 5.

* If x were even, then x^3 - 2 ≡ 6 (mod 8), so v_2 = 1. That is not a multiple of q.
* If 3 | z, then x ≡ 2 (mod 3), and x^3 - 2 ≡ 6 (mod 9), so v_3 = 1. Again not a
  multiple of q.
* z = 1 forces x^3 = 3, which is impossible. z = -1 is the trivial solution.

**Lemma 2.** x - θ = ε^k α^q with α ∈ O_K and |k| ≤ (q-1)/2. No extra factor γ is needed.

Proof. Modulo (x - θ) we have x^2 + xθ + θ^2 ≡ 3θ^2. So any common prime of (x - θ) and
(x^2 + xθ + θ^2) divides 6. But N(x - θ) = z^q is prime to 6, so the two ideals are coprime.
Hence (x - θ) is the q-th power of an ideal. That ideal is principal (h_K = 1), so
x - θ = ±ε^n α0^q. Write n = k + qs; the factor ±ε^{qs} is absorbed into α (q is odd).

**The linear form.** Put

* u := σ(x-θ)/σ̄(x-θ) = (x-ωθ)/(x-ω̄θ), which has |u| = 1;
* β1 := σ(α)/σ̄(α), also on the unit circle;
* ζ := e^{iπ/3} ∈ L.

Then u = β2^k β1^q, and

  **Λ := Log u = q·Log β1 + k·Log β2 + (6j)·log ζ**, with log ζ = iπ/3 and j ∈ Z.

Λ ≠ 0 because u ≠ 1.

Using ζ rather than -1 cuts the "a" of the torsion term by a factor of 3. The price is a
larger coefficient, 6j instead of 2j.

The coefficients are bounded by |6j| ≤ 3(q + φ2(q-1)/(2π) + 0.03) < 3.57q. In the case
k = 0, |2j| ≤ q - 1.

**Upper bound.** Let R = |x - ωθ|. Since √3θ = 2.18225 and |z|^q = |x-θ|R^2 ≤ R^3 + √3θR^2,
and |z|^q ≥ 5^5, we get R > 10. Also |u - 1| = √3θ/R, and |Λ| ≤ (π/3)|u - 1|. Therefore

  **log|Λ| ≤ c_up - q·t/3**, with c_up = log(π√3θ/3) + (1/3)log(1 + √3θ/10) = 0.892271.

**Heights.** The ideals (σ(x-θ)) and (σ̄(x-θ)) are coprime: a common prime would divide
(ω - ω̄)θ, but their norms are z^{2q}, which is prime to 6. Hence

* the finite part of h(u) is (1/6)log|z|^{2q} = qt/3;
* the archimedean part of h(u) is (1/3)|log(|x-θ|/R)| ≤ (1/3)log(10/(10-√3θ)) = 0.08206.

Since h(β1) = h(uβ2^{-k})/q, this gives **h(β1) ≤ t/3 + h(β2)/2 + 0.0821/q**. When k = 0 the
h(β2)/2 term disappears. The phase satisfies |Log β1| < π.

β1 and β2 are multiplicatively independent. If β1^a β2^b were torsion with a ≠ 0, then u^a
would be a unit times a root of unity. But u has nonzero valuation at the primes above z,
because |z| > 1. Hence log β1, log β2 and log ζ are Q-linearly independent (kit, Lemma 3.16).

## 3. Case split

| case | method | bound, t0 = log 5 | bound, t0 = log 10^5 |
|---|---|---|---|
| k = 0, j = 0 | Liouville: \|Λ\| ≥ q\|β1-1\| ≥ q·e^{-6h(β1-1)} | q < 18 | q < 8 |
| k = 0, j ≠ 0 | Gouillon 2006, Thm 2.1, with α1 = β1 and α2 = ζ (a root of unity is allowed) | 9.5·10^6 | 2.6·10^6 |
| k ≠ 0, j = 0 | Laurent 2008, Cor. 1 (general case, Table 1 C1(m)), on β1, β2; D = 3 | 1.3·10^6 | 6.0·10^5 |
| k ≠ 0, j ≠ 0 | Mignotte–Voutier kit, Thm 2.1, with α's = β1^{±1}, β2^{±1}, ζ^{±1}; D = 3 | **8.41·10^9** | **1.79·10^9** |
| (any) | Matveev Thm 2.1, n = 3, D = 6, χ = 2 (a priori bound only) | 2.94·10^15 | 1.94·10^15 |
| k = 0 (comparison only) | Matveev, n = 2 | 7.6·10^12 | — |

Throughout we assume q > 10^6. This makes the 1/q terms negligible, and the kit's degenerate
exceptions (2.14)–(2.15) require q to be at most quantities below 10^6, so q > 10^6 rules
them out. The final Q0 is far above 10^6, so the assumption costs nothing.

## 4. Matveev (a priori bound)

Matveev's Theorem 2.1 (Izv. Math. 64 (2000)) is used for n = 3, with D = 6 and χ = 2. Its
statement was taken from two secondary sources, which agree: Mignotte–Voutier Thm 3.1 and
Bennett–Siksek Thm 7.

* C1 = (5·16^5/(6χ))·e^3·(7+2χ)·(3e/2)^χ·(26.25 + log(D^2 log(eD))) = 4.95·10^10.
* A1 = 2t + 3h(β2) + 0.5/q. A2 = 6h(β2) = 4.0421. A3 = π/3. B = q.
* Conclusion: log|Λ| > -C1·D^2·A1A2A3·log(1.5eDB log(eD)).

Combined with the upper bound this gives q < 2.94·10^15.

## 5. Main case k ≠ 0 ≠ j: the Mignotte–Voutier kit

The kit is Theorem 2.1 of Mignotte–Voutier, "A kit for linear forms in three logarithms",
Math. Comp. 93 (2024), arXiv:2205.08899. We use its imaginary case: two multiplicatively
independent numbers plus a root of unity (ζ), gcd(q, |k|, |6j|) = 1, and
0 < |Λ| < 2π/6.

**Uniform-in-t trick.** Set a_P = A·t with A = 2 + (ρπ + 6·0.337 + ...)/t0. Since
A·t ≥ ρπ + 6h(β1) for every t ≥ t0, this is a valid value of "a" simultaneously for all
t ≥ t0. The other two values are a_B = ρφ2 + 6h(β2) and a_C = ρπ/3.

**Parameters.** These follow kit §5:

* K = ⌊mLΩ⌋ with Ω = a_P a_B a_C;
* c1 = max{2^{1/3}, (χmL)^{2/3}, (2mL/a)^{1/2}};
* c2 = max{(mL)^{2/3}, (m/a)^{1/2}L};
* c3 = (3m^2)^{1/3}L;
* R_i, S_i, T_i = ⌊c_i·(products of a's)⌋.

By kit §5.2, (2.9)–(2.13) then hold for every t. (Independently of §5.2, `baker3q_interval.py`
proves them for all t ≥ t0 for the chosen parameters; see §9.) We also check them literally, at
t = t0·{1, 1.5, 3, 10, 100, 10^4}, in `kit_direct_check`.

**Checking (2.8) for all t ≥ t0.** (2.8) is
(KL/2 + L/2 - 0.37K - 2)log ρ ≥ 4 log N + gL(a1R + a2S + a3T) + 2(K-1)log b.
Each term is bounded by an explicit linear function of t, valid for all t ≥ t0:

* log N is concave, so it is bounded by its tangent line at t0;
* g is bounded using the fact that N/(12RST) increases with t;
* log b is bounded by Lemma 3.5(b) with all b_i ≤ 3.57·q_up. The ratios (R+T-2)/K and
  (S+T-2)/K decrease in t.

So (2.8) for all t ≥ t0 reduces to two checks: the slope inequality, and the inequality at
t0. The conclusion Λ' > ρ^{-KL} then gives

  q < 3[KL log ρ/t + (c_up + 1 + log(L·T))/t].

The right-hand side is maximal at t = t0.

All three choices of which α carries index 3 are treated (each sign pattern of Λ), and the
worst one is kept.

**Degenerate case (2.15).** Here u_P·q + u_B·|k| + u_C·|6j| = 0.

1. Suppose u_B = 0. Since q does not divide 6j, q must divide u_C. That forces
   |u_C| ≥ q > U_C, a contradiction.
2. Suppose u_C = 0. Then q divides u_B, and the same contradiction follows.
3. In the remaining case both u_B and u_C are nonzero, and the relation gives
   |u_P| ≤ |u_B|/2 + 3.57|u_C|. Eliminate either the ζ-term or the β2-term, whichever is
   better. This leaves a two-log form in γ_P = β1^{±u}·(β2 or ζ)^{...} and
   γ = β2^{±u_C}·ζ^{...}. These are multiplicatively independent, and D = 3 exactly because
   β2^n generates L (more precisely Q(γ) ⊇ Q(γ^6) = Q(β2^{±6u}) = L). Apply Laurent's
   Corollary 1 (general case) with the constants (m, C1(m)) ∈ {(10, 32.3), ..., (30, 22.8)}
   of his Table 1, and h = max{log b' + 0.38, m/D, 1} (the published value is +0.21; using
   0.38 only weakens the bound). Note: earlier versions of this file and the comments/prints
   of `baker3q.py` call this "Cor. 2"; in Laurent's numbering it is Corollary 1 (Corollary 2
   is the real case, with constants C2(m)).

**Bounds on U_B and U_C.** We use U_B, U_C ≤ (p+1)(c1A·a·t+1)/(c1At(χ√((p+1)a_Ba_C) - a) - p).
This expression decreases in t, so evaluating it at t0 bounds it for all t ≥ t0.

**Worst case is the corner.** Both two-log bounds are nondecreasing in |u_B| and |u_C|,
because log b' > 2 (this is asserted in the code). So the worst case is the corner
(⌊U_B⌋, ⌊U_C⌋). The code checks this claim by brute force over the whole box.

**Final kit parameters (iteration 4):**

| t0 | ρ | L | m | χ | K/t | U_B, U_C | nondeg. bound | degenerate bound | (2.14) forces q ≤ |
|---|---|---|---|---|---|---|---|---|---|
| log 5 | 5.5 | 280 | 24 | 3 | 5.70·10^6 | 95.8, 52.3 | 8.17·10^9 | 8.41·10^9 | 44928 |
| log 10^5 | 5.5 | 280 | 20 | 2.5 | 1.25·10^6 | 101.9, 55.6 | 1.79·10^9 | 1.74·10^9 | 35232 |

These are the rows for the worst sign pattern. The other patterns are within 5%; see the
`.out` files.

The run iterates the a priori bound q_up, which enters through log b:
2.9·10^15 → 2.1·10^10 → 9.0·10^9 → 8.46·10^9 → 8.41·10^9 for t0 = log 5, and
1.9·10^15 → 5.0·10^9 → 1.98·10^9 → 1.79·10^9 for t0 = log 10^5.

## 6. Case k = 0: Gouillon instead of Matveev

For k = 0 the form q·Log β1 + 6j·log ζ involves only one non-torsion number. Laurent's
corollaries require multiplicative independence, so they do not apply. Matveev with n = 2
gives only 7.6·10^12.

Gouillon's Theorem 2.1 (JTNB 18 (2006) 125–146; read in the primary source) has no
independence hypothesis. The torsion enters only through its cardinality conditions, and
these use Card{β1^r ζ^s} = (R+1)·min(S+1, 6), together with R < q.

The parameters are K = ⌊κt⌋, constant R_i, S_i = ⌈σ_i t⌉, T_i = ⌈τ_i t⌉, ω = 1, and
V = ¼(1 - 1/(L+1) + √(1 - 2/(L+1)))(K+2)(L+1)log E. This is exactly the V of the published
statement (confirmed on a clean text extraction of the journal PDF, see "Rigour status"; it
had first been re-derived from Lemma 4.7 because one extraction was garbled). Hypothesis (2) is
verified for all t ≥ t0 in the same linear-in-t way as in Section 5.

Result: q < 9.5·10^6 at t0 = log 5 (λ = 1.5, L = 160, K/t = 26357, R = (106, 170, 1446)).

## 7. Sieve: |y| > 10^5 whenever q > 31 (`baker3q_sieve.py`, `sieve_1e5.out`)

**Stage 1.** Fix z with 5 ≤ |z| ≤ 10^5 and gcd(z, 6) = 1. There are 66664 such values. Use
the 59 primes l ≡ 1 (mod 3) with l - 1 | M = 720720. Then z^q + 2 must be a cube mod l, and
this depends only on q mod (l-1). Intersecting over all l leaves no class q mod M with
gcd(q, M) = 1, except for 30 values of z. All 30 are of the form z = c^3 - 2, so they have
the trivial "q = 1" solution, and their only surviving class is q ≡ 1 (mod 720720), or
mod 360360 for z = 25.

**Stage 2.** For each of these 30 values of z, primes l = 1 + p·d with d | M0 force
q ≡ 1 (mod p) for p = 17, 19, 23, 29 (and also 31 for z = 25). So q ≡ 1 (mod N) with
N ≥ 1.55·10^11. That is larger than the unconditional bound 8.41·10^9, which is valid for
all t ≥ log 5. So no prime q > 31 gives a solution with |z| ≤ 10^5. Hence t ≥ log 10^5,
and the t0 = log 10^5 run applies.

## 8. Remark on x^3 + y^q = 2^n

This is a sketch only; it was not run numerically. Assume gcd(x, y) = 1 and n ≢ 0 (mod 3).

The same descent goes through with θ replaced by θ^n:

* x is odd, and 3 ∤ z because 2^n ≢ ±1 (mod 9);
* x - θ^n = ε^k α^q, again with no extra factor γ;
* the heights of β1 and β2 are unchanged.

Only the upper bound changes: |u - 1| = √3·2^{n/3}/R. This gives roughly

  q ≤ Q0 + n·log 2/log 5 + O(1).

The other regime, R ≲ 2^{n/3}, gives directly q·t ≤ n log 2 + O(1).

So the bound is **linear in n, not uniform**. When |z|^q ≈ 2^n, neither the complex nor the
real embedding produces a small linear form, so a bound uniform in n cannot come from this
method. The case n ≡ 0 (mod 3) factors over Z, leading to a problem in Q(√-3), and needs a
separate treatment.

## 9. Rigour status

Status after the follow-up of the independent review (verification/PROOFS-REVIEW.md on main,
commit 4bdbc2b), which had left three gaps open. All three are now closed.

**Gap 1: Laurent 2008, constants C1(m). Closed: checked against the primary source.**
* Source: M. Laurent, Acta Arith. 133.4 (2008) 325–348. The publisher's PDF
  (impan.pl, product 82485) contains pp. 325–331. Those pages hold Theorems 1 and 2,
  Table 1 and Corollaries 1 and 2.
* Statement used: Corollary 1 says that if α1 and α2 are multiplicatively independent, then
  log|Λ| ≥ -C1·D^4·(max{log b' + 0.21, m/D, 1})^2·log A1·log A2 for each pair (m, C1(m))
  in Table 1. Here:
  * Λ = b2 log α2 - b1 log α1, with b1, b2 positive integers and arbitrary determinations of
    the logs;
  * D = [Q(α1,α2):Q]/[R(α1,α2):R];
  * b' = b1/(D log A2) + b2/(D log A1);
  * log Ai ≥ max{h(αi), |log αi|/D, 1/D}.
* Table 1, row C1: 32.3, 29.9, 28.2, 26.9, 26.0, 25.2, 24.5, 24.0, 23.5, 23.1, 22.8 for
  m = 10, 12, …, 30. **Every constant used matches.**
* Differences from what was written before. Neither changes a result.
  * The general case is **Corollary 1**, not "Corollary 2". Corollary 2 is the real case,
    with C2(m) = 25.2 … 17.9 and +0.38.
  * Corollary 1's additive constant is **0.21**. We used 0.38, which makes h larger and the
    bound weaker, so every bound stays valid. We kept 0.38 so that the numbers stay the same.
* Hypotheses checked:
  * The pairs (β1, β2), (γ_P, γ_B) and (γ_P, γ_C) are multiplicatively independent. This
    follows from the independence of β1 and β2 together with u_B, u_C ≠ 0 (§5).
  * D = 3 exactly, because each pair contains a number whose 6th power generates L.
  * b' is formed with the coefficients exactly as in the statement.
* Laurent's Theorem 2 is also in the same pages. It could replace Corollary 1, but that is
  not needed.

**Gap 2: Gouillon 2006, the quantity V. Closed.**
* Source: N. Gouillon, JTNB 18 (2006) 125–146, read from the journal PDF
  (jtnb.centre-mersenne.org/item/10.5802/jtnb.537.pdf), extracted with `pdftotext -layout`,
  which gives a clean text.
* Theorem 2.1 reads: V = (1/4)(1 - 1/(L+1) + √(1 - 2/(L+1)))(K+2)(L+1) log E. This is
  **identical** to the formula we use.
* Also re-checked against the text, term by term:
  * hypothesis (2): D log(N/2), (K/3)log((Rb2+Sb1)/(2K)), 1454K/927, (K/3)log(T/(KL)), 1,
    (ωT+ω0)log(107(K+3)L/(309ωT)), 2ωT+ω0, T log E, (K/3)log E, log 2, and
    g(L+1)/2·((R+1)a1+(S+1)a2);
  * the six conditions (1);
  * the definitions of N, g, ω, ω0 and of Λ'.
* Gouillon's theorem has no independence hypothesis.
* The true D of Q(β1, ζ) is 1 or 3. Every place D enters Thm 2.1 is monotone, so working with
  D = 3 is safe.
* No fallback is needed. For the record: replacing Gouillon by Matveev with n = 2 would give
  q < 7.6·10^12 in the k = 0 branch, and the unconditional Q0 would become 7.6·10^12. Laurent
  cannot be used there, because β1 and ζ are dependent.

**Gap 3: interval arithmetic. Closed by `baker3q_interval.py`, output `baker3q_interval.out`
(9 s).**
* Arithmetic:
  * every parameter and integer part is an exact rational (`flint.fmpq`);
  * every transcendental quantity is a 256-bit ball (`flint.arb`/`acb`): θ, √3θ, c_up,
    the archimedean height term, ε, h(β2), φ2 = |Arg β2|, π, the logs, and the Matveev,
    Laurent and Gouillon constants;
  * a comparison is accepted only if it is certain.
* Constants:
  * c_up = 0.892271020820128385…, arch = 0.082062651555247476…,
    h(β2) = 0.673688674164692050…, φ2 = 1.179808826089123139…;
  * the minimal polynomial of β2 is enclosed coefficient-wise;
  * h(β2) = ½ log ε is re-derived from the conjugate moduli.
* "For all t ≥ t0" is proved, not sampled.
  * Each integer-parameter condition is reduced to p(t) > 0 on [t0, ∞) for an explicit
    rational polynomial p. This covers the kit's RST ≥ N, (2.9) (all three pair conditions
    and the χV part), (2.11), (2.12) and (2.13), and Gouillon's conditions (1). Positivity is
    certified by a Taylor shift: all coefficients of p(t0 + s) are ≥ 0, and the constant
    coefficient is > 0.
  * We use only ⌊x⌋+1 > x, K ≤ κt and S_i ≥ σ_i t. So the kit's §5.2 is **no longer
    trusted**: (2.9)–(2.13) are proved directly for our parameters.
  * The card conditions (2.10) and Gouillon (1c) are nondecreasing in t, and are checked
    exactly at t0.
  * (2.8) and Gouillon's (2) are bounded by explicit linear functions of t. The script
    comments say why each bound is valid for all t ≥ t0. The resulting linear inequality is
    certified by comparing slopes and comparing values at t0.
* Two monotonicity claims of the float code are replaced by certified statements:
  * kit: r(t) = (κt-1)κt/((βt+1)(γt+1)) is increasing. Its derivative numerator is a
    polynomial, checked positive on [t0, ∞).
  * Gouillon: N/(12(R+1)(S+1)(T+1)) is **not** monotone in general. Its lower bound f(t) is
    unimodal (increasing, then decreasing), so inf f = min(f(t0), lim f) is used for g.
* Every final bound has the form 3(c + d(t)/t) with d(t)/t nonincreasing, so it is
  evaluated at t0. t0 is replaced by a rational t0' ≤ t0.
* The a-priori bound is propagated rigorously: certified Matveev bound → iteration 1 → … →
  iteration 4. Each iteration uses the certified bound of the previous one. Parameter choices
  are read from the float `.out` files and only re-validated.
* Gouillon's κ is the float search's bisection threshold, which has zero margin. It is
  enlarged by a factor 1.001, and with that factor everything is certified. The k = 0 bound
  changes only in the 4th digit and stays ≪ Q0.
* The degenerate case is scanned over the whole box 1 ≤ u_B ≤ ⌊U_B⌋, 1 ≤ u_C ≤ ⌊U_C⌋ in
  ball arithmetic.
* As a cross-check, at the last iteration all kit and Gouillon conditions are also verified
  literally, with exact integer parameters, at t = t0·{1, 1.5, 3, 10, 100, 10^4}.
* Smallest certified margins in (2.8): 0.009% (t0 = log 10^5, iteration 4, idx3 = P) and
  0.03% (t0 = log 5, iteration 3, idx3 = B). In Gouillon's (2) the smallest margin is 0.02%. They are tiny, but each is certified for every
  t ≥ t0.
* **Certified results** (`baker3q_interval.out`):

| t0 | Matveev (certified) | final, certified |
|---|---|---|
| log 5 (unconditional) | 2.93677·10^15 | **q < 8.406337·10^9** |
| log 10^5 (with the §7 sieve) | 1.94202·10^15 | **q < 1.788175·10^9** |

Hence Q0 = 1.79·10^9 holds rigorously, given the sieve, which is exact integer arithmetic.
Without the sieve, Q0 = 8.41·10^9.

**What remains taken from the literature**
* The statements of Mignotte–Voutier Thm 2.1 / Lemma 3.5(b) (arXiv 2205.08899v3, as
  published) and of Matveev (via MV Thm 3.1, Bennett–Siksek; the larger constant is used).
  These were read in the sources, not re-proved.
* The field facts from PARI: h_K = 1 (`bnfcertify`), the unit, and w(L) = 6.
* Small q: the method says nothing for q ≤ Q0. The sieve bound |y| > 10^5 needs q > 31.

**Possible improvements (not done)**
* Use Laurent's Theorem 2 in the degenerate case, or the published +0.21: worth perhaps
  about 15% in Q0.
* A finer parameter search.
* Push the sieve to |z| ≤ 10^6: about 7% gain.

## 10. Files

* `baker3q.py`: PARI field data; Sections 2–6 constants; Matveev; kit search with literal
  checks; Laurent; Gouillon with literal checks; iteration. Run with
  `python3 baker3q.py` (t0 = log 5) or `python3 baker3q.py --t0 11.512925464970229`.
  Takes a few minutes.
* `baker3q_sieve.py`: Stage 1 and Stage 2 sieve. Run with
  `python3 baker3q_sieve.py 100000 1e11`; takes about 3 minutes.
* `baker3q_t0_log5.out`, `baker3q_t0_log1e5.out`, `sieve_1e5.out`: outputs.
* `baker3q_interval.py`, `baker3q_interval.out`: rigorous re-verification (python-flint ≥ 0.6,
  `pip install python-flint`). It reads the parameter choices from the two `.out` files. Run
  with `python3 baker3q_interval.py > baker3q_interval.out`; takes about 10 s.

## References used

* Mignotte–Voutier, "A kit for linear forms in three logarithms", arXiv:2205.08899.
* Bennett–Siksek, "Differences between perfect powers: the Lebesgue–Nagell equation",
  arXiv:2109.09128. Used for the Matveev statement.
* Gouillon, JTNB 18 (2006) 125–146. https://www.numdam.org/item/10.5802/jtnb.537.pdf
  (same file at jtnb.centre-mersenne.org); Theorem 2.1 checked on the primary text.
* Laurent, Acta Arith. 133 (2008) 325–348, doi:10.4064/aa133-4-3. Corollary 1 and Table 1
  checked on the publisher's PDF (impan.pl). The earlier transcription via arXiv:2608.20995
  agrees.
