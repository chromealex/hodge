# Stage 259 — area-controlled spacetime staple hierarchy and a conserved linear-curvature obstruction

Baseline 2c51bda2a5546a256315ec340cff29e76392d377. Actual isotropic finite spatial SU(2) Wilson theory with stationary restored Euclidean path, spatial periods divisible by four, beta>=8 and bounded inherited entropy B_ent<=B0. Extend Stage258's determinant transport from elementary spatial anchors to filled spacetime loops with private incidences, tracking the area and time-window cost in the true slow-state pairing. Then test the proposed closed contraction in the natural area-weighted loop space: the leading staple replacement has an exactly conserved linearized curvature functional, nonzero on the determinant of three spatial elementary faces. This rules out strict norm contraction of that particular leading hierarchy, even if private-incidence closure could be arranged. No collective mass-gap estimate. Independent correctness and priority reviews open.

## 1. Filled loops and original stationary moment control

Use the original restored stationary path of Stage35 at fixed finite spatial lattice and coupling. Choose any finite integer time interval [s,t] containing time zero. All original spatial and temporal link variables in the interval have the original Wilson density with the actual two outer spatial vacuum factors. Choose three based closed walks ell_1,ell_2,ell_3 at a common spacetime vertex. A filling in this stage means an explicitly supplied representation of the loop word, with cancellation of backtracks, as a product of conjugates of elementary oriented plaquette words in the finite window. Inverses and conjugation paths are allowed, and repeated faces are counted with multiplicity. Write A_i>=1 for the number of faces in the supplied filling, increasing to one for a null word if necessary. This is a sufficient restriction; no bound on arbitrary winding loops or all neutral loops is assumed. The loops are center even because each elementary face is center even and conjugating path characters cancel.

For a filled holonomy Q_i, the unit quaternion product inequality gives
    |Q_i-I| <= sum_(occurrences of faces p in filling i) |U_p-I|.
The norm of a conjugated factor minus I is unchanged by conjugation. This bound does not require the factors or their conjugating paths to be independent. For each fixed finite p>=1, the inherited Stage53 stationary original-face tail, extended to temporal faces in Stage233, gives
    ||sqrt(beta) |U_p-I|||_p <= C_(B0,p).
Indeed |U_p-I|^2=2(1-Re U_p), and every fixed moment of beta times the defect is bounded by the stated tail at bounded entropy. Minkowski thus proves for any supplied filling
    ||sqrt(beta)(Q_i-I)||_p <= C_p A_i.                 (1)
Constants are independent of spatial volume, filling size, location and beta, except for the explicit A_i factor. No lower bound on a loop area and no independence of original faces are used. This is also valid when loops meet, when a face appears repeatedly in the filling, and when conjugation paths are long.

## 2. Conditional replacement for a general private occurrence

Choose a single oriented edge occurrence in each of the three loops. Impose these private-incidence conditions:
(a) the underlying link occurs exactly once in its own loop and in neither of the other loops;
(b) the three selected links are distinct and no original elementary face contains two of them;
(c) any selected spatial link is strictly inside the time interval, so neither of the two outer vacuum weights depends on it. Selected temporal links are allowed on any of the original bonds of the interval.
If necessary extend the time interval to place the selected spatial links in its interior. All other links form the revealed exterior Z. The full spatial orbit at the endpoint s is Z-measurable. These are explicit restrictions on the triple, not a claim that arbitrary triples or their descendants admit such a selection.

Given Z, the original three free link quaternions are independent tilted Haar variables because every affected face is linear in exactly one of them. In each loop the map from its single free variable to Q_i is a fixed left/right multiplication, possibly with inversion; it is an orthogonal map of unit quaternions. The three resulting conditional laws in the Q_i coordinates are independent with fields
    beta S_i,   S_i=sum_(l=1)^6 T_(i,l),   |T_(i,l)|=1.
Here T_(i,l) is the same based loop with the selected oriented occurrence replaced by the corresponding oriented three-edge detour around one of the six incident original faces. In particular T is independent of every free variable by (a)-(b). The original plaquette scalar trace equals Q_i dot T_(i,l) exactly, because the single-link staple is the unit maximizing value of that trace and the same orthogonal change has been applied to both link and staple. This holds for inverse occurrences as well. If the original loop is not a single elementary face, none of the six T need equal I.

Each T has a supplied filling of at most A_i+1 faces: the detour differs from the original occurrence by insertion of one elementary face or its inverse, conjugated to the base along the preceding path. This assertion is about word identities, not merely homology; replacing an edge e by an oriented alternative path c with the same endpoints inserts c e^-1 (or its inverse with the corresponding orientation) at that occurrence. The incident face is exactly that closed word up to orientation. Thus (1) gives ||sqrt(beta) Im T_(i,l)||_p<=C_p(A_i+1).

There is a sharper size-independent control on the field magnitude. For Delta_i=6-|S_i|>=0, pointwise in the actual full window,
    Delta_i <=6-Q_i dot S_i=sum_(l=1)^6 d_(p_(i,l)).
The left side is exterior measurable; the right side is the sum of the six actual incident face defects, not a sum of the filling area. Consequently
    ||Delta_i||_p <= C_p/beta,
    Pr(|S_i|<3)<=C_N beta^(-N)                          (2)
for any fixed finite p and N>0, by the original face moments and Markov. These constants do not grow with A_i. No arbitrary-exterior regularity is assumed.

Write u_i=sqrt(beta) Im Q_i and l_i=(sqrt(beta)/6)sum_l Im T_(i,l). The exact conditional mean mu_i=E[u_i|Z] is (sqrt(beta) r(H_i)/|S_i|) Im S_i on |S_i|>0, where H_i=beta |S_i| and r(H) is the mean scalar coordinate in tilted Haar aligned with its field. At zero field the mean is zero. On |S_i|>=3, Stage251's tilt tail gives 1-r(H_i)<=C/H_i. Therefore
    mu_i-l_i=(r(H_i)-|S_i|/6) (sqrt(beta) Im S_i)/|S_i|.
By (2), Holder, and the moment bounds of the T variables, its Lp norm on this good event is <=C_p(A_i+1)/beta. On the complement, conditional Jensen gives ||mu_i||_(2p)<=C_p A_i, and the same moment of l_i is <=C_p(A_i+1). Apply Holder and (2) with sufficiently large fixed N to get the same order. Thus on the actual exterior marginal
    ||mu_i-l_i||_p <= C_p (A_i+1)/beta.                 (3)
This extends the first-moment transport of Stage258 to general filled spacetime walks; the factor A_i+1 cannot be discarded in a growing hierarchy.

## 3. Actual slow-state determinant equation with area and time costs

Put D=det(u_1,u_2,u_3). It is a real gauge-invariant, center-even spacetime observable since all three loops have the same base. It vanishes when the three holonomies lie in a common commuting subgroup. Its L2 norm is <=C A_1 A_2 A_3 by (1) and Holder. Conditional independence gives E[D|Z]=det(mu_1,mu_2,mu_3) exactly. Trilinearity and (3), with fixed higher moments, imply
    || E[D|Z] - (1/216) sum_(l,m,n=1)^6 D_(lmn) ||_2
       <= (C/beta) prod_i (A_i+1),                     (4)
where D_(lmn) is the determinant of the three scaled imaginary detour holonomies. In particular this is a genuine conditional equation in the original interacting law, even though its resulting terms may not have private incidences. If an initial loop is an elementary face and its own face detour cancels it, the corresponding determinant terms are exactly zero, giving the 125-term formula of Stage258 when all three loops are such anchors.

Let f be any normalized physical stationary slice vector, with q=<f,(I-P)f> for the actual positive normalized physical transfer. The pairing with f_0 in the original path is meaningful for every spacetime D in the window. Since the endpoint slice f_s is Z-measurable,
    E[conjugate(f_s)(D-E[D|Z])]=0.
Stationarity and positivity give ||f_0-f_s||_2^2=2<f,(I-P^|s|)f><=2 |s| q, including s=0. Hence
    |E[conjugate(f_0)D] - (1/216) sum_(l,m,n) E[conjugate(f_0)D_(lmn)]|
       <= C prod_i(A_i+1) [sqrt(|s| q)+1/beta].          (5)
Use Cauchy-Schwarz for the difference between f_0 and f_s and the L2 norm of D-E[D|Z], then (4) and ||f_0||=1. The endpoint s can be chosen to keep the stated cost finite; no approximate Markov property for the loop hierarchy is assumed. For a physical band [r,1], q<=1-r. The estimate applies to actual slow-state matrix elements with spacetime support, not only to a conditional mean in a fixed exterior. It does NOT identify D_(lmn) with functions of a single physical slice. There is also no uniform control of the sum of errors over arbitrary repeated deformations without proving their area, time support and admissibility properties.

## 4. A conserved linearized curvature functional on the leading replacement hierarchy

We now test whether the small coefficient sum of Stage258 can become a strict contraction by allowing these filled loops and their detours as a closed class. This is a separate exact combinatorial test of the LEADING replacement, not an assertion about the actual interacting path or its eigenfunctions.

Work with finite closed lifted lattice walks on Z^4; on a finite periodic spatial lattice use zero-displacement lifts of the relevant filled walks and their detours. Filling words as in section 1 have zero lifted displacement. Detours preserve the displacement. Fix six imaginary quaternion vectors F_(mu,nu) for mu<nu, of length <=1, with F_(nu,mu)=-F_(mu,nu). Define a linear additive connection on the positive oriented links of the lifted lattice by
    a_mu(x)=sum_(nu<mu) x_nu F_(nu,mu).
For reversed edges use minus the value on the corresponding positive edge. Its additive oriented plaquette sum in the (mu,nu) plane is F_(mu,nu) with the forward mu, forward nu, backward mu, backward nu orientation when mu<nu; the other orientation gives minus. This is immediate from the forward differences of a_mu. Define the linearized curvature of a closed lifted word by
    L_F(ell)=sum_(oriented occurrences e of ell) a_e.
For each elementary face this is precisely its signed F. For a conjugated face the path to the face and its reversed path cancel in the additive sum. Thus for any supplied filling A,
    |L_F(ell)|<=A.                                     (6)
The value is also independent of changing the lift's starting point by a period, since a common coordinate shift changes each direction's a_mu by a constant and the total signed displacement in that direction is zero. This functional is purely combinatorial on lifted loops. There is no globally periodic affine SU(2) background with arbitrary constant noncommuting curvature being asserted.

For any selected occurrence e of any loop ell, let ell_l be its six possible single-plaquette detours. The exact additive identity is
    (1/6) sum_(l=1)^6 L_F(ell_l)=L_F(ell).              (7)
Indeed the six differences from the original occurrence are the six oriented plaquette fluxes attached to that oriented edge, with detour-minus-original orientation. For each of the three transverse directions the two adjacent faces have opposite signs for a constant additive curvature. They cancel in the sum. This reasoning does not depend on the shape, size or other occurrences of ell; it uses only the chosen occurrence and the flat additive geometry. In particular if ell is a spatial elementary plaquette, the face that cancels it contributes zero, but the other detours sum to SIX times its original L_F, not five times. There is a parallel face with doubled flux and the perpendicular pairs supply the compensating terms.

For a triple of based filled walks define the scalar functional
    Phi_F(ell_1,ell_2,ell_3)
       =det(L_F(ell_1),L_F(ell_2),L_F(ell_3)).
For any independent selection of one occurrence in each loop, denote by T the leading formal replacement, namely the sum of all 216 triples of independently detoured walks with weight 1/216. Null determinants can be omitted. This is the leading term of (5) whenever its private-incidence hypotheses are satisfied, but the present algebraic test does not require them. Trilinearity and (7) give the EXACT invariant
    Phi_F(T(ell_1,ell_2,ell_3))=Phi_F(ell_1,ell_2,ell_3). (8)
This statement applies separately to any choice of occurrences; convex averaging of such choices also preserves Phi_F.

Choose the three F vectors of the three original spatial anchor planes to be three mutually orthogonal imaginary unit vectors, all other F zero. The anchor triple has |Phi_F|=1. The use of three distinct colors here is important: a common commuting U(1) background would give zero determinant. This additive functional is the leading weak-field value of the scaled imaginary-loop determinant: for any fixed finite lifted support take U_e=exp(epsilon a_e), with inverse values on reversed links, and expand the finite word at epsilon=0. Its first-order imaginary coefficient is the sum of a_e, hence the determinant of the scaled imaginary coordinates converges to Phi_F as epsilon->0. The nonlinear compact connection need not solve the full Wilson equations. The test only concerns the leading transport and requires no claim about the probability of such configurations. It is not a counterexample to the quantum Yang-Mills gap.

## 5. No strict contraction in the natural area-controlled hierarchy

Make the area control precise. On formal loop-triple symbols choose the weight
    w(ell_1,ell_2,ell_3)=prod_i max(1,A_min(ell_i)),
where A_min is the minimum number of elementary face occurrences in a filling of the lifted word. It exists as a finite nonnegative integer for the class of filled words; no area-minimization algorithm is required. Backtracking null loops give zero determinant and may be dropped. On finite linear combinations of distinct symbols define the weighted l1 norm as the sum of absolute coefficients times their weights. Identify identical oriented words if desired. Equation (6) and the elementary determinant bound imply |Phi_F(x)|<=||x||_w. The three-anchor triple has weight one and absolute functional value one.

For a single detour A_min can increase by at most one by the word identity in section 2. Thus the raw replacement map on the full formal class, whenever defined by a choice of one occurrence for each non-null loop, is bounded in this weighted norm by eight, using (A+1)/A<=2 for A>=1 and the unit total coefficient weight. If only some admissible class is used, closure must be proved separately. The following conclusion is conditional only on such closure, not on any probability law: suppose a class containing the anchor triple is closed under the leading replacements, with a choice of occurrences at each triple, and T acts on its weighted completion. Then for the anchor vector x_0 with ||x_0||_w=1, by (8),
    ||T^n x_0||_w >= |Phi_F(T^n x_0)|=1,  n>=1.          (9)
In particular ||T||_w>=1 and its spectral radius is >=1, by the spectral radius formula for bounded operators. Even if one uses signed algebraic rearrangements or a quotient norm, the same obstruction holds whenever the linearized evaluation is well-defined and bounded in that norm and the replacement preserves it. More explicitly, on such a space a nonzero bounded invariant functional satisfies Phi_F T=Phi_F; a strict contraction would force Phi_F=0. No assertion is made for a norm that explicitly removes this conserved sector, or for a different genuinely nonperturbative effective transfer.

The 125/216 coefficient sum of Stage258 is therefore not a contraction in a class with this natural area control. For the anchor triple itself the conservation (8) even implies that at least one of its nonzero replacement triples has absolute Phi_F value >=216/125, since their number is at most 125 and the initial absolute value is one. The normalized bound for an elementary face does not extend unchanged to its two-face detours. This is a concrete quantitative obstruction, independent of whether the three private edges exist at every subsequent stage. It also distinguishes a loss of coefficient mass in a particular representation from a loss of physical spectral norm.

## 6. Research decision, provenance and limitations

Candidate incremental results: (1)-(5) extend actual stationary conditional determinant transport to filled spacetime triples with explicit area and temporal pairing cost under the precise private-incidence hypotheses; (7)-(9) identify a conserved linearized curvature functional and rule out strict contraction of this leading area-controlled closure. The existence of additive constant curvature and the elementary quaternion/conditional identities are standard, not claimed as new in isolation. Related literature checked on 2026-12-09: V. Kazakov and Z. Zheng, Bootstrap for finite N lattice Yang-Mills theory, JHEP 03 (2025) 099, https://doi.org/10.1007/JHEP03(2025)099; its abstract describes the finite-N SU(2) linear single-trace Makeenko-Migdal loop equations. Also the retrieved text of H. Shen et al., Makeenko-Migdal equations for lattice Yang-Mills-Higgs, https://doi.org/10.1515/ans-2023-0226, section 3.2.5, describes the standard plaquette deformation operation. The present conditional slow-state transport is not asserted equivalent to those full Schwinger-Dyson hierarchies. Only a limited related-work check was made; no theorem-by-theorem originality certification. Inherited Stages35,53,233,251,258 and the present estimates need independent review.

Decision: do not continue seeking a strict contraction of the bare leading determinant staple average in an area norm that retains the constant-curvature functional. It cannot provide such a contraction even if its domain were closed. A new mechanism must control the conserved sector through the genuinely interacting remainder or a different observable/scale construction. Equations (3)-(5) bound errors locally at order beta^-1 but provide neither a signed effective operator on that sector nor a uniform accumulation estimate over physical scales. They do not prove that the conserved linearized evaluation represents an actual slow state of the compact Wilson theory. No physical scale, infrared entrance, full spectral bridge, neutral weak gap, continuum reconstruction or all-group extension is established. All six global continuum gates remain open. No numerical tests, formal verification or independent proof verification were performed.
