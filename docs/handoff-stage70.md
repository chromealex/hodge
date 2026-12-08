# HODGE — handoff, stages 69–70: exact complex conjugation and a reduced period kernel

Base: 730f9da5db63fab27f3096c8745725f11e4da2af.
Source: cd1338a9f589645142c8d38cfa268714f27592a0.
Tests: e441508f13db857e11499213eb16bc99fc63857e.

## Result and scope

In the transported rational Fermat-cycle basis of stage 36, for the real fibers t>1 reached along that stage's upper-half-plane path, the real (2,2) line lies in the rational three-dimensional subspace

    c=(a,2b,2b-d,b,d).

This gives two exact dependencies, not numerical integer-relation guesses. The argument relies on the earlier rational cycle, polarization and hypergeometric monodromy identifications (stages 36, 54 and 66), and Picard–Lefschetz theory for the nodal Dwork degeneration. Those mathematical inputs still require independent review. This does not prove that the real Hodge line in this subspace is rational or irrational.

## 1. Conjugation at Fermat

Use the stage-36 chart x_6=eta, eta=exp(pi*i/6), zeta=eta^2. The positive real simplex S and the coordinate rotations g_i give the closed chain delta=product_(i=1)^5(1-g_i) S. Complex conjugation, followed by projective rescaling to restore x_6=eta, sends each chart coordinate y_i to zeta*conj(y_i), hence sends S to (product g_i) S. It sends each g_i to g_i^(-1). Therefore

    conj(delta)=product_i(1-g_i^(-1)) product_i g_i S
               =(-1)^5 delta=-delta.

Averaging by the product-one diagonal group and the primitive projection commute with conjugation: the group is permuted by conjugation and the ambient middle homology line is preserved. Thus on the projected cycles delta_j one has K(delta_j)=-delta_(-j). The index is modulo six and the sixth translate is minus the sum of the first five. In the five-coordinate column convention, with e0=(1,0,0,0,0)^T and A the companion rotation of f(x)=1+x+...+x^5, the j-th column of K is -A^(-j)e0.

Before t=1 on the positive real axis the same K acts in the continuously transported basis. After bypassing t=1 from above, comparing this path with its conjugate gives the loop around that singular value. The stage-36 paths for both special fibers enclose only t=1 between the path and its conjugate (the nonreal sixth roots of unity lie outside the strip). Hence the conjugation matrix at the target is C=RK, where R is the invariant-block local monodromy at t=1. The inverse convention does not affect the result because R^2=1. The real local loop also gives KRK=R^(-1)=R.

## 2. Identify the exact conifold reflection in this basis

Stage 66 determined the cycle polarization H, up to scale, with first row (2,-6,15,-20,15) and symmetric Toeplitz entries. The conifold monodromy on the rank-five invariant block is a reflection by the hypergeometric local type and Picard–Lefschetz theory. Write its nonisotropic negative eigenline as Q v:

    R=I-2v v^T H/(v^T H v).

It commutes with K, so K v=+v or -v. This is a geometric reflection, not an arbitrary orthogonal matrix fitted to the numerical periods. The local monodromy relation on the three-puncture z=t^6 line gives characteristic polynomial (x-1)^5 for AR (or A^(-1)R with the inverse rotation convention). Here A is the Fermat deck rotation in the actual rational cycle basis; the unipotent local type is the one at z=infinity. Inverting A interchanges the Fourier indices k and 6-k and does not change the calculation below.

Let q_k=F_k v for k=1,...,5, where F_k=(zeta^(kj))_(j=0,...,4). The rows diagonalize A and the inverse-form pairing is antidiagonal, with coefficients lambda=(6,-2/9,3/32,-2/9,6). In Fourier coordinates the norm is sum_k q_k q_(6-k)/lambda_k. Put N=v^T H v. The matrix determinant lemma yields

    det(xI-AR)/det(xI-A)
       =1+2 sum_k zeta^k q_k q_(6-k)/(lambda_k N (x-zeta^k)).

Taking residues at alpha=zeta^k gives

    q_k q_(6-k)/(lambda_k N)
       =(alpha-1)^5/(2 alpha f'(alpha)).

The exact five values on the right are (1/12,-9/4,16/3,-9/4,1/12). Multiplying by the corresponding lambda gives 1/2 in all five cases. In particular q_3 is nonzero. But F_3 K=-F_3, so K v cannot be +v. Thus K v=-v, which implies q_k=q_(6-k). As v is rational, the q_k in Q(zeta) fixed by its conjugation are rational. All five q_k have the same nonzero square, N/2.

Rescale v rationally to q_1=1. The only possible normalized Fourier vectors are (1,b,c,b,1) for b,c in {+1,-1}. The Fourier matrix is invertible, so there are exactly four candidate reflection lines. This derives the candidate list independently of any numerical selection of a monodromy matrix.

## 3. Eliminate three candidates by rigorous vanishing-period bounds

A Picard–Lefschetz vanishing cycle on the four-dimensional nodal fiber has holomorphic residue period tending to zero as t approaches 1 from below. Locally this follows by scaling the quadratic smoothing of the ordinary double point (the residue period is O((1-t)^(3/2))). On the invariant negative line the same property holds by taking the projected vanishing cycles. Thus the vanishing-period condition is necessary for the actual reflection.

In the normalized stage-36 period series the coefficients in the five residue classes have first terms

    a_(k-1)=w_(k-1)*6^(k-1)*Gamma(k/6)^6/(k-1)!,
    w=(1,-27,64,-27,1),

and recurrence a_(n+6)/a_n=(n+1)^5/[(n+2)...(n+6)]. Every class has a constant sign. Define S_k as the sum of its signed coefficients at t=1. Absolute convergence and a rigorous tail estimate follow from

    prod_(j=2)^6(n+j)-(n+1)^3(n+7)^2
      =3n^4+61n^3+390n^2+883n+671 >0

for n>=0. Hence the recurrence ratio is at most ((n+1)/(n+7))^2. After retaining the term of index N in a class, the sum of absolute values of all later terms is at most

    |a_N|*(N+1)^2 * sum_(j>=1)(N+1+6j)^(-2)
       <= |a_N|*(N+1)/6.

The last inequality is the integral bound for a positive decreasing function. Absolute convergence justifies evaluating the period limit by the series at t=1.

For the initial Gamma values, integrate the even Taylor polynomial of exp(-u^6) through order 300 in the identity Gamma(k/6)=6 integral u^(k-1)exp(-u^6) du, from 0 to 2. The next odd truncation bounds below; the tail beyond 2 is at most exp(-64)<2^(-64) because u^(k-1)<=u^5 there. Round the resulting exact rational bounds outwards to denominator 10^14. All operations in the certificate use fractions, not floating-point Gamma values.

Keeping 21 terms per class and applying the stated tail estimates gives the following coarse outward integer enclosures for S_1+b*S_2+c*S_3+b*S_4+S_5:

| b | c | enclosure |
|---:|---:|---:|
| +1 | +1 | [-28,27] |
| +1 | -1 | [-75395,-75340] |
| -1 | +1 | [135203,135258] |
| -1 | -1 | [59836,59891] |

Only the first enclosure contains zero. Since the actual reflection line must be one of the four and have zero period limit, its Fourier coordinates are (1,1,1,1,1), those of e0. This is an elimination proof, not an inference that a small interval around zero proves exact vanishing. In particular

    R=I-e0 e0^T H,

since e0^T H e0=2. The code also checks directly that AR has characteristic polynomial (x-1)^5, the reflection and conjugation are involutions and preserve H, and KA K=A^(-1).

## 4. The resulting exact rational subspace

The matrices of conjugation after transport and a basis of its fixed space are

    C= [[1,-5,15,-20,15],
        [0, 1, 0,  0, 0],
        [0, 1, 0,  0,-1],
        [0, 1, 0, -1, 0],
        [0, 1,-1,  0, 0]],

    B= [[1,0,0],
        [0,2,0],
        [0,2,-1],
        [0,1,0],
        [0,0,1]].

They satisfy C^2=I, tr(C)=1, C B=B and rank(C-I)=2. Complex conjugation of the real algebraic fiber interchanges Hodge types (p,q) and (q,p) (on homology use the corresponding cycle convention). Its trace is zero on each of the two pairs of unequal types. Therefore on the unique real middle Hodge line it acts by +1. It follows that the line is in im(B), exactly

    c_1=2c_3, c_2=2c_3-c_4.

At this point the rank of the rational ambient search space decreases from five to three, not the dimension of the real Hodge line (already one), and not the rational Hodge rank (still unknown). The restricted polarization is

    B^T H B=[[2,-2,0],[-2,6,-2],[0,-2,-26]].

The spin norm in the new coordinates is (a^2-2ab+3b^2-2bd-13d^2)/3. Rational square norm is the split spin case, nonsquare positive norm the real quadratic case; neither is excluded here.

## 5. Reduced interval computation

If a row of the previous real period matrix is v, its restriction to im(B) is

    (v_0, 2v_1+2v_2+v_3, v_4-v_2).

The four rows have rank two after restriction when the original rank is four and its kernel lies in im(B). Instead of a four-by-four cofactor calculation, the new routine computes the six cross products of pairs of these three-coordinate rows. Each nonzero cross product spans the real kernel. It selects a pivot certified nonzero by an interval lower bound and intersects the ratios from all cross products certified in that chart. It then maps back via B and checks overlap with the original five-coordinate interval result using the same projective normalization. The pipeline can reuse the exact lattice-height method of stage 68.

This can reduce interval dependency loss, but its effect on the two special fibers has not yet been measured. The exact linear dependencies also explain why adding more than two ratios need not improve the prior lattice certificate. No new height bound is reported.

## Verification

The standalone symbolic certificate in spin_real.py was executed in an isolated Python interpreter (the source was copied into the interpreter, not run from a repository checkout). It passed all matrix, cyclotomic residue, polynomial tail and strict rational interval checks. The reduced kernel was tested on a synthetic exact rational line (7,2,-1,1,3) using a local transcription of the relevant outward-rounded I and C operations from invariant_periods.py; all five exact ratios were enclosed. The two corresponding repository regression tests were added. They have not been run as a checkout-based unittest invocation. No complete regression suite or remote CI run.

Reproduce:

    python3 spin_real.py
    python3 -m unittest discover -s tests -p test_spin_real.py -v
    python3 spin_real.py --special

The final command runs the original certified continuation and the new restricted cofactor pipeline for both special fibers; it was not run in this stage. No improved numerical height or precision claim. The conditional primitive Hodge-rank ranges remain 1200..1201 and 1290..1291, with the original ordinary Hodge-endomorphism gap unresolved.

Next: execute the full reduced pipeline from a checkout, compare exact interval widths and height witnesses, then improve the continuation precision or seek an exact transcendence theorem for the two remaining ratios. A finite-height bound alone cannot settle unrestricted rationality. No proof of the general Hodge conjecture or priority claim.
