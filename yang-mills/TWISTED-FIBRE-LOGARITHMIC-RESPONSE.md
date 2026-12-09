# Multilayer posterior response: logarithmic transverse capacity and the coherence cost

Baseline 37724b928e511df8939087020fdb73b7d664ca28, 2026-12-09. Follow TWISTED-FIBRE-POSTERIOR-RESPONSE.md. We give an exact original-Wilson change-of-variables inequality for coordinated variations over an arbitrary square of adjacent compact fibres, isolate its scalar two-dimensional capacity term, and state explicitly the remaining weighted posterior coherence estimate. The logarithmic capacity mechanism is classical and not a novelty claim. We do not establish that the actual posterior meets the coherence estimate, a bounded-in-beta marginal Hessian lower, or saddle escape.

## 1. Geometry and actual posterior

Use the original signed compact N-by-N SU(2) fibre of n=N^2 faces, at origin of the transverse (remaining spatial base, Euclidean time) plane. Take an integer R>=2, spatial base circumference >=2R+3, and a restored stationary time window with endpoints outside [-R,R], as in PROOF-35.md. All variations have zero support on the endpoint slices, so the positive vacuum endpoint weights are fixed. Every compact fibre has the same magnetic sign convention. Fix the central compact field U and a left tangent w=(w_e) of squared norm W^2. The original unconditional marginal density rho(U) is obtained by integrating the other links, with posterior pi_U at the prescribed U. No neighboring physical orbit is held fixed.

For each compact vertex x and transverse fibre v choose a deterministic nearest-neighbor path from (x,0) to (x,v), and let K_x(v) be its oriented transporter using ONLY transverse links (K_x(0)=I). For the compact edge e=(x,y) at v define its root-frame coordinate
    V_(e,v)=K_x(v) U_(e,v) K_y(v)^(-1).
This is a coordinate transformation for compact links conditional on the transverse links, preserving Haar. For the central fibre V_(e,0)=U_e. On each nearest-neighbor transverse edge (v,z), let B_x(v,z) be its original transporter from (x,v) to (x,z) and define
    L_x(v,z)=K_x(v) B_x(v,z) K_x(z)^(-1).
These are closed-path holonomies in the root frame; no flatness, independence, or small-angle assumption is made. Compact corrected plaquettes in V coordinates are conjugates of the original ones by the corresponding K, so their scalar actions are unchanged.

Choose a deterministic profile a_v in [0,1], a_0=1, zero for ||v||_infinity>=R. Consider the simultaneous variation of all compact links, including the prescribed central ones:
    U_(e,v)(t)=exp(t a_v Ad_(K_x(v)^(-1)) w_e) U_(e,v).
In root-frame coordinates this is V_(e,v)(t)=exp(t a_v w_e)V_(e,v). Transverse links are unchanged. For fixed central field and t this is a bijective Haar-preserving change of all varied exterior compact coordinates, since the generators depend only on the unvaried transverse links, not on any varied compact link. It leaves the vacuum endpoint weights unchanged. In particular it works for arbitrary correlations of the original surrounding links.

## 2. Exact collective response by a change of integration variables

Let S_all be the sum of all signed plaquette defects in the interior restored window including mixed temporal faces (plus any spatial endpoint terms, which do not vary). Let S_all(t) be the value on the simultaneous variation. The joint density is proportional to exp(-beta S_all) times the endpoint factors. Change the exterior compact integration variables by the preceding bijection. The central curve U(t)=exp(t w) U then has marginal ratio
    rho(U(t))/rho(U) = E_(pi_U) exp[-beta (S_all(t)-S_all(0))].
This exact finite-amplitude identity holds for all real t and any chosen profile. Differentiating twice at zero is justified by finite volume and the bounded local derivatives of the changed factors; no differentiability of the vacuum factors is required. Since the central curve is a product geodesic,
    Hess log rho(U)[w,w]
        = -beta E_(pi_U) S_all''(0)
            + beta^2 Var_(pi_U)(S_all'(0))
        >= -beta E_(pi_U) S_all''(0).                  (1)
Jensen likewise gives a finite-amplitude log-ratio lower by minus beta times the mean action change. This recasts the response problem as construction of a low-cost extension in the actual posterior. Unlike a diagonal Fisher estimate it permits cancellation on every mixed face throughout the extended region. The variance term is not estimated here.

## 3. Exact mixed-face form and its defect bound

For a compact edge e=(x,y) and an oriented transverse nearest-neighbor pair v,z, in root frames write the mixed face product
    M=V_(e,v) L_y(v,z) V_(e,z)^(-1) L_x(v,z)^(-1).
Its scalar part is the original mixed trace (choose one orientation per undirected transverse edge); no central twist sign occurs on mixed faces. With a=a_v w_e and b=a_z Ad_(L_x(v,z)) w_e, its varied scalar trace equals Re(exp(t a) M exp(-t b)), or cyclically Re(exp(-t b) exp(t a) M). Expanding the last two exponentials shows that the second derivative of the DEFECT 1-Re M is
    Re(M) |a-b|^2 + 2 Im(M) dot (a cross b).         (2)
Indeed the second derivative of exp(-t b) exp(t a) is -|a-b|^2+2 a cross b. Define delta_(e,vz)=|Ad_(L_x(v,z)) w_e-w_e|. Since a_v,a_z are nonnegative and adjoints preserve norms,
    |a-b|^2=(a_v-a_z)^2 |w_e|^2 + a_v a_z delta_(e,vz)^2,
    |a cross b|<=a_v a_z |w_e| delta_(e,vz).
Using Re(M)<=1 in (2), its upper is therefore
    (a_v-a_z)^2 |w_e|^2
       + a_v a_z [delta_(e,vz)^2 + 2 |Im M| |w_e| delta_(e,vz)].
Set
    D_(vz)=E_(pi_U) sum_e [delta_(e,vz)^2
                            +2 |Im M_(e,vz)| |w_e| delta_(e,vz)] >=0.
The mixed-face cost depends on actual joint posterior holonomies, not on a free Gaussian law. In particular if a transporter is central, delta=0 even when the mixed plaquette is rough.

## 4. Compact cost and the exact upper

For v define k_v=E_(pi_U) Hess S_fibre(V_v)[w,w], with the compact signed action and left direction w in root coordinates. At v=0 this is simply Hess S(U)[w,w]. Since the root-frame variation is a product geodesic in the compact links conditional on transverse links, the compact contribution to the simultaneous second derivative is a_v^2 times that Hessian. Pure transverse faces do not change. Summing (2) and applying (1) gives the actual marginal bound
    Hess log rho(U)[w,w] >= -beta [
        W^2 sum_(v~z) (a_v-a_z)^2
        + sum_v a_v^2 k_v
        + sum_(v~z) a_v a_z D_(vz)].                 (3)
Each undirected transverse edge is counted once, including those leaving the support. All quantities are finite, and (3) is valid even if some k_v are negative. For a sufficient upper cost one may replace k_v by its positive part. No assertion that this is the optimal joint Hessian or that the discarded variance is negligible is made.

For clarity a useful estimate on compact cost at a bounded-action central saddle is as follows. Use the constructed direction w of TWISTED-FIBRE-ROBUST-NEGATIVE-CURVATURE.md at an exact saddle U*, with max |w_e|<=C/N, ||Z(U*)||_2<=C/N for the covariant plaquette first-variation Z, and W<=C. Put d_v=E_(pi_U) sum_e |V_(e,v)-U*_e|^2 and f_v=E_(pi_U) sum_p |Im Q_p(V_v)|. The local Hessian formula of that note, transport Lipschitz bounds, and the per-edge bound give
    k_v <= C/n (1+d_v+f_v).                         (4)
In detail ||Z(V_v)-Z(U*)||_2^2<=C/n sum_e |V_(e,v)-U*_e|^2 by the four-factor transport comparison and bounded incidence. Thus ||Z(V_v)||_2^2<=C/n times (1+the squared link discrepancy); the second term of the Hessian is bounded above by max |B_p| times the sum of |Im Q_p|, with max |B_p|<=C/n. Averaging proves (4). This is only an upper, not a proof of coherence; the posterior d_v,f_v can grow with n under the elementary all-field bounds. The choice of paths K may affect all these quantities.

## 5. Logarithmic profile and the exact sufficient condition

On the integer transverse square put r(v)=max(|v_1|,|v_2|), and choose
    a_v=max(0,1-log(max(1,r(v)))/log R).
Then a_0=1 and a_v=0 for r>=R. A nearest-neighbor edge joins either equal shells or consecutive shells. Between shells r and r+1 for r>=1 there are exactly 8r+4 such edges. The profile difference has magnitude log(1+1/r)/log R<=1/(r log R). The shell 0 to shell 1 contributes zero. Therefore
    sum_(v~z) (a_v-a_z)^2
      <= (12/(log R)^2) sum_(r=1)^(R-1) 1/r
      <= C/log R
for an absolute C and R>=2. Also sum_v a_v^2 <=(2R+1)^2<=9R^2. These are standard two-dimensional logarithmic-capacity bounds.

In the coherent reference calculation in which D_(vz)=0 and all positive compact costs are <=C/n, (3) gives
    Hess log rho[w,w] >= -C beta (1/log R + R^2/n).
Here this is an implication of the specified coefficients, NOT a claim about their actual values. At R=floor(N^p) for any fixed 0<p<1 and beta=O(log N), the right-hand magnitude is bounded. More generally the precise sufficient additional original-posterior estimate for this profile, with W bounded, is
    sum_v a_v^2 max(k_v,0)
      + sum_(v~z) a_v a_z D_(vz) <= C/beta.          (5)
Under (5), (3) would give the desired uniform lower bound for the raw marginal log-Hessian in the smooth reconstructed direction, on boxes allowing this R. We have NOT proved (5). Even (5) would only give a raw-direction bound and the corresponding transported-curve bound from the earlier note; it would not by itself control the intrinsic transported neutral acceleration or give saddle-neighborhood probabilities.

Why a generic order-one local compact cost bound is not enough: for a hypothetical nonnegative coefficient k_z>=kappa>0 at one nearest neighbor z, the scalar upper-cost functional including W^2(1-a_z)^2+kappa a_z^2 has minimum W^2 kappa/(W^2+kappa) over a_z in [0,1], for W>0. Hence a constant-order positive cost model cannot guarantee a vanishing extension cost just by enlarging R. This is an obstruction to using that crude bound in the sufficient variational strategy, NOT a lower bound on the actual marginal Hessian, nor proof that the actual posterior has such a positive cost. The discarded variance and possible negative k_v can also help.

## 6. Handoff and decision

We now have an exact actual-Wilson extension variational inequality whose geometry provides the required 1/log R factor without treating surrounding fibres as independent. The unproved part is explicit: weighted posterior holonomy and compact response in (5), or another mechanism controlling the full right side of the exact identity (1). The logarithmic profile alone does not remove beta. The bound is for the unconditional marginal, not for the neighboring-orbit conditional law, so no transfer-band probability claim is made. Bounded-energy entrance, actual uniform escape, quantum state retention/collective contraction, decompactification and the strict infrared criterion remain open. No numbered stage or historical gate closure.

Prior art: the change-of-variables/variance identity and logarithmic capacity are classical. For related lattice background-field effective actions see arXiv:1506.04529 (background gauge transformation and effective action, indexed excerpts); for the planar logarithmic electrical resistance mechanism see the discussion in Free boundary dimers: random walk representation and scaling limit, DOI 10.1007/s00440-023-01203-x (indexed excerpts). The present explicit path-dependent response decomposition (2)-(3) and its weighted posterior target are candidate incremental results; no exhaustive priority or independent correctness review.

Diagnostics in JS: seven logarithmic profiles at R=4,8,16,32,64,128,256,512; computed all nearest-neighbor squared differences and squared profile masses. All passed the checks energy*log R<=16 and mass<=9R^2; observed scaled energies between 8.048 and 8.203. These are scalar geometric checks only, not a Wilson integration, proof verification or full repository test suite. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. All six historical continuum gates remain open.
