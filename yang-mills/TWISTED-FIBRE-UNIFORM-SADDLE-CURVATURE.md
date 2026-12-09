# Uniform diffusive-scale negative curvature at bounded magnetic saddle levels

Baseline bdbc25c1081d73739af1a082ca29daf4e66b9a43, 2026-12-09. Follow TWISTED-FIBRE-ENERGY-QUANTIZATION.md. We strengthen the qualitative strict-saddle classification at exact critical points of bounded positive rescaled energy. This is a deterministic classical statement, not a probability bound for escape or a quantum mass-gap theorem.

## 1. Theorem

Use the signed two-dimensional SU(2) Wilson fibre, round link product metric, n=N^2, S=sum(1-Re Q_p), and E=nS. For each fixed K>0 there exist N0(K) and c(K)>0 such that every critical configuration with 0<E<=K and N>=N0(K) satisfies
    lambda_min(Hess S) <= -c(K)/N^2.                   (1)
Equivalently, on each fixed positive odd flux level m the negative curvature is at least c_m/N^2 in magnitude. The result is uniform in the two Abelian winding phases. If the set of positive levels is empty the assertion is vacuous.

## 2. Selecting a root with almost central windings

Take N sufficiently large that S<1. The critical-classification and quantization notes give a common corrected plaquette Q=exp(alpha J), alpha=m*pi/n, J a unit imaginary quaternion, m positive odd, in the exact tree gauge. All links commute with J, both root windings A,B lie in its U(1), and Q^n=-I. Also E=n^2(1-cos(alpha)) >= 2 m^2 for alpha in [0,pi/2] by sin(t)>=2t/pi on [0,pi/2]. Thus m ranges over a finite set depending on K.

Use the earlier exact tree recursions, allowing central signs, with i,j from 0 to N-1: the horizontal nonwrapping links are I, horizontal wraps are +/-Q^(-Nj)A; vertical nonwrapping links are +/-Q^i and vertical wraps are +/-Q^i B. Consequently the horizontal winding phase in row j is the phase of A minus Nj alpha modulo pi, and the vertical winding phase in column i is that of B plus Ni alpha modulo pi. Because the points j*m*pi/N modulo pi form a grid of mesh gcd(m,N)*pi/N, one may select row and column independently so that the two winds at their intersection lie within angular distance m*pi/(2N) of a central element. All Abelian conjugations preserve the phase; central signs are irrelevant modulo pi. Translate the root there, and restore the negative-face corner convention if necessary by central sign changes of links along a dual path (each dual step toggles the two incident face signs). These translations/sign changes identify the corresponding signed Wilson actions isometrically; tree gauge is also an isometry when applied by a fixed vertex gauge at the given configuration. The corrected flux Q remains unchanged up to common conjugation. In the new coordinates assume
    |Im A|, |Im B| <= m*pi/(2N).                       (2)
No claim that these windings are central at a fixed predetermined root is needed.

## 3. Exact non-Abelian variation with distributed curvature

Choose orthogonal unit imaginary X,Y such that X cross Y=-J. Vary A(t)=exp(tX)A, B(t)=exp(tY)B, and set C(t)=A(t)B(t)A(t)^(-1)B(t)^(-1). At zero C=I. Write z(t)=log C(t) using the smooth local logarithm near I, k=|z'(0)|. The commutator derivative at commuting A,B is
    z'(0)=(I-Ad_B)X+(Ad_A-I)Y,
so (2) and |(Ad_W-I)V|<=2|Im W||V| imply k<=2m*pi/N. When A,B are central the expansion gives z''(0)=2[X,Y]=-4J. The derivatives of z at zero depend smoothly on A,B,X,Y on the compact set of commuting A,B and unit orthogonal X,Y (C(0)=I everywhere on that set), and multiplying A or B by a central element leaves C(t) identical. Thus (2) implies J dot z''(0)<=-3 uniformly for sufficiently large N at fixed m. This uses compact uniform continuity, not an estimate of higher derivatives growing with N.

Use the exact ordered plaquette relation of the classification note, Q_1 ... Q_n=-C(t), and set R(t)=exp(z(t)/n),
    Q_l(t)=Q * Q^(n-l) R(t) Q^(-(n-l)), l=1,...,n.
Telescoping the product gives Q^n R^n=-C(t) exactly. Hence by the global tree parametrization these are legitimate smooth original links, including the dependent last face. Each corrected plaquette has left tangent norm k/n at t=0. By cyclic invariance of the scalar quaternion part the action on the curve is precisely
    S(t)=n(1-Re(Q R(t))).
Differentiate twice at zero:
    S''(0)=cos(alpha) k^2/n + sin(alpha) J dot z''(0)
           <= k^2/n -3 sin(alpha) <= -2 sin(alpha)       (3)
for sufficiently large N at fixed m, since k^2/n=O_m(N^-4) and sin(alpha) is of order N^-2. Distributing the commutator error across all faces is essential; changing just one dependent face would have a positive term of order k^2, not k^2/n.

## 4. Controlling the actual link metric

Let v be the left tangent of the reconstructed tree-gauge link curve. Compare it to the ideal seam tangent v0: on the horizontal wrap in row j it equals Ad_(Q^(-Nj)) X, on the vertical wrap at column i it equals Ad_(Q^i) Y, and on all other links it is zero. Central signs do not affect left-trivialized variations or adjoint transports.

Indeed each row product R_j of raw faces has left derivative of norm <=N k/n=k/N by the product rule and orthogonal adjoints. The recursion A_j=R_(j-1)^(-1)...R_0^(-1) A for j<N implies that the derivative of each horizontal wrap differs from v0 by norm at most jk/N<=k. Vertical links V_(i,j)=P_(i-1,j)...P_(0,j) V_(0,j) similarly have derivative differing from v0 by at most ik/n<=k/N; the column-zero wrap is B(t), and other column-zero links are fixed. All horizontal nonwrap links are fixed. Therefore
    ||v-v0||^2 <= N k^2 + n(k/N)^2 = (N+1)k^2.          (4)
This bound alone leaves the ideal tangent concentrated on N links. Spread it by adding a pure infinitesimal vertex gauge D_U xi whose left edge tangent at x->y equals xi(x)-Ad_U(x,y) xi(y).

Define the periodic site values (using the fundamental indices)
    xi_X(i,j)=-(i/N) Ad_(Q^(-Nj)) X,
    xi_Y(i,j)=-(j/N) Ad_(Q^(i(N-j))) Y,
    xi=xi_X+xi_Y.
This is a globally legitimate vertex gauge tangent, with no division by small winding angles. The following explicit seam estimates use |Ad_(Q^p)V-Ad_(Q^q)V|<=2|p-q|alpha for unit V and Q^n=-I.

For the X part, the horizontal nonwrap differences have norm 1/N, and on the horizontal wrap adding v0_X leaves a residual of norm 1/N (the gauge value at i=0 is zero). The vertical nonwrap differences have norm <=2(N-i)alpha, since the two exponents differ by N-i. Across the vertical wrap the exponents compare -N(N-1), equivalent to N modulo n for adjoints, and i; the B phase costs <=2|Im B|. Thus the vertical wrap residual is <=2(N-i)alpha+2|Im B|<=3m*pi/N.

For the Y part, vertical nonwrap differences have norm 1/N because Ad_(Q^i) aligns the exponents exactly; across the vertical wrap adding v0_Y leaves norm 1/N because j=0 has zero gauge value and the top exponent is i. Horizontal nonwrap differences are <=2(N-j)alpha. Across the horizontal wrap compare (N-1)(N-j) to -Nj; the difference is n-N+j, equivalent to -(N-j) modulo n. The A phase costs <=2|Im A|. The residual is therefore <=3m*pi/N. These estimates include arbitrary near-central A,B satisfying (2); no exact central-winding assumption has been made.

Each edge of v0+D_U xi has norm <=(2+6m*pi)/N, a deliberately loose common bound. There are 2n edges, so using (4) and k<=2m*pi/N,
    ||v+D_U xi|| <= sqrt(2)(2+6m*pi)+sqrt(N+1) k
                  <= M_m := sqrt(2)(2+6m*pi)+4m*pi.
Compose the original curve with the vertex gauge exp(t xi(x)) at every site. This changes its tangent to w=v+D_U xi and preserves its entire action function exactly. Because the initial point is critical, Hess S(w,w)=S''(0). It follows from (3) that w is nonzero and
    lambda_min(Hess S) <= -2 sin(alpha)/M_m^2
                      <= -m*pi/(M_m^2 N^2)              (5)
for sufficiently large N at fixed m. Taking the minimum of these positive constants and the maximum of the required N0 over the finite permitted odd m proves (1).

## 5. Meaning and limitations

For fibre-only gradient flow in tau=s/N^2 the linearized generator at the exact stationary point is -N^2 Hess S, so it has a real eigenvalue >=c(K). At fixed compact physical size L=aN the positive linearized growth rate in physical diffusion time sigma=a^2 s is at least c(K)/L^2. This removes a possible degeneracy of the exact saddle exponent in the refinement limit.

It does NOT give a uniform nonlinear neighborhood radius, a uniform center-stable manifold/tube estimate, or a measure bound for initial projections onto the unstable directions. In particular approximate-critical energy quantization alone does not imply that fields are uniformly close to an exact critical configuration in a norm controlling Hessian variation. A saddle residence estimate for actual Wilson initial conditions needs those additional controls and a transported-law anti-concentration estimate at a physical smoothing time. Nor does (1) imply entry into E<=K from the original rough ensemble. The classical auxiliary exponent goes to zero as L grows and is not a quantum transfer spectral gap.

Next targets: use a covariant approximate-critical-to-saddle reconstruction in a physically normalized metric, and control unstable coordinates under the pushed-forward original Wilson measure rather than replace them with a uniform Haar density estimate. No new numbered milestone or closed historical continuum gate.

## 6. Prior art, checks and handoff

The general existence of negative directions at reducible Yang-Mills critical connections on surfaces is classical; M. F. Atiyah and R. Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), DOI 10.1098/rsta.1983.0017. Related twisted finite-torus physics: Garcia Perez, Gonzalez-Arroyo and Okawa, Spatial volume dependence for 2+1 dimensional SU(N) Yang-Mills theory, JHEP 09 (2013) 003, DOI 10.1007/JHEP09(2013)003. Public abstracts/indexed descriptions were searched; no exact match was identified for the lattice averaged-root/seam-spreading Rayleigh estimate (5). This is not exhaustive prior-art review; no novelty certification or independent correctness review.

Diagnostics in JS: 36 combinations of m=1,3,5, N=16,32,64,128 and three near-central phase pairs satisfied the pointwise ideal seam metric estimate. Nine cases at N=128 satisfied the asymptotic second derivative inequality (3), using central finite differences of the commutator imaginary coordinate at step 1e-4. An initially tried N>=32 diagnostic threshold failed for m=5, so no numerical threshold at that size is claimed; the proof uses sufficiently large N depending on m. The checks do not test the entire reconstructed tangent, arbitrary fields, or Wilson integration and are not an independent proof or full repository test run. No executable files changed. Archive full candidate proof in ORIGINAL-PROOFS.md. The six historical continuum gates and strict infrared inequality remain open.
