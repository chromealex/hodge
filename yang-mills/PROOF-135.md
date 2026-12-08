# Stage 135 — convergent local cluster series for the dressed winding trial energy density

Scope: actual fixed-spatial continuous-time SU(2) lattice Hamiltonian K=A-2t M of Stages43–45, extents >=5, single odd direction i and L=L_i>=64. Work with the specific all-face dressed winding trial of Stage127, not a purported exact lowest eigenfunction. Stage130's scalar/imaginary insertion decomposition and conditional triplet contraction isolate a local scalar expectation; a small-norm cluster expansion gives an analytic infinite-volume limit of that expectation. This yields an analytic limit of the actual variational energy PER LINK, not a matching sector-bottom lower, a convergent spectral normal form, or weak coupling. The sufficient radius is extremely conservative. Independent analytic review required.

## 1. Exact trace reduction and exponentially small nonlocal correction

Use the notation of Stage130: actual vacuum measure mu, dimensionless ground-subtracted operator H=A+D, f=2 Re product_l X_l, X_l=U_l+tY_l (four-face dressing), w=product_l |X_l|², nu=w mu/E_mu w, V_l=X_l/|X_l|, fbar=Tr product V_l. The normalized actual trial quotient r0=<f,Hf>_mu/<f,f>_mu satisfies exactly

    r0/L = 3 + [ E_nu (s_0 fbar²) + E_nu (v_0 fbar) ] / E_nu fbar².

Indeed Stage130 gives (H-3L)f/sqrt(w)=sum_l(s_l fbar+v_l), a_l=s_l+b_l, b_l imaginary, v_l=Tr(b_l V_l ... V_(l-1)). Translation in the longitudinal direction leaves nu and the trial invariant. The insertions are assigned cyclically as in Stage130. We use |a_l|<=160t² and |a_l-a_l^[k]|<=4t² x0^(k-2), x0=128t/3, where only the drift is truncated to order k>=2. Its support is within longitudinal base distance 2k+2 of the anchor. All these estimates are on real 0<=t<=10^-6. The denominator is >=1/4 by the actual private-link reserve estimate of Stage128.

For the product of unit quaternion factors, fbar²=1+Tr_3 product Ad(V_l), by fundamental tensor-square decomposition into singlet and adjoint. Stage130's conditional triplet contraction, with all L private original line links selected, gives |E_nu fbar²-1|<=3(3/4)^L. For a truncated scalar or imaginary insertion at the anchor exclude original line links in its declared support, at most 4k+5. At L>=64 take k=floor(L/16); at least L/2 private links remain. They affect only their own factors, and the insertion and all other factors are fixed under their conditional integration. The same Stage130 conditional contraction, with the actual vacuum interactions included, bounds

    |E_nu s_0^[k] (fbar²-1)| <=480t² (7/8)^L,
    |E_nu v_0^[k] fbar| <=640t² (7/8)^L.

For the second bound align the two fundamental traces as one tensor trace with a single b tensor I insertion. Its singlet diagonal is zero by tracelessness; only the adjoint channel remains, so the trace dimension is at most four. The first bound is a scalar times the adjoint trace. We used sqrt(3/4)<7/8. This does not require the tilted law to factorize, nor a bound on a ratio involving a possibly zero trace.

Replacing the truncated insertions costs at most 12t² x0^(k-2) and 16t² x0^(k-2), respectively, by |fbar|<=2 and |Tr_3|<=3. Since x0<=1/16 and k-2>=L/16-3, x0^(k-2)<=4096(7/8)^L. Combining with the denominator and |E_nu s_0|<=160t² yields

    |r0/L - 3 - E_nu s_0| <= 10^6 t² (7/8)^L.            (1)

Thus the nonlocal trace correction tends exponentially to zero at fixed small real t. The main term is an expectation of the genuinely quasi-local scalar insertion in the line-tilted measure. This is stronger than the square-root variance comparison of Stage130 in a different respect: it reduces the determination of the trial energy density to a local observable.

## 2. Analytic tilted interaction on a common disk

We use the classical pinned Kotecky–Preiss cluster expansion in the form already established in Stage16 (its bound also applies to independent singleton Haar groups, a special case of the size-at-most-two groups there). The interaction norm is max_e sum_(S contains e) 4^|S| ||Phi_S||_infty, allowing distinct factor labels with the same support. All cluster estimates remain valid for distinct labels because the tree bound sums their norms and incompatibility includes overlapping supports.

The Stage45 vacuum F has an analytic series on its disk. The Stage46 weighted estimate for Phi=2F gives
    ||Phi||_4 <= a_4,   a_4=(16384/3)|t|,
on the much smaller disk used here: the majorant for F is the smaller root of y=a_4+y²/8, bounded by 2a_4 when a_4<=1. Stage46 gives ||2F||_4<=||F||_(*,4)/2. Constants in log densities are immaterial. The bound is uniform in volume and holds as an absolute local decomposition.

For real t the additional tilted interaction is sum_l log |X_l|². Extend each term analytically to complex t using the polynomial 1+2t(U_l dot Y_l)+t²|Y_l|², where the coefficients are real quaternion functions of the raw variables. This is NOT a Hermitian squared norm of a complex variable. Since |Y_l|<=1, its logarithm defined at zero has sup norm <=4|t| for |t|<=1/1000 (sum the log series using |2t U dot Y+t²|Y|²|<=3|t|). The declared support has 13 links and every raw link is in at most two such supports for a fixed line. Hence its weighted interaction norm is <=8*4^13 |t|.

Set
    R=10^-12.
On |t|<=R the full tilted interaction has weighted norm <=[(16384/3)+8*4^13]R<1/64. The same bound holds for the sum of absolute power majorants there (use the geometric/log majorants). This is an actual analytic continuation of the tilted finite-volume probability at real t, not an assertion that the full vacuum Hilbert-space similarity is uniformly bounded in volume.

## 3. Pinned expectation bound, including quasi-local insertions

For a bounded local complex function O of s>=1 raw links define the finite-volume expectation under the analytic tilted weight as a ratio of Haar integrals. The cluster expansion gives a zero-free normalizer in the disk. To bound it uniformly, add a separate source interaction z O on its declared support. For |z|<=1/(64*4^s ||O||) the total weighted interaction norm remains <=1/32. The log partition difference between source and no source is a sum of only clusters containing the source label: all others cancel exactly. The Stage16 pinned bound with a zero-activity probe at each singleton link gives an absolute sum of such terms <=2(1/32)s (we use the larger two-link bound even for a singleton). Each source cluster touches at least one of its declared links. Thus the log difference is analytic in the source disk, with this volume-independent sup bound. Differentiating at zero gives the expectation of O and Cauchy's bound yields, conservatively,
    |E_nu O| <=8 s 4^s ||O||.                             (2)
For O=0 the bound is trivial; a constant can be given any nonempty declared support. No independent normalization of disconnected clusters is assumed.

Now extend s_0(t)=Re a_0(t) analytically by its coefficient series, with Re interpreted as the scalar coordinate, not complex conjugation. Stage130's local insertion formula involves only products of bounded local factors, derivatives of the analytic Stage45 F, and inverses of one or two X factors. At complex t expand an inverse as (1+t U^-1 Y)^-1 U^-1, with its quaternion product geometric series. Work throughout with sums of sup norms of REAL quaternion coefficients, so no complex norm multiplicativity assumption is needed. The series for a_0 has no orders zero or one, by the exact cancellation in Stage127.

At r=1/1000 the absolute sum of these local coefficients weighted by r^n is <=1. In detail the per-index insertion bound of Stage129 at this radius is <=1200r², counting all declared terms; multiplying the one- or two-factor inverse geometric majorants by (1-r)^-2 gives <1. The Stage45 gradient-tail estimate used there is valid at r as an absolute series bound. Scalar extraction does not increase this sum. The declared support of each order-n summand of s_0 lies in B_0 union B_1 (at most 26 links) and in at most n additional original faces from the vacuum coefficient. Thus its size s<=4n+26; all supports remain connected to the anchor after keeping the declared faces, and the diameter is bounded by the number of such faces. Inverse expansions add no new support. Grouping by actual support is unnecessary.

Apply (2) to each local summand. On |t|<=R the expectation series converges absolutely and uniformly, by comparison to its r-majorant times
    sup_(n>=2) 8(4n+26) 4^26 (256 R/r)^n <= 8*34*4^26 <10^20.
Here 256R/r<1/2; (4n+26)(256R/r)^n decreases for n>=2. Write S_T(t)=E_nu s_0(t) for a finite torus T. It is analytic on the disk and satisfies |S_T(t)|<=10^20 uniformly. The large constant is an intentionally conservative certificate, not an estimate of actual spectral data. This establishes a genuinely convergent linked expansion for the scalar expectation, independent of transverse area and winding length.

## 4. Local Taylor stabilization and thermodynamic analytic limit

At a given finite Taylor order j, the connected source clusters in section3 can only involve input interaction factors whose total t-order, plus the order of the scalar source term, is <=j. Equivalently, use the formal cumulant expansion of the normalized expectation: only families connected by overlapping declared raw supports to the insertion survive. The identity follows either from the source derivative of the convergent cluster log or from cancellation of disconnected factors in the normalized Haar integral. The vacuum terms of order n use a connected union of at most n faces (Stage45), and each tilt term of order n>=1 uses B_l, the union of four adjacent faces of one line factor. The scalar term has at most the support of two neighboring B_l plus its connected drift faces. Therefore at order j all links involved can be covered by at most 4j+8 elementary face occurrences connected to the anchor. Traversing adjacent faces moves raw bases by at most two coordinate units; allow a cube of radius 16(j+2) around the anchor. This overestimates the required support. Constants in the vacuum recursion are local Haar constants from terms and do not introduce new supports. All relevant derivative, Haar projection and inverse Casimir operations in those finite connected terms are identical under an injective lift to the infinite lattice.

If every spatial extent is >64(j+2), the relevant cube and its surrounding face declarations lift without identifications, and a local straight line on the torus agrees with the infinite straight line there. The coefficient [t^j]S_T(t) is thus the SAME for every such torus, at fixed direction i. The statement concerns the scalar expectation; no global vacuum wavefunction limit is invoked. Cauchy's estimate on the uniform disk gives each stabilized coefficient absolute value <=10^20 R^-j. These coefficients define an analytic function S_inf(t) on |t|<R. For integer k>=2 with minimum spatial extent >64(k+2) and u=|t|/R<1,

    |S_T(t)-S_inf(t)| <= 2*10^20 u^(k+1)/(1-u).          (3)

This follows by summing the two coefficient tails, with exact agreement through order k. In particular S_T tends to S_inf uniformly on every compact subdisk as all spatial extents tend to infinity. For real 0<=t<R, (1) also tends to zero, proving the actual trial-energy-density limit

    e_trial(t) = lim_T r0(T,t)/L = 3+S_inf(t).

It has an analytic extension to |t|<R, and (1)+(3) give a quantitative finite-torus comparison. The analyticity claim is for the limiting trial density, not for r0(T,t)/L in a uniform complex disk (the latter involves the nonlocal trace denominator). From Stage127's uniform real estimate |r0/L-3+t²/21|<=2*10^9 t³, pass to the real limit to obtain
    |e_trial(t)-3+t²/21| <=2*10^9 t³
for real 0<=t<R. In particular the analytic limit has exact constant, linear and quadratic coefficients 3, 0, -1/21. Divide by 2 kappa for Hamiltonian units.

## 5. What is and is not accomplished

This is a convergent alternative to the Stage134 factorial majorant for ONE concrete observable: the energy density of the collectively dressed winding trial. It is based on the actual vacuum and an auxiliary tilted probability whose log interaction is small and local. It does not construct an exact spectral normal form or prove that the winding sector bottom has this analytic limit. Variationally z_min(T,t)/L<=r0(T,t)/L, so its limsup is bounded by e_trial(t) in the stated regime; the needed matching lower or a defect-relative estimate of the interacting complement is absent. Nothing here gives a length-independent gap above the physical winding band or control at weak coupling. The continuum scale law, neutral mass gap, continuum existence and relation to the isotropic Wilson transfer remain open. No external novelty or formal verification claim; independent analytic review required.

## 6. Implementation

winding-linked-density.mjs computes exact rational small-norm, source and trace budgets, finite-torus analytic-tail and limiting quadratic estimates. It caps decay exponents at 4096 for materialization, weakening the bounds. A finite independent-sign cumulant diagnostic illustrates disconnected cancellation; it is not an independent proof of the cluster theorem, the analytic local identities or a numerical Wilson spectrum.
