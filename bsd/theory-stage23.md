# BSD theory stage 23 — exact algebraic mixed Eisenstein–Kronecker derivatives and the conductor-trace bottleneck

## Status

Continue theory-stage22.md at 0b8a2935. This stage computes exact algebraic Eisenstein–Kronecker derivatives at a nonzero CM torsion point, including the genuinely mixed critical weights (13,4) and (9,8). It computes the three complete normalized interpolation residues on the small-conductor rank-zero control E_1, and the corresponding three individual torsion-point derivatives on the unresolved target E_10011, at p=5. The latter are NOT the full Katz values for E_10011: the large conductor-weighted trace remains to be evaluated. No new rank equality or global origin of a Kato class is established.

Sources: Bannai–Kobayashi, Algebraic theta functions and the p-adic interpolation of Eisenstein–Kronecker numbers, Duke Math. J. 153 (2010), 229–295, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163 . Theorem 1.17 (preprint p.17), Corollary 2.11 (p.26), and Theorem 3.11 and its proof (pp.44–45) were visually checked against the PDF. In particular the coefficient convention is (-1)^(a+b-1) e*_(a,b)(z0,0)/(a! A^a) in z^(b-1)w^a; the unramified-character Gauss factor equals one. The local Euler factor at the selected prime and the deletion of the Euler factor at the conjugate prime both matter. The following recurrence derives these coefficients using standard Weierstrass sigma/zeta addition, not a numerical complex lattice truncation.

## 1. Exact algebraic reduction at a torsion point

Use E_n:y^2=x^3-n^2*x, the invariant differential dx/(2y), and its square period lattice Gamma. Put A=area(Gamma)/pi. Square symmetry forces the weight-two reduced-theta correction s_2=0: rotation by i sends each summand in the regularized weight-two lattice sum to its negative. Thus reduced theta at the origin equals the Weierstrass sigma function with linear coefficient one.

For a nonzero torsion point P with elliptic logarithm z0, let F1(P)=zeta(z0)-conjugate(z0)/A. This is invariant under periods. The translated Kronecker function satisfies

    w Theta_(z0,0)(z,w)
      = exp(H(z,w))
    H(z,w) = log(sigma(z0+z+w)/sigma(z0+z))
             - w*conjugate(z0)/A + log(w/sigma(w)).

Use this as a formal Taylor expansion, with H(z,0)=0. No choice of a complex logarithm constant enters. For a,b>=0 denote by H_(a,b) its partial derivatives at zero, using factorial-scaled Taylor coefficients. Then H_(a,0)=0; H_(0,1)=F1(P); for b>=1 and a+b>=2,

    H_(a,b) = - D^(a+b-2)x(P) + delta_(a,0) c_(b-2)*(b-2)!

where c_j is the coefficient of w^j in wp(w)-1/w^2. The origin correction is taken only for b>=2. Here D=2y*d/dx+(3x^2-n^2)*d/dy, the derivative with respect to the elliptic logarithm. The formula follows by differentiating log sigma twice and subtracting the pole at zero. Only c_0,...,c_7 are needed for the three chosen weights. Solving wp''=6wp^2-2n^2 and wp'^2=4wp^3-4n^2 wp gives c_2=n^2/5, c_6=n^4/75, all other relevant c_j zero. Thus the two origin corrections in H are 2n^2/5 and 48n^4/5. These denominators must not be discarded when reducing modulo 5.

Write U_(a,b) for the derivatives of exp(H). Since U_(0,0)=1 and U_(a,0)=0 for a>0, the formal identity d_w U=H_w U gives

    U_(a,b) = sum_(j=0)^a sum_(h=0)^(b-1)
              binom(a,j) binom(b-1,h) H_(j,h+1) U_(a-j,b-1-h).

The desired normalized algebraic derivative is

    K_(k,l)(P) := U_(k-1,l+1)/(l+1)
               = (-1)^(k+l-1) (k-1)! e*_(l,k)(z0,0)/A^l.

This is exactly the derivative needed in the weighted lattice sum of stage22; the factor l+1 arises from multiplying by w. For l=4 this factor is 5, so a modular implementation must account for the additional digit. The present implementation uses exact rational arithmetic instead.

The differential identity D x=2y, D y=3x^2-n^2 yields the independent derivative recurrence

    x^(r+2) = 6 sum_(j=0)^r binom(r,j) x^(j) x^(r-j)
              - 2n^2 delta_(r,0).

It was independently checked against direct polynomial differentiation for all 17 derivative orders r=0,...,16. The purely holomorphic special case K_(17,0)=-D^15 x is independently verified.

## 2. Algebraic F1(P), without elliptic logarithms

The zeta addition law gives, whenever P,Q,P+Q are nonzero and the indicated slope is defined,

    F1(P+Q)=F1(P)+F1(Q)+(y_Q-y_P)/(x_Q-x_P),

with the tangent slope (3x_P^2-n^2)/(2y_P) when P=Q. The anti-holomorphic correction is additive, and F1 is odd and periodic. Hence a nonzero point of order two has F1=0. On E_1 choose P=(i,1-i), an exact point of order four with 2P=(0,0). Its tangent slope is -1-i. Therefore F1(P)=(1+i)/2. This was checked by exact group arithmetic.

For later use on large torsion points of exact order N, an O(log N) group-addition scheme is available: compute (N-1)P=-P by a binary addition chain, maintaining the accumulated slope C_m in F1(mP)=m F1(P)+C_m. Then F1(P)=-C_(N-1)/N. All intermediate multiples in the usual binary chain are between 1 and N-1; no addition at which the resulting point is O is needed. If N is prime to p, the reduction map on N-torsion is injective at good reduction, so the nonzero chord/tangent denominators are local units in the integral good-reduction model. Division by N costs no p-adic precision. This is a derivation of the general algorithm, not an implementation of the full high-degree torsion field in this stage. Use exact order checks when implementing it.

## 3. Exact executed critical derivatives and normalization

On E_1 the computed Gaussian rational derivatives are

| (k,l) | K_(k,l)(P) |
|---|---|
| (17,0) | 53635303636992*(1+i) |
| (13,4) | 29157888*(1+i) |
| (9,8) | 8*(1+i) |

In particular the mixed derivatives are nonzero. All three are integral despite the intermediate denominators. These are actual derivatives at a torsion point, not synthetic coefficient controls.

For the rank-zero control E_1 the CM conductor is f=(1+i)^3 of norm 8. The four units exhaust (O_K/f)^*. Take the common complex period Omega such that f*Omega=Gamma and Omega corresponds to P. Multiplication by a Gaussian unit u scales K_(k,l) by u^(-k-l). The character epsilon(u)=u^(-1), and k+l=17 congruent to 1 mod 4, so the four weighted summands are equal. Their sum divided by four is just K_(k,l)(P). Thus the full normalized algebraic interpolation value (in the BK convention of stage22) is

    V_(k,l) = 8^l K_(k,l)(P)
              (1-phi(pi)/5)(1-phi(pibar)^(-1)),

where pi=-1-2i and pibar=-1+2i are primary generators, phi(pi)=pi^k*pibar^(-l), and the chosen embedding has i=2 mod 5. This follows from the lattice decomposition and the two Euler factors described in stage22; no p-adic period is approximated. Replacing Omega by another compatible primitive unit rotation changes the common period normalization by a unit; the exact convention here is fixed by P.

The exact Gaussian fractions for the Euler-product result can have rational denominators divisible by 5 (in this run valuation 18). That does NOT imply nonintegrality at the selected split prime. The evaluator forms a common positive rational denominator D, writes D=5^h D0, Hensel-lifts i to precision 5^(m+h), and tests divisibility of the resulting numerator by 5^h before dividing and inverting D0. This verifies integrality and absolute precision of the chosen embedding, rather than treating Gaussian rational coordinates as individually p-integral. The mod 125 and mod 625 evaluations agree on reduction.

| weights | E_1 K mod 125 | E_1 full V mod 125 | E_10011 local K mod 125 |
|---|---:|---:|---:|
| (17,0) | 36 | 94 | 96 |
| (13,4) | 4 | 9 | 94 |
| (9,8) | 89 | 99 | 29 |

The E_1 full values all reduce to 4 modulo 5, consistent with a common constant term for the rank-zero control. They are NOT inputs to the rank-two vanishing interpolation: they are not divisible by 25, as expected. This consistency check is not an independent comparison with a second implementation of Katz's measure.

For E_10011, which is a quadratic twist of E_1, the torsion point is P_n=(n*i,n*sqrt(n)*(1-i)). The period lattice is Gamma/sqrt(n) with the invariant differential convention, so K_(k,l) scales by sqrt(n)^(k+l). Choose sqrt(10011)=1 mod 5 by Hensel lifting. This gives the three actual local derivatives in the last column. They are individual prime-to-5 torsion evaluations, not the complete conductor sums. In particular inserting those three numbers into the rank-two interpolation routine would be wrong.

## 4. The actual unresolved-target trace and a computational reduction

For E_10011 the squarefree factorization is 10011=3*47*71, with all three odd primes inert in Q(i). The usual congruent-number conductor formula N(E_n)=32 n^2 for odd squarefree n and the CM conductor-discriminant relation give f=(1+i)^3*(10011), since the quadratic twist has conductor exponent one at each odd inert prime of K. Consequently

    Norm(f) = 801760968,
    #(O_K/f)^* = 356106240,
    number of Gaussian-unit orbits = 89026560.

For full evaluation we need the weighted sum of K_(k,l)([a]P_f) over these unit orbits for a primitive f-torsion generator P_f; the local point of section 3 is only one point on a proper torsion subgroup, not such a generator.

There is a useful exact reduction of the trace problem. Frobenius at 5 is the CM primary generator (or its conjugate, with the same orders); the twist factor is +1 because n=1 mod 5. Its orders modulo the three inert primes are respectively 8, 2208 and 360, computed by exact multiplication in F_q[i] with i^2=-1. Their lcm is 33120. On the (1+i)^3 factor it acts trivially by primary normalization. No nonidentity Gaussian unit is 1 modulo (1+i)^3; therefore quotienting by the four Gaussian units does not shorten these Frobenius orbit lengths. The finite character epsilon is trivial on the Frobenius generator, since its twist sign is +1 and it is primary. Thus weights are constant on each orbit, and its sum can be computed as an unramified trace.

This reduces the 89026560 unit representatives to 2688 complete Frobenius orbits of length 33120. It is an exact count, not a claim that the arithmetic in the degree-33120 unramified extension or all 2688 traces has been performed. Implementing a practical trace evaluator (potentially with CRT/isogeny decomposition or smaller component fields) remains the expensive step. The number of group elements has not disappeared: using a naive sum of conjugates still requires all of them. A smaller conductor control with nontrivial odd prime factor would be a useful integration test before the full target.

## 5. Reproducibility and next task

Artifacts:
    bsd/theory-stage23-check.mjs
    bsd/theory-stage23-results.json
    bsd/theory-stage23.md

The checker executed in isolated JavaScript with BigInt exact fractions, group checks, independent polynomial differentiation, precision-lift checks and exact finite Gaussian Frobenius orders. Replay:

    node bsd/theory-stage23-check.mjs

The standalone CLI has not yet been run on the user's Mac. This stage has computed the three full normalized values on E_1, plus three local derivatives on E_10011; the latter's full critical values and genuine quadratic form remain uncomputed. The next step is to implement the general torsion F1 recurrence and weighted trace on a manageable conductor, then scale to the nine unresolved curves selected in stage22. The global Kummer comparison and the general BSD problem remain open. No priority claim or theoretical completion percentage is made.
