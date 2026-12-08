# BSD — Eisenstein norm divisor switching and projective Type II correlations

Follow-up to theory-constructive-genus-three-joint-divisor-lattices.md at dd4f2a1c. We obtain a genuine separated-weight bilinear character bound for factors of the quadratic norm. The exceptional complete correlations are classified exactly by a six-element torus subgroup; at split primes the multiplicative Fourier transform reduces to six ordinary Jacobi sums. We do NOT control the other six prime weights after switching divisors, the full long-divisor correlation, or conductor-scale nonvanishing. This is a new local analytic tool with an explicit range limitation, not a proof of BSD.

## 1. Exact norm switching

Retain the binary form
    D(m,n)=mn(m-n)(m+n)(3m-n)(3m+n)(3m^2+n^2).
Use s=sqrt(-3), O=Z[(1+s)/2] and z=n+m*s. Then Q=N(z)=n^2+3m^2. The Eisenstein ring O is Euclidean for its norm: its triangular lattice has covering radius <1, so a quotient in Q(s) can be rounded to an algebraic integer with remainder norm strictly smaller than the divisor norm. It is therefore a PID and UFD; odd rational primes other than 3 split or are inert according to (-3/p). See also On Eisenstein Integers Modulo n, International Mathematical Forum 5 (2010), 1075–1082, introduction, https://eacademic.ju.edu.jo/eabuosba/Lists/Published%20Research/Attachments/11/On%20Eisenstein%20Integers%20Modulo%20n.pdf (search excerpt checked).

On the original progression n and Q are prime to 2 and 3. Restrict here to primitive (m,n), gcd(m,n)=1; the actual prime tuples of the prior note satisfy this. If an odd rational prime p other than 3 divided both z and its conjugate as a prime ideal of O, then that ideal would divide 2n and 2ms. As 2 and s are units at p, this would force p|m,n (rational integers reducing in the residue field), impossible. Thus no inert prime divides Q, and for every split prime dividing Q exactly one of its two conjugate prime ideals divides (z). Its ideal valuation is exactly the exponent of the rational prime in Q. In particular every positive divisor d|Q corresponds to a UNIQUE ideal divisor of (z) of norm d. Choose a generator z1 of that ideal in a fixed half-open 60-degree angular sector, and put z2=z/z1. Then
    z=z1*z2, N(z1)=d, N(z2)=Q/d.
The sector chooses one generator among the six units of O. This gives an exact switching of norm divisors to algebraic-integer pairs with a canonical first factor, not a replacement of Q by independent prime values. Conversely every such factorization with original z integral in Z[s] and primitive yields the associated divisor. It applies to composite Q as well as primes. Restricting to primitive pairs is a hypothesis; composite nonprimitive terms in the previous full expansion have not been estimated by this switch.

The other six linear prime candidates, the original affine congruences, and the region remain conditions on the PRODUCT z1*z2. For example, writing z_i=n_i+m_i*s (half-integer coordinates are allowed in O),
    n=n1*n2-3*m1*m2, m=n1*m2+m1*n2.
Thus the other von Mangoldt factors become genuinely coupled bilinear arguments. A separated-weight estimate below does not automatically estimate their product.

## 2. Torus and six-element exceptional subgroup

For p>=11 let A_p=F_p[s]/(s^2+3), an etale quadratic algebra. Define the finite torus
    T=A_p^*/F_p^*,
of order t_p=p-(-3/p). It is cyclic: it is F_p^* in the split case via the ratio of the two coordinates, and F_(p^2)^*/F_p^* otherwise. Identify T with the projective directions of (n,m) where Q!=0. The character
    g([z])=(D(m,n)/p)
is well-defined because D has homogeneous degree eight. Its only zeros on T are the six rational linear branch directions. The missing two norm-zero directions when p splits have character zero on the full projective line, so
    sum_T g = -A_C(p) = -2*a(p)-b(p) =: S_p,
    sum_T g^2=t_p-6.
Here a(p),b(p) are the traces of y^2=x^3-x and y^2=x^3+27x, as proved in the earlier CM decomposition. Put mu=S_p/t_p and G=g-mu on T. This is the torus mean, NOT the conditional mean S_p/(t_p-6) on the seven-prime tuples.

The coefficient of s in (n+m*s)^6 is
    6mn(n^2-m^2)(n^2-9m^2).
Consequently D=Q times this coefficient divided by 6. Put h0=[3+s] in T. Since N(3+s)=12 and (3+s)^6=-12^3, multiplication by 3+s changes D by exactly -12^4. The six successive projective powers of 3+s have slopes m/n equal to 0,1/3,1,infinity,-1,-1/3, in that order. All are distinct modulo p>=11, so h0 has exact order six and these are precisely the six linear branch directions. Denote the resulting subgroup by H6. Thus
    g(h0*z)=(-1/p)*g(z).
In particular when p=1 mod 4 the function is invariant under H6, and when p=3 mod 4 it has zero mean. The latter primes have a(p)=0 in our trace problem.

For w in T define the complete uncentered correlation
    C(w)=sum_(z in T) g(z)*g(w*z).
For w=h0^j in H6 the exact value is (-1/p)^j*(t_p-6). For w outside H6 the two sets of six linear zero directions are H6 and w^(-1)H6, which are disjoint. The product D(z)*D(w*z) has its norm factors in a square up to the nonzero constant N(w), since the norm is multiplicative. Remove this square; the remaining binary polynomial is a nonzero constant times the product of twelve DISTINCT linear factors on P^1. This describes a smooth genus-five double cover (branch degree twelve). On nonzero-norm directions the quadratic character agrees with the reduced polynomial, including its constant. The sum of that character on the full projective line is the negative Frobenius trace of the cover. The Hasse–Weil bound is 10 sqrt(p). The only excluded directions are at most two norm-zero directions, each of magnitude at most one. Hence uniformly
    |C(w)| <= 10 sqrt(p)+2, w outside H6.
For the standard squarefree character-sum / curve bound see Katz, Moments, Monodromy, and Perversity, introduction, https://web.math.princeton.edu/~nmk/mellin324book.pdf (search excerpt checked). The proof of this specific bound is the branch-divisor calculation above; there is no assumption of random character values.

The centered correlation C_G(w)=sum_T G(z)G(wz)=C(w)-S_p^2/t_p. At exceptional w it has absolute value at most t_p by Cauchy–Schwarz and sum G^2<=t_p. Elsewhere |S_p|<=6sqrt(p) from genus three, so |C_G(w)| <= 10sqrt(p)+2+36p/t_p <= 24sqrt(p) for p>=11. This last deliberately uniform constant also covers the small primes.

## 3. A separated-weight Type II estimate, all primes

For arbitrary complex weights alpha,beta on T, consider
    B=sum_(u,v in T) alpha(u)*beta(v)*G(uv).
Complete the v variable by Cauchy–Schwarz:
    |B|^2 <= ||beta||_2^2 * sum_(u,u') alpha(u)*conj(alpha(u'))*C_G(u'/u).
For every exceptional quotient h in H6, the sum of |alpha(u)*alpha(hu)| is at most ||alpha||_2^2 by Cauchy–Schwarz on the finite group. Applying section 2 yields
    |B| <= ||beta||_2 * sqrt(6*t_p*||alpha||_2^2
                                    +24*sqrt(p)*||alpha||_1^2).
The roles of alpha and beta can be exchanged. This is a true arbitrary separated-coefficient inequality, not a claim about a jointly weighted product. The torus mean contribution for the uncentered g is exactly mu*(sum alpha)*(sum beta).

## 4. Stronger spectral bound for split primes

If (-3/p)=1, choose s0 in F_p with s0^2=-3 and put
    r=(n+s0*m)/(n-s0*m).
This identifies T with F_p^*. The norm and the coefficient-of-s formula give
    g(r)=chi(r*(r^6-1)/(12*s0)),
where chi denotes the quadratic character extended by zero. Indeed D=(z_plus*z_minus)*(z_plus^6-z_minus^6)/(12*s0) and the removed factor z_minus^8 is a square. Let rho be any multiplicative character of F_p^*. The unnormalized Fourier coefficient with the plus-character convention is
    sum_r rho(r)*g(r) = chi(1/(12*s0))*sum_r (rho*chi)(r)*chi(r^6-1).
If rho*chi is nontrivial on the sixth roots of unity, the sum vanishes by averaging over that subgroup. Otherwise cyclicity gives a multiplicative character psi with psi(r^6)=(rho*chi)(r). Substituting y=r^6 gives the exact formula
    sum_r rho(r)*g(r)
       =chi(-1/(12*s0))*sum_(xi^6=1) J(psi*xi,chi),
where J(A,B)=sum_(y in F_p) A(y)*B(1-y), all multiplicative characters (even the trivial one) extended by zero at zero. In fact 6 times the indicator of the sixth powers on F_p^* is sum_(xi^6=1) xi(y).

Every summand has magnitude <=sqrt(p): if A,chi,A*chi are nontrivial this is the Gauss-sum identity J(A,chi)=tau(A)*tau(chi)/tau(A*chi) and |tau(A)|=sqrt(p), obtained by additive orthogonality. If A is trivial or A*chi is trivial, direct substitution in the Jacobi sum gives magnitude one. Thus every Fourier coefficient has magnitude <=6sqrt(p). Subtracting the mean sets the trivial coefficient to zero and leaves all others unchanged. Finite-group Plancherel, with these unnormalized Fourier coefficients as convolution eigenvalues, proves the stronger bound
    |sum_(u,v) alpha(u)*beta(v)*G(uv)|
      <=6sqrt(p)*||alpha||_2*||beta||_2.
The use of uv rather than u/v just inverts one of the weight arguments and does not change its norm. No analogous Jacobi-sum formula at nonsplit primes is needed or asserted here.

## 5. Consequence for norm-divisor blocks and the remaining barrier

Suppose z1,z2 run over primitive Eisenstein integers of norms in [U,2U],[V,2V], with U*V comparable to X and separated complex weights bounded by X^epsilon. Here primitive means no rational integer >1 divides the integer in O. Both factors in section 1 are primitive since their product is. There are O(U),O(V) such elements by the triangular lattice count. Assume p>4*max(U,V), so no norm in the block is divisible by p and the map to T has fibers of size at most two. To see the fiber bound, write elements in the integral basis (1,omega), omega=(-1+s)/2. Two equal projective residues have coordinate determinant divisible by p. Its absolute value is <=(2/sqrt(3))*sqrt(N(z)N(z'))<=4U/sqrt(3) in the first block, hence <p. The determinant is zero, so the two primitive integer vectors differ only by a sign. The same proof applies to the second block. Therefore the weights aggregated by torus classes have squared l2 norms O(U*X^(2epsilon)), O(V*X^(2epsilon)) and l1 norms O(U*X^epsilon), O(V*X^epsilon).

For the centered character on the product z1*z2, section 4 gives at split primes
    |B| << X^(2epsilon)*sqrt(p*U*V).
At all primes section 3 gives
    |B| << X^(2epsilon)*sqrt(U*V)*(sqrt(p)+sqrt(min(U,V))*p^(1/4)).
We used the freedom to exchange the factors for the second estimate. In particular for balanced blocks U,V comparable to sqrt(X), after division by U*V both estimates save a power for sqrt(X)<<p<=X^(1-delta), for fixed delta>0 and sufficiently small epsilon. This is pointwise cancellation for a separated norm block. It is not a bound for the full Type II term: the coupled weights, admissibility and product region of section 1 need their own estimates. Even if these losses were removed, pointwise savings in this range do not by themselves establish the weighted first-prime correlation through X^(16/3+epsilon) required by the previous explicit-formula criterion. No claim is made that summing these inequalities solves that criterion. The simple use of these bounds for larger p loses its saving.

## 6. Handoff and verification

- New symbolic results: exact primitive norm divisor switching in the Eisenstein PID; a six-element projective branch subgroup; sharp classification of exceptional correlations and a Weil bound for all others; arbitrary separated-weight bilinear estimate; exact Jacobi-sum Fourier transform and improved spectral estimate at split primes.
- Executed independent finite-field sanity checks on 27 primes from 11 to 127: 1,704 generator transformation identities, 1,704 complete correlations (exact exceptional values, Weil inequalities elsewhere), and 846 split-coordinate identities at 13 split primes. All PASS. The checked identities and bounds have uniform symbolic proofs independent of the finite range. A standalone check script is committed.
- No repository-wide test suite, formal proof checker, or numerical L-function evaluation was run. No bound for the full sevenfold weighted long-divisor term or growing-prime correlation on actual prime tuples has been proved.
- Next: a genuinely coupled bilinear analysis for the six other von Mangoldt weights after norm switching, or an independent analytic route. This stage neither proves infinite analytic rank two nor GRH, the full BSD leading-coefficient formula, or general BSD. No originality claim.
