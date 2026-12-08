# BSD — follow-up feasibility audit: higher-rank Euler systems

This is an addendum to theory-stage30.md, not a new proof stage. The aim is to verify whether a specific published higher-rank result supplies the missing arithmetic input. No new calculations, rank certificates, or proof of a new arithmetic theorem are claimed.

## Exact hypothesis check

David Burns, Masato Kurihara and Takamichi Sano, *On derivatives of Kato's Euler system for elliptic curves*, J. Math. Soc. Japan 76 (2024), 855–919, DOI 10.2969/jmsj/90699069.
Published PDF: https://kurihara.math.keio.ac.jp/bks4.pdf

The original printed pages 866 and 870 (PDF indices 11 and 15) were visually inspected in this session. Hypothesis 2.2 explicitly includes positive algebraic rank and finiteness of the p-primary Tate–Shafarevich group. Section 2.4.2 invokes this hypothesis in formulating the generalized Perrin–Riou conjecture and takes r to be algebraic rank. The period-regulator isomorphism on p. 866 uses (2.2.1), identifying global rational cohomology with the rational Mordell–Weil space under the preceding hypotheses. The abstract's statement about higher-rank derivatives is not an unconditional rank-two converse. In particular Corollary 7.4 (located in the extracted published text) assumes Hypothesis 2.2 before deducing the p-adic BSD formula up to a unit from the Iwasawa main conjecture.

Using these implications to establish finiteness of Sha in the current problem would require an independent argument removing the hypothesis, not merely a different choice of basis or a nonzero determinant. This does not diminish the published results; it fixes their logical place in this proof attempt.

Burns and Sano, *On the theory of higher rank Euler, Kolyvagin and Stark systems*, source indexed at https://nms.kcl.ac.uk/david.burns/web_page/sbA.pdf . The abstract and extracted statements of Theorems 1.1 and 3.19 were examined. The latter is a conditional calculation of higher Fitting ideals of specified cohomological/Selmer modules. The live author PDF URL redirected to the author's website, so full proof and visual page verification were not completed. No direct application of the theorem to our CM representation is asserted.

Castella, *Generalised Kato classes on CM elliptic curves of rank 2*, https://arxiv.org/abs/2204.09608 and the indexed author PDF https://web.math.ucsb.edu/~castella/Kato-Schoen.pdf . The rank-two Selmer nonvanishing implication is the existing input in the project. Its conclusion does not identify a fine class as a global Kummer class. No new application of it is asserted.

## What a useful independent input must accomplish

Retain the restricted setup of stage26: S is the rational p-Selmer space of dimension two, W its global Mordell–Weil subspace, and P a known rational point of infinite order. Let D=S/W. The only possible dimensions of D are zero and one.

Even a complete computation of a presentation or all Fitting ideals of S's integral lattice, considered without a Kummer-image identification, does not by itself determine D. This is the formal insufficiency proved in stage26. A bound on the actual dual of the p-primary Sha, including its possible free Z_p summand, would be a different and sufficient result. A bound only on its finite reduced quotient is insufficient. We have not proved such a bound from any higher-rank Euler system.

Likewise a nonzero exterior class in wedge^2 S would already be compatible with either case of the stage26 countermodel. A higher-rank regulator formula that proves rational origin of that class, rather than assuming it through an identification of cohomology and Mordell–Weil, would be relevant; none of the checked results supplies it here.

## Disposition

No actionable independent construction or new proof of rational origin has been obtained in this follow-up. The stop rule of stage30 remains in force: do not count further equivalent reformulations, larger curve searches, or applications requiring finite Sha as progress toward a universal proof. A genuinely new geometric comparison, a bound on the full Sha obstruction, or a separately established theorem with applicable hypotheses could justify reopening the attempt.

The literature search was targeted, not exhaustive; this is not a proof of impossibility of BSD. No code/tests were run. The user's prior arithmetic artifacts are unchanged.
