# BSD — a geometric analytic-rank bound via returns of the modular parametrization

Follow-up to theory-rank-two-kato-transversality.md at 5f9a0b86. We audit the proposed Beilinson grading route, then establish a different, unconditional complex-analytic criterion using the fiber of the modular parametrization on the imaginary axis. In square conductor we strengthen it by separating the central CM orbit. This does not prove a uniform bound for the relevant fiber, nor a new rank equality for any specialization. No mathematical priority claim.

## 1. Audit: a determinant line is not the order of vanishing

M. Chida, On the equivariant Tamagawa number conjecture for CM elliptic curves, https://www.math.kyoto-u.ac.jp/~tetsushi/mw200705/chida_survey.pdf, p.5 (PDF index 4 visually inspected), states the order-of-vanishing conjecture (3.2) separately from the regulator exact sequence (4.1) and the rationality of the leading term (4.2). This distinction matters: the full ETNC contains more than a comparison of specialized determinant lines. Similarly, ordinary K2 Beilinson regulators of elliptic curves address L(E,2), not the central second derivative; see M. Asakura, Regulators of K2 of hypergeometric fibrations, Res. Number Theory 4 (2018), 22, Conjecture 5.1, p.21 (PDF index 21 visually inspected), https://eprints.lib.hokudai.ac.jp/repo/huscap/all/75259/K2-HG.v3.pdf . L(E,2) is in the absolutely convergent Euler-product half-plane and nonzero regardless of the central rank.

There is an elementary reason that merely using graded determinant lines does not resolve the problem. Over a characteristic-zero field k, consider two-term complexes
    k[[t]]^2 -- diag(t,t) --> k[[t]]^2
and
    k[[t]]^2 -- diag(t,t^3) --> k[[t]]^2.
They have the same specialized complex at t=0 (zero differential), the same cohomology dimensions and graded determinant line there, and identical leading scalar 1 after stripping off their respective orders. The determinant orders are 2 and 4. The first Bockstein, obtained by dividing the differential by t and reducing modulo t, is invertible in the first example and singular in the second. More generally the order of the determinant of t*A(t) is exactly two iff A(0) is invertible for a two-by-two matrix. Thus a rank-sensitive comparison would need a genuine deformation and comparison of its first or higher Bocksteins, not just of the specialized line. These examples are formal complexes, NOT elliptic curve L-functions or counterexamples to ETNC. The full conjecture has an explicit order assertion.

We did not find an established theorem producing the requisite common complex/p-adic deformation for the CM rank-two converse. We therefore change direction instead of claiming a regulator equality that has not been proved.

## 2. A real analytic primitive sensitive to the central order

Let E/Q be any modular elliptic curve of conductor N>1, root number +1, and L(E,1)=0. Its analytic rank is an even integer r=2m>=2. No GRH or finiteness of Sha is assumed. Let
    f(tau)=sum_(n>=1) a_n exp(2*pi*i*n*tau)
be the normalized weight-two newform, with real coefficients and a_1=1. Put Y=sqrt(N)/(2*pi), and use
    Lambda(s)=Y^s Gamma(s) L(E,s),
    W(t)=exp(t)*f(i*exp(t)/sqrt(N)).
The Fricke relation for sign +1 makes W(-t)=W(t); W is real analytic and rapidly decreasing at both ends. The usual Mellin identity gives, initially in the absolutely convergent half-plane and then everywhere,
    Lambda(1+z)=2*integral_0^infty W(t) cosh(z*t) dt.
See H. Darmon, Rational points on modular elliptic curves, Chapter 2, especially Corollary 2.15, p.20 (PDF index 29 visually inspected), https://www.math.mcgill.ca/darmon/pub/Articles/Research/36.NSF-CBMS/chapter.pdf .

Define the real primitive
    G(t)=integral_t^infty W(u) du
         =Y*sum_(n>=1) (a_n/n)*exp(-n*exp(t)/Y).
The last equality follows by termwise integration for each finite t, justified by exponential convergence. Since Lambda(1)=0, G(0)=0. The evenness of W and total integral zero give G(-t)=-G(t). For each j>=1, integration by parts gives
    Lambda^(2j)(1)=4*j*integral_0^infty G(t)*t^(2j-1) dt.
Boundary terms vanish by decay and t^(2j)=0 at zero.

The function G is eventually strictly positive. In fact the usual coefficient bound |a_n|<=tau(n)*sqrt(n)<=2n, including the bad-prime local factors, implies that for x=exp(t)/Y>=log(4),
    G(t)/Y >= exp(-x) - 2*exp(-2x)/(1-exp(-x))
              >= exp(-x)/3 > 0.
Thus all positive zeros of G lie in a bounded interval (indeed before log(Y*log(4))). G is real analytic at every finite t, and not identically zero by this estimate. Therefore its number of sign changes on t>0 is finite.

## 3. The sign-change theorem and its proof

The lower central derivatives vanish for j=1,...,m-1, so the signed measure t*G(t) dt on (0,infty) annihilates every polynomial in t^2 of degree at most m-2. Let s denote the number of sign-changing zeros of G on that interval.

Claim: s>=m-1. Otherwise let 0<t_1<...<t_s be all its sign-changing zeros and set P(x)=prod_(i=1)^s (x-t_i^2), with P=1 if s=0. Because G is positive in the tail, G(t)P(t^2) is nonnegative everywhere, including at the remaining zeros, and positive on a tail interval. Hence
    integral_0^infty t*G(t)*P(t^2) dt > 0.
But deg P=s<=m-2, contradicting the vanishing moments. This proves the claim without relying on signs of the individual Fourier coefficients. If s=m-1, the same integral equals the moment of degree m-1 by monicity and all lower vanishings, proving Lambda^(2m)(1)>0. Since the prefactor Y^s Gamma(s) is positive at 1, the first nonzero Taylor coefficient of L is also positive in that case.

Consequences:
    r_an <= 2*(s+1).
In particular, under L(E,1)=0 and sign +1, if G has no sign changes on t>0, then r_an=2, and L''(E,1)>0. Conversely analytic rank at least four forces a negative value of G on t>0 and at least one sign-changing zero there. This is stronger than merely restating L'' as a moment: it specifies a necessary geometric oscillation for any hypothetical counterexample. However nonnegativity of G is a sufficient condition only; rank two does not imply it by this argument. No such nonnegativity for the full rank-two family is proved here.

## 4. Translate the oscillation into a fiber of an algebraic map

Choose a Q-defined nonconstant modular parametrization phi:X_0(N)->E with phi(infinity)=O, and nonzero rational Manin constant c. One may compose the optimal parametrization with a rational isogeny to E if necessary. Its complex uniformization is
    phi(tau) = c*sum_(n>=1) (a_n/n)*exp(2*pi*i*n*tau) mod the period lattice.
This is Darmon Proposition 2.11, p.19 (PDF index 28 visually inspected), same source as above; no conjecture on c=1 is needed. Thus phi(i*exp(t)/sqrt(N)) is represented by c*G(t)/Y in the complex uniformization. Every zero of G gives a return to O. The converse is not required: a return may be a nonzero lattice period.

Distinct points on the positive imaginary axis are inequivalent under Gamma_0(N) for N>1. Indeed, if an integral determinant-one matrix with entries a,b,c0,d sends iy to another point of the imaginary axis, the equation
    a*c0*y^2+b*d=0
holds. If all four entries are nonzero, a*d and b*c0 have opposite signs, so |a*d-b*c0|>=2, impossible. Otherwise both products a*c0 and b*d are zero. The only possible determinant-one matrices are diagonal with a=d=+/-1, or anti-diagonal with b*c0=-1. The anti-diagonal matrices do not belong to Gamma_0(N) for N>1. Therefore no two distinct iy are equivalent, and no nontrivial elliptic stabilizer modulo the center occurs on this axis.

Let k be the number of distinct points of the open half-axis y>1/sqrt(N) in phi^(-1)(O). It is finite since phi is a finite morphism. The sign-change theorem gives s<=k, hence
    r_an <= 2*(k+1).
In particular k=0 implies rank two in the present positive-sign, central-zero setting.

More generally if r_an=2m, there are at least m-1 distinct return points in the upper half of the axis and their m-1 distinct partners in the lower half, by oddness of G. The center P_c=[i/sqrt(N)] also maps to O. Both cusps infinity and 0 map to O: infinity by normalization, and 0 because the integral along the full imaginary axis is the vanishing central L-value. The two cusps are distinct in X_0(N) for N>1 and neither is an interior point. Thus at least 2(m-1)+3=r_an+1 distinct points belong to the fiber, proving
    deg(phi)>=r_an+1.
Multiplicity is not needed for this first bound. No claim is made that the modular degree is small enough to settle BSD.

## 5. Strengthening when N is a square: isolate the entire central CM orbit

Suppose N=M^2, M>=2, and put O_M=Z+M*i*Z in Q(i). The central modular point P_c=[i/M] parametrizes a cyclic degree-M^2 isogeny between the elliptic curves with parameters i/M and i*M. Both endomorphism rings are O_M. The standard moduli description of X_0(N) gives the two rational j-maps j(tau),j(N*tau); concretely the cyclic subgroup generated by 1/N changes the lattice Z+tau*Z into (1/N)*Z+tau*Z, whose homothetic lattice has parameter N*tau.

By the first main theorem of complex multiplication, j(i/M) is algebraic of degree h(O_M) over Q. See H. B. Daniels and A. Lozano-Robledo, On the number of isomorphism classes of CM elliptic curves defined over a number field, Theorems 2.1 and 2.2, p.3 (PDF index 2 visually inspected), https://hdaniels.people.amherst.edu/CMj.pdf . The modular point itself is algebraic, since it is an elliptic curve over algebraic numbers with a finite cyclic subgroup. Thus at least h(O_M) distinct conjugates of P_c lie in phi^(-1)(O), because phi and O are rational. Each has the same local multiplicity mu of phi at P_c.

We prove that no conjugate other than P_c lies on the positive imaginary axis. If [iy] is such a conjugate, both elliptic curves at that point have CM by the order O_M. In particular y is rational: the lattice with basis 1,iy has a nonrational endomorphism in Q(i), and its action on 1 implies iy lies in Q(i). Write y=b/a with positive coprime integers a,b. Direct multiplication in the lattice shows its endomorphism ring is Z+ab*i*Z: a complex multiplier must send 1 into the lattice, and sending ib/a into it forces the imaginary coefficient of the multiplier to be an integral multiple of ab. Consequently ab=M. For the target lattice the parameter is
    N*iy = i*M^2*b/a = i*a*b^3.
Its CM conductor is a*b^3, which must also equal M=ab. Hence b=1, a=M and y=1/M, proving uniqueness. This argument uses both j-maps; using only the source j-map would not establish uniqueness.

Count the h(O_M) central conjugates with their common multiplicity mu, and the r_an-2 noncentral axis points and the two cusps from section 4, all distinct from those conjugates. The degree of a finite morphism equals the fiber degree counted with multiplicities. Therefore
    r_an + mu*h(O_M) <= deg(phi),
in particular r_an <= deg(phi)-h(O_M). Moreover mu is odd: near t=0, G is odd and not identically zero; t is a real analytic local parameter with nonzero derivative in the holomorphic coordinate tau, and the elliptic uniformization is unramified at its origin. The order of vanishing of G at zero equals the ramification index of phi at the center.

A sufficient criterion for analytic rank two is consequently
    deg(phi) < mu*h(O_M)+4
in addition to sign +1 and central zero. This is an arithmetic-geometric strengthening of the coarse degree bound, not an assertion that the inequality holds for the large curve or for an infinite family. It is not necessary for rank two.

For the previously constructed even squarefree congruent-number curves, N=16D^2 and M=4D. The standard quadratic-order class number formula gives
    h(O_M)=M/2 * prod_(l|M, l odd)(1-(-4/l)/l)
           =4*prod_(l|D,l odd)(l-(-1/l)).
For the known 51-digit specialization D and its factorization from the earlier exact-rank note, the exact product is
    613010821826949152040867030851791115369054208000000.
Hence every modular parametrization of this curve as above has at least that many central CM conjugate points in its zero fiber, with common multiplicity. This is a class number of a quadratic ORDER, not the previously unknown class number of the degree-24 division field. We have not calculated deg(phi), mu, the other fiber points, or their locations for this large curve. In particular the class-number lower bound alone gives no upper bound close to two.

## 6. Sharpness of the analytic lemma and verification

The sign-change argument is sharp at the level of general rapidly decreasing real functions. For j>=0 take the monic polynomial
    P_j(x)=(-1)^j*x^(-1/2)*exp(x)*d^j/dx^j [exp(-x)*x^(j+1/2)].
It is a polynomial by the product rule. Repeated integration by parts shows it is orthogonal to all powers x^k for k<j under x^(1/2)*exp(-x) dx on (0,infty), and its moment against x^j is positive. Boundary terms vanish from the exponent j+1/2 at zero and the exponential at infinity. Its leading coefficient is 1. The sign-change polynomial argument implies exactly j distinct simple positive roots (at least j sign changes for degree j). Set G_j(t)=t*exp(-t^2)*P_j(t^2), W_j=-G_j'. Then G_j is odd, positive eventually, has exactly j sign changes on t>0, and the entire even transform 2*integral_0^infty W_j(t)*cosh(z*t) dt has order 2(j+1) at z=0. In particular evenness, central zero and eventual positivity alone allow arbitrarily large orders. These analytic test functions are NOT modular cusp forms or elliptic L-functions, and they make no claim against the BSD conjecture.

The standalone JS check was executed. It checks the integer coefficients of 2^j*P_j and their exact Gaussian moments (relative to integral_0^infty exp(-t^2) dt) for j=0,...,8, verifying the predicted vanishing moments and positive first moment. It independently counts primitive reduced quadratic forms of discriminant -4M^2 for M=2,...,80 and compares their class numbers to the product formula. It also checks the rectangular-lattice conductor identities in 278 coprime factorizations of these M, and the actual large specialization class-number product. All checks pass. These are arithmetic and model verifications; they are not a computation of a modular fiber.

## 7. Handoff and next research test

- New unconditional theorem: for positive-sign central-zero curves, analytic rank is bounded by the sign changes of a canonical real primitive and by returns of the modular parametrization to O on the half-axis. Square-conductor improvement separates the central CM orbit from all noncentral returns and subtracts its exact contribution to the fiber degree.
- The rank-sensitive order assertion is separate from the usual leading-term determinant comparison; formal examples explain the distinction. No common deformation or complex/p-adic order transfer was proved.
- Next: find a theoretical constraint on noncentral rectangular points of the zero fiber for the constructed CM twists (or on the sign changes of the unwrapped primitive), possibly using the decomposition of the modular Jacobian, additional Atkin-Lehner symmetries or arithmetic of the fiber. A finite computation of a fiber for one conductor is not a uniform rank-two converse. Also be prepared to reject the sufficient condition k=0 if it fails for rank-two examples; it is stronger than necessary and not asserted to hold.
- No certified upper bound for k or the required number of sign changes on the rank-two family, no computed modular degree or fiber of the large curve, no new analytic rank equality or infinite-family nonvanishing, no full BSD proof. No repository-wide test suite or formal proof checker was run. No priority claim.
