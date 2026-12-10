# BSD-STRING-43 — global class comparison, primitive strict difference, and integral index

Base dc1b26b3eac1576470b971cb0cb1a6bf4290567f. This stage returns to global reciprocity, combining two different existing p-adic class formulas. It derives a new integral comparison of their explicitly rescaled directions; it does not prove a complex rank-two reciprocity formula or a uniform theorem beyond the certified primes.

## 1. Sources and scope

Miquel Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1: actual HTML Theorems 4.2–4.3, equations (4.3)–(4.5), Corollary 4.4 and Hypotheses 5.1 were inspected this turn. Theorem 4.2(ii) gives the coordinates of the rank-two CM Rubin elliptic-unit class x* via q_p times the adjugate of H+i^(-1)J applied to ell; we identify the projected CM lattice with the rational point lattice by its indicated basis. Retain all its hypotheses, in particular finite primary Sha over Q(i), det H !=0 and Delta=det H-j² !=0. The source distinguishes this class from Castella's generalized Kato class and explicitly leaves the real comparison conjectural. We do not use the auxiliary-field theorem 5.9, which assumes complex rank two.

D. Burns, M. Kurihara and T. Sano, On derivatives of Kato's Euler system for elliptic curves, J. Math. Soc. Japan 76 (2024), 855–919, DOI 10.2969/jmsj/90699069: publisher abstract and indexed text of Theorem 6.2(i) retrieved (https://www.jstage.jst.go.jp/article/jmath/76/3/76_855/_article/-char/en and HTML transcription https://www.academia.edu/126972028/On_derivatives_of_Katos_Euler_system_for_elliptic_curves). Under Hypothesis 2.2, the Iwasawa–Darmon derivative k satisfies H_BKS k=b C_S ell, b=(1-alpha^(-1))^(-1)(1-beta^(-1)), beta=p/alpha, where C_S is the second coefficient of the imprimitive p-adic L-function in the chosen augmentation coordinate. This is a different construction from Castella's generalized Kato fine class. We use the cyclotomic formula, not the finite-level large-image theorem 1.3, which is not applicable to CM. Compare prior theory-rank-two-kato-transversality.md. The requisite finite primary Sha and positive rank are inherited in our 146-prime ordinary fixture; residual irreducibility follows from distinct CM characters at split p interchanged by conjugation (ordinary inertia has a nontrivial cyclotomic character on one and trivial on the other), hence the torsion-free H^1 criterion in BKS Remark 2.3. We retain the source normalization of the zeta element and imprimitive factors. No full independent proof audit of either source is claimed. In this application the q_p unit and primitivity of the rational logarithm vector, and all mixed determinants/alternating entries, are inherited from STRING-27–30, not newly proved for all primes.

## 2. Exact linear combination of rescaled global classes

Use the notation of STRING-29/30, with H the unnormalized cyclotomic height matrix, J alternating with J12=j, ell the column of elliptic logs, A=H/p, B=J/p and L=ell/p. Write b0=j/p, and let i denote the chosen root of -1 in Q_p. Let the common rational basis P,Q be the inherited integral Mordell–Weil basis. Put
    w=(L2,-L1)^t, v=adj(A)L, u=adj(A+i^(-1)B)L,
    z=w^t A w.
Because adj is linear in dimension two, adj(B)=-B and B L=b0 w. Therefore
    u=v-i^(-1)b0 w,
    L^t v=L^t u=z,
    det(v,w)=-z,
    det(v,u)=i^(-1)b0 z.
Also A v=det(A)L. These are exact over Q_p, including when A has nonunit determinant. In particular if b0 is a unit and L is primitive then v-u generates the primitive strict kernel of L over Z_p; this conclusion does not depend on v_p(z).

The global interpretation requires careful rescaling. Theorem 4.2 gives x*=C_R q_p p² u with C_R=iota(f0 omega_E)(1-alpha/p)/(2p). Thus its rescaling by (C_R p²)^(-1) is q_p u. For the BKS vector write H_BKS=rho H in a common height coordinate and C_S=epsilon c2_can in the same fixed augmentation coordinate; rho and epsilon are the nonzero scalar conversion factors (logarithmic coordinate/sign and omitted Euler factors, respectively). In the source convention q_p=c2_can/((1-alpha^(-1))² Reg_gamma), Reg_gamma=det(H)/log_p(1+p)². Consequently
    k = [b epsilon (1-alpha^(-1))² p²/(rho log_p(1+p)²)] q_p v.
The bracket is a nonzero factor independent of the unknown quotient q_p. Here the identification of H_BKS with the cyclotomic height up to the indicated scalar is the standard height convention comparison, retained as an explicit premise for comparing the actual classes; we do not claim a new audit of all factors or that this factor is a unit in the raw integral Euler-system normalization. Both global formulas are in rational cohomology. The normalized vectors q_p v and q_p u are consequently rescaled global classes under these identifications. Their difference is exactly q_p i^(-1)b0 w. This eliminates the mixed height in the direction of the difference but does NOT eliminate the common scalar q_p. Castella's nonzero generalized Kato class spans the same fine line under its own hypotheses, but its exact scalar or index is not evaluated here.

## 3. Integral comparison theorem and the exceptional prime

Suppose L is primitive, q_p and b0 units, both v,u primitive, and z !=0. Then the sublattice generated by q_p v and q_p u has elementary divisors 1,p^v_p(z). Proof: the determinant formula gives its index, and a primitive vector ensures the first Smith divisor is one. Furthermore the sublattice contains a generator of the full integral strict line, since the difference is a unit times w. Its image under L is z Z_p, since both generators have the same log z times a unit. Thus the index equals precisely the index of its local logarithm image in the full normalized local log lattice; there is no missing strict direction. This is an integral refinement of the known rational transversality criterion, not a proof of an independent upper bound for Sha. It depends on the inherited unit q_p and on the normalization just specified.

Use exact STRING-27/30 height and log residues modulo p³ and STRING-28 comparison residues. For all 146 good split ordinary primes through 2000, b0 is a unit, L,v,u are primitive, and z is a unit at 145 primes, with valuation one at 997. At 997 the normalized directions (with the common unknown unit q_p omitted) are
    v=(229042145,34321223) mod 997³,
    u=(138576489,791932587) mod 997³,
    w=(513471825,449079549) mod 997³,
    det(v,u)=169432174 mod 997³,
    det(v,u)/997=452 mod 997.
The normalized pair spans a sublattice of index exactly 997, and its difference is primitive in the strict line. Its normalized localization misses exactly one p-adic digit. At 61, despite the nonunit cyclotomic determinant, both directions are primitive and their determinant is 45 mod 61, so their normalized lattice is the whole lattice. All other primes except 997 likewise have index one. These are exact deductions from previously certified arithmetic inputs and the stated formulas, not independent computations of elliptic units, Kato elements, or their original integral normalizations.

## 4. Why this is not the missing reciprocity law

Both existing class formulas involve the SAME q_p. Eliminating it by taking a ratio, or extracting a primitive vector in the strict direction, can establish exact directions and indices under the unit hypothesis, but cannot compare q_p to the complex quotient. For any common nonzero scalar multiplying both vectors, all their projective identities and their proportionality relation to the strict line are unchanged; common unit multiplication preserves all the lattice conclusions. An actual independent archimedean formula for one of the classes, or a rank-sensitive comparison of canonical determinant elements, is still needed. This is exactly the missing input in the cited Corollary 4.4 and in the higher-rank conjecture of BKS. No new Sha-primary closure, no uniform p-adic nonvanishing estimate, no proof of BSD.

## 5. Reproduction and handoff

Run node bsd/string-global-class-lattice-check.mjs. Exact JS execution reads the three inherited JSON files, lifts i by Hensel, checks both log contractions, difference, determinant, height-duality identity, primitivity and Smith-index valuation for all 146 primes. It computes the normalized directions without q_p (which is an inherited unit), not the coordinates of actual Euler-system classes. All 146 checks passed, 145 index-one pairs and one index-997 pair. No independent new height/analytic coefficient computation, full repository suite, external CAS or expert review. No PDF was opened as a document. The class formulas and elementary adjugate identities are prior art; the integral comparison of their rescaled directions and the concrete audit have unverified priority. Next: seek independent integral information on the scalar of the actual fine class relative to this difference, or an archimedean reciprocity identity. Do not treat another agreement of unit valuations as a proof of BSD.
