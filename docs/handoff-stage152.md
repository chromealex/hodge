# HODGE — stages 151–152: divided derivative transport and final exponential clearing bound

Base: 02d7619baa1b6ff800e9f7dcd7d6fcda04656628 (stage 150).

Scope. Prove an all-order exponential sufficient denominator bound for the divided derivatives of the reciprocal hypergeometric module, including the first five parameter coefficients, and propagate it through the Rodrigues–Bezout reduction to the fixed 26-value system. The explicit Frobenius fundamental matrix at the maximally unipotent point is used rather than an unproved integrality property of the recurrence. We also obtain a qualitative exponential bound on coefficient sizes. Neither bound supplies the required small integer forms. No independence of evaluated rows or special-value theorem is established. This completes the interrupted stages 151–152.

## 1. Stage 151: an explicit Frobenius fundamental matrix

Write theta=x d/dx, a_l=l/6, l=1,...,5. Let S(e,x) be the generating series from stage 138 and S_j=[e^j]S for 0<=j<=4. All computations with the parameter e below are in Q[e]/(e^5) unless otherwise specified. The scalar equation is

    ((theta-e)^5-x prod_l(theta-e+a_l)) S(e,x)=0 mod e^5.

For e=0 the operator is denoted L_0. In the jet basis of theta powers 0,...,4 its first-order system is theta f=A_0(x) f, with the first four rows the shift rows and the last row x/(1-x) times the coefficients of degree 0,...,4 of prod_l(v+a_l). In particular trace A_0=(5/2)x/(1-x). In the parameter jet basis F_i=(theta-e)^i S, i=0,...,4, the system is theta F=A(e,x) F, A(e,x)=A_0(x)+e I. The numerator (1-x) A has entries of degree at most one in x.

On a branch near x=0 with a chosen logarithm, the five scalar functions [e^j](x^(-e) S(e,x)) solve L_0=0: the inhomogeneous term in the untruncated equation is (-e)^5 x^(-e). Set

    H_(i,j)(x)=[e^j] ((theta-e)^i S(e,x)),   0<=i,j<=4.

This is an analytic matrix at x=0 with H_(i,j)(0)=(-1)^i delta_(i,j). Let N be the 5-by-5 matrix with -1 on its first superdiagonal and zero elsewhere. The fundamental matrix of the theta-jet system for L_0 is

    Y(x)=H(x) exp(N log x).

Indeed coefficient extraction of x^(-e) yields precisely the upper triangular logarithm matrix on the right, and each column is the theta-jet of a scalar solution. The determinant of the logarithm matrix is one; H(0) has determinant (-1)^(0+1+2+3+4)=1, so Y is invertible on a punctured neighborhood. Jacobi's determinant identity and the trace above imply

    theta det H = (5/2) x/(1-x) det H,
    det H=(1-x)^(-5/2),

with the analytic branch equal to one at zero. No approximation to a period matrix is used. This determinant is for the Frobenius fundamental matrix, not for the Hodge comparison torsor at a special point.

## 2. Denominators of the divided derivative transport

Use d_m=lcm(1,...,m), d_0=1. The coefficient arithmetic of stage 142 gives

    6^(6m) d_(6m)^j [x^m] S_j(x) in Z.

Applying theta multiplies coefficients by integers; expanding (theta-e)^i gives integer binomial coefficients. Hence the same bound holds in column j of H for each coefficient of degree m. For the inverse matrix H^(-1), the adjugate entry in row j is a determinant using the other four columns, of total weight 0+1+2+3+4-j=10-j. Convolution of degree-m coefficients preserves the product 6^(6m) and uses d_(6m) for all harmonic denominators. Multiplication by (det H)^(-1)=(1-x)^(5/2) adds no extra base: its coefficients of degree m have denominator dividing 4^m, which divides 6^(6m). Indeed (1-x)^(5/2)=(1-x)^2 sqrt(1-x); the coefficients of sqrt(1-x) for m>=1 are -2 Catalan_(m-1)/4^m. Thus

    6^(6m) d_(6m)^(10-j) [x^m] (H^(-1))_(j,i) in Z.

Introduce the Taylor variable z by replacing x by x(1+z). The exact fundamental transport for A(e,x), viewed formally modulo e^5, is

    T(e,x,z)=(1+z)^e H(x(1+z)) exp(N log(1+z)) H(x)^(-1).

This follows from the fundamental matrix x^e Y(x) for A_0+eI, and cancellation of the chosen log x. Its coefficient T_r=[z^r]T gives x^r/r! times the r-th ordinary derivative of a solution vector, expressed in the original solution vector. In particular its first row reduces binom(theta,r) S. This interpretation uses the Taylor expansion of a solution, not an ordinary derivative in the parameter e.

We claim that the denominator clearing integer

    B_r=576 * 6^(6r) d_(6r)^14

suffices for [x^m e^h]T_r for 0<=m<=r and 0<=h<=4. To see the convolution weights explicitly, a matrix product term using column i of H and row j of H^(-1) requires j>=i, since the intervening log matrix is upper triangular. The weights of these two analytic matrices are i and 10-j. The log-matrix entry is (-log(1+z))^(j-i)/(j-i)!. Its coefficients through z^r have denominators dividing (j-i)! d_r^(j-i), and (j-i)! divides 24. The extra factor (1+z)^e contributes log(1+z)^h/h!, with denominator dividing h! d_r^h, h! dividing 24. Consequently the sum of harmonic weights is i+(10-j)+(j-i)+h=10+h<=14. Substituting x(1+z) for x in H uses integer binomial coefficients and introduces no denominators. All analytic matrix factors have total x-degree m<=r, so their exponential denominators divide 6^(6r). The two factorial denominators divide 24^2=576. This proves the claim.

The transport coefficient T_r has the form P_r(e,x)/(1-x)^r where P_r is a polynomial in x of degree <=r. In fact T_0=I and

    (r+1) T_(r+1) = theta T_r-r T_r+T_r A(e,x).

This follows by applying theta-r to binom(theta,r) acting on the solution vector. Substituting T_r=P_r/(1-x)^r gives the polynomial recurrence

    (r+1) P_(r+1)=(1-x)theta P_r + r x P_r
                  -r(1-x)P_r + P_r ((1-x)A).

Induction gives the stated degree bound. Hence multiplying the first r+1 Taylor coefficients of T_r at zero by (1-x)^r determines the entire P_r, with integer convolution coefficients. By the claim above B_r clears all P_r coefficients modulo e^5. At rational x=a/b in lowest terms, 0<a<b, homogenization in degree r shows

    D_r=576 * 6^(6r) d_(6r)^14 (b-a)^r

clears every entry of T_r(e,a/b) modulo e^5. This proves the sufficient denominator estimate at every order, not just for the tested finite range. In particular the divided derivatives do not require a separate factorial-growth denominator bound. It is not asserted that the displayed D_r is minimal.

## 3. Stage 152: propagate through the entire signed Rodrigues linear form

From stage 150 the normalized shifted operators tilde U_n and tilde V_n, in the basis binom(theta,r) and modulo e^5, have coefficient denominators dividing d_(6n)^9 and 6^(6n) d_(36n)^14 respectively, with r<=5n-1. Thus the latter factor clears both operators. Their action on S and the shifted truncated tail

    x^(-n)(S(e,x)-sum_(k=0)^(n-1)m_k(e)x^k)

equals J_n(e,x), by stage 148's exact Bezout identity. Here m_k are the hypergeometric moments, and the factor c_n is already included in the tilde operators. The theta derivative of J_n uses at most r=5n because

    theta binom(theta,r)=r binom(theta,r)+(r+1) binom(theta,r+1).

The one sufficient integer

    B=576 * 6^(30n) d_(30n)^14 (b-a)^(5n)

clears all T_r at the rational point for r<=5n. For derivatives of x^(-n)S use Taylor transport: relative to the expansion variable z, the prefactor is x^(-n)(1+z)^(-n). The binomial coefficients of the latter series are integers. The value x^(-n)=(b/a)^n introduces at most a^n, so B a^n clears the transport of the shifted series. For the rational correction x^(-n) sum_(k<n)m_k(e)x^k, a divided derivative multiplies the k-th term by binom(k-n,r), again an integer. The coefficient arithmetic bounds the parameter moment denominator by 6^(6k) d_(6k)^4, while x^(k-n) has denominator dividing a^n. Hence B a^n also clears the rational correction. The change between (theta-e)^i S and theta^i S uses only integer binomial coefficients and powers of e, adding no denominator.

Combining the two stages, a common sufficient integer for every rational coefficient of each linear form [e^j]J_n and [e^j]theta J_n, j=0,...,4, at a/b is

    K_n=576 * 6^(36n) d_(36n)^28 (b-a)^(5n) a^n.

It clears the coefficients of the rational constant and of all 25 jets theta^i S_j, 0<=i,j<=4. All products here are in the truncated parameter ring and no factorial from a change of derivative basis is needed. This is a conservative all-orders bound for the particular reduction, not a computed minimal denominator.

The elementary exponential lcm bound d_m<=8^m can be used to see K_n grows at most exponentially. For completeness, d_m divides d_ceil(m/2) times binomial(m,floor(m/2)): each prime power above ceil(m/2) requires at most one additional factor of its prime, supplied by the binomial valuation. This yields d_m<=8^m by induction, handling m=1,2 directly. We do not need an asymptotic prime number theorem.

The upper bound is vastly too large to combine directly with the stage-148 analytic estimate O(n(x/4)^n). In particular the quantity K_n*(x/4)^n does not tend to zero: even omitting the lcm factor, its geometric base 6^36 (b-a)^5 a x/4 exceeds one at both specified rational arguments. This comparison shows failure of the sufficient bound as a proof method, NOT divergence of the actual reduced-denominator-scaled error. It remains possible that true arithmetic cancellation produces much smaller evaluated integer forms.

## 4. Qualitative coefficient-height bound and its limitation

One can also establish exponential upper bounds for the absolute values of the rational coefficients before integer clearing. We record the argument to distinguish this qualitative bound from the much stronger quantitative inequality needed for transcendence.

In the Hermite interpolation formula of stage 150 the normalized node value has absolute value at most 2^(6n) 2^(10n), from the binomial formula and the bound binom(m,k)<=2^m. Its Taylor coefficients through h^4 e^4 are bounded exponentially: on fixed circles |h|,|e|<=1/48, every relative numerator factor is bounded by 1+1/24, and each inverse denominator factor by 1/(1-6/48). There are O(n) factors, hence the Cauchy bound is exponential for fixed orders. The inverse cardinal-polynomial factor has a corresponding bound since the node distances are integers. At the integer samples m=0,...,5n-1, the binomial expressions for L_k(m-e) have absolute values at most exponential uniformly on the same e circle: their generalized binomial factors of degree b<=n can be bounded by (8n)^b/b!, which is at most (8 exp(1))^n times an exponential constant (use b! >= (b/exp(1))^b, or the exponential series at 8n). The other factors of degree <=4 grow polynomially. Thus the normalized U samples and their first five parameter coefficients have exponential bounds. For the V samples, use the defining ratio identity of stage 150: the quotient A_n(m-e)/D_n(m-e) has modulus <=1 on |e|<=1/48 since each shifted numerator factor has modulus <= its corresponding denominator lower bound, and the same is true of N_n(m-e,e)/D_n(m-e) for m>=n; it is zero for m<n. The normalization c_n<=1. Cauchy gives exponential bounds for the V samples as well. Finite differences multiply these bounds by at most 2^(5n), giving exponential bounds for the Newton coefficients.

At either fixed rational point x, the transport T is holomorphic in z on some disk of radius R>0 around zero and in e near zero, since x is an ordinary point of the differential system. This follows directly by solving the first-order system locally, or from the displayed fundamental transport. Its divided derivative matrices T_r are bounded by C R^(-r) for fixed parameter coefficients by Cauchy. The shifted transport contributes (1+z)^(-n) and x^(-n); on a fixed disk of radius smaller than min(R,1/2), the modulus grows at most exponentially in n. The finite rational correction has the same qualitative bound by its moment coefficients and binomial expansion on that disk. Summing O(n) Newton terms gives an exponential bound on all rational coefficients of the reduced linear forms. Multiplication by K_n still gives an exponential height bound for the resulting integers.

No sufficiently small explicit exponential constant has been obtained. Exponential height alone does not establish a useful inequality with the known remainder estimates. Nor does it establish nonzero determinants of the evaluated rows. Even independence of the 26 values, were it shown, would not by itself give algebraic independence of their products with the logarithm and pi needed for the Wronskian relation. The required arithmetic smallness and the passage to the actual Hodge relation remain unresolved.

## 5. Verification and research decision

Run from the repository root:

    node audit/stage152-divided-transport.mjs

The script independently constructs the polynomial numerator recurrence with rational arithmetic modulo e^5 and checks coefficient denominator divisibility and evaluation at both rational points for orders 0 through 12. It was executed in the JS tool runtime with PASS for 14625 counted comparisons. The all-order proofs of the determinant, transport bound, and final clearing estimate are given above; the finite test does not execute the full Rodrigues operator reduction or establish actual minimum denominators, arithmetic smallness, independent rows, or irrationality. No historical full regression, CI run, or independent referee review. The previous period, Barnes, and Hodge-relation identifications remain dependencies.

This completes the proposed exponential arithmetic control through differential reduction, but does not close the proof gap. Increasing the finite test cutoff is not a substitute for a quantitatively adequate integer smallness and rank theorem. Neither ordinary invariant Hodge rank is determined; both remain 0 or 1. The general Hodge conjecture remains open. No priority claim.

Files: this handoff, the exact transport audit and README summary.
