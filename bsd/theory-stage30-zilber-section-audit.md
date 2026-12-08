# BSD — verification of the genus-one weak-section claim: counterexample and precise gap

Follow-up to theory-stage30-anabelian-audit.md and theory-stage30-hyperbolic-lifting-obstruction.md at 9c5375f0. We now check the specific public manuscript whose claimed theorem might appear to solve the problem. The claim as written is contradicted by two earlier published theorems. We also identify a failed intermediate equivariance assertion with a direct counterexample. These results rule out using this manuscript as an unconditional input. They do not prove BSD or exclude Q/Z from Sha. No computations or formal proof-assistant tests were performed; no mathematical priority is asserted.

## 1. Sources actually inspected

- B. Zilber, A section conjecture for curves of genus 1, dated December 18, 2019, https://people.maths.ox.ac.uk/zilber/GenusOne.pdf . The author-hosted nine-page manuscript was read. Printed pages 6–8 (zero-based PDF indices 5–7) were visually inspected, including Lemmas 3.8, 3.9, the field-of-definition assertion 3.10, and the final argument 3.12. We do not assert this manuscript has been accepted or peer-reviewed, and the assessment concerns this specific version.
- D. Harari and T. Szamuely, Galois sections for abelianized fundamental groups, arXiv:0808.2556v2, https://arxiv.org/pdf/0808.2556 , Theorem 1.2, printed p.3 (PDF index 2 visually inspected). Published in Math. Ann., DOI 10.1007/s00208-008-0327-z.
- M. Ciperiani and J. Stix, Galois sections for abelian varieties over number fields, J. Théor. Nombres Bordeaux 27 (2015), 47–52, DOI 10.5802/jtnb.892, https://numdam.org/item/10.5802/jtnb.892.pdf . Theorem 5, printed p.50 (PDF index 4 visually inspected), and the proof's corank identity on pp.51–52 (extracted text checked). The distinction between the whole Weil–Chatelet group and its locally trivial subgroup is essential. Theorem 5 is not a theorem asserting a nonzero divisible Sha.

## 2. A counterexample to the unrestricted conclusion using published theorems

Choose an elliptic curve E/Q of Mordell–Weil rank zero; such curves exist, for example the classical curve y^2=x^3-x (the nonexistence of a rational right triangle of area one). In Theorem 5(1) of Ciperiani–Stix, put A=E, k=Q, d=dim(E)*[Q:Q]=1 and r=0. It follows that

    Div H^1(Q,E) contains Q/Z.

Choose a nonzero class xi in this subgroup, and let C be its E-torsor. It is a smooth projective geometrically integral genus-one curve over Q. By the definition of a torsor class, C(Q) is empty. The geometric fundamental group of C is already abelian, its Albanese variety is E, and its Albanese torsor is C. Thus the extension in Harari–Szamuely Theorem 1.2 is exactly the ordinary fundamental group extension

    1 -> T(E) -> pi_1(C) -> G_Q -> 1.

Since xi belongs to the maximal divisible subgroup, Harari–Szamuely imply that the extension splits continuously. Therefore C has a global section but no rational point. This is an existence counterexample to the theorem on page 1 of the December 2019 manuscript, which imposes no local-point or Selmer-section hypothesis. No explicit equation for C is required, and we have not computed one.

Importantly, this example uses the WHOLE H^1(Q,E), not necessarily Sha. It does not show that Sha is infinite. In fact for the example y^2=x^3-x, whose analytic rank is zero, Sha is finite by the known rank-zero theorem. Since a divisible subgroup has no nonzero intersection forced to be divisible *inside* a finite subgroup, one must not infer that every nonzero divisible Weil–Chatelet class lies outside Sha merely from finite Sha. The existence argument here makes no claim that its chosen class is locally soluble. One can choose a class in the copy of Q/Z outside the finite Sha, so in particular the unrestricted counterexample need not be everywhere locally soluble.

Thus a corrected theorem imposing local geometricity might still be relevant to BSD, but the stated theorem without such a hypothesis cannot be used.

## 3. The explicit stabilizer gap in Lemma 3.9

In the notation of the manuscript let L=k(alpha) be a finite Galois field over which the curve has the chosen origin P=0(alpha). Lemma 3.8 allows a choice of a point u_alpha above P in the universal geometric cover, and projections p_(n,alpha) mapping u_alpha to P. The asserted uniqueness is for a FIXED system of projections.

Lemma 3.9 then asserts a G_k-equivariant family of such choices indexed by the finite Galois orbit of alpha. Its proof transports a choice by sigma. But two different sigma with the same sigma(alpha) differ by an element of G_L. To get a well-defined equivariant family, the original choice must already be fixed by all of G_L. Transporting a choice does not establish that stabilizer invariance. Uniqueness for fixed projections does not help, because the stabilizer may move those projections as well.

Here is a counterexample to the required invariance for a given section, independent of any hypothesis about Sha. Let E/k have a nonzero rational point P of infinite order, use its usual group origin O, and let the section s_O act on the universal cover. The covers [n]:E->E with the distinguished compatible points over O are cofinal in the geometric covering system. Under s_O their fibers over P carry the ordinary G_k action on n-division points of P. A G_k-fixed compatible lift over P would therefore give R_n in E(k) with nR_n=P for every n. But the Mordell–Weil group is finitely generated and

    intersection_(n>=1) n E(k) = 0.

Hence there is no such lift. This holds even after a fixed finite extension L/k, since P remains nontorsion in E(L). If one chooses the manuscript's auxiliary origin 0(alpha) to be P, the claimed equivariance under the stabilizer of alpha would require precisely the impossible fixed lift. The section s_O is a genuine section, and is locally geometric everywhere; the problem is not an exotic assumption about Galois actions.

This does not show that there is no choice of a geometric section over a point when E already has points. It shows the asserted choice equivariance does not follow from an arbitrary given section. Consequently the manuscript's inference of comparison maps over a fixed field in 3.10–3.11 is not justified by the preceding argument. The final Mordell–Weil divisibility contradiction in 3.12 would require precisely that fixed field for all the division points, rather than a sequence of potentially growing fields.

## 4. A stronger relevant distinction for positive rank over Q

For the actual BSD target E/Q with a known infinite-order rational point, there is a useful exact fact: the maximal divisible subgroups of the Weil–Chatelet group and Sha agree. This follows by the Ciperiani–Stix corank calculation, or directly from local duality as follows.

Let D_p=Div(H^1(Q,E))[p^infinity]. It is divisible. At every place v not over p, H^1(Q_v,E)[p^infinity] is finite (local Tate duality and the structure of the local points group; at infinity the group is finite). Thus localization of D_p there is zero, because the image of a divisible group in a finite group is zero.

At v=p, global reciprocity for the local Tate pairings gives that the localization of D_p annihilates E(Q) in the pairing with E(Q_p). Indeed for every global cohomology class and every global point the sum of local invariants is zero, and here only the p-place can contribute. The closure of the cyclic subgroup generated by an infinite-order global point P contains an open subgroup of E(Q_p): some multiple of P belongs to a formal logarithm neighborhood and generates a nonzero Z_p-line under the one-dimensional local logarithm. Its annihilator in H^1(Q_p,E) is consequently finite by local Tate duality. The image of D_p in this finite annihilator must again vanish. Therefore D_p is a divisible subgroup inside Sha(E/Q). The converse inclusion of maximal divisible subgroups is immediate. Taking the primary direct sum proves

    Div H^1(Q,E) = Div Sha(E/Q)     if rank E(Q)>0.

This is a deduction from standard duality, not a new unconditional vanishing theorem. As a consistency check the corank formula in the proof of Ciperiani–Stix Theorem 5 is 1+s_strict-r for E/Q. A known infinite-order point makes the ordinary p-local localization of the rational Selmer group surjective onto its one-dimensional local target, so s_strict=s_p-1. Thus the formula becomes s_p-r, the primary Sha corank. Neither calculation says that this number is zero.

For these positive-rank Jacobians the unrestricted genus-one section-existence assertion restricted to torsors under E would, by Harari–Szamuely, already be equivalent to absence of the entire maximal divisible subgroup of Sha(E/Q). This clarifies why an unproved assertion about weak sections in this restricted class is not a shortcut around the principal arithmetic gap.

## 5. Disposition

We have checked an exact error in a proposed intermediate argument and found an unconditional existence counterexample to the broad stated result using prior published mathematics. The counterexample does not disprove the needed locally soluble variant, nor provide any actual nonzero divisible element of Sha. No construction excluding such an element has been obtained.

Do not cite the 2019 manuscript as a proof of the required implication. Do not count this audit as a proof milestone or restart point enumeration. The stop rule of theory-stage30.md remains in force: a genuinely independent arithmetic input is needed to continue the proof attempt. General BSD and the restricted rank-two problem are still open in this work.
