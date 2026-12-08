# BSD — full bad-factor deletion and primitive Gaussian reduction of the central discrepancy

Follow-up to theory-constructive-genus-three-squarefree-kernel-transfer.md at 3404adf7. We remove the model contribution at ALL indices containing variable bad primes with a uniform o(1) absolute bound, not only the short squarefree-kernel range. We then absorb all rational Gaussian scaling into an explicit Dirichlet L-function and obtain an exact primitive lattice version of the remaining conductor-length transfer. These are reductions, not estimates of the remaining correlation. No new analytic rank-two member, GRH result, or BSD proof is claimed.

## 1. Setup

Retain the rectangular prime-tuple family and notation of the preceding note. In particular S={2,3,5,7}, D is positive squarefree with eleven prime divisors, S divides D, and every variable prime dividing D is >=c sqrt(X) with c>0 independent of the tuple. Y_D=sqrt(C_D)/(2*pi) is comparable to X^4. All members have algebraic rank two, positive root number and analytic rank an even integer >=2.

Let c(k) be the coefficients of y^2=x^3-x with S deleted, and let A(k)=c(k)m(sf(k)) be the model sequence of the preceding notes, where sf(k) denotes the positive squarefree part and m(d)=product m_p over p|d. The sequence is zero if k is not coprime to 210. At p>=11, |m_p|<=1 and m_p=O(p^(-1/2)), by the exact projective trace model and the Hasse bound. For each actual D, a_D(k)=c(k) chi_D(k) with chi_D(k)=0 if gcd(k,D)>1; at fixed deleted primes both sequences vanish on positive powers. Write
    V(y)=(1/2)*integral_y^infinity exp(-u)*log^2(u/y) du.
The exact actual derivative is 4 sum_k a_D(k)/k V(k/Y_D). The preceding central-model theorem gives
    sum_k A(k)/k V(k/Y)=K+o(1), K>0,
as Y tends to infinity, uniformly for Y comparable to X^4. The model interpretation as the actual fixed-coefficient limit retains the external prime-value theorem and its stated region extension. Our new coefficient and smoothing identities are pointwise, independent of that input once a tuple is given.

## 2. Delete all bad model indices, without truncating the squarefree kernel

For any 0<h<=1, multiplicativity gives the positive absolute Dirichlet series
    B(h)=sum_k |A(k)|/k^(1+h).
We have B(h)<<h^(-C0) for some fixed C0. Indeed at p>=11 the degree-one coefficient satisfies |A(p)|=|a(p)m_p|<<1. For the higher powers use |A(p^j)|<=(j+1)p^(j/2), so
    sum_(j>=1) |A(p^j)|/p^(j*(1+h)) << p^(-1-h)
uniformly in p and h. Here j>=2 terms sum to O(p^(-1-2h)), by the geometric series and its derivative. Thus the positive local factors are at most 1+C1*p^(-1-h); their product is bounded by a fixed power of zeta(1+h), which is O(1/h) by comparison with an integral. This is a genuine absolute bound on the MODEL, not an absolute bound of the same size for actual twist coefficients.

For any prime p>=11 the subsum of B(h) over p|k is at most O(B(h)/p), by replacing its local factor by the corresponding positive-power sum and using that the full local factor is >=1. Uniformly for Y>=e and h=1/log Y, the kernel obeys
    V(k/Y) << h^(-2)*(Y/k)^h.
To prove it, for u>=k/Y use (log(uY/k))^2 <= C h^(-2) (uY/k)^h, as follows by maximizing t^2 exp(-h*t) for t>=0. Integrate against exp(-u) and bound Gamma(1+h) uniformly on [1,2]. Hence, for each actual D,
    sum_(k: gcd(k,D)>1) |A(k)|/k * V(k/Y_D)
      << (log Y_D)^(C0+2) * sum_(p|D,p not in S) 1/p
      << X^(-1/2) (log(2X))^(C0+2) = o(1).
Fixed bad primes give zero model coefficients, and there are exactly seven variable primes. This is an all-index absolute estimate, including every squarefree kernel, and does not rely on cancellation between model terms.

Consequently define the good-index discrepancy
    Delta_good(D)=sum_(gcd(k,D)=1) c(k)/k *
                       [chi_D(k)-m(sf(k))]*V(k/Y_D).
Since the actual coefficient is zero at all other indices, the original discrepancy differs from mean_D Delta_good(D) by o(1) uniformly. In particular at any perfect-square good index the bracket is exactly zero. The result strengthens the previous removal of bad square multipliers in the following precise sense: the complete model mass at bad indices is negligible, so one may keep the SAME coprimality condition on both sequences over the full length. It does NOT prove that removing this coprimality condition from a sum weighted by the actual character gives a small absolute error.

## 3. Gaussian primitive factorization

Work in Z[i], with norm N(z)=a^2+b^2 for z=a+bi. An odd Gaussian integer is primary when it is congruent to 1 modulo (1+i)^3, equivalently a is odd, b even, and a+b=1 mod 4. Every odd ideal has a unique such generator. See Gao and Zhao, Ratios conjecture for quadratic Hecke L-functions in the Gaussian field, Monatsh. Math. (2023), DOI 10.1007/s00605-023-01903-5, https://link.springer.com/article/10.1007/s00605-023-01903-5 , section 2.1 (primary-generator definition and congruence characterization retrieved). Use the established CM description of E_1 from theory-constructive-genus-three-cm-prime-averages.md: its Hecke character sends an odd ideal to its primary generator. For E_D this is twisted by the rational quadratic character of the norm, and all primes of D are omitted. Equivalently verify the Euler factors: at a good split prime p the two primary generators are conjugate, with sum a(p) and product p; at an inert prime p the primary generator is -p and its norm p^2, yielding the local factor (1+p^(1-2s))^(-1). At bad primes the local factor is 1. Thus, for Re(s)>3/2,
    L(E_D,s)=sum_(z primary, gcd(N(z),D)=1) Re(z)*chi_D(N(z))/N(z)^s.
Taking the real part of each generator is valid by conjugation symmetry and absolute convergence. The same untwisted formula with gcd(N(z),210)=1 gives c(k) at each norm k.

Call z=a+bi primitive if gcd(|a|,|b|)=1. Every primary z decomposes UNIQUELY as
    z=epsilon(r)*r*w, r=gcd(|a|,|b|)>0, w primary and primitive,
where r is odd and epsilon(r)=chi_(-4)(r)=(-1)^((r-1)/2). Indeed the primary associate of the positive odd integer r is epsilon(r)*r, and dividing z by it leaves a primary integer, since primary elements multiply and the divisor is a unit modulo (1+i)^3. Conversely multiplying any such w by the primary associate of r gives back a primary integer with coordinate gcd r. The norm is r^2*N(w), its real part is epsilon(r)*r*Re(w), and the quadratic sign of the norm is chi_D(N(w)) when both norms are good. Coprimality with D imposes independent conditions gcd(r,D)=gcd(N(w),D)=1. Therefore
    L(E_D,s)=R_D(s)*P_D(s),
    R_D(s)=sum_(r>=1,gcd(r,D)=1) chi_(-4)(r)*r^(1-2s)
          =L(2s-1,chi_(-4))*product_(p|D, p odd)(1-chi_(-4)(p)*p^(1-2s)),
    P_D(s)=sum_(w primary primitive,gcd(N(w),D)=1)
                    Re(w)*chi_D(N(w))/N(w)^s.
This is initially an absolutely convergent equality, then gives P_D a continuation near s=1 by division by R_D.

The elementary Dirichlet beta value L(1,chi_(-4))=pi/4 (integrate the alternating geometric series on [0,1]) gives
    R_D(1)=(32*pi/105)*product_(p|D,p not in S)(1-chi_(-4)(p)/p)>0.
The fixed constant is (pi/4)*(1+1/3)*(1-1/5)*(1+1/7). Since all seven variable primes grow, R_D(1)=32*pi/105+O(X^(-1/2)) uniformly. Thus the analytic order of vanishing of P_D at 1 equals that of L(E_D,s); in particular
    L''(E_D,1)=R_D(1)*P_D''(1)
because the two lower derivatives vanish. No GRH or nonvanishing assertion for P_D is needed. This factorization does not assert that the primitive series itself has a standard degree-two functional equation or admits an independent shorter approximate functional equation.

At a good split prime, if the primary generator and its conjugate are alpha,beta, the primitive coefficient at p^j (j>=1) is alpha^j+beta^j, not a_E(p^j): a primitive Gaussian integer cannot be divisible by both primes above p. At an inert prime every positive norm power is excluded by primitivity, since its Gaussian generator is a rational prime. Thus every primitive norm consists exclusively of primes 1 mod 4. The norm 1 is allowed. Rational square factors of norms were removed structurally, rather than estimating individual even powers. The statement concerns rational common divisors of Gaussian coordinates, not squarefreeness of Gaussian ideals or of the remaining norms.

## 4. The exact primitive model and smoothing kernel

Let R_S(s) denote the factor R_D(s) with only S omitted. By the same unique primary decomposition and the squarefree-part identity sf(r^2*N(w))=sf(N(w)), the model A(s) also factorizes:
    A(s)=R_S(s)*P_model(s),
    P_model(s)=sum_(w primary primitive,gcd(N(w),210)=1)
                     Re(w)*m(sf(N(w)))/N(w)^s.
Initially use Re(s)>3/2; then the previous double-zero theorem and R_S(1)=32*pi/105 imply
    P_model(s)=(105*K/(32*pi))*(s-1)^2+O((s-1)^3).
This is a property of the defined analytic model, not of actual central averages.

For x>0 define the real signed kernel
    W_D(x)=sum_(r>=1,gcd(r,D)=1) chi_(-4)(r)/r * V(r^2*x).
For fixed x the exponential decay ensures absolute convergence. Using the primary factorization inside the exact good-index sum in section 2 gives
    Delta_good(D)=sum_(w primary primitive,gcd(N(w),D)=1)
             Re(w)/N(w) * [chi_D(N(w))-m(sf(N(w)))] * W_D(N(w)/Y_D).
All regroupings are justified by absolute convergence at finite Y_D (bound the original Gaussian count by the divisor bound or by elementary lattice counting). This retains all actual character signs and the exact bad-prime restrictions. Every square norm contributes zero to the discrepancy.

The kernel has an explicit Mellin representation
    W_D(x)=1/(2*pi*i) integral_(Re z=c) Gamma(1+z)*R_D(1+z)*x^(-z)/z^3 dz
for c>0, by the known Mellin transform of V and the absolutely convergent r-series. Set B_D(z)=Gamma(1+z)R_D(1+z). For any fixed 0<eta<1/2, shift to Re(z)=-eta:
    W_D(x)=R_D(1)/2 * log^2(1/x)
                  + B_D'(0)*log(1/x) + B_D''(0)/2 + O_eta(x^eta),
uniformly in these D, for 0<x<=1. Indeed the only pole crossed is the third-order kernel pole at 0; the Dirichlet L-function is entire and Gamma has no poles in the strip. Each removed local factor is bounded uniformly in D and height in Re(z)>=-eta since there are at most ten odd bad primes and p^(-1+2eta)<1. The fixed Dirichlet L-function has polynomial vertical-strip growth from its functional equation, and Gamma decays exponentially. This proves the claimed uniform left-integral bound and vanishing horizontal edges. For x>=1 the original series and V(y)<=exp(-y)/y^2 give |W_D(x)|<< exp(-x)/x^2 uniformly. In particular W_D need not be assumed nonnegative; all comparisons above preserve its signs. The kernel is now explicit, with no unresolved square-multiplier sum.

The earlier sufficient condition without GRH becomes
    liminf_X mean_D Delta_good(D)>-K.
The primitive lattice formula identifies exactly the remaining weighted correlation and eliminates bad model terms globally. It still involves norms up to order Y_D (or Y_D log X for a uniform negligible tail), hence Gaussian coordinates up to order X^2 times a logarithm. For instance the absolute tail beyond 10 Ymax log X is negligible by the previously used |c(k)|,|A(k)|<=2k and exponential kernel bound, applied before regrouping. We have not proved cancellation of the primitive lattice sum or a shorter effective norm range. The full fixed-modulus distribution is not sufficient for this growing sum. Nor does an arbitrary quadratic Hecke moment theorem for all Gaussian conductors immediately apply to rational D from seven coupled prime forms: the averaging measure and infinity-type twist here are prescribed. No such transfer is asserted.

## 5. Handoff and verification

- New unconditional pointwise estimates: total bad-index model mass o(1) across all kernel lengths; exact reduction to good indices; primary Gaussian primitive factorization with explicit positive Dirichlet factor; primitive model double zero; exact primitive smoothing kernel and uniform small-argument residue polynomial.
- Independent finite exact test: directly enumerate all primary Gaussian integers of norm <=12000 coprime to 210; compare their real-part sums with the elliptic coefficients obtained by finite-field point counts and recurrence. Also test a synthetic twist with bad primes 11,13,17 in addition to S, and independently reconstruct all coefficients from primitive sums and rational scaling. Checked 12000 untwisted coefficients, 12000 twisted coefficients, 24000 convolution identities and 9337 indices containing inert primes. 2618 lattice points were enumerated. All PASS. The synthetic twist is not claimed to be a member of the exact-rank progression. Script bsd/genus-three-primitive-gaussian-check.mjs is included.
- Sources: primary-generator convention verified in Gao–Zhao section 2.1; CM coefficient description from earlier note and its checked local factors; standard fixed Dirichlet L-function theory only. No new theorem about the distribution of prime tuples or Hecke moments is invoked.
- No repository-wide test suite or formal proof checker was run. No bound of the necessary size for the remaining full primitive correlation, new central nonvanishing, analytic rank-two infinitude, odd-primary Sha, full BSD leading-term formula or general BSD proof. No priority claim. Future progress requires a genuine mean estimate for the primitive norm character sum or an independent nonvanishing theorem, not merely additional equivalent rewritings.
