# PROOF-AR79 — Two-cluster inertia and exact sector conductors at q

## Scope and result

Retain AR71 and AR74–78, with distinct odd primes p,r,q, coprime nonpower cores prime to q, K=Q(X,Y), L=K(P,Q), P=zeta_p, Q=zeta_r, and E=L(mu_q). F is the fixed field of the two independent cyclotomic inversions fixing K, with degree pr(p-1)(r-1)/4. M is their product's fixed field. Use the constants U,V,h,d,b and cross ratio R of AR74–78. In the singular local branch assume positive coprime A,C and Delta=C^r-A^p positive, q|Delta and Delta a qth power in Q_q. We need not assume a global qth power or an actual compatible virtual unit.

The discriminant curve is C_kappa: Y²=d*(kappa²*u^(2q)+b*kappa*u^q+1) over L (indeed M), with kappa=R/h for actual scale ratios. Define
 s1=(U-2)/((V-2)*h), s2=(U+2)/((V+2)*h).
These are the two distinct roots of T²+b*T+1, and s1*s2=1. The curve has genus q-1. We compute its inertia and Artin conductor at q over E, and the full H^1 conductor over L. Unlike AR78's character-only computation, this accounts for the intrinsic inertia of the universal curve and for possible cancellation of the wild part by twisting. This stage gives an exact universal profile and an additional way to read the scalar lambda, but no new exclusion of a family or contradiction with a functional equation.

## 1. Local geometry of the two clusters

Fix a prime of L over q, with unramified completion U0/Q_q. The constants d,h,s1,s2,s1-s2 are units there: cyclotomic differences of distinct roots of unity of order dividing pr remain units at q; s1-s2 is a unit by b²-4=16*(U-V)²/((U²-4)*(V²-4)). By AR78 v_q(kappa) is divisible by q. Rescale u by a power of the rational uniformizer q so that kappa is a unit without changing the curve's local isomorphism class. This changes neither of the Kummer classes
 a1=s1/kappa, a2=s2/kappa.
They are distinct units with distinct residues. The discussion also applies to the universal curve kappa=1.

Put E0=U0(mu_q) and pi=zeta_q-1, with normalized v_E0(pi)=1. The two sets of branch roots are alpha_i*zeta_q^j, 0<=j<q, with alpha_i^q=a_i. Within each set every distance has valuation 1 in the base-field normalization; between the two sets every distance has valuation zero. Thus there are precisely two proper nonsingleton clusters, both odd of size q, each with q singleton children. Over an extension containing the roots and sqrt(pi), the stable reduction has two components of genus (q-1)/2 attached at one node (any intermediate genus-zero component is contracted). Its dual graph is a tree and the Jacobian has potentially good reduction. This follows from the semistable cluster-model theorem, applied after adjoining the roots and a ramified quadratic extension: the cluster depths are integral and the cluster valuations are even in the extension normalization. See Dokchitser–Dokchitser–Maistret–Morgan, Arithmetic of hyperelliptic curves over local fields, Math. Ann. 385 (2023), DOI 10.1007/s00208-021-02319-y; Best et al., A user's guide to the local arithmetic of hyperelliptic curves, BLMS (2022), DOI 10.1112/blms.12604, sections 5, 6, 8, 11.

For clarity the component equations and their equivariance can also be seen directly. Near cluster i put u=alpha_i*(1+pi*Z). Then divide Y by a square root of d*kappa²*a_i*(a_i-a_j)*pi^q, where j is the other cluster. This unit coefficient times pi^q has a square root after an unramified extension and adjoining sqrt(pi). The reduced equation is
 y²=Z^q-Z.
Indeed ((1+pi*Z)^q-1)/pi^q reduces to Z^q-Z: the intermediate binomial terms vanish, and q/pi^(q-1)=-1 mod pi by Phi_q(1+pi)=0. The other factor is a unit. The odd-degree reduction attaches at its unique point at infinity. Each of the two smooth projective component equations has genus (q-1)/2, accounting for the full genus. The compact-type stable reduction identifies the l-adic H^1 (l!=q) with the direct sum of the two component H^1 spaces, equivariantly under inertia and the rotation rho:u->zeta_q*u. This is the abelian part of the semistable reduction theorem (the toric part is zero); no unproved assertion about smooth reduction of the entire curve over E0 is required.

## 2. Inertia on each rank-two sector

Let chi_i:I_E0->mu_q be the Kummer character of alpha_i^q=a_i, defined by the quotient g(alpha_i)/alpha_i. Let eta be the quadratic tame character of sqrt(pi). On a cluster chart an inertia element g fixes pi, zeta_q and the normalization units in E0, and changes alpha_i by zeta_q^m, giving translation Z->Z+m or Z->Z-m depending on the action convention. The square-root normalization contributes eta(g); since the remaining square-root factor is a unit of E0, its square root is unramified, so it gives no inertia character. The rotation rho acts on both components by translation Z->Z+1, with no sign on y. With a consistent pullback convention the inertia translation is a power of this same rotation on each component (the common sign convention does not affect conductor).

For the curve y²=Z^q-Z over the algebraic closure of the residue field, the order-q translation group has quotient of genus zero: the invariant function field is the rational field in y, since Z satisfies Z^q-Z=y² and the translation group has order q. Thus its H^1 has zero invariant dimension (quotient/cohomology invariance for l!=q). Moreover the automorphisms Z->b Z, y->sqrt(b)y for b in F_q* permute the nontrivial translation characters transitively. As H^1 has dimension q-1, each nontrivial character occurs exactly once. Hence every nontrivial rho-labelled sector in the original H^1 is the direct sum of one line from each cluster. Its inertia characters are
 eta*chi_1^(±j) and eta*chi_2^(±j), 1<=j<q,
 with a consistent common convention for signs. In particular this agrees with the unlabelled inertia formula of Best et al., Theorem 11.1: each odd cluster has depth1, tilde-lambda=q/2 and fixed inertia stabilizer, so contributes the nontrivial quadratic tame character times the permutation representation of its children minus the trivial character. It has no inertia invariants even if the Kummer class is trivial.

By AR78 section4 a nonzero normalized unit class from U0 has Kummer conductor2 over E0; a trivial class has conductor0. Multiplication by the quadratic tame character gives conductor2 in the nonzero case (same positive break), and conductor1 in the zero case. Since j is nonzero modulo the prime q, its power is nontrivial exactly when the original class is. Put m=# of the two local classes a1,a2 which are nonzero. We have the exact formulas
 a_E0(V_j)=2+m, Swan_E0(V_j)=m, dim V_j^I=0,
 a_E0(H^1)=(q-1)*(2+m), Swan_E0(H^1)=(q-1)*m.
This is valid at every prime in scope, not merely a bound on the twist character.

The full H^1 over U0 has no inertia invariants either, since the subgroup inertia over E0 already has none. Under a tame base change of ramification degree q-1 the Swan conductor multiplies by q-1 (upper numbering), so
 a_U0(H^1)=2*(q-1)+m, Swan_U0(H^1)=m.
Here the labelled sectors need not be separately defined over U0, so we give only the full conductor there. The local Euler factor is 1 at q for the whole curve over U0 or E0, and for each sector over E0. This does not determine the local epsilon factors or global root numbers. This also follows for the full Swan conductor from the root-orbit discriminant formula in Best et al., Theorem 12.3, using AR78's discriminants q or q-2 for the two root algebras.

## 3. Exact calculation of m by universal logarithms

Use N=pr and the folded AR71/72 profile v0(t)+lambda*v1(t) in F_q[t]/(t^N-1), where v1=1-sum t^i, and v0 is computed by the recurrence of AR72. At any primitive Nth root t, use P=t^r,Q=t^p and the coherent q-adic roots as reference for translations. Write l(z)=v0(z) for nonidentity roots, so l(z)=L_q(1-z). The two branch radicand logs are
 A_-=2*(l(t^(r-p))-l(t^(r+p))),
 A_+=2*(l(t^(2*(r-p)))-l(t^(2*(r+p))))-A_-.
In fact U-2=(P/Q-1)^2/(P/Q), and V-2=(PQ-1)^2/(PQ); the root-of-unity factor disappears in L_q. For U+2 and V+2 use the analogous square with plus signs and l(1+z)=l(1-z²)-l(1-z), where the notation means the logarithm of the respective unit. No root used here is 1 or -1. Thus A_- and A_+ are exactly L_q((U-2)/(V-2)) and L_q((U+2)/(V+2)). The sum is 2*L_q(h). For the universal curve kappa=1 the two logs are (A_--L_q(h)) and (A_+-L_q(h)), which are opposite.

For each translated pair i,j the log L_q(R), denoted Rlog, is the signed sum of the four AR71 factor profiles evaluated at t^(p*(j+eps_r)-r*(i+eps_p)); the numerator signs are (+,+),(-,-) and the denominator signs (+,-),(-,+). Because a_i=s_i/(R/h), the logs of the two actual root radicands are exactly A_--Rlog and A_+-Rlog. This avoids inferring the conductor of the tensor product from that of the twisting character alone.

Let G1=gcd(Phi_N,A_--Rlog), G2=gcd(Phi_N,A_+-Rlog) over F_q. For this translation the counts of primitive roots with m=0,1,2 are
 deg gcd(G1,G2),
 deg G1 + deg G2 - 2*deg gcd(G1,G2),
 deg Phi_N - deg G1 - deg G2 + deg gcd(G1,G2).
Sum over translations and divide each count by four to obtain weights W0,W1,W2. Indeed the subgroup fixing F has order four; the single inversions exchange the branch ratios and invert them, preserving the number of nonzero logs. Since F is unramified at q, the weights count its embeddings equivalently weighted by residue degrees of its primes at q. They sum to [F:Q]. No actual global field or class group computation is required.

## 4. Signature (3,5,11): a new scalar-sensitive invariant

For p=3,r=5,q=11, [F:Q]=30. Exact polynomial gcd computations give
 lambda in {0,1,2,3,4,5,6,8,9,10}: (W0,W1,W2)=(0,4,26),
 lambda=7: (W0,W1,W2)=(0,8,22).
For the untwisted model both branch radicands are nonpowers at every q-place, since gcd(Phi_15,A_--L_q(h))=1. Thus its sector conductor over E0 is4 everywhere; the actual scale twists cancel wild inertia on precisely one cluster at the W1 places, and never on both. This explains why the nonzero twist character in AR78 does not imply a single uniform full conductor. The arithmetic calculation was independently reproduced in Python/SymPy using polynomial remainders and gcd, as well as the JS verifier.

Since [L:F]=4 and L/F is unramified at q, the rational norm exponent at q of the full conductor ideal over L is
 4*(2*(q-1)*[F:Q]+W1+2*W2).
For the main signature this equals2624 for lambda!=7 and2608 for lambda=7. For E=L(mu_q), the extension E/L is totally ramified of degree q-1 at every q-place (L unramified at q), so residue degrees do not increase. The rational norm exponent of the conductor ideal of each labelled rank-two sector over E is therefore
 4*(2*W0+3*W1+4*W2)
 =464 for lambda!=7 and448 for lambda=7.
The full H^1 conductor exponent over E is q-1 times this sector value, 4640 or4480. All these exponents concern the q-primary part only, not the global conductor. They are symbolic consequences of the local theorem and exact finite-field calculations, not a CAS computation of Jacobians or their global conductors.

In particular the value of lambda=7 can be distinguished from the others by the q-primary sector conductor. This does not give an independent exclusion: any actual compatible class would have to satisfy this conductor, but the existence of an abelian variety with such local conductor is not impossible by this calculation. No global root number constraint follows solely from the exponent.

Other checked signatures (3,5,7),(3,5,13),(3,7,11),(3,13,11),(3,17,11),(3,23,11),(5,7,3) also have W0=0 for all their scalars; their W1 weights are respectively 2,6,3,6,8,11,6, independent of scalar in those fixtures. No assertion is made for all primes. In particular cancellation and ramification results need separate verification when q>=pr.

## 5. Status and provenance

The new work uses cluster geometry at the exponent prime, resolving AR78's missing base-sector inertia in this branch. Standard sources: Best et al. (2022), https://doi.org/10.1112/blms.12604 (HTML sections 5,8,11,12 checked, particularly Theorems 11.1 and 12.3 and the definition of tilde-lambda); Dokchitser et al. (2023), https://doi.org/10.1007/s00208-021-02319-y (article abstract checked); tame base change and local conductors as in Serre, Local Fields. Classical stable reduction, Kummer theory and conductor formulas are not claimed original. The specific application to the two-cluster AR74 discriminant family, universal branch-log gcd counts and scalar-sensitive conductor result are PRIORITY UNRESOLVED; limited literature audit, no independent mathematical referee. No assumption of the physical truth of string theory, no functional equation or global L-function computed, no global automorphy established. No actual compatible AR72 class or AR69 certificate, no complete family exclusion and no Beal proof.

verifyAR79.mjs checks the exact polynomial profiles, branch-class relations and gcd weights over F_q, conductor-sum identities and the elementary combinatorics of the cluster reduction. It does not simulate or certify a semistable arithmetic model, l-adic inertia representation or actual global field. Independent Python/SymPy remainders and gcd agree on the listed signatures. Reproduce node beal-search/verifyAR79.mjs.
