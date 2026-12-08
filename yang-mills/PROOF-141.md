# Stage 141 — invertible window smoothing and the sharp recovery tradeoff

Scope: actual Stage45 vacuum of the fixed-spatial continuous-time SU(2) Hamiltonian, extents >=5, single odd direction i, L>=16, real 0<=t<=10^-6. Use Stage136 conditional layer coercivity and Stage140 square form. Construct proper windows with quadratic boundary suppression and a quantitative actual all-state lower relative to conditional defects, without a conditional window spectral inverse. Prove an obstruction to making this particular comparison uniform in the window size. This does not give an interacting centered global complement gap. Independent analytic review required.

## 1. Exact Hilbert-valued convolution

Let H_l be the actual layer operators of Stage136 in the true normalized vacuum space L2(mu), on the physical single-odd sector. On the common smooth domain their sum is the actual dimensionless vacuum-subtracted Hamiltonian H. For a common real center zeta, put v_l=(H_l-zeta)f. Let w be normalized real nonnegative cyclic weights and s2=sum w_j^2>0, d2=sum (w_(j+1)-w_j)^2. Stage140's square form is exactly
    D_w(f)=s2^-1 sum_a ||sum_l w_(l-a) v_l||^2.
Use the unitary discrete Fourier transform of the Hilbert-valued sequence v, with multiplier W(k)=sum_j w_j exp(2 pi i k j/L). Parseval gives
    D_w(f)=sum_k |W(k)|^2/s2 ||vhat_k||^2.
In particular W(0)=1 and vhat_0=(H-L zeta)f/sqrt(L). If |W(k)|>=delta>0 for all k, then
    D_w(f) >= [|| (H-L zeta)f ||^2/L
               + delta^2 (sum_l ||v_l||^2-||(H-L zeta)f||^2/L)]/s2
             >= (delta^2/s2) sum_l ||v_l||^2.            (1)
Here 0<delta<=1, and all operators act in one actual vacuum measure. No simultaneous diagonalization of the H_l is involved. At fixed lattice the result holds on the natural common closed operator domain, or as a lower extended form via closure of the smooth domain. The finite convolution inverse shows that whenever all window residuals belong to L2, so do all the layer residuals (using the distributional differential expressions and the closed fiber operators). It suffices below to use smooth vectors. All scalar normalizations refer to the raw cyclic layer index.

## 2. A positive definite tapered profile with a small central spike

Choose m>=1, r=2m-1<L. Use centered coordinates j=-(m-1),...,m-1 (a shift of the previous window convention). Define the normalized triangular profile u_j=(m-|j|)/m^2 there, zero outside. This is the cyclic autocorrelation of the normalized flat interval of m sites, since 2m-1<L. In particular its multiplier is |m^-1 sum_(j=0)^(m-1) exp(2 pi i k j/L)|^2>=0. Let
    delta=1/(m ceil(sqrt(m))),   w=(1-delta)u+delta e_0,
where e_0 is unit mass at the center. For m=1 this is simply the singleton. For m>1 it is strictly positive on the whole proper window. Its multiplier is delta+(1-delta) times the nonnegative autocorrelation multiplier, so (1) holds with this delta at EVERY Fourier frequency, including possible zeros of the triangular multiplier. It does not depend on the transverse geometry.

We give intentionally outward constants. Since u has sum one and max u=1/m, its squared sum <=1/m. Also delta<=1/m and delta>=1/(2 m^(3/2)), using ceil sqrt(m)<=2 sqrt(m). The squared sum of w is at most 4/m, by the squared triangle inequality or convexity. Cauchy-Schwarz gives s2>=1/r>=1/(2m). The sum of adjacent squared differences of u is 2/m^3: there are 2m nonzero increments of magnitude 1/m^2. For the central unit mass that sum is two. Apply the squared triangle inequality to the difference sequence and use delta^2<=1/m^3 to get d2<=8/m^3. Consequently
    delta^2/s2 >=1/(16 m^2),
    d2/s2 <=16/m^2.                                    (2)
Both bounds are independent of L for a proper window. They remain valid at m=1, with exact s2=1,d2=2. The positivity of the Fourier multiplier, not just of the window weights, is the useful addition to Stage140. The small spike removes all convolution zeros while keeping the same asymptotic order of the boundary derivative.

## 3. Actual all-state lower from conditional defects

Choose the center zeta=3+E_nu Re a_l from Stage140, where a_l is the actual residual insertion of a dressed straight trial and nu the actual line tilt. It is common to all translated trials and |zeta-3|<=160 t^2. Stage136 shows that for all actual conditional layer operators in the raw plane-odd fiber the high levels (outside the actual low spectral group) satisfy
    H_l|high >=6(1-rho/2), rho<=24t.
This is valid uniformly in arbitrary exterior and transverse size. At real t<=10^-6 the distance of these high energies above zeta is at least 6(1-12t)-3-160t^2>2. Let Q_l(t) be the assembled actual conditional high projection of Stage136. The spectral theorem in each actual fiber gives on its operator domain
    ||(H_l-zeta)f||^2 >=4 ||Q_l(t) f||^2.
Integrate the exterior, then use (1)-(2):
    D_w(f) >= (1/(4m^2)) sum_l ||Q_l(t) f||^2.         (3)
This is a genuine interacting lower for arbitrary physical odd states, not a perturbative calculation on a trial vector. The actual conditional defect sum is frustrated (Stage137); (3) does NOT replace it by the projection onto the complement of an interacting winding band.

There is also a physical energy-excess lower. Write b=3+w_1, with w_1 the Stage136 actual conditional half-width budget (do not confuse it with the window weights). All conditional low levels are <=b. On each high eigenvalue lambda, lambda-zeta>=2 and b>=3; since zeta<=3+160t^2 and b>=3, the elementary inequality (lambda-zeta)^2>=lambda-b holds in this interval: lambda-b<=lambda-zeta+160t^2 and the square dominates the right side for lambda-zeta>=2. On low levels lambda-b<=0 so the inequality is automatic. Thus on the full conditional odd space (H_l-zeta)^2 >= H_l-b in quadratic forms. Summing and applying (1) gives
    D_w(f) >= (delta^2/s2) [q(f)-L b ||f||^2].
The bracket may be negative; the positive form also gives zero as a lower. These comparisons control large physical energy and conditional defects but not an O(1) excitation spacing above the true interacting winding energy. The scalar threshold b need not be the exact energy density.

At t=0 the sharper Stage140 estimate remains available: nonnegative layer excesses n_l and nonnegative convolution weights give D_w>=sum n_l^2>=3(A-3L)>=18(I-P0). That argument is on simultaneous FREE label patterns only; the interacting statement is (3), not its unjustified replacement by 18 times a dressed projection.

## 4. Matching actual finite-coupling upper on the trials

The Stage140 weighted insertion proof applied to these weights gives for each normalized Stage127 dressed straight trial f, with its actual norm g,
    D_w(f)/(L g) <=16e12 [t^4+t^2 d2/s2]
                 <=256e12 [t^4+t^2/m^2].
Here the center is exactly the same zeta as above. The upper and (3) hold simultaneously at every real coupling in the stated interval, independent of transverse area. The bound is for each individual line, not arbitrary superpositions. The bulk t^4 term remains; the coefficient of t^2 decreases quadratically in r. Inserting a tiny spike did not restore an O(1) boundary cost.

## 5. General obstruction: the loss of recovery is unavoidable for this method

For ANY normalized real cyclic weights (not necessarily nonnegative), define
    gamma=min_k |W(k)|^2/s2.
The best lower on D_w in terms of sum_l ||v_l||^2 for UNRESTRICTED Hilbert-valued sequences is exactly gamma: Parseval gives the lower, and a single minimizing Fourier mode gives equality. For real sequences use its conjugate pair or the real Nyquist mode. By Parseval on the adjacent differences,
    d2/s2=(1/L) sum_k |exp(2 pi i k/L)-1|^2 |W(k)|^2/s2
          >=2 gamma,
since the average of |exp(2 pi i k/L)-1|^2 is exactly two for L>=2. Thus
    gamma <= d2/(2s2).                                 (4)
The same upper holds for the minimum over nonzero frequencies, since the zero mode contributes nothing to the difference sum. In particular, if d2/s2=O(r^-2), uniform recovery of unrestricted layer residuals with a positive constant independent of r is impossible. The spike construction attains the optimal ORDER of that recovery, gamma>=1/(16 m^2), while retaining d2/s2<=16/m^2. This is an exact Fourier inequality, not evidence from finite-size numerical searches. It is an obstruction only to this unrestricted convolution comparison: physical residual sequences may have additional structure, and (4) does NOT exclude stronger estimates on that restricted class. In particular it is not a no-go theorem for the Yang-Mills mass gap.

A further useful distinction is that the zero Fourier mode controls the actual global residual without loss from the spike, as the first term of (1). The small recovery multiplier is needed for the nonzero longitudinal modes. A possible next route is to use the specific gauge-covariant derivative structure of those modes, instead of treating them as arbitrary vectors; the present analysis shows precisely what that extra structure must overcome.

## 6. Limits and implementation

The actual interacting lower (3) and matching window trial upper improve the structural comparison of Stage140 without an inverse conditional window spectral gap. But the recovery coefficient decreases with window size, and the conditional defect sum has its own nonzero collective background. Neither the global centered auxiliary complement gap nor a physical winding spectral separation at fixed t and growing L is established. In particular no weak-coupling mass gap, continuum existence, running scale, or isotropic Wilson continuum equivalence is proved. Independent analytic review required; no novelty or formal verification claim.

winding-invertible-windows.mjs computes exact rational profiles, recovery/derivative budgets, actual conditional high and trial estimates, and finite cyclic convolution inequalities on sample rational sequences. The calculator limits m to 4096 for materialization; no such limit is used analytically. Tests are arithmetic and combinatorial diagnostics, not numerical Wilson eigenvalues or independent proof verification.
