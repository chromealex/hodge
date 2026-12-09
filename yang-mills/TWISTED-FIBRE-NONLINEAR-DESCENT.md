# Uniform nonlinear two-sided descent near magnetic fibre saddles

Baseline ebe2dc6323a6bf44e95d80c8d6d19c23a42a9772, 2026-12-09. Follow TWISTED-FIBRE-ROBUST-NEGATIVE-CURVATURE.md. We establish finite-amplitude deterministic descent in a specific smooth, physically scaled direction. This is not a sustained expansion theorem for the differential of the original gradient flow, and does not assert spontaneous escape with high Wilson probability.

## 1. Statement

Use the signed two-dimensional SU(2) fibre with n=N^2, S=sum_p(1-Re Q_p), E=nS, h=n||grad S||, and round link product metric. Fix 0<epsilon<=K. For all sufficiently large N and every field U satisfying epsilon<=E(U)<=K and h(U)<=h0, for sufficiently small h0 depending only on epsilon,K, there is a left-trivialized tangent w and constants r,d,a,M>0 independent of N,U such that, for the product geodesic U(s)_e=exp(s w_e)U_e,
    ||w||_2<=M, max_e |w_e|<=M/N,
    d^2/ds^2 E(U(s))<=-a for -r<=s<=r,             (1)
    E(U(r)), E(U(-r))<=E(U)-d.                      (2)
In particular the entire geodesic segment has uniformly negative curvature in the chosen direction. Neither side in (2) is the original unperturbed gradient trajectory. The chosen tangent may depend discontinuously on U; no global selection is asserted.

## 2. Initial quantitative input

The robust negative-curvature proof, sections 2-5, constructs a specific w with per-edge bound M/N, total norm <=M (enlarge M as needed), and
    n Hess S(U)[w,w]<=-b,   ||Z(0)||_(ell2 faces)<=M/N
for a fixed b>0, where Z_p(0) is the left first derivative of the corrected plaquette. The latter follows from ||Z*||_2<=C/N and ||Z-Z*||_2<=C(h+1/N)/N in that proof. All comparisons are in a common transformed gauge and may be transported back by the action isometries. These estimates, not just existence of a negative eigenvalue, are essential.

## 3. Uniform control of the geodesic second derivative

For each face the exact formula from the preceding proof reads
    Q_p(s)=exp(sY_1)...exp(sY_4) Q_p(0),
where each fixed imaginary Y_i is a signed transported w_e and has norm <=M/N. For this face put
    P_i(s)=exp(sY_1)...exp(sY_(i-1)),
    V_i(s)=Ad_(P_i(s)) Y_i,
    Z(s)=sum_i V_i(s), B(s)=2 sum_(i<j) V_i(s) cross V_j(s).
These are the instantaneous transported left tangents at U(s): each edge still moves with the same left w_e, hence the factor formula applies also based at s. Direct differentiation gives Q'=Z Q and
    S_p''(s)=Re Q_p(s) |Z_p(s)|^2 + Im Q_p(s) dot B_p(s).
Indeed V_i'=[sum_(j<i)V_j,V_i], hence Z'=B. This also follows by the same quaternion product expansion as the previous Hessian formula. Consequently for |s|<=1, uniformly per face,
    |V_i(s)-V_i(0)|<=C |s|/n,
    |Z_p(s)-Z_p(0)|<=C |s|/n,
    |B_p(s)|<=C/n,
    |B_p(s)-B_p(0)|<=C |s|/N^3.                    (3)
Only boundedness of four factors and the commutator inequality are used. Summing over n faces and using the special initial curl estimate gives
    ||Z(s)-Z(0)||_2<=C |s|/N,  ||Z(s)||_2<=C/N,
    ||Q(s)-Q(0)||_2<=C |s|/N.
The last follows by integrating Q'=ZQ in the direct sum of quaternion spaces. Also max_p |Q_p(s)-Q_p(0)|<=C |s|/N by the elementary pointwise bound |Z_p(s)|<=4M/N. The initial energy bound gives ||Im Q(0)||_2<=sqrt(2K)/N.

For the square term in the face Hessian, insert and subtract Re Q(s)|Z(0)|^2. The difference summed in absolute value is bounded by
    ||Z(s)-Z(0)||_2 (||Z(s)||_2+||Z(0)||_2)
       + max |Re Q(s)-Re Q(0)| ||Z(0)||_2^2
    <= C |s|/n.
For the cross-product term insert and subtract Im Q(0) dot B(s). Its difference is bounded by
    ||Q(s)-Q(0)||_2 ||B(s)||_2
       + ||Im Q(0)||_2 ||B(s)-B(0)||_2
    <= C |s|/n,
using (3). Thus the exact scaled action f(s)=n S(U(s)) satisfies
    |f''(s)-f''(0)|<=C |s| for |s|<=1.              (4)
This is a uniform third-variation bound along this particular geodesic, not an operator bound on arbitrary third derivatives.

Choose r>0 so that r<=1 and Cr<=b/2, and set a=b/2. Then f''(s)<=-a throughout [-r,r]. At zero, |f'(0)|<=h M. Taylor's integral inequality on either side gives
    f(s)<=f(0)+h M |s|-(a/2)s^2.
Shrink h0 so that h0 M<=a r/4. The two endpoints satisfy (2) with d=a r^2/4. If needed choose a smaller r before shrinking h0, so that d<min(epsilon,pi^2/4). All choices are independent of N. The claim is nonvacuous only when U exists in the prescribed annulus.

## 4. A one-dimensional small-force width estimate

The same fixed geodesic has constant tangent norm <=M. For eta>=0, if n||grad S(U(s))||<=eta then |f'(s)|<=M eta. Because f''<=-a, for any two parameters s1<s2 satisfying that bound, a(s2-s1)<=f'(s1)-f'(s2)<=2M eta. Thus the set of small-force parameters has Lebesgue measure at most min(2r,2M eta/a). This gives a uniform transverse width along the selected arc. It is not a bound for Haar or Wilson probability: the direction is field-dependent, and no global chart, foliation, or conditional density of the pushed-forward law along this arc has been proved.

## 5. Consequence at the first positive saddle level

Let E_1(N)=n^2(1-cos(pi/n)), the first positive critical energy. Keep epsilon<=E<=K and assume additionally |E-E_1(N)|<=d/2. Then either of the endpoint perturbations satisfies
    E(U(+-r))<=E_1(N)-d/2<=theta E_1(N),
    theta=1-d/pi^2 in (0,1),
because E_1(N)<=pi^2/2. (If the assumed energy annulus does not meet the first-level neighborhood, this corollary has no instances.) The basin theorem in TWISTED-FIBRE-FLOW-BASIN.md therefore applies to the actual exact fibre-only gradient flow starting at either perturbed endpoint. In diffusive time tau=s_flow/n it gives
    E(tau)<=theta E_1(N) exp(-gamma(theta) tau).
In particular for 0<q<1 the time to reach E<=q theta E_1(N) is at most log(1/q)/gamma(theta), uniformly in N. The perturbation is an external, explicitly specified change of the starting field; it is not generated by the unperturbed flow. The estimate does not bound the probability of such a change under the original ensemble. A similar endpoint drop at higher critical levels does not automatically enter the first-level basin.

## 6. Why this is not yet a dynamical or quantum escape proof

A time-dependent direction of negative curvature cannot by itself be integrated into growth of a tangent perturbation along an evolving flow. Equation (4) gives control on a fixed geodesic, not on the moving unstable eigenspace or on the linearized gradient-flow propagator. Although (2) identifies two descent alternatives and section 4 controls a transverse small-force width, neither provides a transported-law anti-concentration estimate for the actual Wilson initial data at a physical smoothing time. We also do not know that the original ensemble enters E<=K with high probability. No probability of spontaneous escape, full spatial flow, quantum retention, collective contraction, decompactification or strict IR inequality has been proved. The historical six continuum gates remain open.

Next target: construct quantitative transverse charts with controlled conditional laws after smoothing, or obtain a uniform unstable cone/propagator bound and a separate original-measure estimate. Do not equate finite externally perturbed descent with autonomous stochastic or deterministic escape.

## 7. Prior art, diagnostics, handoff

The general Morse-theoretic picture is classical (Atiyah and Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), 523-615, DOI 10.1098/rsta.1983.0017). A preliminary web search also retrieved Yamamura, The Yang-Mills gradient flow and lattice effective action, PTEP 2016, 073B10, https://academic.oup.com/ptep/article/2016/7/073B10/1752973, concerning the pushed-forward effective law. Indexed excerpts only were examined; they do not supply the conditional anti-concentration required here. We make no novelty claim for geodesic Taylor descent or quaternion differentiation separately. The candidate contribution is the uniform scaled estimate (4) in the specific reconstructed direction and its consequences (1)-(2), the transverse width and first-basin perturbation. No exhaustive prior-art audit or independent review.

JS diagnostics used 120 synthetic local face exponent-product configurations, each with transported tangent sizes O(1/N), initial sum O(1/N^2), and initial curvature O(1/N^2), for N=4,8,16,32,64,128. At five nonzero parameters per case, 600 checks of scaled face Hessian variation and second derivative passed; maximum N^4 |S_p''(s)-S_p''(0)|/|s| below 7.561, maximum derivative finite-difference discrepancy 7.01e-11. These are local synthetic tests, not a reconstruction or full Wilson flow simulation, theorem validation or full repository suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md; no numbered milestone or historical gate closure.
