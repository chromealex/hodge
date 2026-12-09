# Robust negative curvature at positive-energy approximate magnetic fibre saddles

Baseline 0c7228250921d57ec67e1b95ddbe8d6a28c3ada0, 2026-12-09. Follow the three notes on approximate critical-energy quantization, uniform saddle curvature and gauge-L2 reconstruction. We transfer the explicit negative Rayleigh direction at a reconstructed exact saddle to the actual approximate-critical field. This is a deterministic fibre-only theorem, not a probability estimate or quantum mass gap.

## 1. Statement

Use the signed two-dimensional N-by-N SU(2) Wilson fibre with n=N^2, S=sum_p(1-Re Q_p), round link product metric, E=n S and h=n||grad S||. Fix 0<epsilon<=K. There exist h0,c>0 and N0 depending only on epsilon,K such that
    epsilon<=E<=K, h<=h0, N>=N0
         => lambda_min(Hess S(U)) <= -c/N^2.          (1)
The Hessian is the intrinsic Riemannian Hessian at the actual U, which need not be critical. Equivalently, on this action annulus there is a uniform alternative in physical units: either N^2||grad S||>h0 or N^2 Hess S has a negative eigenvalue <=-c. The proof uses a specific test direction rather than an operator-norm comparison of complete Hessians.

## 2. Simultaneous link and curvature closeness

Set t=h+1/N. The preceding reconstruction gives an exact critical field U*, of positive odd flux m in a finite set depending on epsilon,K, and a common coordinate system with
    ||U-U*||_(ell2 edges) <= C t.
We also need the stronger plaquette comparison
    ||Q-Q*||_(ell2 faces) <= C t/N.                   (2)
In the translated tree gauge this is precisely equation (2) of TWISTED-FIBRE-APPROXIMATE-SADDLE-RECONSTRUCTION.md. The two comparison gauges constructed there have vertex quaternions b_j and exp(i d_j/N), each uniformly within Ct of I. Applying them to U alone conjugates each Q by their product at its base vertex. Since the reference Q*=exp(m*pi J/n) obeys |Q*-I|<=m*pi/n, the additional per-face error is <=C t/n: write g Q g^(-1)-Q* as the conjugated original difference plus g Q* g^(-1)-Q*. Summing over n faces gives (2). Any subsequent common fixed vertex gauge conjugates the differences isometrically, so both comparison estimates survive. Root translation and simultaneous central sign relocation preserve the corresponding comparisons too.

Use those common transformations to put U* in the near-central root tree gauge of TWISTED-FIBRE-UNIFORM-SADDLE-CURVATURE.md. Its corrected plaquettes all equal q*=exp(alpha J), alpha=m*pi/n. In particular |Im q*|<=C/n. All constants below may depend on the finite permitted flux set.

## 3. Refined bounds on the exact saddle direction

Let w be the left tangent of the distributed commutator curve followed by the seam-spreading gauge from the uniform saddle curvature note, at U*. We record two local estimates, in addition to its negative quadratic form:
    max_e |w_e| <= C/N,
    max_p |Z*_p| <= C/n,                              (3)
where Z*_p is the left-trivialized first derivative of the corrected plaquette on this curve.

For the first bound, the ideal seam tangent plus gauge has per-edge norm <=(2+6m*pi)/N by the explicit estimates in section 4 of that note. The horizontal wrap reconstruction error is <=k, and the vertical error <=k/N, where k<=2m*pi/N. Horizontal nonwrap edges have zero reconstruction error. The bound follows without using only the coarser total norm estimate.

For the second bound, before the additional vertex gauge the distributed corrected plaquette curve has first derivative of norm k/n at each face. The added gauge exp(s xi(x)) conjugates the face quaternion at its base, adding a left tangent xi(x)-Ad_(q*) xi(x). The explicit gauge has max_x |xi(x)|<=2. The added derivative has norm <=2|Im q*||xi(x)|<=C/n. Thus (3) follows. The total norm obeys ||w||^2<=2 C^2, and the previously proved second derivative bound at the critical point gives
    Hess S(U*)[w,w] <= -2 sin(alpha) <= -m*pi/n       (4)
for sufficiently large N. Criticality is needed only for identifying the second derivative on that possibly accelerated curve with the intrinsic Hessian. We now use w as a fixed tangent in left-trivialized coordinates, with no derivative of a reconstruction map.

## 4. Exact local Hessian formula on arbitrary fields

On any field V, the geodesic in the product metric with left tangent w is V_e(s)=exp(s w_e)V_e. Write the four oriented factors of a face as G_1,...,G_4 (two direct links, two inverse links). The direct variation is exp(s w_e)G_i; an inverse variation is exp(-s Ad_(G_i) w_e)G_i. Transport each of those signed left tangents by the preceding unvaried factors G_1...G_(i-1). Call the resulting imaginary quaternion Y_i(V). By successive conjugation,
    Q_p(V(s))= exp(sY_1)...exp(sY_4) Q_p(V).
Central signs commute and have no effect on the transports. Define
    Z_p=sum_i Y_i, B_p=2 sum_(i<j) Y_i cross Y_j,
    c_p=Re Q_p, F_p=Im Q_p.
The second derivative of the product of exponentials at zero is -|Z_p|^2+B_p, since imaginary quaternion multiplication is xy=-x dot y+x cross y. Taking minus the scalar part after multiplication by Q_p yields the exact formula
    Hess S(V)[w,w]=sum_p (c_p |Z_p|^2+F_p dot B_p).  (5)
This holds for all V, critical or not, since the link curve used here is geodesic. The quantity Z_p is also the left-trivialized first derivative of the plaquette for any differentiable curve with the same initial link tangent.

## 5. Physical-scale form comparison

Let delta_e=|U_e-U*_e| and d_p=sum_(e in boundary p) delta_e, with each unoriented link counted twice over the complete two-dimensional fibre. Cauchy-Schwarz gives ||d||_2<=sqrt(8)||delta||_2<=Ct. Products of unit quaternions are Lipschitz under the sum of factor chord errors; conjugation of a tangent of norm b changes by at most 2b times the conjugator chord error. Applying these facts to the explicit transports in section 4 and (3), we get
    |Y_i(U)-Y_i(U*)|<=C d_p/N,
    ||Z-Z*||_2<=C t/N,
    max_p |B_p(U)|+max_p |B_p(U*)|<=C/n,
    |B_p(U)-B_p(U*)|<=C d_p/n.
From (3), ||Z*||_2<=C/N, and hence ||Z||_2<=C(1+t)/N. Also (2) implies ||c-c*||_2+||F-F*||_2<=Ct/N.

For the square term in (5), add and subtract c_p |Z*_p|^2. The first difference summed in absolute value is <=||Z-Z*||_2 (||Z||_2+||Z*||_2)<=C t(1+t)/n, because |c_p|<=1. The second difference is <=||c-c*||_2 || |Z*|^2 ||_2<=C t/n^2, using max |Z*|<=C/n and n faces.

For the cross-product term, add and subtract F*_p dot B_p(U). The first summed difference is <=||F-F*||_2 ||B(U)||_2<=Ct/n. The second is bounded by (C/n) sum_p |B_p(U)-B_p(U*)|<=C t N/n^2<=C t/n, since sum d_p<=N||d||_2. Thus for t<=1,
    |Hess S(U)[w,w]-Hess S(U*)[w,w]|<=C t/n.        (6)
The key gain is the small discrete covariant curl Z* and the small physical-scale curvature discrepancy, not raw Hessian continuity in the total link norm.

Choose h0 small and N0 large so that C(h0+1/N0)<=pi/2, in addition to the earlier hypotheses. From (4)-(6),
    Hess S(U)[w,w] <= -pi/(2n).
The nonzero tangent w has uniformly bounded norm by section 3. The Rayleigh quotient proves (1); common gauge and sign isometries transfer it back to the original U.

## 6. Consequences and unresolved tasks

In diffusive time tau=s/n, the gradient-flow vector field is -n grad S, whose covariant derivative at every small-force point in the positive action annulus has a positive eigenvalue bounded below. This is an instantaneous derivative statement at a nonstationary point, not an exponential expansion theorem for its trajectory: a moving negative direction need not generate sustained growth, and the covariant derivative must be transported along the flow. In particular the theorem alone does not bound the time spent near saddles. A uniform unstable tube estimate or a nonlinear mechanism must control the evolving direction and the measure of initial data with tiny unstable projections.

No uniform bound on the push-forward of the actual original Wilson measure has been obtained; no entry into E<=K from rough data has been proved. A fixed-cutoff analytic stable manifold theorem without quantitative constants cannot be used to exchange the refinement and large-time limits. The fibre-only evolution is not the full three-dimensional spatial evolution. The physical growth rate here scales as L^-2 at compact length L and does not imply a positive decompactified quantum mass gap. The historical six independent continuum gates and strict infrared criterion remain open.

Next target: obtain uniform physical-scale third-variation/trajectory estimates in the low-frequency negative directions and a transported-law anti-concentration bound, or an alternative collective mechanism that bypasses saddle escape. Keep classical flow and quantum spectral statements separate.

## 7. Prior art, diagnostics, handoff

The general Yang-Mills Morse theory and negative modes on surfaces are classical: Atiyah and Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), DOI 10.1098/rsta.1983.0017. A preliminary web search also found a recent public preprint, A sharp Bakry–Émery threshold for lattice Yang–Mills: a corner inequality, the 4D SU(2) lattice mass gap for beta_Wilson < 1/8, and explicit purity certificates, https://rstation.ai/problems/yang_mills/papers/2, section 3, which explicitly uses a related local plaquette Hessian formula. That source was inspected only in indexed excerpts, and its other claims are not invoked. Formula (5) is elementary and not asserted original. The candidate contribution is the physical-scale comparison (6) and uniform approximate-critical negative Rayleigh bound (1) derived from the preceding specific reconstruction; no exhaustive prior-art audit or independent correctness review.

JS diagnostics: 120 arbitrary quaternion plaquette configurations with alternating central signs and arbitrary left tangents, comparing (5) to central second finite differences at step 1e-4; all passed absolute tolerance 2e-7, maximum discrepancy 8.92e-8. These test local algebra only, not the complete uniform estimate, an actual Wilson ensemble or an independent proof. No executable files changed; full repository suite not run. Archive the complete candidate result in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure.
