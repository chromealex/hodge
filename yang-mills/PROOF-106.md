# Stage 106 — relative memory bound for the retained-plus-holonomy compression

Scope: actual finite periodic spatial SU(2) Wilson theory, positive normalized physical transfer P in stationary L2(mu), exact restored stationary path (Stages35,73), and Stage104–105 conditional product estimates. We derive a relative energy/memory bound on the actual retained-plus-product COMPRESSION, not an absolute error in P and not the Schur elimination of the entire physical complement. No physical gap or continuum construction is proved. Independent analytic review required.

## 1. Spaces and a stronger conditional input than small spectral weight

Use the central retained data Y, product variables X and exterior Z of Stage105 section 2. Z contains Y(V_0), the full neighboring spatial slice V_1, and all other data needed for the conditional buffer product. Assume gauge-stable coordinate sigma algebras as there; alternatively use the corresponding closed physical spaces. Let U=L2_mu(Y) intersect physical, K=L2_mu(Y,X) intersect physical, and J=K intersect U^perp. Denote the orthogonal projections onto U,K,J by Pi_U,Pi_K,Pi_J. Both U and K contain the vacuum; J is centered. Conditional expectations onto the coordinate algebras preserve physical functions by gauge invariance of mu and stability of the algebras. Thus g in J satisfies E_mu[g|Y]=0. These statements do not require P to preserve any of these spaces.

From the actual Stage104–105 proof (not merely its conclusion about the physical spectral band), every g in J satisfies

    ||E[g(V_0)|Z]||^2_path <= v ||g||^2_mu,
    v=min(1,Xerr/A_density),

where A_density>0 is the certified conditional density lower and Xerr is the conditional chi-square upper. For the grouped certificate of Stage105 use A_density=1-S and Xerr=T/(1-T) when S,T<1; otherwise v=1 is valid. In particular ||P g||^2<=v||g||^2 by conditioning further down to V_1. This bound is uniform over the whole innovation space and not a per-observable estimate. It is the stronger conditional prediction inequality which will give relative memory control.

Set L=I-P and q(f)=<f,L f>, using the physical inner product (complex conjugation in the first factor). The stationary path gives the exact difference identity

    E|u(V_1)-u(V_0)|^2=2q(u)

for every physical u. It follows by stationarity and reversibility; P is selfadjoint. No Gaussian approximation or assumption that Y itself is Markov is made.

## 2. Energy-relative cross term, with no inverse gap

For u in U and g in J the central-slice inner product vanishes. Hence

    <g,P u>= E[conj(g(V_0))(u(V_1)-u(V_0))].

Both u(V_0) and u(V_1) are measurable in Z. For u(V_0) this uses u a function of Y, and for u(V_1) it uses the full next slice. For physical functions, the restored stationary path agrees with the physical transfer correlations. Thus the tower property and Cauchy-Schwarz give

    |<g,P u>|^2
       <= ||E[g(V_0)|Z]||^2 E|u(V_1)-u(V_0)|^2
       <= 2 v ||g||^2 q(u).                              (1)

This controls the cross term relative to the actual energy of the retained vector, even if its energy is arbitrarily small. Ordinary smallness of ||P g||, without the conditional prediction property, does not imply (1); see section 5. All arguments apply by L2 approximation or directly by Cauchy-Schwarz to unbounded square-integrable functions. No finite-dimensional restriction is needed.

## 3. Exact restricted Schur complement and memory tail

Compress the actual positive contraction P to K=U direct-sum J, denoting P_K=Pi_K P Pi_K restricted to K. It fixes the vacuum, is positive and <=I. Its deficit L_K=I_K-P_K has the exact restriction of the original q as its form. Define blocks on the indicated spaces

    C=Pi_U P Pi_U,    R=Pi_J P Pi_J,    D=Pi_J P Pi_U,
    A=I_U-C,          F=I_J-R.

Then L_K has blocks (A,-D*;-D,F). Because P is positive, R>=0; ||P g||<=sqrt(v)||g|| gives ||R||<=sqrt(v). Thus F>=eta I_J with eta=1-sqrt(v)>0 when v<1. Taking the supremum over unit g in (1) gives the operator-form inequality

    D*D<=2v A.

For the exact Schur complement WITHIN K,

    M=D*F^-1 D,      S_eff=A-M,

we therefore obtain

    0<=M<=rho A,    rho=2v/(1-sqrt(v)).
    (1-rho)A<=S_eff<=A.                                  (2)

The lower is informative for v<1/4: writing s=sqrt(v), 2s^2+s-1=(2s-1)(s+1). At v=0 the cross block is exactly zero and S_eff=A. At v>=1/4 the actual positivity still gives M<=A for v<1 but no strict relative margin follows from this sufficient estimate. No vacuum subtraction proportional to volume occurs: A and M both annihilate the retained vacuum, as P1=1.

Equation (2) is a genuine relative memory bound that is uniform in the number of segments. Under Stage105 length/count assumptions v->0 and rho->0, independent of how small A's positive spectral levels might be. For a finite number of compressed memory terms,

    K_j=D* R^j D, j>=0,
    M=sum_(j>=0) K_j,
    0<=K_j<=2v (sqrt(v))^j A,
    0<=M-sum_(j=0)^(n-1) K_j <=rho (sqrt(v))^n A.

The sum converges in operator norm for v<1. The truncated Schur S_n=A-sum_(j<n)K_j satisfies, if rho<1,

    S_eff<=S_n<= [1+rho (sqrt(v))^n/(1-rho)] S_eff.

This is a relative approximation on the entire retained Hilbert space, with geometric convergence, not a reconstruction from powers of the FULL P with arbitrary intermediate modes. These kernels concern repeated applications of P_K with intermediate projection onto K. In particular Pi_U P^j Pi_U and Pi_U P_K^j Pi_U need not coincide. No claim that the compressed process gives all actual physical time correlations.

For a conditional restricted gap comparison, |<g,D u>|<=sqrt(rho) sqrt(<u,A u><g,F g>) follows by Cauchy-Schwarz in F^(1/2) and (2). Therefore

    q(u+g)>=(1-sqrt(rho)) [<u,A u>+<g,F g>].

If a separate centered retained deficit bound A>=gamma I is supplied, then on K orthogonal to the vacuum

    gap(L_K)>=(1-sqrt(rho)) min(gamma,eta).                (3)

The upper gap of L_K is at most that of A by testing retained vectors. One may also apply Stage34's sharper two-block criterion inside K. No actual gamma at weak coupling is obtained here. The full physical gap is <=gap(L_K) by variational restriction; a lower bound for gap(L_K) is NOT a lower bound for the full physical gap.

## 4. Why this is not yet a full effective operator

Let O=K^perp in the physical Hilbert space. Exact elimination to U from the entire original L is the variational form

    s_full(u)=inf_(g in J,w in O) q(u+g+w).

Our result bounds s_K(u)=inf_(g in J) q(u+g) instead, and s_full<=s_K. Stage68's exact Schur tower cannot substitute the preceding result after eliminating O unless the relative cross and fiber estimates are proved for the resulting exact form. Nor can (1) be applied to an arbitrary u in J^perp: its central value may not be measurable in Z, even though its next-slice value is.

For orientation, the direct one-link physical residual estimates of Stages34,68, and the independent-color straddling PATH window of Stage35, are distinct and do not provide this entire missing single-slice O estimate. The available smallness of ||Pi_J E_r|| bounds only innovations, not O. An actual lower on s_full must control energy reduction through O (or an alternative full-space relative coercivity comparison). This is the next essential question. We do not present (2) as a mass gap or a theorem identifying a reduced physical Markov chain.

## 5. Exact logical obstruction to using small innovation norm alone

For 0<t<=1/4 consider an abstract selfadjoint matrix on a two-dimensional centered space (one retained vector, one innovation vector), together with a separate vacuum of eigenvalue one. Set

    R=t, D=t, A=t^2(1+t)/(1-t), C=1-A,
    P_centered=[[C,D],[D,R]].

Both P_centered and I-P_centered are positive: for P, C>=1-5/48>t so det=t(C-t)>0; for the deficit, A>0, 1-t>0 and det=A(1-t)-t^2=t^3>0. Thus the full block-diagonal positive contraction has a unique vacuum. The squared norm of P on the innovation line is 2t^2->0, but

    M=t^2/(1-t),   M/A=1/(1+t)->1.

So small innovation norm (and the consequent small low-band spectral overlap) cannot by itself yield a small relative memory correction. The example is an abstract positive contraction, not a Wilson transfer or an asserted positivity-preserving Markov kernel in a configuration basis. It demonstrates the logical necessity of additional structure such as the conditional increment identity (1). The actual conditional estimate avoids this obstruction on U direct-sum J only.

## 6. Implementation and review

holonomy-relative-memory.mjs supplies exact rational outward square-root budgets, Schur relative lower and memory tails, a conditional restricted-gap budget, an abstract small-norm obstruction, and a finite positive reversible binary path audit of the conditional increment identity. The arithmetic takes a certified v as input; the CLI also obtains v directly from the Stage105 segment-plan calculator. An outward rational sigma>=sqrt(v) is used instead of the exact root, and the sufficient budget may become trivial earlier than the analytic threshold. Tests are exact arithmetic and finite-model checks, not a computation of actual Wilson spectral data or independent validation of prior analytic results. No novelty or formal verification claim.
