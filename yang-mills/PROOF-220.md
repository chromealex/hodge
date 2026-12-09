# Stage 220 — nonperturbative ultraviolet energy tuning and susceptibility

Baseline: 9a39cd2e87525ee6fb22b7b984b66026fd8369b5. Scope: actual isotropic periodic SU(2) Wilson law on even L^4 tori, L>=4, normalized Haar. This is a separate ultraviolet estimate, not the physical twist step-scaling theorem. No novelty or independent review claim.

Let V=L^4, P=6V, E=sum_p(1-s_p), s_p=Re U_p and d_L(beta)=E_beta E/P. The Wilson density is proportional to exp(-beta E). All statements below are for this actual finite-volume law; no Gaussian approximation or assumption of the target gap.

## 1. Uniform lower bound on local curvature

Condition on all links other than one link of a fixed plaquette. Its conditional quaternion q has density proportional to exp(beta S dot q) on S^3, where S is the sum of six unit staples and |S|<=6. Write t=beta |S|, x=q dot S/|S| for S!=0, and m(t)=E_t x. At S=0 use uniform Haar. Symmetry gives m(t)>=0 and rotations give E_t q=m(t) S/|S|. In the scalar coordinate the density is proportional to exp(tx) sqrt(1-x^2) on [-1,1]. Integrate the derivative of exp(tx)(1-x^2)^(3/2), whose boundary values vanish:
    3 m(t)=t E_t(1-x^2)<=2t(1-m(t)).
Hence m(t)<=2t/(2t+3). The scalar trace of the chosen face is the dot product of q with a unit staple (absorbing orientation into its coefficient), so its conditional mean is at most m(t), even when that staple is not aligned with S. Therefore every plaquette satisfies
    E_beta(1-s_p)>=3/(12 beta+3)=1/(4 beta+1).                 (1)
At beta=0 the identity is exact. This lower is uniform in volume and does not rely on any expansion.

Together with Stage18, for beta>=8,
    1/(4 beta+1)<=d_L(beta)
       <= (8/(7 beta))[1+12(3V+1)/(6V) log 2 + log(beta/8)/L]. (2)
In particular the upper is strictly less than 8/beta when log(beta/8)<=L and L>=4 (use log 2<7/10). The boundary correction is retained outside that regime. The inherited upper needs independent review as before.

## 2. A uniform lower on the true energy susceptibility

For t>=1 set Y=t(1-x). Its density is proportional to
    exp(-y) sqrt(y(2-y/t)), 0<=y<=2t.
The normalizer is <=sqrt(2) Gamma(3/2)<2. On [1/8,1/4], the integrand is at least (1/3)(1/3)=1/9, using e^-1>1/3 and 2-y/t>=1. On [3/4,1] it is at least 1/6 by the same reasoning. Thus these intervals have probabilities >=1/150 and >=1/50 respectively. Their separation is >=1/2. With an independent copy Y', Var(Y)=E(Y-Y')^2/2 gives
    Var_t(t x)=Var(Y)>=1/30000.                              (3)
This is a scalar conditional variance estimate, not a physical mass or a temporal decay estimate.

Select all links in direction 0 whose three transverse base coordinates are even. There are V/8 links. No elementary plaquette contains two of them: opposite direction-0 links in a plaquette differ by one in a transverse coordinate, including across periodic seams since L is even. Conditional on the remaining links, the selected variables are independent, and E equals an exterior-dependent constant minus the sum of S_e dot q_e. This follows because every plaquette contains at most one selected link. The staple vectors are exterior measurable. For each selected link e, the exact identity S_e dot q_e=sum_{p containing e} s_p implies
    E_beta(6-|S_e|)<=E_beta(6-S_e dot q_e)=6 d_L(beta)
by isotropic symmetry. Markov yields Pr(|S_e|<3)<=2 d_L(beta). On |S_e|>=3 and beta>=1/3, t>=1; by (3), the conditional variance of S_e dot q_e is >=1/(30000 beta^2). Apply the law of total variance to E and sum the conditional independent variances. This yields the actual susceptibility bound
    -d_L'(beta)=Var_beta(E)/P
       >= [1-2 d_L(beta)]_+ /(1440000 beta^2),                (4)
for beta>=1/3, where [z]_+=max(z,0). In particular if d_L(beta)<=1/4,
    -d_L'(beta)>=1/(2880000 beta^2).                         (5)
No independence of unconditional plaquettes is asserted. The derivative identity follows by differentiating finite compact Gibbs integrals; the variance is strictly positive at every finite beta because E is continuous nonconstant and the Gibbs density has full support.

## 3. Exact bare ultraviolet matching, and why it is not physical scale setting

At beta=0 every plaquette has Haar holonomy, so d_L(0)=1. At fixed L, Stage18 gives d_L(beta)->0 as beta->infinity. Strict monotonicity and continuity therefore give a unique beta_L(u)>0 for each target 0<u<1 satisfying d_L(beta_L(u))=u. Unlike the twist condition of Stage89, no branch selection is needed here.

If log(1/u)<=L, insert beta=8/u in (2), and use monotonicity and (1):
    (1/u-1)/4 <= beta_L(u) < 8/u.                           (6)
For 0<u1<u2<=1/4, beta_L(u2)>=3/4 by (1). Every beta between the roots obeys the assumptions of (5). Integrating it, or differentiating the inverse, yields
    0 < 1/beta_L(u2) - 1/beta_L(u1)
       <= 2880000 (u2-u1).                                 (7)
These are uniform, actual Wilson estimates for the bare energy condition. They prove beta_L(u_L)->infinity whenever u_L->0, and two-sided control in the stated boundary regime.

However u_L is freely chosen and has no independent fixed-physical-size renormalization condition. For example u_L=1/log L for sufficiently large L gives beta_L of order log L, while u_L=L^-p for any fixed p>0 gives beta_L of order L^p, with the same arbitrary assignment a=R/L. Both satisfy the exact local matching construction, not necessarily the physical scale of the interacting theory. Thus choosing a desired logarithmic running by hand through the local target is not a derivation of dimensional transmutation, even with exact nonperturbative matching and stability. The local susceptibility is not a bound on physical-time correlations. The finite-volume twist root divergence and its step scaling remain open. No continuum, RG entrance, neutral-sector gap or full-spectrum gate is closed.

## 4. Handoff

New independent estimates: (1) on an individual Wilson face, (4) on the true energy-density derivative, and (6)-(7) on the unique bare ultraviolet matching roots. The purpose is to separate controllable microscopic tuning from the missing physical matching theorem. Retain the Stage218 observable and Stage219 obstruction; do not identify a bare energy target with a physical renormalization scale. Next worthwhile target: an independent fixed-physical-volume scale observable, such as the Stage89 twist ratio, with a bound uniform jointly in beta and L that excludes bounded-coupling roots or constrains their large-L branch. Neither the finite-volume endpoint nor the present bare-energy root supplies that bound. Do not iterate arbitrary target functions as proof progress.

All six continuum gates remain open. The arguments require independent analytic review. No Wilson partition integration, spectral calculation, or full test run is claimed here.
