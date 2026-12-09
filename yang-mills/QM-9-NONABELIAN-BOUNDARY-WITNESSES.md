# QM-9 — non-Abelian boundary witnesses and low-band bad-energy control

Baseline c108022801b0a9607869a5506677048dcc77c319, 2026-12-10. Follow QM-8. We prove its bad-energy hypothesis for one explicitly specified class of bad exterior events, with uniform constants at all Wilson couplings; the good-fibre gap remains OPEN. This is not a mass-gap proof.

## 1. Uniform tilted SU(2) small-ball estimates

Identify SU(2) with unit quaternions on S^3 with normalized Haar. A single link conditional law for the 4D Wilson action exp(beta sum Re U_p) has density exp(h dot q)/Z(h), H=|h|<=6 beta, after fixing all other links (six incident plaquettes). All orientation changes and multiplication on either side by fixed unit quaternions preserve Haar and merely rotate h. Take C0=3 pi^3 exp(1/2)/8. On the cap of angular radius R=(1+H)^(-1/2) about the tilt mode, cos(theta)>=1-theta^2/2; Haar cap mass=(2/pi) integral_0^R sin^2(theta) dtheta >=8 R^3/(3 pi^3), using sin(theta)>=2theta/pi. Thus exp(H)/Z <= C0(1+H)^(3/2).

Let r=|Im q|. Haar{r<=u}<=8u^3 for all u>=0: for u<=1/2 use the two polar caps of radius arcsin(u)<=2u and sin(theta)<=theta; above 1/2 the bound is trivial. Integrating the tail of r^-2 under the tilted law gives E[r^-2]<=3(8 C0(1+H)^(3/2))^(2/3)=C1(1+H), C1=12 C0^(2/3). The tail integral is split at (8 C0(1+H)^(3/2))^(2/3).

For any fixed two-dimensional linear plane, the orthogonal projection z of Haar S^3 onto it is uniform in the unit disk, with density 1/pi. The conditional remaining two coordinates are uniform on the circle of radius sqrt(1-|z|^2). Write h=(h_z,h_perp). The tilted marginal relative to uniform disk is
    exp(h_z dot z) I0(|h_perp| sqrt(1-|z|^2))/Z.
For |z|<=1/2 this is at most C2(1+H), C2=4 C0. Indeed I0(x)<=2 exp(x)/sqrt(1+x) by its cosine integral, using cos(theta)<=1-2theta^2/pi^2 on [0,pi] (combine with I0<=exp(x)). If |h_perp|>=H/2, then x>=sqrt(3) H/4, and the total exponent is <=H by Cauchy-Schwarz, yielding factor 2/sqrt(sqrt(3)/4)<4. Otherwise, write a=|h_perp|/H<=1/2 and b=|z|<=1/2 for H>0. The exponent is <=H[b sqrt(1-a^2)+a sqrt(1-b^2)]<=sqrt(3)H/2 (increasing in each variable on [0,1/2]^2). The bound follows from sqrt(1+H) exp(-(1-sqrt(3)/2)H)<=2; maximize this elementary scalar function. At H=0 the bound is immediate. Therefore for every radius u, Pr(|z|<=u)<=C2(1+H)u^2 (for u>1/2 use probability <=1). These constants are deliberately loose.

## 2. Wilson commutator anti-concentration at the natural quadratic scale

Take two deterministic based loops at the same vertex, each having one private underlying link traversed exactly once and not traversed by the other. Fix every link except these two. Their joint conditional law need not be independent. Condition also on the first private link; the second loop holonomy is a tilted Haar quaternion (rotated or inverted) with field norm <=6 beta. The first holonomy marginal is a mixture of tilted Haar laws by conditioning on the second private link instead. Quaternion multiplication gives exactly
    |UVU^-1 V^-1-1|=|UV-VU|=2 |Im U cross Im V|.
For fixed U with r=|Im U|>0 the perpendicular projection of Im V to the plane normal to Im U has dimension two. Section 1 gives conditional probability <=C2(1+6 beta)t^2/(4r^2). Integrate using the inverse radial moment of the first holonomy. Uniformly under the initial reveal,
    Pr(|[U,V]-1|<=t | reveal) <= min(1,C*(1+6 beta)^2 t^2),   (1)
    C*=C1 C2/4=12 C0^(5/3) approximately 1647.763.
The measure-zero case r=0 is harmless. No separated-link independence or typical boundary assumption is used. Because the loops are based at the same vertex, the event is gauge invariant. In U(1) their commutator is identically 1; (1) with a quadratic scale t tending to zero at fixed beta is false. This is a genuine SU(2) distinction, not by itself a dynamical mass mechanism.

## 3. Averaged exterior witness energy inequality

Use the QM-8 Wilson block Hamiltonian H=sum_x P_x, P_x=I-E_x, on the full L2(mu), with a periodic index torus, finite noncommutation offsets N of size d>=1 (d=80 in the stride-ell closed-cube D=4 geometry). Let R_w be windows with weights c(x-w)>=0, s=sum c, W_w=sum_x c(x-w)P_x. For each window w choose m distinct exterior witness block indices Y_w, none in R_w. For each y in Y_w an indicator J_{w,y} is measurable outside the window union and satisfies E_y J_{w,y}<=p a.e. (E_y refreshes all links of B_y). No independence of witness events is assumed. The bad window indicator J_w is the event sum_{y in Y_w} J_{w,y}>=alpha m, 0<alpha<=1. It is exterior-measurable, and D_bad=sum_w J_w W_w as in QM-8 is positive. Assume alpha m>d. For each x in R_w at most d of the witness indices are adjacent to x, so pointwise
    J_w <= (alpha m-d)^-1 sum_{y in Y_w, y nonadjacent to x} J_{w,y}.
J_w and each J_{w,y} are exterior to B_x and commute with P_x. Hence
    <f,D_bad f> <= (alpha m-d)^-1 sum_{w,x,y far} c(x-w)||J_{w,y} P_x f||^2.
Split P_x f into E_y P_x f and P_y P_x f. The conditional probability bound gives ||J_{w,y} E_y P_x f||^2<=p ||P_x f||^2; the other part is bounded by ||P_y P_x f||. Minkowski in the direct sum with weights c gives
    <f,D_bad f> <= (sqrt(p m s h)+sqrt(S))^2/(alpha m-d),     (2)
where h=<f,Hf> and S=sum_{w,x,y far} c(x-w)||P_y P_x f||^2.
For any ordered pair (x,y) the sum of its weights over windows is <=s, since witness indices in a window are distinct. Far projections commute, so their squared-product norm equals <f,P_x P_y f>. The ordered sum of all far products is <=H^2+(d-1)H: expand H^2, use {P_x,P_y}>=-(P_x+P_y) for the adjacent pairs, and count d neighbours per x (an upper bound suffices). Consequently
    S<=s <f,(H^2+(d-1)H)f>.
On the low spectral band (0,L] of H, equation (2) gives the actual QM-8 condition
    <f,D_bad f> <= delta s <f,Hf>,
    delta=min(1,(sqrt(p m)+sqrt(L+d-1))^2/(alpha m-d)).       (3)
More generally for h>0 replace L by <f,H^2 f>/h. No global gap is assumed; the bound is uniform in volume, and concerns energy-weighted exterior concentration rather than just Wilson probability. The trivial delta=1 bound uses D_bad<=sH. The proof of (2)-(3) is group-independent; the Wilson-specific input is (1).

## 4. Actual 4D Wilson witness geometry

Let closed blocks be cubes of physical side ell, stride ell, with ell/a integer >=2; let n>=2, torus have >=2n blocks per side, and R_w an n^4 window. Use the exterior layer of blocks immediately across one face of the window, m=n^3 distinct indices y. In fine-lattice coordinates for the lower face normal to axis 1, Q_w has normal coordinate 0..n ell/a; external blocks have normal coordinate -ell/a..0. In each choose a base point at normal coordinate -1 and the lower tangential corner of the corresponding block. Choose two elementary tangential plaquette loops in planes (2,3) and (2,4) at that base. Their positive tangential steps lie in B_y, at normal coordinate -1, outside Q_w; each loop has a private edge. Every edge projects to an internal tangential boundary edge of Q_w, and shares a normal-tangential plaquette with that edge. Thus these loops lie in the actual Markov blanket, not on unrelated distant auxiliary links. Periodic wrapping is handled by local coordinates. Their small-commutator events J_{w,y} are measurable outside Q_w. Applying (1) with a reveal fixing all links except the two private ones, then the tower property conditional on B_y^c, gives E_y J_{w,y}<=p for p=min(1,C*(1+6 beta)^2 t^2). No independence between different y is needed. By the QM-3 closed-cube geometry, noncommutation offsets lie in ||v||_infinity<=1, v!=0 (d=80). All the hypotheses of (3) are now satisfied for this event.

Choose t=1/(100 sqrt(C*) (1+6 beta)), p=10^-4, alpha=1/2, L=1. Equation (3) gives
    n=20: delta<=0.024694
    n=50: delta<=0.002496
    n=100: delta<=0.000718.
These are rigorous analytic bounds up to rounding upward, not measurements. For n=50 the factor (1-delta)^2 exceeds .995. The result is uniform as a goes to zero at fixed n and ell, without coupling restrictions. The threshold t shrinks like 1/beta: this captures very nearly commuting pairs at the local fluctuation scale, not a macroscopic lower bound on field strength.

## 5. Remaining nonperturbative problem and review

Combining (3) with QM-8, it would suffice to prove a uniform local conditional block gap gamma on the good exterior set where fewer than half the selected face plaquette pairs have commutator norm <=t, with gamma(1-delta)^2>tau_n. For n=50 the QM-7 threshold is about .40; the good-boundary gap would need to exceed roughly .402 (use exact threshold for certification). Neither this local gap nor a bridge from these witnesses to local gap coercivity is proved. A witness can be ultraviolet noise: having many noncommuting microscopic plaquettes does not alone imply infrared mixing. The good set allows arbitrary other exterior links and is broad. It might still contain worst-case low-gap boundaries. We have closed the energy-defect estimate only for this explicit class of events; do not claim a general defect bound, BP/IR, SSC or continuum gate closure. The U(1) event is always bad, so the specific good set is empty there. This is a consistency filter, not evidence that the SU(2) good-set gap holds.

Prior art checked: Lemm-Xiang arXiv:2112.07756 (abstract, weighted windows); Hofmann-Russo, The probability that x and y commute in a compact group (2012, abstract, exact commuting probability, not conditional Wilson bound). Quaternion algebra, Haar projection, elementary Bessel bounds, conditional expectations and Cauchy-Schwarz are standard. Candidate technical combination: the conditional natural-scale commutator small-ball bound and the averaged exterior witness energy estimate, including their actual Wilson boundary geometry. No exhaustive novelty audit or independent review.

Diagnostics actually run via qm9-test.py (Python NumPy/SciPy): 2485 checks PASS: 11 tilt normalization, 1573 projection density, 77 inverse radial integrals, 100 Haar commutator integrals, 500 quaternion identities, 208 product Bernoulli energy-defect controls, 16 pair budgets including noncommuting projector chains. No numerical Wilson simulation, no full repo suite. These tests are sanity checks, not certificates. Next target: assess whether local good-set gap can be proved, or show an obstruction from nearly flat long-wavelength interior modes despite good microscopic boundary witnesses. Avoid mistaking (1) for confinement.
