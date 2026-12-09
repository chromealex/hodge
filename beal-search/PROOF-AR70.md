# PROOF-AR70 — Two-sided singular descent and a universal odd-localization defect

## 1. Scope and result

Let p,r,q be distinct odd primes and A,B,C>1 pairwise coprime positive integers satisfying A^p+B^q=C^r. Assume q|B, p,r do not divide B, C is not a pth power, and A is not an rth power. In particular q does not divide AC. Unlike AR49/54, we do not require q>max(p,r), and we do not choose radical cores in advance. Put X=C^(1/p), Y=A^(1/r), E_p=Q(X), E_r=Q(Y), K=Q(X,Y). The two elements alpha_p=X^r-A, alpha_r=C-Y^p have norm B^q in their respective pure fields.

For either side s=p or r define h_s=(s-1)/2, c_s=dim_Fq Cl(E_s)[q], and rho_s the rank of the odd local logarithm on the global unit quotient (defined below). We prove that the two actual factor classes lie in independent global subspaces of K*/K*^q, each of dimension h_s-rho_s+c_s or smaller. If the class on one side is nonzero, then h_s-rho_s+c_s>=1. We also give a nonpower test depending ONLY on s,q, not the bases: the class is nonzero whenever s>q, or when q=11 and s=5,7. In particular at q=11 it is nonzero for every prime s>=5 distinct from 11. For the cubic side q=11, AR64 supplies nonpower if 7 is inert in E_3, conditional on AR63. Hence in that case, for any other prime exponent r>=5 distinct from11, a hypothetical solution with 11|B forces two independent defects:
 c_3+1-rho_3>=1 and c_r+(r-1)/2-rho_r>=1.
The second inequality does not depend on AR63. These are necessary conditions, not universal contradictions. No full signature excluded, no assertion that the defects cannot occur.

## 2. Global virtual units without a splitting-degree restriction

A pure field E_s has degree s: for a positive integer D not an sth power, choose a rational prime dividing D with valuation not divisible by s; the root has valuation denominator s, so the extension degree is at least s. Its signature is (1,(s-1)/2). Use the unified signed notation alpha=H X_s^k-J, X_s^s=D, where k is the other radical exponent, H=1,J=A for the p-side; on the r-side we use -alpha_r=Y^p-C (a sign is a qth power because q odd). The norm of alpha is +/-B^q. For either side the two terms are coprime at any prime over a rational prime dividing B.

Here is a direct proof that every valuation of alpha is divisible by q. If l divides B, l does not divide D or s by the hypotheses. The polynomial T^s-D has discriminant a unit at l, so its reduction is squarefree and describes the primes of the maximal order (the polynomial order index is prime to l). If a prime divides alpha, its residue root x satisfies x^s=D and x^k=J mod l. Since gcd(s,k)=1 and the quantities are nonzero, Bezout gives x as a rational residue, uniquely determined. Thus there is at most one such prime over l and it has residue degree one and ramification index one. There is at least one since the norm is divisible by l. Consequently its valuation on alpha equals v_l(N alpha)=q*v_l(B). All other valuations are zero. This argument also applies at l=q and does not divide by the degree of the normal closure, which may have q as a factor when s>q.

Write V_s for the group of q-virtual units modulo qth powers. The classical exact sequence
 0 -> U_s=O_Es*/O_Es*^q -> V_s -> Cl(E_s)[q] -> 0
gives dim V_s=h_s+c_s, by Dirichlet and the fact the field is real at its chosen embedding and has no q-torsion in roots of unity. The rational norm of every virtual unit is a qth power: every rational prime valuation is divisible by q and q is odd.

## 3. Coherent local roots when q divides B

Both A,C are units at q and C^r=A^p mod q² (indeed mod q^q). Choose integers a,b with ar+bp=1. The q-adic unit R0=A^a C^b satisfies R0^p=C and R0^r=A modulo q², by substituting the equation congruence. Since q!=p, Hensel lifts R0 to R in Z_q* with R^p=C exactly and R=R0 mod q². Similarly choose S^r=A and S^p=C mod q², using the symmetric Bezout construction. Thus in either pure field the local algebra is isomorphic to
 E_s tensor Q_q = Q_q[T]/(T^s-1),
 via X_s=R_s*T, with R_s the corresponding rational q-adic root and R_s^k=J mod q². Its integral order is the full unramified algebra Z_q[T]/(T^s-1), since D,s are q-units. The rational identity-root component T=1 is a single Q_q factor. On all other components the residue root T is a nontrivial sth root of unity.

Let iota be the local involution T -> T^(-1), and phi be arithmetic Frobenius T->T^q. They commute, whether the polynomial splits completely or into several unramified factors. We use iota only locally; it is NOT assumed to be a global field automorphism.

For a local virtual unit a (valuations divisible by q in every unramified factor), remove q^(q*m) separately in each factor to get a tuple u of units. For f=ord_s(q), M=q^f-1, set
 L(a)=(u^M-1)/q mod q in R_s=F_q[T]/(T^s-1).
The exponent M kills residue units and is prime to q, so this is a well-defined additive map on multiplicative classes. The kernel consists precisely of local qth powers: Teichmueller units have order prime to q, and on 1+qv the logarithm is Mv=-v mod q, with qth powers of principal units equal to 1+q² O. The same holds for products of completions. Norm becomes residue trace because the normalizing uniformizer is rational q and the multiplicative norm is a product over embeddings. In particular L(V_s) lies in the trace-zero space, since the rational norm is a qth power. The trace on R_s is s times the constant coefficient in the basis 1,T,...,T^(s-1) (sum over the s geometric roots). Define the odd projection pi_-=(1-iota)/2. The odd space has dimension h_s; the even trace-zero space also has dimension h_s, with bases T^i-T^(s-i) and T^i+T^(s-i) respectively for 1<=i<=h_s.

## 4. The involution kills the odd component of the actual factors

Work in either field and ignore the harmless sign on the r-side. At all nonidentity components the factor alpha is a unit and is congruent mod q² to R_s^k*(T^k-1). The identity component can have valuation q*v_q(B), as proved in section2. It is fixed by iota, so any normalization there is also fixed. On the nonidentity components the ratio of the inverted factor to the factor is congruent modulo q² to
 (T^(-k)-1)/(T^k-1)=-T^(-k).
This is a root of unity of order dividing 2s, prime to q. Its L is zero. Therefore iota L(alpha)=L(alpha) in the entire residue algebra, including the identity component. Equivalently pi_- L(alpha)=0. This proves the claimed constraint simultaneously for both sides.

Define rho_s=rank(pi_- L restricted to U_s). Since dim U_s=h_s and the target has dimension h_s, 0<=rho_s<=h_s. Put W_s=ker(pi_- L:V_s->odd). Then
 dim W_s <= dim V_s-rho_s = h_s+c_s-rho_s.
In particular if c_s=0 and rho_s=h_s, then W_s=0 and the actual alpha must be a global qth power. Equivalently any nonpower alpha forces either a nonzero q-class group or an odd-localization rank defect. This does not require the full localization map to have a kernel: a unit may have nonzero even logarithm and zero odd logarithm. A proof of injectivity of the full map does not prove full odd rank.

## 5. A base-independent nonpower criterion from the finite logarithm

The Frobenius defect D_q(u)=((u^q/phi(u))-1)/q mod q on unit components is phi(L(u)): write u=omega(1+qv) with omega Teichmueller, then L=-v and D_q=-phi(v). This applies to the actual normalized unit off T=1; no unit logarithm is applied directly to the vanishing factor. Let
 H_q(T)=sum_(i=1)^(q-1) T^i/i in F_q[T].
The binomial expansion gives on the nonidentity components
 D_q(T^k-1)=H_q(T^k)/(T^(kq)-1).
Indeed the coefficient of T^i in ((T-1)^q-(T^q-1))/q is (-1)^(q-i)*binom(q,i)/q=1/i mod q. The denominator is invertible on these components. The contribution of R_s^k to D_q(alpha) is a single rational scalar, the same in all components. Hence if alpha were a global qth power, the displayed rational function would have to be constant on every nonidentity sth root over an algebraic closure of F_q. Since k permutes these roots, this is equivalent to existence of a scalar d in F_q such that
 Phi_s(T) divides H_q(T)-d*(T^q-1).
(If the common value existed in an algebraic closure it would be in F_q by Frobenius invariance.) Thus failure of this divisibility for every d forces the actual alpha to be nonpower, even locally, irrespective of A,C and of the choice of coherent rational root.

If s>q then s-1>q (both primes odd), while the polynomial on the right has degree at most q and nonzero T coefficient 1. It cannot be divisible by Phi_s of degree s-1. Thus the obstruction holds for every s>q.

For q=11 the remaining primes s>=5 below q are s=5,7. Reduce H_11 modulo T^s-1:
 s=5: coefficient vector (8,3,3,0,8);
 s=7: coefficient vector (8,8,0,3,3,9,2).
After reducing T^11-1 the support is {0,1} for s=5 or {0,4} for s=7. A degree <s polynomial divisible by Phi_s must have all coefficients equal, as Phi_s=1+T+...+T^(s-1). In each listed vector two indices outside that support already differ (indices2,3 for s=5; indices1,2 for s=7). Hence no d exists. Together with the degree argument this proves local nonpower for every prime s>=5 distinct from11 at q=11. For s=3 the same degree argument does not apply; indeed at q=11 the cyclotomic part is zero. We do not infer nonpower there from this criterion.

## 6. The two global obstructions are independent

Since E_p and E_r have distinct prime degrees, [K:Q]=pr: the degree of K is divisible by both primes and at most their product. In particular the fields are linearly disjoint. Inclusion sends each V_s into V(K), and is injective by the norm of an included element, since the extension degree is the other prime, invertible mod q. The images are independent: for classes x in V_p,y in V_r with j_p(x)+j_r(y)=0, apply N_(K/E_p). The first term is r*x. The second is j of the rational norm N_(E_r/Q)(y), by the norm base-change identity for linearly disjoint fields. That rational norm is trivial modulo qth powers. Hence x=0, and likewise y=0. This also applies to the subspaces W_p,W_r. Thus if both actual classes are nonzero, their images in V(K) span two independent lines. There is no identification of these lines or equality of the two unit classes. This is the precise limitation of trying to equate two independent descents merely by taking norms. It is compatible with the mixed projector in AR54, which contains additional information not detected by either marginal.

For p=3,q=11 with 7 inert in E_3, AR64 (conditional on AR63) excludes alpha_p being a global eleventh power: if alpha_p=beta^11, multiply by X^(11m) with m=1 or2 chosen so the two exponents 11m and r+11m are distinct and nonzero modulo3. Then (X^m beta)^11 is a sum of two nonzero radical monomials, impossible by AR64. This is valid for arbitrary cubic cores satisfying inertness, without requiring the degree15 BNF or the specific AR65 cores. On the r-side section5 gives local nonpower for every prime r>=5 distinct from11, without AR63. Under the full hypotheses of section1, both inequalities
 c_3+1-rho_3>=1,
 c_r+(r-1)/2-rho_r>=1
hold simultaneously. A single certified field with c_s=0 and full odd rank contradicts the hypothetical solution. If both fields have no 11-torsion then both unit odd-rank defects are forced. We have not proved that either field must be good in this sense for arbitrary bases.

For general p,r,q, section5 supplies a nonpower obstruction on any side s>q or any additional pairs found by the exact divisibility test. One can also independently use the size-based AR47 nonpower criterion on either side when its own hypotheses hold. In particular no assumption about the ordering of p,r,q is needed for sections2–5.

## 7. Boundaries, provenance and next step

The new universal theorem covers the singular branch q|B with p,r not dividing B and the nonpower radicands. It does NOT cover q not dividing B, repeated exponents, even exponents, or the exceptional tame primes p,r dividing B. Even within its scope the arithmetic alternatives (class torsion or rank defects) are not excluded uniformly. There is no proof of Beal and no new full fixed-core family exclusion. AR69's actual Hecke certificate was not supplied, so its status stays conditional on the still missing computation; do not promote the user's hypothetical premise to a verified result.

Classical background: q-Selmer exact sequence (SageMath reference manual, https://doc.sagemath.org/html/en/reference/number_fields/sage/rings/number_field/selmer_group.html, checked); local logarithms and finite logarithm as in AR52/53; norm and Dirichlet. AR52/53 use the finite-log polynomial in mixed-factor projections; the new application here is the two marginal odd-localization kernels and the base-independent singular nonpower criterion, not a claim to have invented finite logarithms. Limited prior-art search only, PRIORITY UNRESOLVED. No full mathematical referee report. Exact JS checks of the local ring identities, polynomial defect and rank dimensions are synthetic algebraic checks, not computation of arbitrary number-field class groups or unit ranks. No independent Node or GP run. Next: use the nonzero local cyclotomic class to constrain the odd-kernel class at the SAME primes over AC via global reciprocity, or establish uniform arithmetic restrictions on the two fields; mere dimension and independence do not close the gap.
