# BSD heat — explicit adjacent Kummer cup obstructions and refined Selmer bound

Continuation of HEAT-013 at c3572ba7ee2fc0ac7b7ecb0f5aaef49e6a407f1e. This stage retains extension data in the mod-p mixed torsion module and proves a refined arithmetic upper bound, with explicit adjacent cup-product matrices. It does not evaluate these matrices over a number field or prove any analytic-rank assertion.

## 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x over Q, K=Q(i), p>=5 a good split prime, and the two marked points with full first-level split affine image of HEAT-010--013. Write M for their first division extension, T=K(E[p]), Delta=Gal(T/K)=(F_p^*)^2. Use the same S and S_T as HEAT-013, including the ramification support of M and primes over p. Put Gamma=G_(K,S), and write H^q_S for its cohomology. Fix the two marked projective forms L,J, with nonzero representatives l,j. Set b(g)=l(U_g), c(g)=j(W_g), where U_g,W_g are the two affine translation rows. The scalar coordinates u(g),v(g) are F_p^*-valued characters. The affine composition law says b(gh)=b(g)+u(g)b(h), c(gh)=c(g)+v(g)c(h). Thus b and c are cocycles with coefficients F_p(u) and F_p(v), respectively. Their restrictions to G_(T,S_T) are nonzero homomorphisms by the full image and the nonzero forms.

Literature checked on 2026-12-09: Yeuk Hay Joshua Lam, Yuan Liu, Romyar Sharifi, Preston Wake, Jiuya Wang, Generalized Bockstein maps and Massey products, Forum of Mathematics, Sigma (2023), DOI 10.1017/fms.2022.103, https://doi.org/10.1017/fms.2022.103, publisher HTML abstract and introductory Theorem A; https://arxiv.org/abs/2004.11510, abstract. The paper explicitly studies augmentation-filtration connecting maps and Massey products. That general framework is established and is not claimed as new. Searches also retrieved the indexed discussion in Colliot-Thelene and Skorobogatov, The Brauer-Grothendieck group, Section 1.3.4, of Kummer sequences, cup products and cyclic algebras. No complete source PDF analysis is claimed. The elementary long exact sequence, truncated logarithm, Kummer cup product, and Hilbert norm-residue symbol are known ingredients. Candidate contribution is the specialized two-variable adjacent obstruction and the resulting exact loss of two dimensions plus the sum of obstruction ranks for the marked mixed Selmer bound. Priority pending; no exhaustive specialist audit.

## 2. A logarithmic coordinate basis for the entire affine module

In the first row write x=t-1 in F_p[t]/(t^p-1)=F_p[x]/x^p, and use
    X=log(1+x)=sum_(n=1)^(p-1) (-1)^(n+1)*x^n/n.
All denominators are invertible. This change of coordinate has linear coefficient one, and thus gives the same truncated algebra F_p[X]/X^p. In the second row use the corresponding variable Z. The identities
    log(t^u)=u X,    t^b=exp(b X)=sum_(n=0)^(p-1) b^n X^n/n!
hold modulo x^p. They follow from the characteristic-zero formal identities truncated in degrees less than p: every coefficient involved in those degrees has denominator prime to p, so reduction mod p is valid. Integer representatives of u,b may be used, with the result independent of the representative since t^p=1. The affine action t^a -> t^(u*a+b) is substitution t -> t^u followed by multiplication by t^b, not an algebra automorphism when b!=0.

For either torsion character z=u or z=v, the corresponding direct summand W_z of Y[p] has basis e_ij=X^i Z^j for 1<=i,j<=p-1. From HEAT-013 and the preceding identities its exact action is
    g e_ij = z(g) u(g)^i v(g)^j
             exp(b(g) X) exp(c(g) Z) X^i Z^j,
with X^p=Z^p=0. The tensor with the z-line of E[p] is implicit. This is a linear action on the ideal spanned by the indicated monomials, not an action by algebra automorphisms. In particular it retains all translation data, unlike the semisimplification.

Let F^k W_z be the subspace spanned by monomials of total degree >=k. For 2<=k<=2p-2 the associated grade A_(k,z)=F^k/F^(k+1) is the direct sum of the characters chi_ij=z*u^i*v^j over i+j=k. Write F^k and A_k for the direct sums over both z-lines. Put F^(2p-1)=0. The composition factors are those of HEAT-013; the semisimplification is still two copies of the regular Delta module.

## 3. Exact first obstruction matrices

The adjacent two-grade extension is
    0 -> A_(k+1) -> F^k/F^(k+2) -> A_k -> 0.
Write D_k^q for its connecting map H^q_S(K,A_k)->H^(q+1)_S(K,A_(k+1)). In the monomial splitting, the only nonzero off-diagonal action terms from e_ij to degree k+1 are the factors chi_ij(g)b(g) on e_(i+1,j) and chi_ij(g)c(g) on e_(i,j+1), omitting indices >=p. No off-diagonal terms connect the two z-summands.

For a tuple h=(h_ij) in H^1_S(K,A_(k,z)), the component of D_k^1(h) at a degree-(k+1) monomial e_ab is therefore
    b cup h_(a-1,b_index) + c cup h_(a,b_index-1),
where in this formula b_index is the second integer index (not the cocycle b), and a missing source is zero. Equivalently, writing the target indices i,j:
    (D_k^1 h)_ij = [b] cup h_(i-1,j) + [c] cup h_(i,j-1).    (1)
The coefficient modules match because chi_ij=u*chi_(i-1,j)=v*chi_(i,j-1).

Proof: choose continuous cocycle representatives in the individual graded lines and lift to the monomial splitting of the extension. The inhomogeneous differential of a degree-one lift f is
    df(g,h)=g f(h)-f(gh)+f(g).
The diagonal part cancels by the cocycle condition. The remaining target component contributed by the first edge is b(g)*chi_(i-1,j)(g)*f_(i-1,j)(h), exactly the inhomogeneous cup product of b with that cocycle; the second edge is identical with c. This gives (1) with the displayed plus sign. The same computation for a lifted invariant vector gives D_k^0 as multiplication by the corresponding b,c classes. Changing a representative of l,j rescales the coordinate basis and does not change the ranks of the obstruction maps.

By exactness a class in H^1_S(K,A_k) lifts to the two-grade quotient precisely when D_k^1 vanishes. Lifting through the full remaining filtration requires more: this is only the first adjacent obstruction, not a sufficient global criterion. Higher connecting maps may involve compatible choices of lifts, as in the established generalized Bockstein/Massey theory.

Restriction to T is injective on H^q_S(K,F_p(chi)) for q>=0 by Hochschild-Serre and averaging over Delta, whose order is prime to p. More precisely it identifies the group with the Delta-invariant subspace of H^q_(S_T)(T,F_p) tensor F_p(chi). Thus (1) may be evaluated in eigenspaces over T, where all coefficient characters become trivial. After choosing a primitive p-th root in T, the images in absolute H^2 of cup products of degree-one Kummer classes can be tested by Hilbert norm-residue symbols. A nonzero such symbol certifies a nonzero obstruction. The converse is not asserted: H^2 of the restricted-ramification Galois group may contain classes that disappear in absolute cohomology. Local symbol tests alone are not claimed to compute the full D_k^1.

## 4. Refined global bound with no double counting

Set h^q(F)=dim_Fp H^q_S(K,F), and define the full connecting maps delta_k^q for
    0 -> F^(k+1) -> F^k -> A_k -> 0.
All H^0 and H^1 dimensions in this calculation are finite by HEAT-013; the ranks in question are finite since their domains are finite-dimensional. Exactness gives
    h^1(F^k)=h^1(F^(k+1))+h^1(A_k)
                  -rank(delta_k^0)-rank(delta_k^1).
Indeed the image of H^1(F^(k+1)) in H^1(F^k) has kernel im(delta_k^0), and the quotient by that image is ker(delta_k^1). Also
    rank(delta_k^0)=h^0(A_k)+h^0(F^(k+1))-h^0(F^k).
Summing over the complete filtration, the H^0 terms telescope. By HEAT-013, H^0(Y[p])=0. There are exactly two trivial composition factors across the two z-summands, so sum_k h^0(A_k)=2. By the regular semisimplification and torsion-field calculation of HEAT-013,
    sum_k h^1(A_k)=2*((p-1)^2+s_T+c_T)=B_T.
Here s_T counts finite places of S_T and c_T is the dimension of Cl(O_(T,S_T))[p]. Hence the exact identity
    h^1(Y[p])=B_T-2-sum_k rank(delta_k^1).                  (2)
In particular the loss of two dimensions is unconditional under the full image; no cup-product nonvanishing hypothesis is needed. It can also be seen at the top adjacent step: the two trivial graded lines are the monomials (p-2,p-1) in W_u and (p-1,p-2) in W_v, of degree 2p-3. Their connecting images into the top grade are the nonzero b and c classes in separate torsion summands. This gives rank two, agreeing with the telescoping computation.

Naturality of the long exact sequence for the quotient map F^k->F^k/F^(k+2) shows that the composite of delta_k^1 with the map H^2(F^(k+1))->H^2(A_(k+1)) is precisely D_k^1. In particular rank(delta_k^1)>=rank(D_k^1) separately for each k. Summing these inequalities in (2) is legitimate: each term is a distinct loss in a telescoping exact dimension formula, not a repeated subtraction from the same graded space. Define D_(2p-2)^1=0. We obtain
    rank Y(K) <= dim Sel_p(Y/K) <= h^1(Y[p])
                <= B_T-2-sum_(k=2)^(2p-3) rank(D_k^1).     (3)
This is a sharper version of HEAT-013. The two-dimensional loss is proved uniformly, and every additional certified nonzero cup-obstruction rank further sharpens the bound. There is no positive lower bound for the sum of cup ranks claimed here. The data b,c depend on the pair L,J, so the formula gives a concrete mechanism to distinguish pairs despite their common composition factors. It does not prove that the ranks actually differ for any particular curve.

This bound is on arithmetic rank and the p-Selmer dimension. The right side has not been evaluated numerically for an actual number field. Exceptional local Selmer conditions at places in S can reduce the dimension further. No Sha finiteness assumption and no BSD assumption is used, but there is also no bridge to analytic order. In particular (3) does not imply the inequality on t_LJ in HEAT-011.

## 5. Handoff and limits

- Derived the exact affine action in truncated logarithmic coordinates, the adjacent two-variable cup obstruction (1), the exact full cohomology loss formula (2), and improved rank bound (3).
- Exact JavaScript checks at p=3,5,7,13 verified the truncated exponential and logarithm identities, the independently substituted affine action, and adjacent coefficients. 79,212 scalar/vector identity checks PASS. The two-variable edge checks are elementary coefficient consistency checks, not actual cohomology computations. p=3,7 are algebraic fixtures only. No class group, Hilbert symbol, global Selmer matrix or exceptional local condition was computed. Full Node suite and independent proof-assistant verification not run.
- HEAT-014 added to ORIGINAL-PROOFS.md as candidate application, priority pending; established generalized Bockstein and Massey theory excluded from novelty.
- Next: do not count merely proposed cup obstructions as nonzero. Construct actual Kummer representatives over the fixed torsion field, evaluate certified cup-map ranks (including restricted-ramification issues), and impose the exceptional local Selmer conditions. Alternatively, redirect to a genuine analytic mechanism if rank computations do not offer such a bridge. No proof of BSD or RH.
