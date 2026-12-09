# BSD heat — degree-p fields, mixed rank differences and Euler cancellation obstruction

Continuation of HEAT-010 at 5dfaa485850cc4c89704520051995fda4430444b. This stage replaces the signed double-row character contribution by mixed differences over explicit small-degree fields, and proves that exact Euler-product identities cannot cancel the distinct unordered double-row twists. Central-order coincidences remain possible. No BSD or RH proof.

## 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), two rational marked points P,Q with the full split affine Kummer image from HEAT-006/007 at a fixed good split auxiliary prime p>=5. Take N=1, M=K(E[p],p^(-1)P,p^(-1)Q), G=Gal(M/Q), H=Gal(M/K)=B x B, B=V semidirect F_p^*, V=F_p^2. The two rows of translations correspond to the two split CM eigenspaces; the two coordinates within each row correspond to P,Q. Use HEAT-010's irreducibles tau_L for projective lines L of V^*, of dimension p-1, and write tau_L tensor tau_J for the outer tensor product on H. Set T=K(E[p]), the fixed field of V x V.

Prior-art audit, 2026-12-09: Rank Growth of Elliptic Curves in Non-Abelian Extensions, IMRN 2021(24), 18411ff, https://academic.oup.com/imrn/article/2021/24/18411/5673238, Section 3, equation (3.1), retrieved publisher text, explicitly states the augmentation-representation factorization of a base-change elliptic L-function. Dokchitser–Evans–Wiersema, On a BSD-type formula for L-values of Artin twists of elliptic curves, DOI 10.1515/crelle-2020-0036, https://discovery.ucl.ac.uk/id/eprint/10112651/, retrieved abstract, and Bisatt–Dokchitser, On the Birch–Swinnerton-Dyer conjecture and Schur indices, BLMS 50 (2018), 1027–1034, DOI 10.1112/blms.12199, retrieved abstract, show established work on twisted ranks and L-values. Searches for Gassmann equivalence and Chebotarev Euler factors also locate classical arithmetic-equivalence results. The permutation representation, Artin formalism, Hecke-character induction and Chebotarev are known ingredients. Candidate contribution is the specific degree-p marked Kummer mixed-difference reduction, its diagonal-versus-total aggregation and exact Euler noncancellation after the CM involution. No exhaustive novelty or independent specialist audit. No source PDF was analyzed in this stage. CM Hecke-character factorization used below is the standard input already documented in HEAT-009.

## 2. Degree-p and degree-p^2 fields

For a line L choose nonzero l:V->F_p representing it and put B_L=ker(l) semidirect F_p^*. It is a subgroup of index p. The B-action on F_p by z -> u*z+l(U) is transitive with stabilizer B_L at zero. Its fixed-point character is
    pi_L(U,u)=1+tau_L(U,u):
if u!=1 there is exactly one fixed point, if u=1 and l(U)=0 there are p, and otherwise zero. This also proves the augmentation realization without invoking general classification of doubly transitive groups.

Define fields inside M by
    A_L=M^(B_L x B),  B_J'=M^(B x B_J),
    C_LJ=A_L B_J'=M^(B_L x B_J).
Their degrees over K are p,p,p^2, respectively. The compositum identity follows from intersection of subgroups, and the degree follows from the product-group structure. No claim these fields are Galois over K. Their permutation characters on H are 1+tau_L tensor 1, 1+1 tensor tau_J, and (1+tau_L) tensor (1+tau_J), respectively, with the first two expressions understood as the single-row augmentation plus the trivial character. Consequently the double-row irreducible is the virtual character
    tau_L tensor tau_J = pi_(C_LJ)-pi_(A_L)-pi_(B_J')+1.
By Artin formalism (or the explicit Frobenius-cycle proof of HEAT-009), the corresponding partial twisted elliptic L-function satisfies
    F_LJ(s):=L^*(E/K,tau_L tensor tau_J,s)
      = L^*(E/C_LJ,s)*L^*(E/K,s) /
        (L^*(E/A_L,s)*L^*(E/B_J',s)).                     (1)
Here all factors omit the same finite set of rational bad or M-ramified primes, also p. Each field omits all primes above that set. All these local factors are nonzero and finite near the center, by the usual elliptic local weight bounds.

There is no need to assume holomorphy of a general Artin twist. In this case tau_L tensor tau_J is induced from the one-dimensional finite character chi_l tensor chi_j of V x V (induction commutes with the outer tensor product). Over K the CM Tate representation splits into two Hecke characters psi and its conjugate, of infinity types (1,0) and (0,1). Restricting them to T corresponds to norm pullback; tensoring there with the finite character and applying induction yields two Hecke L-functions over T. Their infinity types are nontrivial, hence neither is the norm-power character that could give a pole. These Hecke L-functions are entire and the omitted factors do not introduce a pole. Thus F_LJ is holomorphic near s=1 and its order t_LJ there is a nonnegative integer. Moreover the two Hecke factors have conjugate Dirichlet coefficients: conjugating chi_l tensor chi_j gives its inverse, which is conjugate under scalar multiplication by -1 in both B factors, and those automorphisms of T over K preserve the norm-pulled-back CM characters. Equivalently the induced finite character is real, so the two twisted CM L-functions over K have conjugate coefficients directly. Their orders at real s=1 are equal. Hence t_LJ is even. This does not imply nonvanishing.

Write a(F)=ord_(s=1)L(E/F,s), rho(F)=rank E(F). Then exactly
    t_LJ=a(C_LJ)-a(A_L)-a(B_J')+a(K) >=0.                (2)
The arithmetic mixed difference
    m_LJ=rho(C_LJ)-rho(A_L)-rho(B_J')+rho(K)
equals the multiplicity of tau_L tensor tau_J in E(M) tensor_Z C, by Galois descent of invariants and Frobenius reciprocity. It is also nonnegative. One may additionally see its evenness from the action of i on E(M) tensor Q, which commutes with H, and the fact the irreducible in question has a rational form as the outer tensor product of rational augmentation modules with endomorphism ring Q. The rational multiplicity space therefore carries an operator squaring to -1. No equality t_LJ=m_LJ is assumed or proved.

## 3. Collapse of the off-diagonal family into a mixed difference

Let D=F_p^* inside B be the scalar complement fixing the origin of V. Put
    A=M^(D x B), B'=M^(B x D), C=AB'=M^(D x D).
The degrees over K are p^2,p^2,p^4. The action of B on V by affine transformations has permutation character
    pi_V=1+sum_L tau_L.
Proof: when u!=1 there is exactly one fixed point in V and every tau_L vanishes. For u=1,U=0 there are p^2 fixed points and the right side is 1+(p+1)(p-1)=p^2. For u=1,U!=0 there is exactly one projective linear form vanishing on U, so the sum of tau_L is (p-1)-p=-1 and there are zero fixed points. Multiplying the two row characters, and subtracting the individual row characters and adding the trivial one, proves
    sum_(L,J) tau_L tensor tau_J = pi_C-pi_A-pi_(B')+1.
It follows that
    T_all:=sum_(L,J) t_LJ=a(C)-a(A)-a(B')+a(K).           (3)
The same identity holds for the arithmetic multiplicities with rho in place of a. Define T_diag=sum_L t_LL. HEAT-010 computes the double-row part of the expansion of c on H with coefficients (p^2-p+1)/p^4 on the diagonal and -(p-1)/p^4 off it. Its contribution to the normalized central order over K is therefore exactly
    R_double=(p^2*T_diag-(p-1)*T_all)/p^4.                (4)
The corresponding contribution to the Q Euler functional of HEAT-009 is one half of (4), by the CM restriction identity in HEAT-010. Other character constituents of c remain and are not evaluated. Formula (4) replaces O(p^2) separate central orders by one total mixed difference and p+1 diagonal mixed differences. It is an exact compression, not a bound. In particular R_double>=0 iff p^2*T_diag >=(p-1)*T_all. There is no established reason that this inequality holds for the actual orders.

## 4. CM symmetry and exact Euler noncancellation

Complex conjugation on the Galois extension interchanges the two CM torsion lines. The marked points are rational, so it exchanges the two translation rows up to a nonzero scalar on each row and a change of division-point origins. The latter is an affine conjugation by a translation in H, and scalar row changes leave projective forms and tau_L unchanged. More explicitly, on the translation subgroup conjugation sends U to a scalar multiple of the other row because both marked columns are acted on by the same linear map on E[p]; any choice of division-point origins adds a coboundary that vanishes for pure translations. On nontranslation elements tau_L is zero when its scalar is not one, and when that scalar is one the coboundary in that row is zero. Thus conjugation sends tau_L tensor tau_J to tau_J tensor tau_L. Since E is defined over Q, conjugation of fields in (1), or the resulting conjugate twists, gives
    F_LJ=F_JL, t_LJ=t_JL, m_LJ=m_JL.                     (5)
Partial factors use rational-prime omissions and respect conjugation.

We now show that after identifying this symmetry the distinct F_LJ have multiplicatively independent Euler functions, in the precise sense of integer-power identities. Suppose integers n_LJ indexed by unordered pairs L<=J satisfy
    product_(L<=J) F_LJ(s)^n_LJ = 1
identically in Re(s)>3/2. All factors tend to 1 as real s->+infinity. The absolutely convergent Euler logarithms therefore sum to zero (take the branch vanishing at +infinity). Expand as a Dirichlet series over positive integers via norms of prime ideals of K; absolute convergence and uniqueness of Dirichlet series imply each coefficient is zero.

Fix a good rational split prime ell unramified in M. It has two prime ideals of K of norm ell. If h in H represents one Frobenius, the other is its complex-conjugate transform. The coefficient at the rational prime ell in the sum of the logarithms is
    a_ell(E) * sum_(L<=J) n_LJ *
         (tau_L tensor tau_J + tau_J tensor tau_L)(h).
There are no higher prime powers contributing at ell. The trace a_ell is nonzero at every such split prime: the CM Frobenius eigenvalue is a Gaussian integer of norm ell, and trace zero would make its norm a perfect square, impossible for a rational prime. By Chebotarev over Q for M/Q, every G-conjugacy class contained in H occurs at infinitely many such split rational primes, excluding the finitely many omitted primes. The symmetrized character sum is G-conjugacy invariant on H, so it vanishes on all H. The outer tensor product irreducibles are pairwise inequivalent for ordered pairs by HEAT-010. Symmetrized characters for different unordered pairs are thus linearly independent: the diagonal contributes twice its irreducible, and an off-diagonal pair contributes two different irreducibles disjoint from all other pairs. Hence every n_LJ is zero.

The same argument for rational powers uses a common denominator; even complex coefficients of the logarithms must vanish. This statement concerns exact identities of analytic functions, not algebraic independence of their special values or independence of their zeros. It also implies that no nontrivial product of these double-row twists can be replaced by a product involving solely the trivial, scalar-only or single-row irreducibles of H (with conjugation-symmetric aggregate weights): orthogonality leaves the double-row coefficients unchanged. No general assertion about arbitrary other automorphic L-functions is intended.

The negative terms in HEAT-010 therefore cannot be canceled by identifying their entire Euler functions with diagonal terms or by an exact Euler-product identity within the listed family. They can still have equal central orders for reasons not visible in Euler-function identities; (5) is a real symmetry but does not equate different unordered pairs. Evenness, nonnegativity and Euler independence of t-indexed functions do not imply any ordering of the t_LJ. For example arbitrary nonnegative even symmetric arrays can give either sign in (4); such arrays are logical countermodels to deriving a sign from these numerical constraints alone, not asserted realizable analytic orders.

## 5. Handoff and limits

- Introduced degree-p single-row fields and degree-p^2 double-row composita, with exact analytic and arithmetic mixed differences. The monomial CM factorization yields nonnegative even central orders.
- Compressed all mixed terms using the degree-p^2 row fields and their degree-p^4 compositum; retained the diagonal-versus-total sign issue.
- Proved exact noncancellation of distinct unordered double-row partial Euler functions, via Dirichlet uniqueness, the nonzero split CM trace and Chebotarev.
- Exact algebraic replay in JavaScript: p=3,5,7,13, 2,440 single-row group elements; 47,062 checks of degree-p fixed counts, aggregate permutation character, orthogonality, symmetrized double-row Gram matrix and aggregate coefficients. p=3,7 are finite models only, not CM-split applications. The checks do not prove actual analytic properties and are not a full Node suite, prime search, or twisted-rank computation.
- Register HEAT-011, candidate application, priority pending. Standard Artin formalism and representation theory explicitly excluded from novelty. Next: do not keep trying Euler-function cancellations in this family. Either prove a genuinely arithmetic inequality relating the mixed ranks/orders to diagonal marked subfields (without assuming twisted BSD), or leave the fixed-level approach for a different central mechanism. No rank-two converse, no RH, no BSD proof.
