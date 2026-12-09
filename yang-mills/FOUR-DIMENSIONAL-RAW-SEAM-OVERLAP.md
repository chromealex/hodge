# Raw temporal seam reconnection: exponentially small overlap and exact seam marginalization

Baseline 1dc171b59f02529c768b1cd44c55153cf7e07723, 2026-12-09. Follow FOUR-DIMENSIONAL-POSITIVE-CLUSTER-OBSTRUCTION.md. Test whether direct reconnection of two ordinary periodic Wilson integrals permits control of their directional doubling defect without discarding macroscopic active clusters. We find a quantitative obstruction to raw-coordinate overlap/reweighting and identify precisely which gauge-variable integration must precede any physical comparison. This is a negative result about a specified representation, not a bound on the physical seed.

## 1. Common raw link space and exact partition ratio

Take N>=4 divisible by four. Use untwisted four-dimensional isotropic SU(2) Wilson weights exp(beta sum_p Re U_p), beta>=8. Use two labeled slabs A,B, each with N time slices and the same periodic spatial N^3 torus. Label all spatial links and each temporal link by its slab and starting time/vertex. Put independent normalized Haar on these labels. Define P as the gluing with each last slice joined to its own first slice and Q as the gluing with the two last slices joined to the OTHER first slices. All link labels and the number of faces are unchanged. Only the six N^3 temporal-spatial seam plaquettes (three orientations on each of two seams) change their spatial upper link. Their weights are ordinary Wilson weights in each respective graph.

Let W_P,W_Q be the sums of all scalar plaquette traces in the two gluings, let Z_P=Z(N^3,N)^2 and Z_Q=Z(N^3,2N), with the same plaquette normalization. Write p=exp(beta W_P)/Z_P, q=exp(beta W_Q)/Z_Q for the two densities with respect to the common product Haar reference. Thus
    d=log Z_P-log Z_Q>=0,
    q/p=exp(d+beta(W_Q-W_P)).
The sign of d follows from positive physical transfer, as in FOUR-DIMENSIONAL-CUBE-DEFECT-PROPAGATION.md. The exact raw reweighting identity does not assert concentration of its likelihood ratio.

## 2. A distinguishing seam event on the actual laws

In the A-to-B seam of Q choose all spatial direction-1 edges whose starting first spatial coordinate is even, allowing every value of the remaining two coordinates. There are m=N^3/2 such edges e=(x,y); their endpoints in slice B,0 are disjoint. The corresponding Q seam plaquette is
    H_e=U_A(N-1,e) T_A(N-1,y) U_B(0,e)^(-1) T_A(N-1,x)^(-1).
Here temporal link labels remain those of their source slab. Define d_e=1-Re H_e.

Under P these m quaternion products are independent Haar. Indeed start with any fixed original configuration in the two disconnected graphs and perform independent Haar gauge rotations at the m starting vertices x of the chosen edges in slice B,0, leaving other gauges identity. Each of these gauges acts on precisely one of the selected substituted spatial links and on no other factor of any H_e: the other factors belong to A. Disjoint endpoints ensure no additional action on the other selected spatial links. Conditional on the original field, the resulting H_e are independent unitary left/right translates or inverses of independent Haar variables, hence jointly product Haar. The original P law is invariant under these vertex gauge rotations, so averaging proves the assertion. This does not claim that P's own plaquettes are independent.

Under Q these H_e are genuine distinct elementary plaquettes of the original periodic rectangular Wilson measure. Apply the inherited mixed-threshold moment bound of PROOF-53.md, sections 1-2, on the rectangle of extents N,N,N,2N. Its assumptions (all extents divisible by four, beta>=8) hold. Denote its entropy parameter by
    B=1+(6+2/V)log 2+(1/4)sum_i (1/L_i) log(beta/8),
    V=2N^4, (L_1,L_2,L_3,L_4)=(N,N,N,2N).
For alpha=7 beta/64, that bound gives
    E_Q exp(alpha sum_e d_e)<=exp((12 B+1)m).
This is an inherited actual-Wilson estimate whose proof requires independent review. It does not impose independence under Q.

Let u=64 log(beta)/beta, and A={sum_e d_e<=m u}. For sufficiently large beta, u<1. Under P, Markov's inequality with t=1/u and the Haar Laplace bound of PROOF-18.md (integrate the scalar density (2/pi)sqrt(2d-d^2) and extend to infinity) gives
    P(A)<=exp(m) [E_Haar exp(-d_e/u)]^m
         <= exp(m) u^(3m/2).
Under Q the inherited moment bound gives
    Q(A^c)<=exp[-m(7 log(beta)-12B-1)].
Along any beta->infinity, beta=O(log N) sequence, B is bounded. Consequently both probabilities are at most exp(-m log beta) for sufficiently large beta: 1+(3/2)log(64 log beta)-(3/2)log beta<=-log beta eventually, and 7 log beta-12B-1>=log beta eventually. All threshold constants are deliberately conservative; no claim of a sharp beta threshold is made.

## 3. Affinity, direct likelihood variance, and midpoint free energy

For the common raw-coordinate Hellinger affinity H=int sqrt(p q) dHaar, splitting on A and using Cauchy-Schwarz proves
    H <= sqrt(P(A) Q(A)) + sqrt(P(A^c) Q(A^c))
      <= 2 exp[-(m/2)log beta]
      = 2 exp[-(N^3/4)log beta].                       (1)
In particular the total variation separation is at least 1-2 exp(-m log beta), using the event A. The likelihood L=q/p satisfies E_P L=1 and E_P sqrt(L)=H. Hölder gives
    1=E_P L <= (E_P sqrt(L))^(2/3)(E_P L^2)^(1/3).
Thus the relative variance of the direct (single-step, unnormalized) seam reweighting estimator exp(beta(W_Q-W_P)) under P satisfies
    Var_P(L)=E_P L^2-1 >= (1/4) beta^m-1.             (2)
This is a variance bound for independent samples from the specified raw measure, not a lower bound on complexity of all possible estimators, intermediate ensembles, or algorithms.

Define F(t)=log int exp(beta[(1-t)W_P+t W_Q]) dHaar for 0<=t<=1. This interpolation is not claimed to be an ordinary Wilson measure at intermediate t. Equation (1) is exactly the free-energy midpoint deficit:
    (F(0)+F(1))/2-F(1/2)=-log H
      >= (N^3/4)log beta-log 2.                      (3)
Since F''(t)=beta^2 Var_t(W_Q-W_P), integration of the second derivative on the two half intervals implies
    sup_(0<=t<=1) F''(t) >= 8[(F(0)+F(1))/2-F(1/2)].
For example subtract F from the quadratic function with second derivative sup F'', then apply convexity at the midpoint. Thus this raw straight interpolation necessarily has a large curvature somewhere. It need not have a large ENDPOINT defect d=F(0)-F(1); (3) gives no lower bound for d.

## 4. Exact seam marginalization removes the specific raw mismatch

An essential limitation of (1)-(3) is that the two graph gauge actions are different on the temporal seam link labels. In particular A is invariant under Q gauges but not generally P gauges. These results are not bounds on the overlap of physical orbit measures after integrating the seam variables.

One can exactly eliminate the two sets of seam temporal links before comparing the two distributions. For spatial slice fields X,Y put
    K(X,Y)=int prod_(vertices x) dg_x
           exp[beta sum_(positive spatial edges e=(x,y))
                      Re(X_e g_y Y_e^(-1) g_x^(-1))].
K is a positive gauge-invariant function separately in each of X,Y. This follows by the change of temporal variables g_x -> h_x g_x k_x^(-1) under independent spatial gauges h,k. The same kernel appears in the standard physical Wilson transfer after multiplication by the spatial half weights. For fixed values of all non-seam variables, the P density integrates the seam factors to K(A_last,A_first) K(B_last,B_first), while the Q density integrates them to K(A_last,B_first) K(B_last,A_first). All other factors coincide. If mathcal G is the sigma algebra of all retained non-seam variables, the exact conditional likelihood is therefore
    E_P[L | mathcal G]
      = exp(d) K(A_last,B_first) K(B_last,A_first)
                    /[K(A_last,A_first) K(B_last,B_first)].
All denominators are strictly positive. This conditional likelihood is a gauge-invariant physical seam ratio; the integrated spatial half weights would cancel from the same ratio. By conditional Jensen its second moment is at most the raw second moment, and the affinity of the two marginalized measures is at least the raw affinity (concavity of square root). Neither inequality supplies a useful upper on the marginal variance or a lower on the physical affinity. In particular the independent-Haar argument from section 2 no longer applies after this marginalization. Do not infer a physical mismatch from the raw-coordinate bound. The exact conditional likelihood also does not by itself estimate d or establish the desired seed.

## 5. Relation to the earlier obstruction and research decision

CUBE-GLUING-INVESTIGATION.md previously found a large relative entropy cost for independent gauge-invariant blocks by considering crossing plaquettes. The present argument specializes the same gauge-mismatch mechanism to an exact temporal replica reconnection, with a quantitative affinity, likelihood variance and midpoint free-energy bound for the actual pair of Wilson partition integrals. These are incremental negative estimates, not an independent mechanism for mass generation. The proof uses the inherited joint exponential moments rather than only a one-face mean. No bound on the seed at beta=O(log N), no uniform spectral estimate, no continuum bridge and no historical gate closure are obtained. Do not pursue further raw-coordinate seam interpolation or raw overlap bounds as evidence for the gap.

A useful continuation must exploit the true marginalized seam ratio or a different direct nonperturbative physical-transfer mechanism, rather than compare raw configurations with different gauge actions. Whether the spatial-slice marginal comparison itself gives a new uniform estimate remains open.

Prior art: Caselle, Costagliola, Nada, Panero and Toniato, Jarzynski's theorem for lattice gauge theory, Phys. Rev. D 94, 034503 (2016), DOI 10.1103/PhysRevD.94.034503, arXiv:1604.05544, discusses reweighting/poor-overlap problems and interface free energies. The abstract and indexed text were inspected; no numerical results or theorem of that paper are used. Hellinger inequalities, conditional averaging, seam transfer kernels and free-energy interpolation are standard. The explicit estimates (1)-(3) in the actual 4D temporal reconnection are candidate technical negative results, closely related to our earlier independent-block obstruction. No exhaustive novelty or independent correctness review.

Diagnostics in JS: six perfect-matching geometry/count checks at N=4,8,12,16,24,32; 256 quaternion checks of the single substituted-link gauge rotation identity, maximum absolute chord discrepancy 7.93e-16; nine scalar large-beta checks satisfying the conservative probability thresholds. The scalar checks were filtered to the asymptotic validity range, not a finite numerical beta threshold certificate. These are algebra/geometry checks, not sampling of the Wilson law or independent proof verification. No executable files changed or full repository suite run. Archive the complete candidate negative derivation in ORIGINAL-PROOFS.md, without increasing the numbered proof counter. No mass gap or historical gate closure.
