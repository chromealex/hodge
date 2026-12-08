# Stage 180 — actual spectral-state suppression of a class of adverse star exteriors

Scope: actual spatial SU(2) Wilson theory on a finite periodic three-torus with spatial extents divisible by four and >=4, beta>=8, stationary restored Euclidean path obtained by the fixed-spatial-volume cyclic limit. Use Stage179's star with one temporal neighbor of a spatial central link. Prove a deterministic spatial-defect witness for its adverse exterior and transfer the Stage53/61 repeated-history estimates to ALL physical energy-band states and a vacuum-relative exceptional update form. No claim of suppression of every adverse exterior or a relative heatbath energy bound for all states. Independent analytic review, including the inherited chessboard estimates, required.

## 1. An exterior-only event forcing spatial defects

Choose the Stage179 four-link geometry: a positive spatial x-link at time t-1, two leaves displaced in the other two spatial directions at the same time, and one leaf displaced forward one time unit at time t. Call the latter raw spatial link e. All other coordinates of the finite restored window are called the star exterior Z. The shared center/e face is temporal. The other five faces incident to e consist of FOUR spatial faces in the complete slice X_t and ONE temporal face on the opposite time bond. They involve no other free star link. The exact conditional log density has the star form of Stage179; B_e denotes the sum of the five unit exterior staples after the orthogonal leaf-coordinate change used there, WITHOUT the factor beta. Its norm is the same before or after that coordinate change. It is an exterior-measurable, gauge-invariant scalar, since the staples of e transform by the same orthogonal left/right map.

At any full configuration write B_e=B_sp+B_time in the original leaf coordinates, where B_sp is the sum of the four spatial staples, and B_time is a unit quaternion. For a threshold b0 in [0,3), define the adverse exterior event D={|B_e|<=b0}. Then
    |B_sp|<=|B_e|+1<=b0+1,
    X_e:=sum_(p spatial incident e) (1-s_p)
         =4-q_e dot B_sp >=3-b0                         (1)
on D, for EVERY possible set of free star variables and every exterior. No restriction on the other fields, temperature or plaquette alignment is used. D is therefore contained in the gauge-invariant slice event A_e={X_e>=3-b0} at time t. Stage179's explicit witness has |B_e|=3/4. The threshold b0=1 includes that exterior and an open neighborhood, and forces X_e>=2. We do not assert that every configuration of small star heatbath gap has a small |B_e|, nor that every such exterior is possible only for a temporal leaf. The present implication is for this explicitly defined class of stars.

## 2. Actual physical spectral-band estimate

Let P be the original positive normalized physical Markov transfer on stationary L2(mu), and H=-log(P)/a at a>0. For the inherited Stage53 bound write
    B_ent=1+6 log 2+(1/4) sum_(spatial i) L_i^-1 log(beta/8),
    alpha=7 beta/64, C=12 B_ent+1.
Any certified larger B_ent may be used. Stage53 gives the exponential moment bound for deterministic distinct spatial faces with weights in [0,1], over any finite set of distinct times, in the actual stationary path at fixed spatial lattice. The spatial and cyclic time extents satisfy its divisibility assumptions. In particular with X_e as in (1),
    E exp(alpha sum_(j=0)^(n-1) X_e(X_j))<=exp(4 C n).
For clarity the notation X_e(X_j) here denotes the same fixed spatial-edge defect sum in slice j, not the star exterior at time j. The bound is obtained by taking the finite cyclic time limit separately for each n, not by assuming independent slices.

Put R=alpha(3-b0)-4C and p=exp(-max(0,R)). Then every repeated occurrence of A_e at n successive slices has probability <=p^n. Stage61's compression proof can be recalled directly: Q_A is multiplication by 1_A in the physical slice space, and K=Q_A P Q_A is positive selfadjoint and positivity preserving. Its repeated indicator autocorrelations are the successive-event probabilities. For bounded functions supported in A, domination by a multiple of 1_A, followed by nth roots and the positive spectral theorem, gives ||K||<=p. Extend by L2 density. Thus
    ||Q_A P^(1/2)||²=||Q_A P Q_A||<=p.                 (2)
This is a norm bound independent of spatial volume except for the stated entropy input, not a single vacuum probability treated as a norm.

For every normalized f in the actual physical spectral band H<=E, positivity gives P>=exp(-aE) E_band. Congruence by Q_A and (2) give
    E[1_D |f(X_t)|²] <= ||Q_A f||²
                      <= min(1,exp(aE) p).              (3)
This includes arbitrary superpositions and center-even functions, and also the vacuum at E=0. It is stronger than unweighted rarity. There is no assumption of independence between exterior and state. For b0=1 the raw exponent is R=7 beta/32-48 B_ent-4. At fixed spatial lattice, B_ent=O(log beta), and in growing volumes with B_ent bounded it stays O(1). In either case R grows linearly in beta, so (3) is exponentially small for bounded aE. No independent physical scale is derived. The estimate uses the original full star exterior event even if some of its variables would be deleted in a retained construction. It is not a bound for an unspecified modified law.

## 3. Actual all-function additive energy bound, and the distinction from a relative gap

Equation (2) also gives an estimate for ANY physical f, with no spectral-band assumption:
    ||Q_A f||<=||Q_A P^(1/2)f||+||Q_A(I-P^(1/2))f||
             <=sqrt(p)||f||+sqrt(<f,(I-P)f>).
The second step uses (1-sqrt(r))²<=1-r on [0,1] and the spectral theorem. In particular
    E[1_D |f(X_t)|²]
       <= min(||f||², 2p||f||²+2<f,(I-P)f>).             (4)
For the physical stationary embedding J_t f=f(X_t), let E_Z denote conditional expectation onto the complete star exterior in the window. Since D is Z-measurable, multiplication by 1_D commutes with E_Z. The exceptional part of the vacuum-relative star refresh deficit has the exact form
    B_D=J_t^* 1_D (I-E_Z) J_t,
    <f,B_D f>=E[1_D Var(f(X_t)|Z)].
It is positive and is bounded above by E[1_D |f(X_t)|²] by conditional variance decomposition. The exterior includes a complete neighboring slice X_(t+1) if the window contains it; the four chosen free links lie only at times t-1 and t. Choose the stationary window to include X_(t+1) with all its links fixed (and the full spatial slice before the star also fixed). Then the usual exact neighboring predictor as in Stage73 gives independently
    0<=B_D<=I-P².
Combining with (3)-(4) yields, for any physical f,
    <f,B_D f> <= min(<f,(I-P²)f>, 2p||f||²+2<f,(I-P)f>),
and on the physical band its norm after compression is at most min(1,exp(aE)p). The same proof applies to the exceptional part of a single-site update inside the star if its exterior includes Z and the event D; the one-slice test must still be at the witness time t. Thus we have bounded a particular ACTUAL exceptional update form, not merely a classical defect probability.

For a physical f evaluated at a different fixed time s, the triangle inequality in path L2 gives
    ||1_D f(X_s)|| <= sqrt(p exp(aE))||f||
                       + sqrt(2<f,(I-P^|s-t|)f>)
for band states (cap the first term by ||f|| if needed). The same comparison with (4)'s square root works on the full physical space. This is an additive control, not a uniform conditional bound given the two endpoints, nor an estimate proportional to the physical increment energy with a small coefficient. In particular if q=<f,(I-P)f> is much smaller than p||f||², (4) gives no improvement on the ordinary relative form B_D<=I-P². The fixed-exterior example could be exponentially rare in a physical state without its share of a still smaller heatbath energy being negligible. The physical transfer band also differs from the spectrum of the collective four-dimensional heatbath operator. We do not substitute (3) for the exceptional heatbath energy condition of Stage96.

## 4. Simultaneous events with controlled incidence, no independence assumption

Consider m such stars with distinct designated temporal-leaf spatial links e in one slice (the stars themselves may overlap). All thresholds are b0. Suppose their incident spatial face sets have maximum multiplicity h, with 1<=h<=min(4,m): a spatial plaquette has four distinct links. The event that every D_e occurs implies, pointwise,
    Y=sum_p w_p d_p >= m(3-b0)/h,
    w_p=number of designated leaves incident to p / h in [0,1],
    sum_p w_p=4m/h.
This is a deterministic implication from summing (1), not independence of the D_e. Applying Stage53/61 to this single weighted spatial event gives repeated-event rate at least
    R_m=(m/h) [alpha(3-b0)-4C]_+.
All conclusions (2)-(4) and the band-state probability bound apply to the simultaneous event with p_m=exp(-R_m); for (2) use its containing slice event defined by Y. In particular for one specified finite family the bound is exponential in m when the raw bracket is positive, with at most a factor four loss in the exponent due to face sharing. This bound has no factor proportional to total volume. It may be combined with a separately justified finite combinatorial count of families, but no global union over all possible exteriors is made. If designated leaves are at different times, the Stage53 moment yields the corresponding vacuum path estimate by summing distinct spacetime faces; we do not claim a one-slice multiplication operator for that different situation.

## 5. Research status

This stage identifies a genuine spatial-defect witness for a neighborhood of the precise four-link obstruction of Stage179, and proves its exponential suppression even in physical low-energy states via repeated actual path probabilities. It gives a controlled exceptional part of the corresponding physical star-refresh form, but not the small RELATIVE heatbath energy estimate needed for a collective comparison. The present witness does not characterize all bad stars, establish a polynomial gap on their complement, or bound arbitrary rare exteriors conditional on the endpoints. The desired weak-coupling gamma(a)>=c a² in Stage176 is not established, nor is the Stage169 independent collective correlation bound. All six global Stage153 gates remain open, including scale and continuum reconstruction. Next need an actual complement coercivity or energy-relative mechanism for all relevant adverse exteriors, not another estimate of vacuum probability alone. No novelty or formal proof verification claim. Independent analytic review required.

## 6. Implementation

continuum-star-spectral-exterior.mjs evaluates exact rational weighted-defect and incidence budgets, using a supplied certified B_ent upper (not calculated from the actual measure), and outward dyadic bounds exp(-x)<=2^-floor(x) for x>=0. A materialization cap of 4096 only weakens an upper bound. Geometry diagnostics verify spatial face multiplicities, including overlapping leaf incidences. Arithmetic tests do not integrate Wilson fields, calculate the full heatbath or physical spectrum, or independently verify the analytic proofs.
