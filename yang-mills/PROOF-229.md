# Stage 229 — actual neutral-sector projective diameter obstruction for the positive transfer reference

Baseline b49770d57cc71f4152e1341fd4960e54323e67f0. Actual untwisted SU(2) Wilson transfer of Stage27 and positive finite-rank reference of Stage228 on even periodic spatial three-tori with all extents >=4. Establish an extensive lower on the actual one-step global log cross-ratio diameter, including after projection onto the all-even physical sector. This rules out a particular uniform one-step projective-metric contraction route for this reference. It is not a lower on the actual maximal correlation or a no-gap theorem. No independent review or novelty claim.

## 1. Neutral-sector kernels

Let V_s be the number of spatial vertices, E=3V_s the number of positive links, and write the physical kernel as
    K(U,V)=w(U)w(V) b(U,V),
    b(U,V)=int_G exp(beta sum_e U_e dot (g.V)_e) dg.
The three center seam flips C_t, t in F2^3, act on the physical orbit space. The neutral projection averages them. Its positive continuous quotient kernel is
    K_even(U,V)=w(U)w(V) b_even(U,V),
    b_even(U,V)=2^-3 sum_t b(U,C_t V).
The spatial half weight w is center invariant. The averaged kernel acts on all-even physical functions and descends to the further quotient by these center symmetries; the modulus of a function on that quotient is still physical. The positive vacuum belongs to this sector. The same constructions hold for K_M and b_(M,even) of Stage228. In particular its pointwise relative error (2) survives positive averaging:
    (1-epsilon)b_even <= b_(M,even) <= b_even.             (1)
Neither this quotient nor the comparisons assume any spectral gap in the neutral sector.

For a strictly positive kernel b define its global log cross-ratio diameter
    D(b)=sup_(u,u',v,v') log[b(u,v)b(u',v')/(b(u,v')b(u',v))].
Multiplying by arbitrary positive factors of the two arguments separately leaves every cross ratio invariant. Thus the same diameter applies to K_even, its ground-state transformed Markov kernel relative to stationary measure, and b_even. In particular the unknown vacuum cannot repair a lower bound on D(b_even). The supremum over quotient states equals the supremum over representatives. Strict positivity and continuity also make the pointwise witnesses valid for essential suprema: the Haar pushforward has full support.

## 2. Two center-valued physical configurations

Let U^+ have every spatial link I. Let U^- have each positive direction-1 link equal to (-1)^(x_2) I at base x, with all other directions I. Even second extent ensures the formula works at the periodic seam. Every (1,2) elementary face then has holonomy -I, while the other two orientations have holonomy I. There are exactly V_s negative faces. The two configurations are inequivalent even after quotienting by center seams, because vertex gauges and center seams both preserve every elementary plaquette trace.

For any center-valued U the diagonal kinetic integral b(U,U) is exactly b(U^+,U^+): the central U_e factors cancel in U_e dot g_x U_e g_y^-1=Re(g_x g_y^-1). For beta>=1 restrict every g_x independently to a chord cap of radius beta^-1/2 about I. The normalized Haar mass of each cap is >=beta^(-3/2)/8 by Stage18. For any edge the chord of g_x g_y^-1 from I is <=2 beta^-1/2, so the scalar defect is <=2/beta. The exponent on this cap product is >=beta E-2E=beta E-6 V_s. Hence for either U=U^+ or U=U^-,
    b(U,U)>= exp[beta E-V_s C_beta],
    C_beta=6+log 8+(3/2)log beta.
Keeping just the identity term of the nonnegative neutral average gives
    b_even(U,U)>=2^-3 exp[beta E-V_s C_beta].               (2)
No claim of a typical diagonal configuration under the vacuum is needed.

## 3. Uniform off-diagonal frustration cost for all vertex and seam gauges

Take any g and any center seam t. Set Q_e=(g.C_t U^-)_e. Every (1,2) plaquette of Q is -I: center seam flips leave plaquette holonomies unchanged and vertex gauge conjugation leaves a central holonomy unchanged. Its other faces need not be used. For each such negative face p, telescope its four unit quaternion factors and their inverses against identity:
    2=|Q_p-I| <= sum_(e in p) |Q_e-I|.
Cauchy-Schwarz gives sum_(e in p)|Q_e-I|^2>=1. In terms of the temporal kinetic defects d_e=1-Re Q_e=|Q_e-I|^2/2 this says sum_(e in p)d_e>=1/2. Every direction-1 or direction-2 spatial edge is in exactly two faces of this orientation, and direction-3 edges in none. Summing all V_s face inequalities gives
    sum_e d_e>=V_s/4.
This is a deterministic constraint on every representative of the frustrated orbit, including every center seam translate; there is no estimate on typical gauge fields or an assumption of independent plaquettes.

Since U^+ is identity, the off-diagonal exponent beta sum_e U^+_e dot Q_e is at most beta(E-V_s/4). Integrating all gauges and averaging all center seams preserves the upper:
    b_even(U^+,U^-)<=exp[beta E-beta V_s/4].                (3)
Symmetry of the neutral projected kernel gives the same bound in the reverse direction. This symmetry follows from selfadjointness of the transfer and commutation with the center projector, or from the gauge and seam changes of variables in the defining integral.

Combining the four kernel values in (2)-(3),
    D(b_even)>= [V_s(beta/2-2 C_beta)-6 log 2]_+.          (4)
For the reference, use (1) on the two numerator diagonal values and use its upper on the off-diagonal values:
    D(b_(M,even)) >=
        [V_s(beta/2-2 C_beta)-6 log 2+2 log(1-epsilon)]_+.  (5)
Here [x]_+=max(x,0). In particular for beta>=100 one has beta/2-2 C_beta>=beta/5: at beta=100 use log 100<5 and log 8<3, giving 2 C_beta<33 (the sharper log 8< 2.1 gives <31.2); to avoid the need for a sharper endpoint take beta>=128 instead, where log 128<5, log 8<3 gives 2 C_beta<33<3 beta/10, and the inequality persists since the derivative of (3/10)beta-2 C_beta is 3/10-3/beta>0. We use only the beta>=128 conclusion. Thus along beta->infinity, beta=O(log L) on cubic spatial tori, with epsilon<=1/2, the actual diameters grow at least of order beta V_s, in BOTH the exact and reference neutral-sector kernels.

## 4. What this obstruction means and what it does not mean

The Stage28 projective contraction route tries to control cross odds uniformly. The global Birkhoff projective contraction bound uses tanh(D/4); (4)-(5) show its guaranteed one-step coefficient cannot be made uniformly less than one for these actual kernels. More directly, the supremum of TV distances between two kernel rows tilted by an arbitrary common positive output weight is at least tanh(D_witness/4) for a given positive cross-ratio witness D_witness. To verify this, restrict the common output weight to increasingly small neighborhoods of the two witness outputs, and adjust their relative masses. In the two-output limit the odds ratio of the two normalized row laws is exp(D_witness). Choosing the weight so that their odds are exp(+D_witness/2) and exp(-D_witness/2) gives TV=tanh(D_witness/4). The neighborhoods have positive reference mass and the row factors are continuous; a small strictly positive background weight can be added and sent to zero. This argument uses arbitrary common tilts, NOT the particular actual vacuum tilt. It applies on the neutral quotient as well. If the witness lower is zero, use the trivial TV lower zero.

Consequently any proof demanding a global uniform one-step cross-odds bound, or uniform TV contraction of all commonly tilted rows, fails for the actual Stage228 reference even in the neutral sector. Repeating the resulting dimension-dependent one-step coefficient over B polynomial in L cannot certify a uniform contraction: if D_witness>=c beta V_s, then 1-tanh(D_witness/4)<=2 exp(-c beta V_s/2), and B times this quantity tends to zero. This is a limitation of that sufficient proof method, not an upper bound on the actual spectral gap or a lower on the true vacuum maximal correlation. The true ground-state Markov rows are tilted by one specific positive function, and may give much better collective mixing. Nor do (4)-(5) bound from below the diameter of the actual B-step kernel. Stage28's abstract independent-product example already illustrated that global cross odds are not necessary for a spectral gap; the present witness is a rigorous actual Wilson realization of large one-step cross odds, not a toy product model.

## 5. Handoff and decision

The Stage228 finite-rank reference retains all physical sectors, but its positive tensor kernel has a real extensive frustration obstruction to the most direct projective contraction argument. The obstruction holds after neutral projection and survives the approximation. It does not show that the finite-rank reference fails to have the desired mass gap. No uniform bound on its centered maximal correlation at physical time has been obtained.

Pause global one-step kernel positivity/cross-odds and further polynomial accuracy refinements as the primary route. A useful next research step needs a local or collective correlation estimate that uses the actual vacuum, e.g. a scale-local covariance or variance comparison with a justified collective bound rather than arbitrary common tilts. Alternatively audit the constructive RG literature for a theorem with the exact nonperturbative hypotheses needed here, separating UV stability from IR contraction. All six global continuum gates remain open. No numerical transfer, Wilson integral, tests or independent verification performed. The cap estimate and Stage228 comparison are inherited paper arguments requiring independent review.
