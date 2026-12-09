# BSD-STRING-05 — CM attractor plane, exact tensor factorization and twist invisibility

Base 012cea74d536c003f39448acdae86fed55de6ceb. Goal: identify an actual arithmetic relation between the string-inspired attractor construction and the rank-two elliptic leading term, not assume a physical entropy formula proves BSD. We obtain a precise split of the eight-dimensional tensor summand, its integral charge lattice, and a twist-invariance obstruction for classical normalized periods. This is a result about the indicated summand and classical normalized central charge on the product, not the entire third cohomology of an unspecified resolution, nor a computation of quantum black-hole entropy. No new Sha primary vanishing or proof of the BSD leading-coefficient formula.

## 1. Setup and prior art

Let d be a positive squarefree integer, E_d:y^2=x^3-d^2 x, K=Q(i), and A_d=E_d^3. The sign group G from STRING-03 acts on A_d preserving the holomorphic volume form. Over characteristic zero the Kunneth tensor summand U=H^1(E_d)^{tensor 3} is G-invariant. We work with this particular summand, not all H^3 of a crepant resolution. In particular exceptional divisors of resolutions can contribute additional H^3, and we neither count nor discard them in a claim about a full zeta function.

Sources actually retrieved in this turn:
- Gregory Moore, Arithmetic and Attractors, arXiv:hep-th/9807087, https://arxiv.org/abs/hep-th/9807087, abstract (CM elliptic products in attractor compactifications); companion Attractors and Arithmetic, hep-th/9807056.
- P. Candelas, X. de la Ossa, M. Elmi, D. van Straten, A One Parameter Family of Calabi-Yau Manifolds with Attractor Points of Rank Two, JHEP 10 (2020) 202, https://arxiv.org/abs/1912.06146, abstract; rank-two attractor Hodge splitting and critical L-values for their specific families.
- Candelas, de la Ossa, McGovern, Classical weight-four L-value ratios as sums of Calabi-Yau invariants, SciPost Phys. 18 (2025) 181, https://arxiv.org/abs/2410.07107, abstract; ratios and conjectural Gromov-Witten identities, discussion of nonzero rank. We do not apply their specific period formulas to our product.
- Cynk–Hulek, Construction and examples of higher-dimensional modular Calabi-Yau manifolds, https://arxiv.org/abs/math/0509424, abstract. Standard CM induction and Kunneth decomposition are used below.
- LMFDB https://www.lmfdb.org/EllipticCurve/Q/32/a/3, actual curve record y^2=x^3-x, both ranks zero. Its analytic rank and Mordell-Weil rank are used only as the known rank-zero comparison. For E34 both ranks two are inherited from earlier project results; additionally the retrieved LMFDB data for the isogenous curve 18496.j1 report rank and analytic rank two. To see the isogeny explicitly, translate E34 by x=u+34, giving u^3+102u^2+2312u; quotient by (0,0) gives x^3-204x^2+1156x, then translate x=z+68 to get z^3-12716z-550256. The retrieved record is https://www.lmfdb.org/EllipticCurve/Q/data/18496.j1 . No assertion about Sha from a numerically inferred analytic Sha is used.

Only abstracts, ordinary HTML and indexed excerpts were retrieved, no PDF was opened as a document. The CM and rank-two attractor ideas are established prior art. The following explicit product-lattice calculation and application to the project's curve are deductions, with no priority claim.

## 2. Rational projector and arithmetic decomposition

In any characteristic-zero realization, denote by J_i the endomorphism induced by multiplication by i on the i-th H^1 factor. On U the J_i commute and J_i^2=-1. Individually they are defined over K; the products J_1 J_2 and J_1 J_3 are defined over Q as endomorphisms of the representation, since complex conjugation sends each J_i to -J_i. The idempotent

    P = (1-J_1 J_2)(1-J_1 J_3)/4

is thus rational and Galois-equivariant. In Hodge realization it selects precisely H^(3,0) and H^(0,3), since on complex H^1 the two J eigenvalues are i and -i, and the two factors require all three signs to be equal. It defines a rank-two rational Hodge plane. The other three simultaneous eigenspaces have Hodge types (2,1),(1,2). All four planes are Galois-stable in the l-adic realization.

Let V_d denote the two-dimensional elliptic compatible representation, with good Frobenius determinant ell (Tate convention N denotes the norm character with Frobenius ell). Over K, V_d is the direct sum of the Hecke character psi_d and its conjugate, with psi_d psi_d^c=N|_K. Pair the eight tensor words by simultaneous exchange of the two characters. The all-equal words give W_d=Ind_K^Q(psi_d^3). Each of the other three pairs gives Ind_K^Q(psi_d^2 psi_d^c)=V_d tensor N. The pairing is actual induction: each word and its conjugate are interchanged by a representative of Gal(K/Q), whose square acts through the prescribed inducing character. Thus as compatible representations

    U_d = W_d direct sum (V_d tensor N)^{direct sum 3}.

This gives the finite L-function identity

    L(U_d,s)=L_K(psi_d^3,s) L(E_d,s-1)^3.                  (1)

Here L_K means the Hecke L-function over K, equivalently the L-function of W_d over Q. Use genuine local factors also at bad primes, by representation induction and direct sum; if an imprimitive convention is used, omit the same bad factors consistently on both sides. At a good prime ell let a=a_ell(E_d), alpha+beta=a and alpha beta=ell. The reciprocal polynomial of the tensor Frobenius is exactly

    (1-(a^3-3 ell a)T+ell^3 T^2)
      (1-ell a T+ell^3 T^2)^3.

The elliptic factor therefore belongs to the complement of the rank-two attractor plane. In particular a formula for the periods of W_d alone is not the asserted equality between elliptic leading coefficient and regulator.

At d=34 let r_3=ord_(s=2) L_K(psi_34^3,s). Hecke theory provides its holomorphic L-function (nontrivial infinity type three); no value of r_3 is assumed or computed here. Put c_3=L_K^(r_3)(psi_34^3,2)/r_3!. From the established analytic rank two of E34, (1) gives

    ord_(s=2) L(U_34,s)=6+r_3,
    L^(6+r_3)(U_34,2)/(6+r_3)! =
        c_3 * (L''(E34,1)/2!)^3.

These are Taylor identities, independent of Sha finiteness. They neither evaluate c_3 nor identify the real regulator. In particular the sixth derivative need not be the leading derivative if r_3>0.

## 3. Integral plane and normalized classical charge

Work on the product over C. For E_d(C), choose the positively oriented integral cohomology basis e,f with integral e wedge f=1, and square-lattice complex structure, so its holomorphic class is a nonzero scalar times e+i f. A common scaling of a holomorphic differential does not change the normalized central charge. Use e_j,f_j on the three factors, with tensor monomials interpreted as ordered wedge products. Set

    omega=(e_1+i f_1)(e_2+i f_2)(e_3+i f_3)=u+i v.

Products here mean wedge products in the specified order. The real and imaginary parts u,v are integral, with disjoint supports (even/odd numbers of f), and all nonzero coefficients are +/-1. Each support has a coefficient equal to 1, so the integral points in their rational span are exactly Z u + Z v. Direct expansion with the alternating cup form gives

    integral_A u wedge v=4,
    i integral_A omega wedge conjugate(omega)=8.

For an integral class gamma=a u+b v, with a,b in Z, the classical normalized charge in this explicitly fixed product convention is

    Z(gamma)= (integral_A gamma wedge omega) /
              sqrt(i integral_A omega wedge conjugate(omega)),
    |Z(gamma)|^2=2(a^2+b^2).

Thus the rational Hodge plane satisfies the classical Hodge-plane attractor condition for every nonzero such charge; under the usual two-derivative BPS entropy convention S=pi |Z|^2 this would give 2 pi(a^2+b^2) in the product normalization. We assert the exact normalized Hodge-theoretic expression, not a fully specified four-dimensional compactification, the integral charge lattice of a particular resolved quotient, quantum corrections, or existence of a physical solution for every charge. Pullback on a quotient may change the normalization of cup integration and integral charge quantization.

For each choice s2,s3 in {+1,-1}, expand (e_1+i f_1)(e_2+s2 i f_2)(e_3+s3 i f_3)=u_s+i v_s. These are the other simultaneous rational eigenspaces as well as the attractor plane. Each has saturated integral lattice Z u_s+Z v_s. Their pairings are 4 s2 s3 and different planes are orthogonal. The eight column vectors in the standard tensor basis have ordinary Euclidean Gram matrix 4 I_8 (two four-by-four Hadamard blocks up to signs and reordering). Therefore the direct sum of the four saturated plane lattices has index sqrt(det(4 I_8))=256 in the full integral tensor lattice. For the individual attractor plane the alternating pairing matrix is [[0,4],[-4,0]], with discriminant group (Z/4)^2. This fixed denominator is geometric and must not be interpreted as an exponent of Sha. No equality of the integral direct sum with the full lattice is claimed.

## 4. Explicit obstruction to entropy-only arithmetic inference

For any positive squarefree d the isomorphism E_1 -> E_d over Q(sqrt(d)) maps (x,y) to (d x,d sqrt(d) y). It commutes with negation and transports the sign quotient over C. It rescales the indicated Weierstrass differential dx/(2y) by d^(-1/2), and the product holomorphic form by d^(-3/2). This scalar cancels completely from the normalized central charge magnitude. The marked integral complex Hodge lattice of the product and of transported complex resolutions is the same for all d. In particular the explicit charge plane and its normalized quadratic expression in Section 3 cannot distinguish d=1 from d=34.

The arithmetic Galois action does distinguish them. V_d=V_1 tensor chi_d, the quadratic character of Q(sqrt(d)); W_d=W_1 tensor chi_d because chi_d^3=chi_d. At ell=13, exact point enumeration gives a_13(E1)=6 and a_13(E34)=-6. Hence the corresponding cubic traces are -18 and +18, respectively. Their elliptic analytic ranks are 0 and 2, despite identical normalized classical charge expressions. This is a counterexample to any universal rule recovering the elliptic analytic rank solely from these complex attractor data, not a counterexample to Moore's work or any established string duality. It is not a claim that the full arithmetic motive or its L-function cannot distinguish twists. In fact (1) explicitly exhibits the differing factors.

The unnormalized rational differential carries a scale, and the rational Galois descent carries the twist. Neither should be silently dropped from a proposed arithmetic period comparison. Additional arithmetic input, such as a regulator-bearing cycle or extension rather than just the pure holomorphic plane, is necessary. A numerical equality of entropy and an L-value for a particular curve would not supply that input.

## 5. Checks, limitations and handoff

The companion string-attractor-cm-check.mjs checks the integral projectors, four plane bases, polarizations and index. It independently counts points over every odd good prime below 100 for d=1,5,34, builds the full eight-dimensional tensor matrix of a Frobenius companion matrix, computes its reciprocal characteristic polynomial by exact Newton identities, and verifies the factorization above. 70 good (d,ell) cases and 790 counted exact assertions PASS in the connector JavaScript runtime. These are exact checks of lattice identities and finite Euler factors, not numerical evaluation of global analytic derivatives, an independent rank certification, proof-assistant verification, or computation of the zeta function of a chosen crepant resolution. The all-prime identity follows from the representation proof, not extrapolation. No repository-wide test suite or independent expert review. Known CM decompositions and attractor facts are acknowledged; specialized lattice calculation and the twist-invariance application have not been comprehensively novelty-audited.

Next STRING-06: evaluate the cubic Hecke factor at its center (or its first nonzero derivative if it vanishes), with a rigorous analytic certificate and correct conductor/root number. Then investigate arithmetic cycles or motivic extensions in the (2,1)+(1,2) complement instead of treating the classical entropy as an elliptic regulator. The latter identification is not supplied by the tensor factorization. No new Sha primary component closed, no BSD proof.
