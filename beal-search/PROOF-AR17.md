# PROOF-AR17 — Exact single-block splitting and orientation-changing descent

## 1. Scope and normal form

Let X,Y,Z>1 be pairwise coprime positive integers, X+Y=Z, H=Z. For n>1 write g(n)=gcd of its positive prime valuations (maximal power depth). Select one term T, split it as T=P Q with P,Q>1 and gcd(P,Q)=1, and denote the other two terms by R,S. Assume gcd(g(R),g(S))=1. Consider the positive rational saturation of <X/Z,Y/Z,P>. Unlike AR14, the added generator overlaps exactly a proper unitary part of an original prime block.

Every positive primitive additive triple of nonunit integers whose ratios belong to this saturation has, up to permutation, the form (Q^n,R^n,S^n) with one of its three terms multiplied by F, where n is a positive integer and F=P^mu is a positive integer for some rational mu>=0. This is a necessary normal form and its converse holds whenever the three displayed terms satisfy addition after permutation.

Proof: write two ratios a,b with a+b=1 as rational monomials in X/Z,Y/Z,P. Normalize the valuation directions on the three original blocks by the positive valuations of those blocks, initially ignoring the added generator. The three directions sum to zero. On Q the direction for T is unchanged because P,Q are coprime; on R,S it is also unchanged. By the valuation rule for a+b=1, each is zero or on one of the positive rays (1,0),(0,1),(-1,-1). If all three are zero, both ratios are supported only on P and their valuation directions are proportional to a single ray. A positive solution then must be a=b=1/2, whose primitive triple contains units, excluded. Otherwise the AR13 ray argument gives one direction on each ray with the same positive rational coefficient lambda. Hence the Q,R,S blocks belong to distinct new terms and contribute Q^lambda,R^lambda,S^lambda. Rationality and integrality of the primitive terms imply these are positive integers separately, by their disjoint supports. In particular the denominator of lambda divides both g(R) and g(S), so lambda=n is a positive integer. On P, the valuation direction is the original T direction plus the contribution from its new generator. It is the same normalized direction for every prime of P and is zero or on one ray. Consequently P contributes to at most one new term, as an integer F=P^mu with mu>=0 rational. This proves necessity.

Conversely, ratios of (Q^n,R^n,S^n) are obtained from ratios of (T^n,R^n,S^n) by powers of P, since Q=T/P. Multiplying one term by F=P^mu also preserves membership in the rational saturation. The resulting terms are pairwise coprime by disjoint supports. Any permutation satisfying addition therefore gives a primitive additive triple in the group. QED.

## 2. Strict-height descent forces a split of the largest term

At least one of R,S is >=H/2, since if T=Z then max(X,Y)>=Z/2, and otherwise Z is untouched. Its value M is an integer >=3, and H<=2M<M^2. Therefore n>=2 is impossible for a strict descent: one new term is >=M^n>H. Thus n=1 is necessary. Moreover T must equal Z: otherwise Z itself is an untouched term and is not decreased. No strict nonunit descent is possible by splitting a leg under the specified depth-coprimality assumption.

From now on split Z=P Q with Q>2. This always holds for a proper unitary split of a hypothetical Beal term, as Q is a nonunit power of the original exponent >=3. If F attaches to Q (or F=1), a new triple would be (X,Y,FQ). The only possible additive relation is FQ=X+Y=PQ, or FQ=|X-Y|. The first is not a descent. The second implies Q divides both X+Y and X-Y, hence Q divides 2X; coprimality forces Q<=2, contradiction. Thus for descent the P block must move to one of the original legs. The case F=1 is excluded as well.

## 3. Exact criterion for a split of Z

Choose the receiving leg X (the other choice is symmetric). For a strict nonunit descent in the specified saturation, the new terms must be (F X,Y,Q) with F>1 an integral rational power of P. Since F X+Y>=X+Y=Z>Q, the new largest term cannot be Q. There are exactly two possible orientations:

(A) F X+Q=Y, equivalent to (F+1)X=(P-1)Q.
(B) Y+Q=F X, equivalent to (F+1)X=(P+1)Q.

In A, the new height is Y<Z automatically. In B, it is Y+Q<Z if and only if Q<X. These statements follow from Y=PQ-X. In either case, the fixed candidate is
 F=((P+epsilon)Q)/X-1, epsilon=-1 or +1.
It must be an integer >1 and an integral rational power of P, and for epsilon=+1 the extra strict inequality Q<X must hold. By section 1 the resulting primitive additive triple lies in the enlarged group. This proves necessity and sufficiency for this receiving leg and chosen unitary split. Swapping the two legs covers all strict nonunit descents in this group. In particular X|P+epsilon and Q|F+1 by coprimality. There is no parameter search for F once P,Q and the orientation are fixed.

## 4. Genuine Beal power preservation and terminal constraint

Assume the original triple has all three depths >=3. Then Y and Q retain powers of exponent >=3: Q is a product of complete prime-power factors of Z. For F>1 the new term F X has maximal depth gcd(g(F),g(X)) by coprimality. Thus a genuine Beal descent is equivalent to the criterion in section 3 together with gcd(g(F),g(X))>=3. If P=K^g(P) with K an integer not a nontrivial perfect power, F is an integral rational power of P exactly when F=K^j for a positive integer j; then g(F)=j. The exponent check is simply gcd(j,g(X))>=3. These conditions are exact and use the actual global powers, not just finite-local information.

For a hypothetical minimal-height counterexample with gcd(g(X),g(Y))=1, every unitary split of Z and both choices of receiving leg must fail at least one of these explicit conditions. This does not assert that a split exists, let alone that any passes; in particular a prime-power Z has no proper unitary split. The result gives no proof of emptiness of the terminal class.

A useful ordinary (non-Beal) positive control is 2+13=15, P=5,Q=3, F=5, receiving X=2. Formula A gives 10+3=13, a primitive strict descent in the enlarged group. Another control is 3+25=28, P=7,Q=4, F=7, giving 21+4=25. These are exact constructions in the ratio group but neither preserves the Beal power condition. No actual Beal counterexample or positive fixture satisfying all its premises is known.

## 5. Prior art and scope

Preliminary web search on 2026-12-09: rational S-unit equation, saturated finitely generated group, disjoint supports, generalized Fermat factor splitting/descent. Related F. Beukers and H.P. Schlickewei, The equation x+y=1 in finitely generated groups, Acta Arithmetica 78 (1996), 189–199, https://matwbn.icm.edu.pl/ksiazki/aa/aa78/aa7826.pdf ; general bounds on S-unit solutions do not themselves give this specific normal form. No exhaustive comparison or verified novelty. The combined normal form and exact strict-height criterion for a unitary split under coprime untouched depths are recorded as PRIORITY UNRESOLVED; basic valuation rules and elementary arithmetic are classical. This theorem only covers one added generator that splits an original block into coprime parts and the indicated depth hypothesis. It does not cover arbitrary overlapping support, arbitrary sums, or multiple added generators. No solved unconditional Beal signature, no universal descent, no proof of Beal.

Reproduce node beal-search/verifyAR17.mjs. Exact bounded integer regressions verify the criterion on ordinary additive triples and positive non-Beal controls, not on actual Beal counterexamples. Mac BNF untouched.
