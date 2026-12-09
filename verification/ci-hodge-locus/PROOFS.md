# Proofs dossier: CI Hodge loci (thread "variational HC for CI cycles")

Status legend: KNOWN = in the literature; FOLKLORE = short consequence of known results, probably not publishable alone; NEW = not found.

## CIHL-001. Smoothness of the Hodge locus of every CI surface on a smooth sextic fourfold. Status: KNOWN

Statement: X = {sum_{i=1}^3 A_i B_i = 0} in P^5 smooth of degree 6, Z = {A_1 = A_2 = A_3 = 0} a CI surface, 1 <= deg A_i <= 5.
Then T_X NL([Z]_prim) = (A_1, A_2, A_3, B_1, B_2, B_3)_6 and NL([Z]_prim) is smooth at X, locally equal to the CI locus.

Proof: Kloosterman arXiv:2104.14845, Lemma 4.12 and Thm 4.14 (k = 2, e = 6); earlier Dan arXiv:1404.7519; semiregularity route
Bloch 1972 + Steenbrink. Our `hl_smooth.py` checks are instances (14 types, multidegrees (2,2,3), (1,3,2), (2,1,3), (2,3,3), (2,4,3)).

## CIHL-002. Persistent support implies algebraicity on the very general member. Status: FOLKLORE

Setting: a family X_s (s in a connected smooth base S) of smooth sextic fourfolds through X_0, and a CI surface Z on X_0 with
lambda = [Z]_prim. Assume lambda stays a Hodge class along S (flat transport), e.g. by the Taylor persistence criterion.

Claim: the transport of lambda is the class of an algebraic cycle on X_s for every s outside a countable union of proper
closed subsets of S.

Proof.
1. The incidence map Phi: (A, B) -> sum A_i B_i, from tuples with deg A_i = d_i, deg B_i = 6 - d_i, has differential with
   image I_6, I = (A, B). By CIHL-001 the Hodge locus NL(lambda) is smooth at X_0 with tangent space I_6. So Phi is a submersion
   onto NL(lambda) near (A, B): its image contains an open neighbourhood U of X_0 in NL(lambda).
2. The map S -> {sextics}, s -> X_s, sends a neighbourhood of 0 into NL(lambda) (lambda stays Hodge). So for s near 0,
   X_s = sum A_i(s) B_i(s) with (A(s), B(s)) near (A, B). Z_s = {A(s) = 0} is a CI surface on X_s (regular sequence is open), and
   its class is the flat transport of [Z] along the path, so [Z_s]_prim = lambda_s.
3. The set of s where lambda_s is algebraic is a countable union of closed algebraic subsets of S (relative Hilbert schemes are
   countably many and proper over S). It contains a nonempty Euclidean open set, so one of these subsets is S itself.
   Hence lambda_s is algebraic for all s in S (at special s possibly only as a limit cycle; monodromy of lambda is handled on the
   finite cover of S over which the Hilbert-scheme component is defined). QED.

Remark: Step 3 gives "all s", which is stronger than the "very general" phrasing used in HL-SMOOTH.md. The torus images
(mu_6^6) then cover every Fermat character in the support of lambda, as in HL-SMOOTH.md.

Checked: proof written here only; not yet reviewed by the proofs-review thread.
