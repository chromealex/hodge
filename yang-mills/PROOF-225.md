# Stage 225 — extensive high-frequency fluctuations of actual gauge-invariant plaquette scalars

Baseline 606e76443afd15f3f4e09e1bcf26e09e91edcd46. Actual four-dimensional SU(2) Wilson law on even L^4 tori, L>=4, either untwisted or with a fixed central plaquette twist as in Stage223. Prove a high-probability obstruction to low-dimensional approximation of the RAW corrected plaquette-scalar field by any deterministic linear subspace, together with a mean-square lower after projecting away that subspace. The result works at beta=O(log L), without a flat-background gauge chart. It is not a bound for the flowed observable or a high-mode effective-action integration theorem. Independent review required.

## 1. Uniform conditional anti-concentration for every staple direction

For a unit quaternion q with tilted Haar law proportional to exp(h dot q), H=|h|, rotate coordinates so h is along the scalar coordinate. Let r=1/(2 sqrt(1+H)), and consider the probability nu given by the pushforward of the uniform 3-ball |y|<=r under q=(sqrt(1-|y|^2),y). Stage209 gives actual measure domination mu_h>=nu/200. For clarity its proof uses z(H)=int exp[-H(1-q0)]dHaar<=3(1+H)^(-3/2) (Stage18), H(1-q0)<=1/4 on the ball, Haar chart density >=1/(2 pi^2), and ball volume pi/[6(1+H)^(3/2)]. Their product gives domination coefficient >=exp(-1/4)/(36 pi)>1/200. The same argument applies at H=0.

For any unit real quaternion coefficient v=(a,b) in this rotated frame, X=v dot q under nu has variance
    Var_nu X >= (3/175) a^2 r^4 + |b|^2 r^2/5
              >= (r^4+|b|^2 r^2)/100.
Indeed the ball has E|y|^2=3r^2/5, E|y|^4=3r^4/7 and Var(|y|^2)=12r^4/175; the derivative of sqrt(1-R) in magnitude is >=1/2, so Var(q0)>=3r^4/175 by the independent-copy variance identity. Cross covariances with y vanish by symmetry. For the last inequality use a^2=1-|b|^2 and r^2<=1/4. The diameter of the range of X is <=r^2+2|b|r, whose square is <=8(r^4+|b|^2r^2), since the scalar coordinate varies by at most r^2.

For independent copies X,X' under nu, put B=r^4+|b|^2r^2. Then E(X-X')^2>=B/50 and (X-X')^2<=8B. Splitting at r^4/100<=B/100 gives
    Pr_nu x nu (|X-X'|>=r^2/10)>=1/800.
For ANY real z, this event requires at least one copy to have |X-z|>=r^2/20. Therefore nu(|X-z|>=r^2/20)>=1/1600. Domination gives the true tilted Haar lower
    Pr_mu_h(|v dot q-z|>=1/[80(1+H)])>=p,
    p=1/320000.                                             (1)
The result is uniform in the direction v, external field h, and target z. Also the variational characterization of variance and the ball lower give
    Var_mu_h(v dot q)>=1/[320000(1+H)^2].                    (2)
Here the slightly stronger Stage209 bound is not needed. These are anti-concentration estimates, not independence of the full Wilson field.

## 2. Simultaneous conditional sampling of gauge-invariant plaquette scalars

Fix orientation (0,1). At every vertex x let Y_x=sigma_p Re U_p be the corrected trace of the corresponding positively oriented plaquette based at x. This scalar field is exactly gauge invariant even across twist seams. Choose the vertices x with x_1,x_2,x_3 all even and arbitrary x_0. There are m=L^4/8 such vertices. Select the positive direction-0 link based at each chosen vertex.

No elementary plaquette contains two selected links: its opposite direction-0 edges differ by one in a transverse coordinate, including on the even periodic seams. In particular each chosen trace contains exactly its selected link and no other selected link. Reveal the entire complementary set of raw links. The actual conditional Wilson measure of the selected quaternions is the product of tilted Haar factors with field norm H<=6 beta; this remains true for signed twisted couplings, since the staples carry signs but still have unit norm. Each chosen corrected trace has the form v_e dot q_e for an exterior-determined unit v_e, including the sign of its plaquette. Thus the chosen scalars are independent CONDITIONAL on the exterior, and (1)-(2) apply uniformly with
    delta=1/[80(1+6 beta)],
    p=1/320000,
    v0=1/[320000(1+6 beta)^2].
All subsequent estimates can be averaged over the actual exterior without assuming unconditional independence.

## 3. Mean-square high-mode lower for any deterministic low-dimensional space

Let W be any deterministic real linear subspace of the full orientation-(0,1) scalar field space R^(L^4), of dimension d. Denote the selected coordinates by I, their restriction map by R_I and W_I=R_I W, of dimension d_I<=min(d,m). For every full field Y,
    dist(Y,W)^2 >= dist(R_I Y,W_I)^2.
Let P_I be the orthogonal projection onto W_I. Conditional on the exterior, the covariance of R_I Y is diagonal with each entry >=v0. Therefore
    E[||(I-P_I)R_I Y||^2 | exterior]
      = ||(I-P_I) E[R_I Y|exterior]||^2
        +Tr[(I-P_I) Cov(R_I Y|exterior)]
      >= v0 (m-d_I).
Averaging proves the actual lower
    E_beta dist(Y,W)^2 >= v0 (m-d_I).                        (3)
The same proof works for a fixed affine translate, with the appropriate shifted conditional mean. The estimate applies to a fixed Fourier low-pass space but does not choose a flat background or a gauge for the connection.

## 4. A high-probability version, not just a variance lower

For any deterministic z in R^m, let N_z count the chosen coordinates with |Y_e-z_e|>=delta. Given the exterior these indicators are independent and each has probability >=p. The elementary Chernoff estimate is
    Pr(N_z<p m/2 | exterior)<=exp(-p m/8).
One direct derivation uses E exp(-t N_z)<=exp[-p m(1-exp(-t))] and t=log 2; log 2<3/4 yields the displayed exponent. Consequently
    Pr(||R_I Y-z||<delta sqrt(p m/2))<=exp(-p m/8).

Because |Y_e|<=1, its orthogonal projection into W_I has norm <=sqrt(m). Cover the ball of radius sqrt(m) in W_I by an epsilon-net with epsilon=delta sqrt(p m)/4. A maximal epsilon-separated set is such a net and its disjoint epsilon/2 balls fit inside radius sqrt(m)+epsilon/2, so its cardinality is <=(1+8/(delta sqrt(p)))^d_I; for d_I=0 use the singleton zero. If dist(R_I Y,W_I)<epsilon then some net point z satisfies ||R_I Y-z||<2epsilon<delta sqrt(p m/2). The union bound, followed by restriction from the full field, proves
    Pr_beta(dist(Y,W)^2 < delta^2 p m/16)
      <= min(1, exp[d_I log(1+8/(delta sqrt(p)))-p m/8]).    (4)
This is a simultaneous approximation lower for ALL candidate vectors in W, even when the candidate is fitted to the observed Y. The subspace itself is deterministic; a field-dependent gauge or subspace is not covered.

For a fixed physical Fourier cutoff retaining bounded integer momenta, d is bounded as L grows. More generally if beta=O(log L), and d log(2+beta)=o(L^4), the RHS of (4) tends to zero exponentially in L^4. With probability tending to one,
    dist(Y,W)^2 >= [p/(819200)] L^4/(1+6 beta)^2.            (5)
The constant uses delta^2=1/[6400(1+6 beta)^2] and m=L^4/8. In particular the discarded raw scalar fluctuations do not tend to zero in counting L2 norm at logarithmic scaling; they diverge at least as L^4/(log L)^2 in squared norm. There is no claim of a divergent physical renormalized curvature or failure of a continuum limit: the observable is an unsmeared dimensionless plaquette trace.

For nested deterministic Fourier spaces, (3)-(4) bound the residual after retaining all modes up through the chosen cutoff; no independence or orthogonality in law of distinct Fourier bands is asserted. Taking W to include constants also applies to the defect field 1-Y, so arbitrary subtraction of a constant background cannot remove this noise.

## 5. Implication for the multiscale route and handoff

The Stage224 near-flat argument required global small counting-norm fluctuations. The present result proves a different, actual high-probability obstruction in raw gauge-invariant variables at the desired logarithmic scaling: a low-frequency deterministic scalar approximation cannot simply discard the high modes as a small total L2 error. This gives a quantitative reason to integrate their contribution rather than omit it. It is compatible with ordinary renormalization and with a well-controlled smeared continuum observable; it says nothing about high-mode noise after nonlinear gradient flow.

For a genuine next step, define a gauge-covariant separation for the connection or a block conditional integration preserving the Wilson measure, then obtain a uniform estimate on its induced low-mode interactions or on the flowed observable. The scalar projection above is not a separation of the gauge connection into physical spectral modes, and (3)-(5) do not bound the effective action of the retained variables. Do not treat this obstruction as a successful RG entrance. Stage223 fixed-volume normalization and Stage224 ultraweak flow comparison remain unchanged. No global gate is closed. No numerical Wilson integration, numerical tests, formal verification or independent proof review claimed. All inherited assumptions and analytic review obligations remain.
