# BSD — composite-modulus Gaussian differencing at the central scale

Follow-up to theory-constructive-genus-three-primitive-gaussian-transfer.md at 94ee4366. We obtain actual pointwise cancellation on the central Gaussian lattice scale by splitting the squarefree conductor into two factors and using differencing. This gives a Burgess-exponent upper bound for the second derivative on the prescribed family by an elementary composite-modulus argument. The estimate does not control the sign or the required averaged discrepancy. No priority claim, analytic-rank-two infinitude or BSD proof.

## 1. Setting

Retain the rectangular prime-tuple family from the preceding notes. D is the positive squarefree integer with eleven prime factors, including 2,3,5,7 and seven variable primes. Six variable linear primes are comparable to sqrt(X), the remaining norm prime is comparable to X. Thus D is comparable to X^4. Put q=D/2, so q is odd and squarefree. The conductor is 16D^2 and Y=sqrt(conductor)/(2*pi)=4q/pi, comparable to X^4.

Every available tuple has algebraic rank two and analytic rank an even integer >=2 by the previous algebraic certificate, root number and rank-zero/rank-one theorems. None of the pointwise estimates below requires GRH or the prime-value asymptotic. The existence of infinitely many tuples still uses the external Achenjang–Woo theorem and its stated region extension from earlier notes, not independently proved here.

By the preceding Gaussian coefficient identity, for odd primary z=a+bi with N=a^2+b^2,
    L''(E_D,1)/4=sum_(z primary) a/N * chi_D(N)*V(N/Y),
where V is the positive smoothing kernel of the earlier note and the twist character is extended by zero at primes dividing D. The origin is not primary. This identity is absolutely convergent at finite Y.

For a primary z, a odd, b even, a+b=1 mod 4, we have N=1 mod 4. Rational quadratic reciprocity therefore gives
    chi_D(N)=(2/N)*(N/q)=(-1)^(b/2)*(N/q).
Here and below the Jacobi symbol vanishes when its numerator is not coprime to its modulus; the reciprocity formula includes that case. No Gaussian quartic reciprocity assumption is needed.

## 2. Exact Fourier self-duality of the norm character

For an odd squarefree q>1 define
    g_q(a,b)=( (a^2+b^2)/q ).
Use the unnormalized additive transform with the plus sign in the exponential:
    G_q(A,B)=sum_(a,b mod q) g_q(a,b)*exp(2*pi*i*(Aa+Bb)/q).
Then
    G_q(A,B)=q*g_q(A,B).
To prove it for a prime p, note g_p is constant on nonzero multiples in every projective line, and its sum over projective directions is zero. Indeed sum_t ( (t^2+1)/p )=-1, by counting y^2-t^2=1 as (y-t)(y+t)=1, and the direction at infinity adds 1. For (A,B)!=(0,0), the character sum over nonzero vectors on its kernel line is p-1, and on every other line is -1. Thus G_p(A,B)=p*g_p(-B,A)=p*g_p(A,B). At (0,0) both sides vanish. Apply CRT for composite q: the local Fourier arguments acquire invertible scalar multipliers from the complementary moduli, whose squares do not change the norm character. This proves the claimed exact identity, including frequencies whose norm has a common prime factor with q.

The parity/primary weight is
    h(a,b)=1_(a odd,b even,a+b=1 mod 4)*(-1)^(b/2).
For any radial even-in-a weight multiplied by a, pairing a and -a replaces h by its odd part
    h_odd(a,b)=(1/2)*chi_(-4)(a)*1_(b even).
This follows by checking the four residues with a odd and b even. Consequently the Gaussian derivative sum can use the full integer lattice with the periodic bounded weight h_odd*g_q. For general smooth weights below it is h_odd that we estimate; no assertion that h and h_odd have equal sums for arbitrary weights is made.

For completeness the transform of h_odd modulo 4 is 2i^A when A odd and B even, and zero otherwise. Combining with CRT gives transform of h_odd*g_q modulo 4q equal to
    2q*i^(q^(-1)*A)*g_q(A,B)
on A odd,B even, and zero otherwise. In particular at the central length H comparable to sqrt(q), direct Poisson completion only yields O(q)=O(H^2) for smooth bounded lattice sums. It has no scale separation. The next section uses the arithmetic factorization of q to obtain genuine cancellation.

## 3. Shifted complete correlations

For p odd and integer t define
    C_p(A,B;t)=sum_(a,b mod p) g_p(a,b)*g_p(a+t,b)
                                   *exp(2*pi*i*(Aa+Bb)/p).
If p divides t, the trivial bound is p^2. If p does not divide t, we claim |C_p(A,B;t)|<=4p for all A,B.

When p=1 mod 4 choose i0^2=-1 in F_p. Change coordinates to u=a+i0*b, v=a-i0*b, an invertible linear change. The two character factors become chi_p(u(u+t))*chi_p(v(v+t)), and the additive factor separates into two linear additive characters. Each one-dimensional sum with nontrivial additive character is bounded by 2sqrt(p) by the mixed Weil bound (quadratic polynomial with two distinct simple roots, additive degree one). For the trivial additive character it equals -1: count y^2=x(x+t) after completing the square and factoring the resulting difference of squares. Thus the product has modulus <=4p.

When p=3 mod 4 identify (a,b) with z=a+bi0 in F_(p^2), where i0^2=-1. Then g_p is the nontrivial quadratic character of F_(p^2) because the quadratic character composed with the norm equals z^((p^2-1)/2). The product in the sum is that character of z(z+t), a polynomial with two distinct roots. Every additive character of F_(p^2) is given by the trace pairing with a field element. The mixed Weil bound over this field gives <=2p for a nontrivial additive character. For the trivial character the sum is -1 by the same difference-of-squares count. In both cases the hypotheses of the mixed bound hold: the multiplicative polynomial has simple roots and is not a square, and a nonzero linear additive polynomial is not an Artin–Schreier coboundary. Reference: Moritz Winger, A proof of Weil's bound on general character sums, Theorem 1.1, https://people.math.ethz.ch/~pinkri/Theses/2020-Bachelor-Moritz-Winger.pdf , theorem statement retrieved in web search excerpt (not a new proof of Weil). This is finite-field RH, not GRH for elliptic L-functions.

In particular the zero-frequency correlation for p not dividing t equals +1 in the split case and -1 in the inert case, hence equals (-1/p). For any odd squarefree Q, CRT now yields
    |C_Q(A,B;t)| <= 4^omega(Q)*Q*gcd(Q,t).
The additive frequencies are rescaled by CRT units as before; the shift t remains its residue in each coordinate. This bound allows exceptional primes dividing t, rather than assuming every shift difference is a unit.

## 4. Split the modulus and apply smooth differencing

Let q=q1*q2 with coprime positive odd factors, both >1. For the application take q1=3*5*7 times any two distinct variable linear primes, so q1 comparable to X and q2 comparable to X^3. There are exactly six prime factors of q2, and all divisor-count factors in this argument are absolute constants on the family.

For a smooth function W on R^2 supported in a fixed bounded set, with bounded derivatives to a sufficiently large fixed order, put
    S(H)=sum_(z in Z^2) h_odd(z)*g_q(z)*W(z/H).
Write z=(a,b). For H>=8q1 choose J=floor(H/(4q1))>=2 and shift by j*(4q1,0) for 1<=j<=J. The factor h_odd*g_q1 is unchanged under these shifts. Exact reindexing writes J*S as a sum over z of that common factor times the sum over shifts of g_q2 times the shifted W. The union of supports contains O(H^2) lattice points because all shifts have length <=H. Cauchy–Schwarz, discarding the common factor whose magnitude is <=1/2, gives
    |S|^2 << H^2/J^2 * sum_(j,k<=J) sum_z
             g_q2(z+j*(4q1,0))*g_q2(z+k*(4q1,0))
              *W((z+j*(4q1,0))/H)*conj(W((z+k*(4q1,0))/H)).
The right double sum is nonnegative before individual terms are bounded in absolute value. Diagonal inner sums are O_W(H^2). Off-diagonal terms have shift t=4q1*(j-k) after reindexing z. Their smooth product weights remain supported in a fixed scaled bounded region with uniform derivatives. Poisson modulo q2 and section 3 give the absolute bound
    O_W(4^omega(q2)*gcd(q2,j-k)*(q2+H^2/q2)).
Indeed Fourier decay gives H^2/q2 times the sum over k in Z^2 of (1+H|k|/q2)^(-A), times 4^omega(q2)*gcd(q2,j-k). The lattice sum is O(1+q2^2/H^2) for A>2. We used gcd(q2,4q1)=1.

Use the elementary divisor identity gcd(Q,d)=sum_(e|Q,e|d) phi(e). Hence
    sum_(d=1)^J gcd(Q,d) <= J*tau(Q).
It follows that the sum of gcd(q2,j-k) over distinct j,k<=J is O(J^2*tau(q2)). Thus even when shifts are long enough to hit exceptional primes, their total cost remains bounded by the fixed number of prime factors.

Putting everything together gives
    |S(H)| <<_W H^2 * sqrt(q1/H + q2/H^2 + 1/q2).
Equivalently it is O_W(H^(3/2)*sqrt(q1)+H*sqrt(q2)+H^2/sqrt(q2)). The constant depends only on finitely many smooth seminorms and a bound on omega(q2). For H<8q1 retain the trivial O_W(H^2) bound (for H>=1). At H comparable to X^2 the estimate gives O_W(X^(7/2)), versus the trivial O(X^4). The gain is X^(-1/2) relative to the ambient scale. All seven prime constraints remain in the chosen actual D; we have not replaced them with independent factors or averaged over an enlarged family.

## 5. Primitive restriction

The same argument covers the primitive Gaussian sum with gcd(a,b)=1 and weight h_odd*g_q. On the nonzero lattice points insert the rational Mobius identity sum_(r|a,r|b) mobius(r). Because h_odd is zero for a even and g_q is zero at common factors with q, only odd r coprime to q contribute. On z=r*w, h_odd(r*w)=chi_(-4)(r)*h_odd(w) and g_q(r*w)=g_q(w). Use the smooth estimate at H/r for r<=H/(8q1), and the trivial lattice bound for larger r. For support in a fixed bounded set and excluding the origin, the latter sum is O(H^2 sum_(r>H/(8q1))r^(-2))=O(H*q1) when H>=8q1; the count O((H/r)^2) holds up to r comparable to H, beyond which there are no nonzero points. The resulting primitive bound is
    O_W(H^(3/2)*sqrt(q1)+H*sqrt(q2)*log(2H)+H^2/sqrt(q2)+H*q1).
Here the logarithm arises from the harmonic sum in the second term, and the other sums of r^(-3/2) and r^(-2) converge. This gives actual primitive-character cancellation O_W(X^(7/2)*log X) on the central scale. It does not bound the model subtraction to o(1) after applying the derivative weight.

## 6. Consequence for the actual second derivative

The full (not necessarily primitive) Gaussian identity suffices for a clean pointwise derivative bound. Discard norms >10 Ymax log X for a fixed Ymax comparable to X^4 bounding every Y. By the previous coefficient estimate |a_D(k)|<=2k and V(y)<=exp(-y)/y^2 for y>=1, the absolute omitted sum is O(X^(-6)). Equivalently use a smooth cutoff at that scale; its transition changes only this negligible tail. Decompose the remaining lattice into O(log X) smooth dyadic annuli H<=const X^2 sqrt(log X), with H>=1. Choose a smooth radial partition of unity on nonzero points; the weight on an annulus after pulling out 1/H is
    (a/H)/((a/H)^2+(b/H)^2) * V((H^2/Y)*((a/H)^2+(b/H)^2))
times the fixed annulus function and optional smooth tail cutoff. It is supported away from zero in scaled coordinates. Its finitely many smooth seminorms are O((log(2X))^2), uniformly on this range. Indeed V(y)=O(1+log^2(1/y)) for y<=1, its derivative with respect to log y is -integral_y^infty exp(-u)/u du, the second is exp(-y), and higher log derivatives are bounded polynomials in y times exp(-y). For y>=1 these bounds also follow from exponential decay. Since H>=1 and Y comparable to X^4, only logarithmic factors occur. The annular weight is even except for a/H, so the parity reduction of section 2 applies.

For H<=X^(3/2) the trivial O(H^2) sum gives O(H*log^2 X) after the factor 1/H. For larger H, H>=8q1 for large X and section 4 gives, after that factor,
    O((log(2X))^2 * (sqrt(q1*H)+sqrt(q2)+H/sqrt(q2))).
With q1 comparable to X, q2 comparable to X^3 and H<=const X^2 sqrt(log X), this is O(X^(3/2)*(log X)^C) for a fixed C. Summing the O(log X) annuli proves uniformly for every tuple
    |L''(E_D,1)| << X^(3/2)*(log(2X))^C
                   << D^(3/8)*(log(2D))^C.
This improves the direct absolute-sum scale D^(1/2) up to logs. In analytic conductor notation (16D^2) it is the exponent 3/16 rather than the convexity exponent 1/4. It is a pointwise upper bound on a central derivative, not a lower bound, a signed average, or a claim of a new record in GL2 subconvexity. For context the general Burgess exponent 3/8 in the GL2 Dirichlet twist conductor is classical (Bykovskii and Blomer–Harcos); see historical discussion in Weyl bound for prime power twist of GL(2) L-functions, Algebra & Number Theory 13 (2019), https://msp.org/ant/2019/13-6/ant-v13-n6-p06-p.pdf (web search excerpt), and the published abstract of Liyang Yang, Relative trace formula and twisted L-functions: the Burgess bound, Compositio Math. 162 (2026), DOI 10.1017/S0010437X26103327. The present argument is an elementary family-specific route using the Gaussian norm and the supplied factor sizes. We have not made a general literature priority comparison for derivative estimates.

## 7. Exact outstanding gap

The previous mean Euler model predicts a smoothed derivative tending to 4K>0. Our new upper bound still permits every actual member to have zero second derivative. In particular averaging the absolute bound gives a quantity growing as X^(3/2), far larger than the O(1) signed average needed for the previous one-sided transfer criterion. Neither the pointwise saving nor the Fourier self-duality alone proves any positive proportion of nonvanishing. The primitive sum bound also retains the conductor-length scale. A genuinely signed averaged estimate in the parameter variables, or independent central nonvanishing, is still needed. Do not equate subconvexity with rank equality.

## 8. Handoff and verification

- New symbolic results: exact composite-modulus norm Fourier self-duality; exact primary parity factor; all-frequency shifted-correlation estimate; averaged exceptional shift gcd bound; central-scale smooth and primitive Gaussian differencing estimates; pointwise derivative bound D^(3/8) times logarithms on the prescribed family.
- Executed independent finite checks at 10 primes from 3 to 31: 3,354 exact prime Fourier identities via cyclotomic histograms, 148 exact zero-frequency correlations, 28 exact composite CRT Fourier identities (Ramanujan trace), 1,640 primary parity identities and 600 average gcd bounds. All PASS. Also 6,708 ordinary floating-point correlation Fourier diagnostics, maximum observed magnitude/p 2.835622 rounded up (<4); these are diagnostics, not rigorous verification of the mixed Weil theorem. Standalone check included.
- Sources: mixed Weil theorem statement and general Burgess bound context retrieved through web search. No PDF was analyzed, no new analytic theorem from those sources was re-proved. No repository-wide test suite or formal proof checker was run.
- No new rank-two specialization, no signed moment estimate, no proof of analytic-rank-two infinitude, GRH, odd-primary Sha, leading-term BSD or general BSD. No originality claim.
