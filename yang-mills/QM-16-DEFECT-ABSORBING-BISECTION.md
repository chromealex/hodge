# QM-16 — defect-absorbing finite-box bisection with refreshable boundary witnesses

Baseline 23afafda7e1d3952c465e02f186474ed53a73ce9, 2026-12-10. Follow QM-15 and QM-9. We derive a conditional finite-box gap criterion that does not require any positive lower bound on intermediate bad conditional fibres. In particular witness updates may overlap the node being split and need not commute with its conditional projection. The good-fibre angle bound on the actual Wilson theory is still open; this is not a proof of BP, IR or the continuum mass gap.

## 1. Setting and good-node splitting

Fix the exterior of a finite physical box Q_root of the actual Wilson lattice. Write mu for its conditional measure, H=sum_i P_i for the unweighted heat-bath Hamiltonian of a finite indexed family of physical-size link blocks B_i covering Q_root, and P_Q=I-E_mu[.|Q^c] for a union Q of these blocks. The density is strictly positive on product Haar in the box. In particular P_root is the centered projection. All exterior sigma-algebras below are relative to the parent box; its own fixed exterior is a parameter. Write V=||P_root f||^2=Var_mu f, h=<f,Hf>.

Take a finite binary decomposition tree with root Q_root and each internal node Q the union of its two children Q_1,Q_2; children may overlap. Each leaf is one indexed physical-size update block. Repeated leaf indices are allowed but counted in the constants below. All geometric choices are deterministic, not dependent on the sampled configuration. Let J_Q be the indicator of a measurable bad exterior event, depending only on links outside Q, and let G_Q=1-J_Q. Assume the two-child heat-bath gap on every good conditional fibre (a.e. suffices) is at least gamma_Q>0. Equivalently, on those fibres the maximal correlation between exclusive wings after integrating the overlap is <=1-gamma_Q, using QM-15 in the nontrivial case. No lower bound is assumed on bad fibres.

Put c_Q=1/gamma_Q and V_Q=||P_Q f||^2. The good-fibre inequality, integrated over the exterior with indicator G_Q, gives
    V_Q <= c_Q (V_{Q_1}+V_{Q_2}) + D_Q,
    D_Q=||J_Q P_Q f||^2.                               (1)
Indeed the indicator is exterior-measurable also for both children, and the good contribution of each nonnegative conditional variance is at most its full contribution. The remaining bad conditional variance is precisely D_Q. For the root we assume its fixed exterior is good (J_root=0). Alternatively a root good-angle bound with no bad event may be used. This root hypothesis is not eliminated by the argument.

Assign tree weight w_root=1 and w_child=w_Q c_Q. If an index i appears at multiple leaves sum the corresponding weights. Iterating (1) finitely yields
    V <= C h + sum_(internal Q) w_Q D_Q,
    C=max_i sum_(leaves l with index i) w_l.            (2)
No spectral estimate for the actual individual physical-size updates is needed at leaves, since V_{B_i}=<f,P_i f> exactly. This is the ordinary good-fibre bisection bookkeeping with explicit defects retained.

## 2. Refreshable witnesses, including overlapping updates

For each proper internal node with a possibly nonzero bad event choose m_Q>=1 distinct witness indices i in I_Q from the ORIGINAL parent update family. For each witness let J_{Q,i} be an exterior-of-Q indicator and suppose its conditional probability under the witness update satisfies
    E_{B_i} J_{Q,i} <= p_Q a.e., 0<=p_Q<=1.
Assume J_Q=1 only if sum_(i in I_Q) J_{Q,i}>=alpha_Q m_Q, 0<alpha_Q<=1. No independence of witness events is assumed. Witness block B_i may intersect Q; neither P_i nor E_{B_i} is required to commute with P_Q. The event, not the whole witness block, must be outside Q. This distinction is essential for actual Markov-blanket witnesses.

Subtract the mu mean of f, so ||f||^2=V and neither h nor any conditional variance changes. Multiplication by J_{Q,i} commutes with P_Q because it is exterior to Q. Hence
    ||J_{Q,i} P_Q f||=||P_Q J_{Q,i} f||<=||J_{Q,i} f||.
For each i, decompose f=E_{B_i} f+P_i f. The exact conditional probability identity and contraction give
    ||J_{Q,i} E_{B_i}f||^2
       = <|E_{B_i} f|^2,E_{B_i}J_{Q,i}> <= p_Q V,
    ||J_{Q,i}P_i f|| <= ||P_i f||.
Use the pointwise witness count to bound D_Q, then Minkowski in the direct sum over witnesses, obtaining
    D_Q <= [sqrt(p_Q m_Q V)+sqrt(sum_(i in I_Q)||P_i f||^2)]^2
                  /(alpha_Q m_Q).                    (3)
This uses no good-fibre gap, no commutation of adjacent update projections, no norm estimate on a conditional rare-event multiplier on all states, and no small-probability substitution without an energy term. It remains valid for complex f.

## 3. Global absorption: an explicit spectral lower

Let
    A=sum_(defect nodes Q) w_Q p_Q/alpha_Q,
    B=max_i sum_(defect nodes Q with i in I_Q) w_Q/(alpha_Q m_Q).
These depend on the deterministic tree/witness geometry and angle margins, not on f. Sum (3) using weighted Minkowski in the direct sum over nodes. The sum of the witness energy terms after weighting is <=B h, by the definition of B. Thus
    sum_Q w_Q D_Q <= (sqrt(A V)+sqrt(B h))^2.
Combined with (2),
    V <= C h+(sqrt(A V)+sqrt(B h))^2.                  (4)
If A<1 then h=0 implies V=0. For h>0 solve the quadratic in x=sqrt(V/h):
    (1-A)x^2-2 sqrt(AB)x-(C+B)<=0.
Therefore the actual parent block Hamiltonian has
    gap(H) >= (1-A)^2/[sqrt(AB)+sqrt(B+(1-A)C)]^2.      (5)
For no defect nodes A=B=0 this reduces to the usual 1/C. C>0 because the leaves cover the root. This is a true all-function Poincare bound under the stated assumptions, not a low-band-only implication. Rare intermediate fibres have been excused without requiring their local gaps or excluding their contribution by an unjustified small-measure argument. Large weights or witness multiplicities can make (5) weak; the bound need not exceed the actual QM-7 threshold.

## 4. Actual SU(2) conditional witnesses

Use the QM-9 bound for two based loops each containing a private link:
    Pr(|[U,V]-1|<=t | all links except the two private ones)
         <= min(1,C_* (1+6 beta)^2 t^2),
where C_* is the explicit finite constant of QM-9. Its proof uses the actual tilted conditional Haar law and the two-dimensional projection and inverse radial moment estimates; it does not use independence of the two links. Consequently if the two private links lie in an original witness block B_i, and the two loops lie entirely outside node Q, the tower property gives E_{B_i}J_{Q,i}<=p with t=sqrt(p/C_*)/(1+6 beta). This uses the conditional measure with the fixed parent exterior and all witnesses must be refreshable within the parent. QM-9's single-link conditional field norm bound 6 beta still holds under this conditioning.

For closed rectangular unions of stride-ell blocks inside a larger rectangular parent, choose any face of a proper node which is strictly interior to the parent in its normal direction and has neighbouring block indices on the other side. Assuming ell/a>=2, the tangential plaquette-pair geometry of QM-9 at normal coordinate one fine step outside that face supplies actual witnesses outside Q within those parent blocks. Their private edges are in the corresponding update blocks. Nodes touching the parent's outer boundary can use an interior face where available; if a chosen node has no such refreshable face then either prove its good-angle bound without excusing bad events or change the tree. There is no claim that an arbitrary nonrectangular tree has this geometry. The top root has no refreshable exterior witnesses in its own update family and requires the separate good-angle input in section 1.

The conditional rarity p can be uniform in a and beta, and A can in principle be made small by choosing small p for a fixed finite tree. This also enlarges the good set, so proving its angle margin may become harder. In U(1) the commutator is identically 1 and this specific witness probability is 1 for any positive threshold; the SU(2) witness input does not hold there. This is a non-Abelian distinction only in the witness estimate, NOT a proof of the required angle gap. No uniform good-angle margin gamma_Q on physical subregions, including the root, has been established. In particular, if the bound (5) does not exceed tau_n/(1-delta)^2 in QM-8, it does not even suffice for that finite-size route. A useful next acceptance target is to construct and prove a positive angle estimate after integrating an overlap of fixed physical thickness, for a specified family of good intermediate fibres, and to choose tree/witness geometry so (5) actually exceeds the exact QM-8 threshold. The root and child good-angle estimates are the genuinely interacting inputs, not merely conditional probabilities. Do not count this as a continuum gate closure.

## 5. Prior art and diagnostics

Prior art actually consulted this turn: Qian Qin, Analysis of two-component Gibbs samplers using the theory of two projections, arXiv:2201.12500 / Ann. Appl. Probab. 34 (2024), DOI 10.1214/24-AAP2066 (abstract); Ivailo Hartarsky, Bisection for kinetically constrained models revisited, Electron. Commun. Probab. 26 (2021), DOI 10.1214/21-ECP434 (abstract and introductory indexed text); Cancrini, Martinelli, Roberto and Toninelli's bisection-constrained method (indexed excerpts, and Faggionato et al. East model survey excerpt). Two-projection angles, bisection, constrained block dynamics, conditional expectation and Minkowski are established tools. The candidate incremental technical application is the particular additive-defect absorption (3)-(5), allowing noncommuting refresh witnesses within the parent and reusing the actual Wilson commutator estimate. Closely related constrained-bisection literature exists; no priority or novelty certification, exhaustive search or independent correctness review.

Actually executed qm16-test.py in the working container with NumPy: 840/840 PASS, including 72 good-node operator inequalities, 96 conditional witness probabilities, 384 bad-variance bounds, 24 recursive operator inequalities, 192 aggregate bounds, 24 final operator lower bounds and 48 checks of noncommutation for overlapping witness updates. The 24 strictly positive correlated finite binary laws are model controls; they are not Wilson simulations or a proof of the good-angle hypothesis. Full repository suite not run. Archive this conditional criterion separately without incrementing continuum proof progress. QM-8 local gap, BP, IR, SSC and historical continuum gates remain open.
