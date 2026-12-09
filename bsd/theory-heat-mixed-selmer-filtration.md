# BSD heat — mixed torsion filtration and explicit local Selmer dimensions

Continuation of HEAT-012 at d3e3764bf69c3cba60a3901be09e46b02114910e. This stage chooses multiplication-by-p descent on the mixed trace-zero variety rather than treating the geometric kernel of the four-factor isogeny as a split Galois module. We prove a uniform computable-in-principle class-group upper bound on the arithmetic rank and an exact local dimension formula. Neither a concrete class group nor the exceptional local Selmer conditions are evaluated here. No analytic rank bound or BSD proof.

## 1. Hypotheses and established inputs

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), and two marked points satisfying the full split affine Kummer-image hypotheses at a fixed good split auxiliary prime p>=5. Take N=1 and M, H=B x B, B=V semidirect F_p^*, V=F_p^2 as in HEAT-010--012. Set T=K(E[p]) and Delta=Gal(T/K)=(F_p^*)^2. The two scalar coordinates define characters u,v of the absolute Galois group of K into F_p^*. The full-image assumption is essential. For projective forms L,J choose l,j representing them. The degree-p fields A_L,B_J' give the mixed trace-zero variety Y=Y_LJ of dimension (p-1)^2.

Known literature checked 2026-12-09: Mazur, Rubin, Silverberg, Twisting commutative algebraic groups, J. Algebra 314 (2007), 419–438, DOI 10.1016/j.jalgebra.2007.02.052, publisher abstract and indexed text of Section 4 (https://studyres.com/doc/7907669/twisting-commutative-algebraic-groups-introduction-in). The tensor-twist construction is established. Bjorn Poonen, The Selmer group, the Shafarevich-Tate group, and the weak Mordell-Weil theorem, https://math.mit.edu/~poonen/f01/weakmw.pdf, indexed page 8, describes unramified Selmer conditions and finite class-group computation. Poonen, Lectures on rational points on curves, https://www-math.mit.edu/~poonen/papers/curves.pdf, indexed Lemma 4.6.6, gives the good-reduction local condition. Strong Selmer Companion Elliptic Curves, https://escholarship.org/uc/item/17d2s662, indexed Lemmas 1.3.3–1.3.4, discusses local dimensions for twists. Brian Conrad, Abelian Varieties, Spring 2015, indexed discussion around Exercise 3.9.9, https://math.stanford.edu/~conrad/249CS15Page/handouts/abvarnotes.pdf, concerns the Kummer unramified cohomology and S-units. Only web text/abstracts and indexed excerpts were retrieved; no full PDF or page-image audit is asserted. The usual Selmer exact sequence, Kummer class-group sequence, augmentation-ideal filtration of a cyclic group in characteristic p, and elementary Jordan theory are established mathematics. Candidate contribution is the specialized filtration, the common torsion-field bound, and the local formula for the marked mixed varieties. No exhaustive priority or independent proof audit.

## 2. A torsion filtration with a common semisimplification

Let A_0 be the augmentation submodule of F_p[F_p], the permutation space of the p-element affine line, with sum of coefficients zero. The first B acts by z -> u*z+l(U) and the second by z -> v*z+j(W). By the connected common trace kernel of HEAT-012, over M the geometric p-torsion consists of matrices of E[p] entries with every row and column summing to zero. This description is Galois equivariant, hence
    Y[p] = E[p] tensor A_0(L) tensor A_0(J)
as F_p Galois modules. Here the two augmentation modules refer to the indicated actions, not to an arbitrary choice of a splitting over K. The Galois action on E[p] is the sum of the two characters u and v.

Identify the first permutation space with F_p[t]/(t^p-1)=F_p[x]/x^p, x=t-1; the basis t^z indexes the affine line. Translation by b=l(U) acts by multiplication by t^b. Scaling by u sends t to t^u, hence x to (1+x)^u-1=u*x modulo x^2. The augmentation subspace is the ideal (x), with stable filtration (x^i), i=1,...,p, and one-dimensional quotient (x^i)/(x^(i+1)) of character u^i for i=1,...,p-1. Translation acts trivially on these quotients. The other row gives v^j for j=1,...,p-1. Tensor the two filtrations over F_p (for instance filter by total degree, then refine within each degree). Tensoring with the two lines of E[p] gives composition factors
    u^(i+1) v^j and u^i v^(j+1), 1<=i,j<=p-1.
Each character of Delta occurs exactly twice, since residues 1,...,p-1 exhaust Z/(p-1) and shifting an exponent permutes that set. Thus the semisimplification of Y[p] is two copies of the regular module of Delta, inflated to H. It is the same for every ordered pair L,J. This is a semisimplification, NOT an isomorphism of the full Galois modules: the translations in H can act nontrivially.

The translation subgroup V x V acts on each row through the full additive group F_p because l and j are nonzero. Its invariants on a single augmentation module are the line spanned by x^(p-1), equivalently the constant vector sum_z t^z. This line is fixed by scaling as well. Taking invariants separately under the two independent translation groups gives (Y[p])^(V x V) = E[p] tensor two constant lines; E[p] is trivial under translations. The remaining Delta action is just u plus v, neither a trivial character under full image. Therefore
    Y(K)[p]=0.                                               (1)
This also excludes all nonzero K-rational p-power torsion by taking a suitable p-power multiple of a hypothetical point.

## 3. Global cohomological rank bound using only the torsion field

Let S be the finite set of places of K above p, the bad primes of E, the places ramified in M/K, and the archimedean places; S_T denotes the places above S. Including the ramified places explicitly avoids any implicit ramification claim. All mixed Y have good reduction outside S: over an unramified extension there they become powers of the good-reduction E, and the unramified descent of the abelian scheme is effective (equivalently apply the good-reduction criterion to a prime-to-residue-characteristic Tate module of the permutation twist). Their p-torsion and its filtration are unramified outside S.

Write G_(K,S) for the Galois group of the maximal extension of K unramified outside S, and H^1_S(K,F) for its continuous cohomology with a finite module F unramified outside S. This equals the unramified-outside-S subgroup of absolute H^1 by inflation-restriction. Kummer theory and good reduction give
    0 -> Y(K)/pY(K) -> Sel_p(Y/K) -> Sha(Y/K)[p] -> 0,
    Sel_p(Y/K) subset H^1_S(K,Y[p]).
No finiteness of the entire Sha is needed. By (1), dim_Fp Y(K)/pY(K) is the rank m_LJ.

For every short exact sequence of finite modules of G_(K,S), the long cohomology sequence bounds the middle H^1 dimension by the sum of the two outer H^1 dimensions. Iterating along the filtration in Section 2 yields
    m_LJ <= dim Sel_p(Y/K)
         <= 2 sum_(chi in Delta^) dim H^1_S(K,F_p(chi)).       (2)
In this notation Delta^ denotes all F_p-valued multiplicative characters of Delta. All factors are defined over F_p because Delta has exponent p-1. Since |Delta|=(p-1)^2 is prime to p, positive-degree Delta-cohomology on F_p-vector spaces vanishes by averaging. Inflation-restriction for T/K identifies each H^1_S(K,F_p(chi)) with the Delta-invariants of H^1_(S_T)(T,F_p) tensor F_p(chi). Indeed the maximal extensions unramified outside S and S_T can be taken equal over T: a normal closure of a finite extension unramified outside S_T remains unramified outside S, as T/K itself is unramified outside S. The restriction to T trivializes chi. The character eigenspaces over F_p form a direct sum, and as chi runs through all characters its inverse also runs through all. Thus
    sum_chi dim H^1_S(K,F_p(chi))
       = dim H^1_(S_T)(T,F_p).
The field T contains mu_p by the Weil pairing. Choose a primitive p-th root in T to identify the constant F_p module with mu_p over T (no Delta equivariance of this choice is required for the dimension). Kummer theory identifies this H^1 with the elements of T^*/T^*p having valuations divisible by p outside S_T: at such places residue characteristic differs from p, a unit has a p-th root in an unramified extension by Hensel's lemma and finite residue extension, and valuation of a p-th power in an unramified extension is divisible by p. Mapping the fractional divisor divided by p into the class group of the S_T-integers gives the exact sequence
    0 -> O_(T,S_T)^*/(O_(T,S_T)^*)^p
      -> H^1_(S_T)(T,mu_p) -> Cl(O_(T,S_T))[p] -> 0.
Surjectivity follows by representing an S_T-ideal class killed by p by a divisor whose p-fold multiple is principal outside S_T. The kernel consists of S_T-units modulo p-th powers after subtracting a principal divisor. T contains K and is totally imaginary, with r_2(T)=[T:K]=(p-1)^2 and no real places. The S-unit rank is r_2(T)-1+s_T, where s_T counts FINITE places in S_T. The root-of-unity factor contributes exactly one F_p dimension since roots of unity form a finite cyclic group and contain mu_p. Therefore, putting c_T=dim_Fp Cl(O_(T,S_T))[p], we have the unconditional upper bound under the fixed full-image hypotheses
    m_LJ <= dim Sel_p(Y/K)
         <= 2*((p-1)^2+s_T+c_T).                            (3)
Only the degree-(p-1)^2 torsion extension of K is needed on the right, not the much larger marked Kummer field. The use of S includes its ramification support, not its class group. This is an upper bound, not a computed Selmer dimension; it is uniform in L,J and may be very weak. Neither s_T nor c_T has been evaluated for any particular E in this stage. In particular (3) does not by itself establish the sign inequality from HEAT-011, and arithmetic bounds cannot be substituted for analytic orders without an additional theorem.

## 4. Exact local dimension outside S, retaining the nonsemisimple action

Let w be a finite place of K outside S and let Frobenius in H be ((U,u),(W,v)); the scalar eigenvalues on E[p] are u,v. The standard good-reduction Kummer condition is
    image(Y(K_w)/pY(K_w)) = H^1_ur(K_w,Y[p])
       = Y[p]/(Frob_w-1)Y[p].
For completeness, multiplication by p is etale on the good abelian scheme at w and a local point admits a p-division point over an unramified extension (solve in the algebraic closure of the finite residue field and lift). Thus the Kummer image is unramified. Reduction identifies Y(K_w)/pY(K_w) with the finite reduction group modulo p, since p is invertible on the formal group. Its dimension equals that of the rational p-torsion in the finite reduction, which equals dim ker(Frob_w-1) on Y[p]. Evaluation at Frobenius identifies unramified H^1 with the cokernel, whose dimension equals that kernel dimension. This proves equality.

Define a multiset B(u,b) of pairs (eigenvalue, Jordan size) for the augmentation module acted on by z -> u*z+b:
    if u!=1: {(u^i,1):1<=i<=p-1}, counting repetitions;
    if u=1,b=0: p-1 copies of (1,1);
    if u=1,b!=0: one copy of (1,p-1).
When u!=1, shifting the unique affine fixed point to zero conjugates the map to scalar multiplication. Its order divides p-1 so it is diagonalizable, and the filtration of Section 2 gives the eigenvalues with multiplicity. When u=1,b!=0, multiplication by t^b-1 is x times a unit in the truncated polynomial ring. On (x) it is a single nilpotent Jordan block of size p-1: the kernel of its kth power has dimension min(k,p-1). This proves the third case.

For z in {u,v}, consider a pair of blocks J_s(a), J_t(d) in the two rows. The tensor with the z-line contributes zero fixed vectors unless z*a*d=1, and contributes min(s,t) if z*a*d=1. To justify this even in characteristic p, identify the tensor with Hom from the dual of the first block to the second. Fixed vectors are intertwiners from the inverse transpose of the first block to the z-scaled second block (equivalently move the scalar to either block). Inversion preserves a single Jordan block size for nonzero eigenvalue; its nilpotent part is the original nilpotent times a unit polynomial. Equal eigenvalues reduce the Hom space to maps of cyclic F_p[t]-modules of lengths s,t, dimension min(s,t); unequal eigenvalues give zero. No characteristic-zero tensor Jordan decomposition is assumed.

Consequently
    dim H^1_ur(K_w,Y[p])
      = sum_(z in [u,v]) sum_((a,s) in B(u,l(U)))
          sum_((d,t) in B(v,j(W))) 1_(z*a*d=1) min(s,t).      (4)
The first sum counts multiplicity even when u=v. In particular for u=v=1 the dimension is 2(p-1)^2 if both affine translations vanish, and 2(p-1) if at least one is nonzero. Thus equal semisimplification does not determine the local dimension. For u=v=1 the individual translation projections depend on L,J; a fixed nonzero row vanishes for exactly one projective form. The full affine image supplies such conjugacy classes, and Chebotarev gives eligible places realizing them. This is an actual distinction of local dimensions, not a claim that the global Selmer dimensions differ.

## 5. Handoff and limits

- Established the common mod-p composition factors, absence of rational p-torsion, and the bound (3) for arithmetic ranks and p-Selmer dimensions, with no assumption of BSD or finiteness of Sha beyond its p-torsion.
- Derived (4) using the actual affine actions, including their nonsemisimple translation blocks. The companion script computes matrices of the augmentation action in the basis e_i-e_(p-1), independently takes modular matrix rank of z*(A tensor B)-I, and compares to (4) for all affine maps and both scalar choices at p=3,5,7. Executed 4,400 checks PASS in JavaScript. p=3,7 are algebraic models only, not CM-split applications. The checks concern local linear algebra, not actual global or local Selmer computations at exceptional places.
- HEAT-013 recorded in ORIGINAL-PROOFS.md as candidate application, priority pending. No claim that general Selmer descent or modular augmentation theory is novel.
- Next: exploit the extension data in the torsion filtration, impose the finite exceptional local conditions and compute a genuine example; a uniform bound cannot resolve the diagonal/off-diagonal comparison. In particular no analytic rank equality or bound, no global class-group calculation, no full Node suite or independent proof-assistant verification. No proof of BSD.
