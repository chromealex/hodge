# PROOF-AR102 — Explicit third-layer line and residue-branch incompatibility

## Scope and theorem
Continue AR85–101. Let F0=E(mu11), F1=F0(mu3), phi=1-sigma, and M_i=J(E) intersect phi^i J(F0). The global second invariant of D in M1 is the evaluation of phi^(-1)D in weight chi^9; its kernel is M2. For D in M2 the third invariant is the evaluation of phi^(-2)D in weight chi^8; its kernel is M3 (AR89). All conclusions retain the earlier mathematical dependencies, including the AR99 class certificate. This stage gives an explicit ambient third-layer line and a pairwise incompatibility between residue branches. No unconditional exclusion of individual rational-point disks, exact rank, or full point classification is asserted.

## 1. Explicit generator in weight eight

Write z=zeta11, t_c=z+z^(-1), and take the two integral elements A,B of AR98, both of absolute norm 89 and both vanishing at (89,X-21,t_c-55). The exact resultants are -89,-89. Their quotient v=A/B is a global unit. Define
 v8 = product_{a=1..10} g_a(v)^[a^(-8)]_11
where the exponent is represented by 1..10. Reindexing under g_b shows the class transforms by chi^8. The cyclic cubic automorphism s:X->zeta3 X commutes with G; tau fixes v8 and conjugates s to s^(-1). Therefore h8=s(v8)/s^(-1)(v8) is an exact norm-one global unit in the tau-minus chi^8 component of V(F1).

AR89 gives unit multiplicity one at this even weight, and AR90 plus AR97/98/99 imply the class-group contribution is zero. At p=98473 use X_i=(47697,69744,79505), zeta3=2993 and z=43855, as in AR101. Multiplication by zeta3 cycles the listed roots. Let log denote the order-eleven residue character normalized by log(zeta-character)=1, namely log(u)=log_z(u^((p-1)/11)). Exact finite-field evaluation of v8 gives (1,9,5); h8 gives (4,4,3), a nonzero vector. Thus h8 spans the entire one-dimensional ambient minus weight-eight virtual-unit component. Its localization is injective and its local image is exactly the line {(a,a,-2a):a in F11}. The actual global third Mordell-Weil image is contained in this line, not proved to equal it.

## 2. Absolute second invariant and third shifts

All three Jacobian reductions have order N=9214226505370399939558913 and cyclic phi-primary length three (AR101). Write m=N/11^3. For each embedding choose the AR101 reference point R with first evaluation l nonzero, and K=phi^2(m[R-infinity]). Then K generates the phi-kernel and for any local class D in phi J the second invariant is l*j when phi(mD)=jK. For D in phi^2 J the third invariant is l*j when mD=jK. Prime-to-11 components do not affect these tests. The normalization is valid because the phi-primary module is cyclic of length three; a preimage's first evaluation is independent of the choices of preimage.

For the known point P (parameter -2, U=1) and four AR101 sample triples, compute the absolute second invariant of [Q-infinity], not just of [Q-P]. In each of the three embeddings the values are respectively 9,8,2,6,5 at t=-2,638,1177,1774,3231. These are nonzero. The verifier independently checks the three exact Jacobi-sum norms, all fifteen absolute second invariants and all 165 sigma shifts (eleven per sample per embedding).

Fix one of these five t residues and a reference branch with residue U_i=u_i. Each of the 121 regular norm-one branches is of the form U_i=u_i*z^a_i, where a_1+a_2+a_3=0 mod11. Let S denote the common nonzero absolute second invariant for the reference branch. The first invariant of [Q-infinity] vanishes at this prime, so its phi-primary part lies in phi J. Since phi^3 annihilates the local primary group,
 (sigma^a-1)[Q-infinity] = -a phi[Q-infinity]
on that primary group. Thus branch changes leave the second invariant unchanged and the third invariant of the difference has simultaneous vector -S*(a_1,a_2,a_3). This holds for any two branches over the same t residue using their exponent difference, since changing the reference branch leaves S unchanged.

## 3. Global incompatibility, and what is not excluded

For any two rational points of T mapping to Q and Q' on C with the same global second invariant of [Q-P], [Q'-P], their difference is in M2. Reduction at the three primes commutes with phi and with evaluation. Consequently its third invariant must localize to the line from section 1. For two branches over the same t residue this requires
 a'_1-a_1 = a'_2-a_2 mod11.
The 121 branches thus partition into eleven cosets of eleven branches labeled a_1-a_2; rational points in distinct cosets must have distinct global second invariants. This is a genuine pairwise exclusion of equal-global-invariant configurations, not an exclusion of a point in any individual coset.

At t=-2 mod p the reference branch is the known rational point P. Every branch there has local second invariant zero for [Q-P], since its residue first coordinate differs from P only by a sigma action. If the global second invariant of [Q-P] is zero, the branch must have a_1=a_2; exactly eleven branches satisfy this. The other 110 require a nonzero global second invariant in the kernel of simultaneous localization. The ambient global weight-nine minus space has dimension two by AR89/99. The abelian unit from AR90 has nonzero local logarithm 7 on the three embeddings at p, so the kernel has dimension at most one. A proof of injectivity on that ambient space, or merely on the actual Mordell-Weil second image, excludes the other 110 branches over -2. That proof is not available here. It would be incorrect to claim these disks are already excluded unconditionally. Similarly the four other fibers are partitioned, but not classified.

## 4. Replay and status

verifyAR102.py was actually executed in a Python/SymPy container; output PASS, three embeddings, five fibers, 165 Cantor shifts, each partition into eleven cosets. Exact norms and prime residue of the AR98 unit were independently replayed. A weighted-embedding LLL search for a suitable independent odd-weight unit was unsuccessful; no completeness or nonexistence conclusion follows. The level10800 CI job 148970715364 of run 48493728086 was still in progress at the last observation; its result remains unknown. Level1350 exclusion retains the previous conditional hypotheses. Classical tools (cyclotomic idempotents, S3 conjugate ratios, Cantor arithmetic and descent) credited; the explicit local line and branch incompatibility for this curve are PRIORITY UNRESOLVED. No full independent proof review or novelty audit, no new Beal family closure, no improvement claimed to the global 396 bound.

Next obtain an independent standard weight-nine virtual unit and evaluate it at 98473 to test injectivity; alternatively establish the actual second Mordell-Weil image. Then apply the third-layer line to concrete exclusions.
