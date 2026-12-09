# BSD — repair of the auxiliary-prime lemma in HEAT-048: the index cannot be a unit

Continuation of 12f3d554fd7050accdb9a2c2af6f80dc17e9ede1. The owner is waiting for the separate bad-17 PARI certification, so no additional heavy class-group job is started. This stage audits the proposed rank-two Mazur–Tate/Kurihara reduction in bsd/euler-rank2/README.md. It proves an exact auxiliary-prime existence lemma, corrects a fatal index cancellation in the earlier conditional reduction, and states the precision actually needed. It does NOT prove the missing regulator identity, a bound on the support of Sha, or finiteness of Sha(E34/Q).

## 1. The contradiction in the old local lemma

Let E/Q have rank two, let A be the finite-index lattice of marked points in HEAT-048 (work modulo rational torsion), and suppose p>=5 is prime to its index and the torsion order. Let q1,q2 be distinct primes of good reduction different from p. Write N_i=#E(F_qi), I for the index of the joint reduction kernel in A, and j=N_1 N_2/I for the index of the image in the product of reduction groups. If reductions of torsion are nontrivial, use actual marked representatives generating the prescribed torsion-free lattice; at p the index computations are unaffected by any prime-to-p torsion. The exact integer equation I*j=N_1*N_2 follows from the first isomorphism theorem.

Kim, The structure of Selmer groups and the Iwasawa main conjecture for elliptic curves, arXiv:2203.12159v6, Section 1.2.2, https://arxiv.org/html/2203.12159v6 , defines the set P_k by q congruent to 1 mod p^k and a_q congruent to q+1 mod p^k. Thus p^k divides N_q at every such prime. The earlier HEAT-048 Lemma C requests both I and j to be nonzero modulo p for two such primes. This is impossible:

    v_p(I)+v_p(j)=v_p(N_1)+v_p(N_2)>=2.

In particular, its conditional argument dividing by I modulo p is invalid. If j is a unit, I is necessarily divisible by p^2. The earlier numerical comparisons are not invalidated by this observation, but their use as a proof of the stated conditional reduction is invalid until a normalized comparison has been established. A congruence I*delta=-c_E*j*R12 mod p with I=0 mod p and j,c_E units only implies R12=0 mod p; it supplies no information about delta. This issue is arithmetic, independent of BSD finiteness and of how good the numerical data are.

## 2. Corrected local selection theorem for a non-CM curve

Let E/Q be non-CM of rank two and choose a Z-basis P1,P2 of a finite-index free subgroup of E(Q). For every sufficiently large prime p, and for every integer k>=2, there exist infinitely many q of good reduction satisfying

    q=1 mod p^k,
    E(F_q)[p^infinity] = Z/pZ,

with the two reductions of P1,P2 inducing any prescribed linear map F_p^2 -> F_p, up to a change of basis of the one-dimensional target. In particular any prescribed kernel line occurs at a positive-density set of primes. Two distinct such primes can have independent kernel lines. For the resulting joint reduction, v_p(I)=2 and v_p(j)=0. The words 'sufficiently large' exclude the finite torsion/index primes and the finite exceptions in the open-image theorem for this fixed curve, not a purported uniform bound independent of E.

Proof. By Serre's open-image theorem the p-adic image is all GL_2(Z_p) for all but finitely many p (for a fixed non-CM curve). In particular L=Q(E[p^k]) has G=GL_2(Z/p^k). The natural mod-p module V=E[p] is absolutely simple. The central element 2*Id acts on V by 2, so H^1(G,V)=0: for a 1-cocycle c, centrality gives (2-1)c(g)=(g-1)c(2*Id). Thus all cocycles are coboundaries. Inflation-restriction now shows that independent Kummer classes of P1,P2 in H^1(Q,V) stay independent on restriction to G_L.

Let M=L(p^(-1)P1,p^(-1)P2). The image of Gal(M/L) by its two Kummer translations is a G-invariant F_p-subspace U of V^2. Since V is simple and End_G(V)=F_p, the module V^2 is semisimple and every proper submodule is annihilated by a nonzero row of F_p coefficients on its two copies. Such a row would give a nonzero combination of the Kummer classes restricting to zero on G_L, contrary to injectivity and the p-independence of the points. Hence U=V^2. Above each element of G every translation pair occurs.

Choose a matrix in GL_2(Z/p^k)

    g = [[1,1],[p,1+p]].

Its determinant is exactly 1 and det(g-1)=-p; the reduction of g-1 has rank one. Thus any lift to GL_2(Z_p) has determinant congruent to 1 mod p^k, and v_p(det(g-1))=1. Choose translations t1,t2 whose classes in V/(g-1)V give the two prescribed values of the linear map. Chebotarev gives a positive-density set of rational primes with Frobenius conjugate to this affine element. Their determinant gives q congruent to 1 mod p^k by the Weil pairing. Their point count has p-valuation exactly one since N_q=det(1-Fr_q), and consequently the p-primary group is Z/p. The local Kummer identification E(F_q)/p E(F_q)=V/(g-1)V follows by testing whether a division point can be chosen Frobenius-fixed; a translation is adjustable by (g-1)V, and the two quotients have the same size. This proves the prescribed local reduction assertion. Conjugacy changes the target coordinates by an isomorphism, so the kernel line is intrinsic. For two independent lines, the joint map of the marked lattice onto the two cyclic p-parts is surjective; the image's p-part has order p^2 and the index j is a p-unit. No assumption on Sha is used.

This closes the auxiliary-prime selection part after correcting the conclusion of Lemma C. It deliberately does not assert that a mixed height regulator on the resulting kernel lattice is a unit. The regulator involves arithmetic beyond this finite affine image.

## 3. E34: the rank-two local alternative and exact density

For E34 over Q use K=Q(i) and R_k=Z[i]/p^k, p>=5 good (p!=17). Retain the prior exact Mordell–Weil basis certificate, or equivalently require p-independence of the two marked points; for any independent pair that premise holds outside finitely many primes.

The linear image over K on E[p^k] is R_k^*. One can see this directly using the inherited classical CM character formula from HEAT-031/037: on primary generators congruent to 1 mod 68 the finite twist factor is 1, and psi((alpha))=alpha. For any prescribed unit u in R_k, the CRT chooses an alpha congruent to 1 mod 68 and u mod p^k, prime to 68p; its principal ideal Artin action on E[p^k] is multiplication by u. This uses the standard ideal Frobenius/CM reciprocity identification (or its inverse, which gives the same full image), not a new local Lubin–Tate assertion. The CRT and the ideal action work both when p splits and when p is inert. Restricting to K avoids the normalizer issue over Q.

The full translation result for p-division points also holds over K(E[p^k]) here. For completeness, on the full R_1^* image the scalar 2 acts as above, so H^1(R_k^*,V)=0. The classes of P1,P2,iP1,iP2 are independent over F_p on E(K)/pE(K): the plus/minus decomposition for complex conjugation and prime-to-p quadratic trace give this directly from the rational independence. The same holds for their Kummer classes after restriction to G_L. In the split case the unit group projects an invariant subspace of V^2 onto its two eigenspaces; in the inert case an invariant F_p-subspace is automatically linear over F_(p^2). A proper submodule therefore gives a nontrivial R_1-linear relation among P1,P2 Kummer classes, a contradiction. Thus every pair of translations in V^2 occurs above each linear element, as in the earlier HEAT-034 and rank-two Kummer notes.

Now choose a linear element of norm 1 mod p^k which is congruent to 1 mod p, and has g-1 divisible by p but not by p^2 in either local coordinate. For example take g=(1+p*i)/(1-p*i) mod p^k. Its norm is 1, and (g-1)/p is congruent to 2i mod p, a unit. Hence any lift has det(g-1) of p-valuation exactly two and E(F_q)[p^infinity]=(Z/p)^2. The argument applies to split rational q obtained by Chebotarev over Q, since Frobenius lies over the identity on K. Prescribe a basis of V for the translations of P1,P2. It follows that for every such test prime p and every k>=2 there are infinitely many good rational q satisfying

    q=1 mod p^k,
    E(F_q)[p^infinity]=(Z/p)^2,
    <P1,P2> -> E(F_q)/p E(F_q) is an isomorphism modulo p.

In fact the exact natural density is

    (p^2-1)/(2 p^(k+3))  if p splits in K,
    (p-1)^2/(2 p^(k+3))  if p is inert in K.

To count: the norm-one group inside 1+p R_k has order p^(k-1), with exactly p^(k-2) lifts of each trace-zero first coefficient a=(g-1)/p mod p. This follows inductively because each norm-lifting step imposes the single surjective trace equation on the two-dimensional residue space; trace is onto since p is odd. The nonzero trace-zero coefficients are t*i, t in F_p^*, all units in both cases. There are (p-1)p^(k-2) eligible linear elements out of |R_k^*|=p^(2k-2)|R_1^*|. The fraction of translation pairs forming an F_p-basis is (1-1/p)(1-1/p^2). Multiply these fractions by 1/2 for split rational q. The intrinsic event is conjugacy-invariant, so the group-element count is the Chebotarev density. This refines earlier local-density notes by requiring both high cyclotomic congruence and an exact minimal p-primary group; it is not a new prime-by-prime numerical census.

Caution: these are NOT admissible tame primes of HEAT-030, which require p not dividing N_q. Nor are they rank-one local Kolyvagin primes. Indeed for any good q with q=1 mod p and p|N_q, Frobenius on E34[p] has characteristic polynomial (X-1)^2. The image over Q lies in a CM Cartan normalizer of order prime to p (p odd); the only such element is the identity. Therefore E34(F_q)[p] has dimension two and p^2|N_q. In particular the cyclic local quotient condition T/(Fr_q-1)T cyclic in Mazur–Rubin's theorem, as stated by Kim Theorem 2.1, cannot hold at these primes. Kim's P_k definition itself does not demand a one-dimensional mod-p eigenspace; distinguish that definition from the cyclic local condition needed for the rank-one construction. Kim Theorem 1.8 also explicitly assumes a surjective residual GL_2 representation, which fails for E34. We do not claim that Kim's index set is empty for CM or that the scalar numbers cannot be defined there. The theorem controlling Sha cannot simply be transferred to them.

## 4. Corrected conditional non-CM reduction and its exact missing input

Use Section 2 with k=3 and two independent lines. Write I=p^2 I0 with I0 a p-unit (here I0 denotes the unit part of the joint index, not the unrelated index notation in HEAT-048). For these q1,q2 the natural Kurihara ideal I_n from Kim Section 1.2.2 is p Z_p since v_p(N_i)=1. Thus the usual number delta_n is defined modulo p. Because q_i-1 is divisible by p^3, one can also form the raw modular-symbol mixed sum delta_hat modulo p^3 using the same two primitive-root logs modulo p^3 and a p-integral symbol normalization. Its reduction is the usual delta_n. This is an extra lift of a raw sum, not a theorem that Kurihara's arithmetic invariant has native precision p^3.

The original conjectural comparison only modulo p is insufficient. A sufficient corrected input is a comparison at precision p^3,

    I * delta_hat = -c_E*j*R_hat (mod p^3),

with c_E a p-unit, R_hat a well-defined mixed regulator at that precision, and v_p(R_hat)=2 (the condition means R_hat/p^2 is nonzero modulo p). The comparison itself would force p^2|R_hat. Dividing by p^2 now legitimately gives

    delta_n = -c_E*j*(R_hat/p^2)/I0 mod p != 0.

Then Kim Theorem 1.8 gives Sha(E/Q)[p^infinity]=0 at a rank-two non-CM curve satisfying its stated hypotheses: ord(delta-system)<=2, while the Selmer corank is >=2 by the known Mordell–Weil rank, hence both equal two. A unit delta_n forces both partial^(2) and partial^(infinity) to be zero, so the finite quotient of the primary Selmer group is zero by Theorem 1.8(3). The Kummer exact sequence, with rank equal to corank, first gives finiteness of Sha[p^infinity], then its vanishing. No Sha-finiteness assumption is needed to deduce it from this witness.

This is conditional on TWO substantive new things: the higher-precision comparison, and the normalized-regulator nonvanishing for some of the admissible pairs. Neither follows from independent reduction lines alone. If native Kurihara precision is raised instead by requiring q_i in P_s, then v_p(N_i)>=s, so if j is a unit v_p(I)>=2s; the ordinary congruence modulo p^s is still too weak. Merely moving to higher P_s cannot repair the invalid division. A proof must normalize before reduction or prove the raw comparison at sufficient extra precision. This is a concrete correction to the candidate, not an unconditional uniform Sha bound.

## 5. Sources, status, and handoff

Actual sources retrieved 2026-12-09:
- Chan-Ho Kim, arXiv:2203.12159v6, HTML https://arxiv.org/html/2203.12159v6 : inspected Section 1.2.2 (P_k,I_n), Theorem 1.8 (1)–(3), and Section 2.2.3 Theorem 2.1 (cyclic Frobenius quotient), not just an abstract. These are the exact constraints used.
- J. Mayle and T. Wang, On the effective version of Serre's open image theorem, https://doi.org/10.1112/blms.13002 , actual publisher abstract and introduction; González-Jiménez and Lozano-Robledo, On the minimal degree of definition of p-primary torsion subgroups of elliptic curves, indexed Theorem 2.4 (p-adic version). Use only fixed-curve eventual surjectivity, not any conditional effective bound.
- D. Lombardo and S. Tronto, Explicit Kummer Theory for Elliptic Curves, https://arxiv.org/abs/1909.05376 , abstract on uniform Kummer bounds. Our elementary full-translation proofs are included above and do not rely on an unverified numerical affine image.
- Guo–Ye–Yin, Central values of L-functions of congruent number elliptic curves, https://arxiv.org/abs/2505.13133 , abstract retrieved; the exact primary-generator CM character and ideal action are inherited classical CM inputs in HEAT-031/037, not independently re-proved in this audit.
No external PDF was opened as a document. The general Galois/Kummer/Chebotarev machinery and elementary index identity are established mathematics. The specialized correction, precision accounting, and exact CM density refinement are project deductions; priority pending, no claim of worldwide originality or independent specialist audit.

No numerical census or model tests were run. The new note and a warning in the original HEAT-048 README prevent the invalid conditional implication from being reused. No new unconditional primary Sha component or bound on its prime support. The bad-17 process was not restarted, and no completion log is available. The next substantive target remains a normalized mixed-regulator reciprocity theorem (for the non-CM alternative), or a genuine CM rank-two tame reciprocity theorem for E34. Do not equate auxiliary prime availability with a Sha bound.
