# Stages 55–56 — explicit middle convolution and an Euler cyclic cover

## Status and prior work

An important literature correction: the existence and geometric construction of the spin lift for the sextic Dwork family are already treated in **Example 3.5 of Stefan Patrikis, Generalized Kuga-Satake theory and rigid local systems I: the middle convolution**, arXiv:1407.1942, published 2016, DOI 10.1017/CBO9781316387887.016. The present stage reproduces this construction by exact matrix calculations in the particular companion/spin basis used by our project, not a novelty claim. We consulted the publisher record, preprint abstract and the full-text transcript at https://studylib.net/doc/11279152/generalized-kuga-satake-theory-and-rigid-local-systems-i-... (Example 3.5 and Theorem 3.2). The primary PDF at https://arxiv.org/pdf/1407.1942 was not retrievable in the browser in this run. The published text remains the preferred source for external verification.

The explicit calculation gives an auxiliary hypergeometric system of rank four, its exterior square of rank six, and a quadratic middle convolution returning the spin system of rank four. It also gives an elementary cyclic-cover period model for the auxiliary hypergeometric system. None of this proves the missing comparison of **ordinary** rational Hodge endomorphisms with motivated or l-adic endomorphisms on the special fibers. The invariant rational Hodge rank is still unknown (zero or one). No proof of the general Hodge conjecture or priority claim.

## 1. Exact forward and reverse middle convolution

Use z=t^6, as in stage 54, with punctures 0,1,infinity. The earlier GSp4 lifts S_A,S_B satisfy multipliers 3,1. Choose

    A=-S_A/sqrt(3), R=A^(-1) S_B.

These are symplectic over K=Q(sqrt(3),i)=Q(zeta_12). Their product is S_B, so the tuple of local generators can be taken as (A,R,S_B^(-1)). The sign of A chooses the spin lift with eigenvalues eta,eta^(-1),i,-i, where eta=exp(pi*i/6), as used in Patrikis's example. R has eigenvalues +1,+1,-1,-1, and S_B is regular unipotent. The rank-five projectivized exterior-square system is unchanged by the scalar sign.

For two generators a,b of rank n, the multiplicative Dettweiler–Reiter convolution with character lambda uses the two 2n-by-2n block matrices

    B1 = [[lambda*a, b-I], [0,I]]
    B2 = [[I,0], [lambda*(a-I),lambda*b]].

The middle convolution is the quotient by K0+L0, where K0 is the direct sum of the fixed spaces of a and b embedded in the two blocks, and L0 is the common fixed space of B1,B2. These are invariant subspaces in the present calculation; the code checks invariance and constructs the quotient using exact row reduction and a full complementary basis. We only apply the algorithm with lambda=-1 to the two specified tuples, not a claim about all degenerate inputs. Reference for this multiplicative convention: Dettweiler–Reiter, Middle convolution of Fuchsian systems and the construction of rigid differential systems, and the block-matrix formulation in Oshima, Classification of Fuchsian Systems, section 3 (https://www.ms.u-tokyo.ac.jp/~oshima/paper/oshima00.pdf).

For the spin tuple A,R, the quotient has dimension 8-2-0=6. Denote the two quotient generators C,D. Twist by the rank-one quadratic system having monodromies -1,+1,-1 at z=0,1,infinity respectively. This gives (-C,D).

We identify this tuple directly, not merely by its local Jordan forms. Put

    f(T) = (T^2-i*sqrt(3)*T-1)(T^2+i*T-1),
    g(T) = (T-1)^4.

The roots of f are eta^2,eta^4,eta^7,eta^11. Let P,Q be the companion matrices of f,g, and let S=P^(-1) Q. All have determinant 1. S-I has rank one and square zero; Q is regular unipotent. For the pair P,S the third local generator is Q^(-1). The three GL4 centralizer dimensions, computed by exact linear equations over K, are 4,10,4. Their sum minus 16 is 2. The companion polynomials have disjoint roots, so Levelt's theorem gives the irreducible hypergeometric system and hence the indicated rigid tuple.

Use the exterior-square basis indexed by ordered pairs i<j of the standard rank-four basis. Compute exterior-square matrices by their 2-by-2 minors. Solve the simultaneous equations

    M*(-C) = wedge^2(P)*M,
    M*D    = wedge^2(S)*M.

The exact solution space has dimension one over K, and its nonzero generator is invertible of rank six. The code verifies the equations and determinant, using the algebraic-number-field domain in SymPy. This establishes the tuple isomorphism without needing to infer physical rigidity for the rank-six system.

For an independent reverse check, undo the quadratic twist on the exterior-square tuple, then apply the same MC_{-1}. The input now has rank six, with kernel dimensions 6 and 2, yielding 12-6-2=4. The resulting pair is directly intertwined with A,R by another invertible matrix; its intertwiner space is also one-dimensional. Thus the exact forward and reverse constructions reproduce the geometric spin local system. The arithmetic/motivated lift theorem of Patrikis applies to the family as already documented in his example; the matrix computation here concerns geometric monodromy over K, not an identification of arithmetic realizations by matching local spectra alone.

## 2. An explicit period model for the auxiliary rank-four system

In the variable x=1/z the auxiliary companion system is the hypergeometric equation

    [theta_x^4 - x (theta_x+1/6)(theta_x+1/3)
                       (theta_x+7/12)(theta_x+11/12)] F = 0,

where theta_x=x*d/dx. The conventional hypergeometric parameters are alpha=(1/6,1/3,7/12,11/12), beta=(1,1,1); the omitted fourth lower parameter is 1. In the z coordinate the semisimple conjugacy class at zero has eigenvalues exp(2*pi*i*alpha), and infinity is regular unipotent. The conifold class at 1 is the transvection. The companion tuple is the corresponding monodromy model up to the usual choice of loops.

For x near zero the normalized Euler integral is

    F(x) = (1/B0) integral over (0,1)^3
           product_(j=1)^3 [u_j^(alpha_j-1) (1-u_j)^(-alpha_j)]
           * (1-x*u_1*u_2*u_3)^(-alpha_4) du_1 du_2 du_3,

    B0 = product_(j=1)^3 Beta(alpha_j,1-alpha_j).

All alpha_j lie strictly between zero and one, so the integral converges for |x|<1. The beta integral and binomial expansion give

    F(x) = sum_(n>=0) c_n x^n,
    c_0=1,
    c_(n+1)/c_n=product_j(n+alpha_j)/(n+1)^4.

This is the exact holomorphic hypergeometric solution. The program checks the first 21 coefficients against independent rising-factorial calculations; c1=77/2592.

An explicit algebraic model for the integrand is the degree-12 cyclic cover

    y^12 = u_1^10 (1-u_1)^2
            * u_2^8 (1-u_2)^4
            * u_3^5 (1-u_3)^7
            * (1-x*u_1*u_2*u_3)^11,

on the complement of the zero factors. The rational algebraic three-form du_1 wedge du_2 wedge du_3 / y pulls back on the positive branch to the integrand above. On that open the cover is finite etale in characteristic zero (y is invertible); the deck action multiplies y by a twelfth root of unity.

For a period interpretation one can replace the three real interval paths by Pochhammer commutators about 0 and 1. For sufficiently small x their product avoids the additional divisor 1-x*u_1*u_2*u_3=0. The abelian deck character has trivial monodromy along each commutator, so the product of the three loops lifts to a closed three-cycle on the cover. The period is the Euler integral times a constant nonzero factor, the product of the one-variable Pochhammer factors; these are nonzero since the exponents alpha_j and 1-alpha_j are nonintegers. This establishes a concrete algebraic period model of the auxiliary hypergeometric equation; irreducibility identifies the resulting scalar solution system with the hypergeometric local system. It is not a claim that the full cohomology of this affine threefold has rank four or is pure of weight three.

The earlier theorem of Patrikis, together with the explicit exterior-square and convolution steps, gives the geometric/motivated construction of the spin lift. The cover here is an explicit starting model for its auxiliary hypergeometric period, not an explicit algebraic correspondence from the original sextic fourfold to a smooth projective spin realization. Such a correspondence, with its precise Betti and rational structures, is not constructed in this stage. In particular an isomorphism of local monodromy systems after extending coefficients must not be identified with an isomorphism of arbitrary rational Hodge endomorphism algebras at a special parameter.

## 3. Remaining obstruction

The two cases isolated at stage 54 remain: a rational self-adjoint 2+2 Hodge splitting or a self-adjoint real quadratic Hodge action on the rank-four spin Hodge model. The geometric construction alone is not a theorem that all such ordinary Hodge endomorphisms are motivated. Even a motivated correspondence matching the relevant Betti realizations, if constructed, would still need a result controlling their ordinary Hodge endomorphisms. The ordinary Hodge conjecture and the Mumford–Tate comparison in this weight are not being assumed.

Thus the earlier potentially-Tate obstruction, connected arithmetic group SO5, finite-height period certificates, and conditional algebraic/Hodge ranks are unchanged. The precise next task is to use the geometric spin model to seek a theorem about the two endomorphism cases, or construct and analyze the required Betti correspondence; the existence of the l-adic lift by itself does not resolve them.

## Reproduce

    python3 spin_convolution.py
    python3 -m unittest discover -s tests -p test_spin_convolution.py -v

Uses stage-54 spin_lift.py and SymPy 1.14.0. All calculations are exact; tests do not establish the external motivic theorem or comparison conjectures. Independent review remains necessary.
