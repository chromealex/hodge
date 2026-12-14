# Path (1): Galois side + absoluteness. Can the hypothetical extra Hodge classes be shown absolutely Hodge?

Notation as in `paper6/cm-fixed-point.tex` §§ sec:geom, sec:tate, and `PROOFS.md`. X̂ = X̂_{t*}, t* = √2/32, z* = 1/512,
F = Q(√2), H³(X̂) = V ⊕ V', V of rank 4 with Hodge numbers (1,1,1,1), K = Q(√−2) = Q[Γ_*|_V] (Thm C).
Thm D: End_{G_{F'}}(V_ℓ) = K ⊗ Q_ℓ for every finite F'/F, so V_ℓ is not potentially abelian.
Thm E: HC(X̂×X̂) ⇔ End_Hdg(V) = K ⇔ V is not of CM type ⇔ all Hodge classes on X̂×X̂ are absolutely Hodge.

## Verdict: DEAD END (as an unconditional route). The exact missing statement is in §5.

Path (1) cannot give an unconditional proof with the tools available today. The reason is structural:

* The absoluteness statement that path (1) needs is **equivalent** to the target theorem (Thm E). So "Galois +
  absoluteness" moves the whole difficulty into the absoluteness step and makes none of it easier.
* Every known unconditional source of absolute Hodge (or motivated) classes is listed below. Each one fails at
  z* for a specific reason that can be proved:
  - Voisin's criteria: the Hodge locus is a point.
  - Saito–Schnell: the criterion reduces to the definition at an isolated point.
  - Klingler–Otwinowska–Urbanik: it is about the base locus, and points are excluded.
  - Deligne–André Principle B: the monodromy is Sp₄.
  - Deligne's and André's theorems for abelian motives: membership is not known, and it is exactly what is in
    question.
* In the hypothetical CM case, Thm D itself shows that **no** Hodge class that links V to an abelian motive can
  be absolute Hodge. So the "bridge to a CM abelian variety" idea is refuted, not merely open.

Below, every claim marked (proved) holds unconditionally. The references are the precise statements used.

---

## 1. What exactly would be needed

Assume V is of CM type, so End_Hdg(V) = L, a quartic CM field containing K (Lemma lem:Dlist (2)). (Case (3),
D = K × K, is also CM and is treated in the same way.) Let α ∈ V ⊗ V(3) ⊂ H⁶(X̂², Q(3)) be the Hodge class of
an element λ ∈ L ∖ K.

**(1a) The notion of "absolute" matters.** Thm E (3 ⇒ 1′) uses the following fact. An absolute Hodge class in
**Deligne's sense** has a de Rham component and étale components. Its étale component is fixed by an open
subgroup of G_F, so it becomes a Tate class over a finite extension F'.
Reference: Deligne, *Hodge cycles on abelian varieties*, LNM 900 (1982), §2, Prop. 2.9 (together with the
definition in §2).

The criteria of Voisin and of Saito–Schnell concern only **de Rham** absolute Hodge classes, or even only
"weakly absolute" ones (α_σ proportional to a rational class). Both papers say so explicitly: Voisin, §0 ("as we
only deal with the de Rham version…"); Saito–Schnell, Introduction, after Thm 3.

For a general variety it is not known that de Rham-absoluteness implies that the ℓ-adic component is
Galois-invariant. So even a successful application of Voisin's or Saito–Schnell's criteria would not by itself
feed into Thm D. One would still need the étale component. André's **motivated** cycles do provide all the
realisations at once (André, *Pour une théorie inconditionnelle des motifs*, Publ. Math. IHÉS 83 (1996),
§§1–2). So the natural target is "α is motivated".

**(1b) Circularity (proved).** Thm D shows that an absolute Hodge class (Deligne's sense) α of the kind above
cannot exist: its ℓ-adic component would lie in End_{G_{F'}}(V_ℓ) ∖ K_ℓ. In the CM case the extra classes
therefore exist and are **not** absolute Hodge. A proof of absoluteness can thus only work as an argument about
**all** Hodge classes on X̂×X̂, made before anything is known about them. That argument would be a proof of
Deligne's conjecture for X̂×X̂ in degree 6, which by Thm E is equivalent to the target.

## 2. Voisin, "Hodge loci and absolute Hodge classes" (Compositio Math. 143 (2007) 945–958, math/0605766)

Exact statement (Thm 0.5). Let π: X → T be defined over Q̄, and let α ∈ Hdg^{2k}(X_0)_prim. Let S be an
irreducible component, passing through α, of the **locus of Hodge classes**. This locus lives in the total space
of the Hodge bundle F^k H^{2k}, not in T.

1. If R^{2k}π_{S*}Q_prim has no constant sub-VHS on S other than Q·α_t, then α is **weakly** absolute.
2. If every constant sub-VHS is of type (k,k), then p(S_red) ⊂ T is defined over Q̄ and its Galois translates
   are again images of components of the locus of Hodge classes.

Voisin herself says in the introduction that the criterion "does not say anything about the definition field of
an isolated point in the Hodge locus".

**Application at z* (proved: it fails in every family).**

* *The t-line family.* The monodromy of V_t has Zariski closure containing Sp₄ (Thm C, Step 3). Hence
  (V_t⊗V_t)^{π₁} = (V⊗V)^{Sp₄} = Q·ω, and the Hodge locus of α in the t-line is {t*} (or a finite set). Over
  S = {α}, the whole fibre H⁶(X̂²)_prim is a constant sub-VHS, and it contains classes not of type (3,3),
  e.g. V^{3,0}⊗V^{3,0}. Both hypotheses (1) and (2) fail.
* *Any larger family* (deformations of X̂, or of X̂×X̂ as a product, or of pairs (X, X') inside Schoen moduli,
  with α ∈ End(H³)). Suppose α remains a Hodge endomorphism along a positive-dimensional S. Then so does
  Q[α] = L. So V_s (cut out by the flat idempotents of L ⊗ Q[α] ⊂ End) carries a flat action of L by Hodge
  endomorphisms. In that case:

  **Lemma (CM rigidity).** Let V be a polarised VHS on a connected base that carries a flat action of a CM field
  L of degree rk V by Hodge endomorphisms. Then V is constant.
  *Proof.* V⊗C = ⊕_φ V_φ, with flat eigenlines V_φ, φ: L → C. Each V_φ is a sub-Hodge structure of rank 1,
  hence equal to a single V^{p(φ),q(φ)}. The type is locally constant, so F^p = ⊕_{p(φ)≥p} V_φ is flat. The
  period map is therefore constant. ∎

  So V_s⊗V_s is a constant sub-VHS on S that contains (6,0)-type classes. Hypotheses (1) and (2) fail again.

  For a family of pairs X×X' with α: V_x → V'_{x'} transported flatly, the same argument applies to α^tα and
  αα^t, which are Hodge on X_x² and X_{x'}². Unless α^tα ∈ Q, this gives a constant CM piece. If α^tα ∈ Q, a
  positive-dimensional S would require a nonconstant family of Hodge isomorphisms V_x ≅ V'_{x'}, that is, a
  correspondence-like structure on the moduli. None is known besides Ψ, and Ψ only produces K. The
  existence of such a structure is not something one can establish without already having the cycle.

**Conclusion.** Voisin's theorem is inapplicable here. This is not a technicality: whenever the extra classes
come from a CM structure, the obstruction (a constant sub-VHS of non-(k,k) type) is forced.

## 3. Saito–Schnell, "Fields of definition of Hodge loci" (arXiv 1408.2488; in *Recent Advances in Hodge Theory*, LMS Lecture Note Ser. 427, 2016)

Exact statements.
* Thm 2: if the Hodge bundle and the connection are defined over k, an irreducible component Y of Hdg_V(H) in
  the bundle V is defined over k **if it contains a k-rational point of V**.
* Cor 1: Y(α) is defined over Q̄ ⇔ Y(α) ∩ V(Q̄) ≠ ∅ ⇔ the Q̄-Zariski closure of α lies in Y(α).
* Cor 2: under Cor 1, α is absolute Hodge ⇔ β^σ ∈ Hdg_V(H) for all σ, for some β ∈ Y(α)(Q̄).

**Application (proved).** At z* the base locus is a point, so Y(α) = {α_dR}. Condition (a)′ of Cor 1 then
reads α_dR ∈ H⁶_dR(X̂²/Q̄)(3). Condition (b)′ reads: σ(α_dR) is Betti-rational for σ ∈ Gal(Q̄/Q). Together
these are just the definition of de Rham absoluteness. At an isolated point the theorem gives no information.

Condition (a)′ by itself is a transcendence statement. Signature (1,1) gives V_σ = H^{3,0} ⊕ H^{2,1} = F²V.
This subspace is Q̄-rational, as the K-eigenspace of the algebraic Γ and as F². Then:

* λ_dR is Q̄-rational ⇔ the line H^{2,1} = F² ∩ F̄¹ inside V_σ is Q̄-rational in V_dR(Q̄).
* Equivalently, a specific ratio of periods of the holomorphic 3-form against the K-eigenbasis is algebraic.

Wüstholz's analytic subgroup theorem is the only unconditional tool for such statements, and it needs 1-motives
(abelian varieties). It does not apply to V unless V is already known to be an abelian motive.

## 4. Klingler–Otwinowska–Urbanik, "On the fields of definition of Hodge loci" (arXiv 2010.03359; Ann. Sci. ÉNS 2023)

Thm 1.12 says the following. Special subvarieties **of the base S** that are *weakly non-factor* (Def. 1.10: Y
is not contained in an irreducible Z ⊂ S with H_Y a strict normal subgroup of H_Z) are defined over Q̄. If V is
defined over L, their Galois translates are special.

**Application (proved).** A point Y = {z*} has H_Y = 1, which is a strict normal subgroup of H_S ⊇ Sp₄. So
{z*} is a factor, and Thm 1.12 does not apply. Cor 1.14 explicitly leaves the case of special points open.

In any case the theorem concerns HL(S, V) and not the locus of classes Hod(V). The authors stress
(Remarks 1.2, 1.3, 1.7) that the statement for Hod(V) is the one equivalent to absoluteness (Voisin, Lemma 1.4)
and is "a priori strictly stronger". For us the base statement is empty, since z* is Q-rational and Galois
stable. All the content sits in Hod(V).

## 5. André motives and Principle B

* **Principle B** (Deligne, LNM 900, Thm 2.12; André, IHÉS 83, Thm 0.5 for motivated classes) needs a
  **global flat section** of R^{2k}π_*Q over a connected base that is motivated at one point. The only flat
  sections of V⊗V on the t-line are Q·ω (Sp₄ monodromy). The sections B and α are not flat. In larger
  families, a flat extension of α forces a constant CM piece (Lemma in §2), and α would still have to be
  motivated at some point of that family. Not applicable.
* **Is V an abelian motive?** The family is not, generically (proved). For t ≠ t*, MT(V_t) ⊇ Sp₄ acts through
  the standard representation, with Hodge types (3,0),(2,1),(1,2),(0,3). Then ad h on sp₄ = Sym² contains the
  type (3,−3). For objects of ⟨H¹(A)⟩, Lie(MT) is a quotient of Lie(MT(A)) and has types only in
  {(−1,1),(0,0),(1,−1)}. So V_t is not of abelian type, even Hodge-theoretically.

  At z* no such Hodge-theoretic obstruction exists, in either case:
  - Non-CM case: MT = GU_K(1,1). On V_σ the types are (3,0),(2,1), so the adjoint types are
    (1,−1),(0,0),(−1,1). This is a Shimura curve, and V is Hodge-isomorphic to H¹(A)⊗_K χ for a Weil-type
    abelian surface A and a K-Hecke character χ of type (2,0).
  - CM case: V is in ⟨CM abelian varieties⟩ by the Serre-group description of CM Hodge structures.

  The **motivic** statement is that some Hodge isomorphism V ≅ N with N an abelian motive is motivated. That is
  exactly the missing input, and no theorem provides it:
  - André's theorem that Hodge classes on abelian motives are motivated (IHÉS 83, Thm 0.6.2) presupposes it.
  - Deligne's theorem (LNM 900, Main Thm 2.11) concerns abelian varieties only.
  - The Kuga–Satake motivation results (André, *On the Shafarevich and Tate conjectures for hyper-Kähler
    varieties*, Math. Ann. 305 (1996) 205–248; Moonen, h^{2,0}=1 in codimension 1) need a **family** of
    K3-type VHS with big monodromy containing the given point. The K3-type structure W = V ⊗_K H¹(E_{√−2}),
    of rank 4, Hodge numbers (1,2,1) after a twist, and cut out algebraically by Γ and E, exists only at z*:
    the K-action on V_t does not extend to the t-line, by Sp₄ monodromy.
  - The K-stable VHS V_t ⊕ ι^*V_t on the t-line (K acting through Ψ_t and Ψ_{c/t}) is just V_t ⊗ K. Its
    tensor with H¹(E) is not of K3 type (h^{4,0} = 1, h^{3,1} = 2).
* **Bridge to a CM abelian variety (refuted, proved).** In the CM case, take any CM abelian variety B and any
  Hodge isomorphism β: V ≅ N ⊂ H^*(B^m)(r). If β were absolute Hodge in Deligne's sense, Prop 2.9 of LNM 900
  would give V_ℓ ≅ N_ℓ as G_{F'}-modules for some finite F'. By Shimura–Taniyama, N_ℓ is potentially abelian.
  This contradicts Thm D. So in the CM case **every** such bridge is non-absolute. The third suggested idea
  therefore cannot be made absolute. Its existence is exactly what Thm D rules out arithmetically.

## 6. The exact missing statement

Any one of the following would close the gap together with Thm D. Each is at least as strong as the target,
and none is known.

* **(M1)** Every Hodge class in V⊗V(3) ⊂ H⁶(X̂², Q(3)) is absolute Hodge in Deligne's sense (de Rham **and**
  étale components). It suffices that the classes are motivated in André's sense.
* **(M1′)** By Saito–Schnell (Cors 1, 2), since the locus is isolated, (M1) in its de Rham form splits into two
  parts: (a) α_dR ∈ H⁶_dR(X̂²/Q̄)(3); (b) σ(α_dR) is Betti-rational for all σ ∈ Gal(Q̄/Q). In addition one needs
  the étale component, see (1a).
* **(M2)** The André motive h(V) = (X̂, π_V) lies in the Tannakian subcategory generated by motives of abelian
  varieties. Then (M1) follows from André, IHÉS 83, Thm 0.6.2.
* **(M3)** The Mumford–Tate conjecture for V. Equivalent to the target via Thm E (4 ⇒ 1′).

By Thm E, (M1) ⇔ HC(X̂×X̂). (M2) ⇒ (M1) ⇒ target, and (M3) ⇒ target. So path (1) gives no reduction in
difficulty.

## 7. What is gained (proved, worth recording)

1. In the CM case, the extra Hodge classes, and every Hodge isomorphism of V with a piece of a CM abelian
   motive, are provably **not** absolute Hodge in Deligne's sense, and hence not motivated. A CM V would
   therefore be an explicit counterexample to Deligne's absolute Hodge conjecture over Q(√2), not merely to HC.
2. The Hodge locus of any such class is {z*} in every family through X̂ in which it is nonconstant. The CM
   rigidity lemma (§2) excludes Voisin-type criteria uniformly.
3. The base-level field-of-definition statements (Saito–Schnell Thm 1, KOU Thm 1.12) carry no information here,
   since z* ∈ S(Q).

**Remaining route outside path (1).** One needs a transcendence result for the periods of V at z*, or an
independent proof that V is an abelian motive. The latter could come, for example, from an explicit
correspondence between X̂ and a Weil-type abelian surface over F', or from H¹ of a Shimura curve for
GU_K(1,1) with coefficients. If that held, Deligne/André would give (M1), and Thm D would then force the
non-CM case.

### References (as consulted)
- C. Voisin, Hodge loci and absolute Hodge classes, Compositio Math. 143 (2007) 945–958; arXiv math/0605766
  (Thm 0.5, Cor 0.6, Lemma 1.4, introduction).
- M. Saito, C. Schnell, Fields of definition of Hodge loci, arXiv 1408.2488 (Thms 1–3, Cors 1–3).
- B. Klingler, A. Otwinowska, D. Urbanik, On the fields of definition of Hodge loci, arXiv 2010.03359
  (Def. 1.10, Thm 1.12, Cor 1.14, Rems 1.2, 1.3, 1.7).
- P. Deligne (notes by J. Milne), Hodge cycles on abelian varieties, LNM 900 (1982), §2: Prop 2.9, Main Thm
  2.11, Thm 2.12 (Principle B).
- Y. André, Pour une théorie inconditionnelle des motifs, Publ. Math. IHÉS 83 (1996) 5–49 (Thm 0.5
  deformation principle; Thm 0.6.2 abelian motives).
- Y. André, On the Shafarevich and Tate conjectures for hyper-Kähler varieties, Math. Ann. 305 (1996) 205–248.
- F. Charles, C. Schnell, Notes on absolute Hodge classes, in *Hodge Theory*, Math. Notes 49, Princeton (2014)
  (de Rham versus Deligne's notion).
