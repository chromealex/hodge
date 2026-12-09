# BSD heat — exact primary Sha orders in the full CM two-variable tower

Continuation of HEAT-019 at 7a3e1a2fdfc36010e44295328b537e5914e2e0ca. This stage upgrades the earlier lower bound to exact p-ranks and orders, conditional only on the inherited arithmetic certificates and established Iwasawa/height theorems used there. It does not evaluate complex leading coefficients or prove the general BSD conjecture.

## 1. Inputs and literature

Keep E_D:y^2=x^3-D^2*x, K=Q(i), (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. Let M_1,M_2 be the two compact constituent Selmer duals over Lambda=Z_p[[Gamma]]. Inherit from HEAT-018 and HEAT-019 the base rank 4 over K, trivial base primary Sha, equality of all finite-layer point groups E(L)=E(K), finite primary Sha at every finite layer, exact classical Selmer control, the two-variable integral CM characteristic ideal equality, absence of pseudo-null submodules, and anisotropic quadratic initial forms of the characteristic generators (mod p). Their constant and linear terms vanish exactly. All these inherited hypotheses matter; this stage is not a new independent verification of the previous height and interpolation certificates.

A new input is R. Greenberg, Iwasawa theory for elliptic curves, in Arithmetic Theory of Elliptic Curves, LNM 1716 (1999), pp.51--144, arXiv:math/9809206, https://arxiv.org/pdf/math/9809206, Proposition 4.14, p.52 of the preprint (zero-based PDF index 51 visually inspected on 2026-12-09). For the cyclotomic Selmer group under cotorsion and no rational p-primary torsion, it rules out proper finite-index Lambda-submodules; equivalently the dual has no nonzero finite submodule. The earlier ordinary one-variable certificate and CM main conjecture in theory-rank-two-canonical-quotient.md supply characteristic ideal (T^2) over Q for both curves (the normalized c_2 is a unit). This is an integral, not merely rational, characteristic ideal. Good ordinary reduction and no p-torsion are already verified. Greenberg's theorem is established, not new. The source of the two-variable characteristic ideals and exact control is recorded in HEAT-019, including Agboola--Howard, Anticyclotomic Iwasawa theory of CM elliptic curves, AIF 56 (2006), 1001--1048, DOI 10.5802/aif.2206, https://archive.numdam.org/articles/10.5802/aif.2206/. Its original PDF was inspected in HEAT-019, not re-audited here. Related prior work: Bertolini, Iwasawa theory for elliptic curves over imaginary quadratic fields, JTNB 13 (2001), 1--25, https://doi.org/10.5802/jtnb.300, Theorem 4.5 (indexed text) discusses absence of finite Selmer-dual submodules; this general result is not claimed as new. Searches for Greenberg's no-finite-submodule theorem, cyclotomic specialization and Selmer structure were performed. Weierstrass preparation, Nakayama, finite free module determinants and character decomposition are standard. No exhaustive novelty or independent specialist audit. Candidate contribution is the specialized free-module deduction and exact all-layer formulas from the anisotropic pencils. We do not claim no earlier computation of these curves or growth formulas exists.

## 2. A genuine integral specialization, not merely characteristic ideals

Choose generators so X is the cyclotomic variable and Y the anticyclotomic variable (thus quotienting by Y passes to the cyclotomic extension of K). Write Q_cyc for the cyclotomic Z_p-extension of Q and K_cyc=K Q_cyc. Let U_Q be the classical primary Selmer dual over Q_cyc. Its characteristic ideal is (T^2) by the earlier exact ordinary symbol, period and CM main-conjecture certificates. The one-variable structure theorem gives Z_p-rank two and finite generation over Z_p; the characteristic ideal has mu=0, lambda=2 and only the augmentation zero. Greenberg Proposition 4.14 applies and kills its finite Z_p-torsion submodule (it is stable under the group action). Hence U_Q is Z_p-free of rank two. Its quotient by T is Z_p^2: the ordinary base control is exact for these fixtures. Alternatively, the exact control argument of HEAT-019 applies after quadratic restriction to K, as detailed below, and base Selmer rank two forces the same conclusion. To avoid any extra integral control assertion over Q, note that the rational rank of U_Q/T U_Q is two: the base Selmer injects into the infinite invariants since no p-torsion appears in the pro-p tower, so the quotient has rank at least two, and U_Q has rank two. Thus T U_Q has rank zero and is zero by Z_p-freeness. This already proves U_Q=Z_p^2 with trivial cyclotomic action, without using exact control over Q.

Quadratic restriction and twisting identify the primary Selmer group over K_cyc with the direct sum of the Selmer groups of E and its (-1)-twist over Q_cyc. The degree-two idempotents act integrally because p is odd; inflation-restriction and local restriction/corestriction give the decomposition at every finite layer, and direct limits preserve it. The (-1)-twist is Q-isomorphic to E since the x coefficient is unchanged. Therefore the full dual over K_cyc is Z_p^4 with trivial cyclotomic action.

The exact finite-layer control of HEAT-019 passes to K_cyc: an invariant class of the direct limit over K_infty is represented in some finite Galois layer L, and injectivity of restrictions implies that it is invariant under the image of Gal(K_infty/K_cyc) in Gal(L/K); apply the finite-layer control to L and L intersect K_cyc. Hence the full cyclotomic dual is (M_1/Y M_1) direct sum (M_2/Y M_2). The CM idempotents and complex conjugation exchange the constituents, so each quotient is Z_p^2 and X acts by zero on it. In particular there are no integral specialization errors here. This conclusion would not follow from a characteristic ideal alone.

## 3. Free module structure and all changes of direction

Let M be either constituent. Section 4 of HEAT-019 proves that M is finite over A=Z_p[[Y]], of A-rank two, and is annihilated by its characteristic generator f, using absence of pseudo-null submodules. Its proof uses the anisotropic quadratic initial form to make f distinguished of degree two in X. Since M/YM=Z_p^2, Nakayama gives a surjection A^2 -> M by lifting a basis of M/YM. The kernel has rank zero by the rank equality and is a submodule of a free module over the domain A; hence it is zero. Consequently
    M = A^2,  X acts as Y B(Y) with B(Y) in Mat_2(A).       (1)
The second assertion holds because X acts trivially modulo Y.

For clarity the presentation of this finite free module over Lambda is the square matrix X I - Y B(Y). Indeed powers of X act through powers of the matrix T=Y B, which tend to zero in the Y-adic topology; division of a vector power series by X I-T evaluates it at T, with kernel exactly the image of X I-T (by the usual telescoping identity for X^j I-T^j). Its determinant is a characteristic generator: localize at each height-one prime and use Smith form over the DVR. Thus we may choose
    f(X,Y)=det(X I-Y B(Y)).
The initial quadratic reduction is det(x I-y B(0) mod p), and its anisotropy means B(0) mod p has no eigenvalue in F_p. In particular det B(Y) is a unit, so X M=Y M.

This argument also gives integral control after any change of the basis of Gamma. For a primitive group element g with coordinates (r,s) in the original basis, its action minus one is
    g-1 = (I+Y B(Y))^r (1+Y)^s - I = Y C_g(Y).
The binomial series for Z_p exponents converges formally, and C_g(0)=r B(0)+s I. Since (r,s) is primitive (not both zero mod p), anisotropy makes this matrix invertible modulo p, hence C_g(Y) is invertible over A. Consequently (g-1)M=YM and its quotient is Z_p^2 with all of Gamma acting trivially.

Take any new integral basis of Gamma with variables X',Y'. The new Y' is of the preceding primitive form. M/Y'M=Z_p^2; its A'=Z_p[[Y']]-rank is two by the same Weierstrass/characteristic argument of HEAT-019 in the new coordinates (anisotropy is invariant under GL_2(Z_p)). Repeating Nakayama gives M=(A')^2, X'=Y' B'(Y'), with invertible B' and no rational residual eigenvalues. In particular every finite cyclic subextension has primary Sha zero: its compact Selmer dual is a quotient of M/Y'M for each constituent, and in fact equal since the other coinvariant generator acts trivially there. This is compatible with, but stronger than, the previous cyclotomic-line result. No such claim for a rank-two finite quotient follows from this alone.

## 4. Exact order and p-rank in all finite subextensions

Let L/K be a finite subextension of K_infty. By Smith normal form over Z_p, there is a basis of Gamma in which Gal(L/K)=Z/p^a x Z/p^b, a>=b>=0, and the coinvariant relations are omega_m(X),omega_l(Y), where m=p^a, l=p^b and omega_d(Z)=(1+Z)^d-1. From now on use this basis and the structure (1) just proved in it. The result is independent of the chosen basis. If b=0, Y is a relation and the preceding proof gives zero primary Sha, which is also the formula below. Assume b>=1.

For one constituent put R=A/(omega_l(Y)), finite free over Z_p of rank l, with T=Y B(Y) acting on R^2. The finite-layer compact Selmer dual of this constituent is exactly
    Q_L=R^2 / omega_m(T) R^2
by HEAT-019 control. The augmentation R^2 -> Z_p^2 is surjective, has kernel Y R^2, and factors through Q_L since T is divisible by Y. The kernel of the factored map is finite because the rank is two (HEAT-018/019). Thus this kernel equals the torsion subgroup of Q_L. The same also follows below from the nonzero determinant. The dual finite-layer Kummer sequence identifies that torsion subgroup with the corresponding constituent of Sha(E/L)[p^infinity]^vee: its quotient is the free dual of the unchanged Mordell-Weil group.

Write nu_l(Y)=omega_l(Y)/Y, a monic polynomial of degree l-1. The map R^2 -> YR^2 given by multiplication by Y has kernel nu_l R^2, so YR^2 is canonically (A/(nu_l))^2. Write C_m(Y)=omega_m(T)/Y (entrywise division in A). Under this identification the torsion subgroup is
    (A/(nu_l))^2 / C_m(Y)(A/(nu_l))^2.                    (2)
In particular the correction from the trivial character is explicit, rather than discarded. The matrix of this endomorphism over Z_p has size 2(l-1). Over Qbar_p, the algebra A/(nu_l) splits into its evaluations at eta-1 for the l-th roots eta!=1; the polynomial has distinct roots in characteristic zero. The determinant of C_m equals the product of its two-by-two determinants at these evaluations. For eta!=1, at Y=eta-1,
    det C_m(Y) = det omega_m(T(Y))/Y^2
               = product_(xi^m=1) f(xi-1,Y) / Y^2.
The last equality follows by factoring omega_m as a monic product of its roots and taking determinants (the matrix size is even). The polynomial f is the actual characteristic generator just constructed, so the HEAT-017/018 valuation formula applies unchanged by units or basis changes. For every (xi,eta) not both trivial, of maximum order p^j,
    v_p f(xi-1,eta-1)=2/((p-1)p^(j-1)).
In particular the determinant in (2) is nonzero and the finite order of this torsion subgroup is p to the power of its determinant valuation, by integral Smith form. We compute this valuation exactly.

Let V(a,b) be the sum of the valuations of f over ALL nontrivial pairs xi^m=1, eta^l=1. The number of pairs of maximum order p^j is p^(min(j,a)+min(j,b))-p^(min(j-1,a)+min(j-1,b)). Therefore
    V(a,b)=2*(p+1)*(p^b-1)/(p-1)+2*(a-b)*p^b.
The contribution with eta=1 and xi!=1 is 2a, since each primitive one-variable level contributes 2. Also sum_(eta!=1) v_p(eta-1)=b, since the product of all such differences is l up to sign. Thus the valuation of the determinant in (2) is
    V(a,b)-2a-2b.
The two constituents have identical valuation formulas, not necessarily identical characteristic generators. Add the two contributions to obtain
    log_p #Sha(E/L)[p^infinity]
       = 4*((p+1)*(p^b-1)/(p-1)+(a-b)*p^b-a-b).           (3)
This also holds for b=0 as established above. It is an exact order, not a heuristic based on leading Iwasawa invariants. It uses no equality between complex and p-adic leading coefficients.

The p-rank is also exact. Reduce the two coinvariant relations modulo p. They act by T^m=Y^m B(Y)^m and Y^l. Since B(Y) is invertible and m>=l, their joint image on M/pM is exactly Y^l (M/pM). Hence the dimension of Q_L/pQ_L for one constituent is 2l. The full compact dual has rank four, so its torsion subgroup has p-rank
    dim_Fp Sha(E/L)[p]=4p^b-4.                              (4)
The free quotient splits over Z_p, making this subtraction exact. For b=0 the result is zero. In particular a finite noncyclic quotient gives nonzero primary Sha, while every cyclic quotient gives zero.

For the full square layer L_n with a=b=n, the formulas become
    log_p #Sha(E/L_n)[p^infinity]
         =4*(p+1)*(p^n-1)/(p-1)-8n,
    dim_Fp Sha(E/L_n)[p]=4p^n-4.
At n=1 the order exponent equals the p-rank 4p-4, so the entire finite primary group is elementary abelian: (Z/5)^16 for E_34, (Z/13)^48 for E_210. At n=2 the order exponents are 128 and 768, and p-ranks are 96 and 672, respectively. These determine orders and p-ranks, but do not determine the full invariant factors in higher layers. The restrictions of the primary groups remain injective by HEAT-019.

## 5. Checks and limits

The companion JavaScript code independently builds the endomorphism C_m in (2) for the model B=[[0,d],[1,0]] with d a nonsquare mod p. It reduces polynomial powers modulo nu_l over Z, constructs the full integer matrix, computes its determinant by exact fraction-free Bareiss elimination, and verifies its p-adic valuation against (3) per constituent and the independently summed primitive character counts. Five models at p=5,13, (a,b)=(1,1),(2,1),(2,2) (the largest p=13 case omitted) executed PASS; sizes up to 48. This verifies determinant/character-count arithmetic, not the actual matrices B(Y) of the two elliptic curves, which have not been computed. The mod-p rank formula follows by the exact module argument; the script checks its numerical outputs for the fixtures. No actual higher-layer number-field Sha group was directly computed, no full Node suite or independent proof-assistant verification ran. No external theorem is newly proved.

- HEAT-020 added to ORIGINAL-PROOFS.md, priority pending. The specific application and exact formulas need independent review; no claim of worldwide originality.
- This is a deduction about primary Sha under the inherited HEAT-018/019 arithmetic and integral main-conjecture inputs, with Greenberg's theorem now explicitly supplying the missing freeness. No full Sha order or absolute BSD leading coefficient is obtained. The base complex ranks of E34 and E210 were previously known. Relative complex leading coefficient comparison requires a separately justified interpolation/period/Gauss-sum and regulator calculation, including local factors in the higher fields. The general rank-two converse remains open.
