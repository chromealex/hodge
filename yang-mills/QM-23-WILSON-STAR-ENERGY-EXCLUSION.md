# QM-23 — energy exclusion of the QM-22 star defects on the logarithmic trajectory

Baseline c2575e5e2d104a0bce5d285cf478665054bb0144, 2026-12-10. This is an actual Wilson single-link heat-bath estimate, not the physical transfer Hamiltonian. It removes concentration of low unscaled heat-bath energy states on a specified family of QM-22 bad exteriors at fixed physical volume. It does not bound the full bad-energy fraction of QM-8 or prove a good-fibre gap.

## 1. Uniform refreshable witness

Use the periodic four-dimensional lattice of side N>=5 and the Wilson law proportional to exp(beta sum_p Re U_p) relative to link Haar. Let h_e=I-E_e be the orthogonal heat-bath projection and H=sum_e h_e. Fix a QM-22 star centre t with orientation nu and three remaining positive coordinate directions E_i in increasing order. The six hidden links have parallel bases +/-E_i relative to t. Let W_t consist of the six parallel corner links at bases E_i-E_j and -E_i+E_j, 1<=i<j<=3. Each is a negative real unit in the explicit QM-22 exterior. None of the corner links share a plaquette with one another or with t: their transverse bases are distinct, none nearest neighbours on the torus. Each corner has two adjacent hidden links, and four other nearest parallel neighbours, all outside the star. In the QM-22 prescribed exterior the latter four parallel links equal +1, all transverse links equal identity. Thus the four corresponding exterior plaquette traces at each negative corner equal -1. This description uses only the plaquettes incident to the corner in question, and works for each orientation nu.

Fix a threshold theta in (1/2,1). For e in W_t let J_{t,e} be the event that the normalized real traces of its four indicated exterior plaquettes are <=-theta. These events are gauge invariant and exterior to the seven-link star. The intersection J_t contains an open neighbourhood of the prescribed QM-22 exterior (strict inequalities hold there). We do not assert that every bad marginal fibre lies in J_t.

Given all links except e, multiplication U_e -> -U_e is a Haar-preserving involution. It reverses all six incident plaquette traces, maps J_{t,e} disjointly away from itself and increases the log Wilson weight by at least beta(8 theta-4) there: four traces are <=-theta and the other two are <=1. Comparing the integral over the image with that over the event gives
    Pr(J_{t,e}|U_{not e}) <= p=(1+exp(beta(8 theta-4)))^{-1}.
This holds uniformly in all exterior data, including the hidden links and t. Take theta=3/4 below, so p=(1+exp(2 beta))^{-1}.

Given the complement of W_t, its six variables are independent because no plaquette contains two of them. Each J_{t,e} depends on just e and this complement. Consequently Pr(J_t|U_{not W_t})<=p^6. No decay-of-correlations hypothesis is used.

## 2. Arbitrary-state energy localization estimate

The following elementary product estimate holds conditionally for k independent coordinates with events of conditional probabilities <=p, and hence also after integrating an arbitrary common exterior. Let W have k members, J the intersection of their events, P=product_{e in W} E_e, H_W=sum_{e in W} h_e. Expand the identity into orthogonal projections
    Pi_I=product_{e in I} h_e product_{e in W minus I} E_e, I subset W.
Pi_I f depends only on the active coordinates I and exterior. Integrating out the remaining k-|I| independent coordinates shows
    ||1_J Pi_I f|| <= p^((k-|I|)/2)||Pi_I f||.
In particular the empty component is bounded by p^(k/2)||P f||. The triangle inequality and Cauchy-Schwarz, with weights |I| for nonempty I, yield
    ||1_J f|| <= p^(k/2)||P f|| + sqrt(C_k(p) <f,H_W f>),
    C_k(p)=sum_{j=1}^k binom(k,j) p^(k-j)/j.
Here sum_I |I| ||Pi_I f||^2=<f,H_W f>. The bound is valid for real or complex arbitrary L2 functions, not merely bounded or regular observables. For the Wilson witnesses k=6,
    ||1_{J_t} f|| <= p^3 ||f|| + sqrt(C_6(p) <f,H_{W_t} f>).
C_6(p)=1/6+(6/5)p+(15/4)p^2+(20/3)p^3+(15/2)p^4+6p^5. For a normalized function supported on J_t this implies H_{W_t} energy >=(1-p^3)^2/C_6(p), tending to 6. There is also the sharper simple support-only bound >=6(1-p): each E_e is a conditional expectation and conditional Cauchy-Schwarz gives ||E_e f||^2<=p||f||^2 for f supported on J_t. The first inequality is more useful for partial concentration. These are unscaled heat-bath energies.

## 3. Global exclusion at fixed physical volume

Define J_* as the union over all 4N^4 star centres t with the above orientation-dependent choice of W_t. Each positive link is a witness for exactly six centres of its own orientation, by translation. Thus sum_t H_{W_t}=6H. The union bound for squared norms and the triangle inequality in the direct sum indexed by t give
    ||1_{J_*} f|| <= 2 N^2 p^3 ||f|| + sqrt(6 C_6(p) <f,H f>).      (A)
In particular for normalized f in the spectral subspace of H in [0,L],
    ||1_{J_*} f|| <= 2 N^2 p^3 + sqrt(6 C_6(p) L).
For the inherited logarithmic tuning beta=(kappa+o(1))log N, kappa=11/(3 pi^2)>1/3, the first term is at most 2 N^(2-6 kappa+o(1)), tending to zero. 2-6 kappa=2-22/pi^2 is approximately -0.229. Hence for ANY sequence of unit vectors f_N with unscaled H energy tending to zero,
    ||1_{J_*} f_N|| -> 0.
This excludes the exhibited family of microscopic star obstructions from concentration of slow states even when the states depend on N and on the configuration. At fixed beta and infinite volume the first term need not be small. For a fixed spectral band [0,L] the asymptotic upper for squared mass is L (or the trivial 1 if smaller); no assertion that all physical continuum states correspond to this band. All operators and events preserve gauge invariance, so restriction to the physical observable space is valid.

## 4. Energy-weighted comparison: what remains

Let D_star=sum_t 1_{J_t} h_t. The event is exterior to t and commutes with h_t, so D_star is positive and its quadratic form is sum_t ||1_{J_t} h_t f||^2. The witness projections commute with h_t since no common plaquette. Apply section 2 to h_t f and sum:
    <f,D_star f>^(1/2) <= p^3 <f,H f>^(1/2)
          + sqrt(C_6(p) sum_t sum_{e in W_t} ||h_e h_t f||^2).    (B)
The joint energy on the right is bounded by 6<f,H f> using ||h_e h_t f||<=||h_t f||, but this only gives an asymptotic coefficient 1, not a strict margin below one. It does not prove a small energy fraction even on a low spectral band; (A) is a state-norm estimate, not a bound of D_star by o(1)H. To obtain such a strict margin it would suffice to show a joint-energy upper (6-epsilon)<f,H f> on the relevant slow subspace (epsilon>0 uniform); no such estimate established here. Moreover QM-8 concerns different physical-size block windows, not these single-link projections. Need characterize all poorly conditioned fibres, prove a good-fibre gap, obtain a collective energy-weighted estimate and bridge to physical dynamics. The centre involution mechanism also exists in compact U(1); not a non-Abelian gap-generating ingredient. No BP, IR, SSC or historical continuum gate closure.

## 5. Prior art and tests

Central link sign changes and plaquette signs are established, e.g. Alexandru and Haymaker, Center vortices on SU(2) lattices, Phys. Lett. B 520 (2001) 410-420, arXiv:hep-lat/0108004, abstract and indexed excerpts consulted. The product projection decomposition and conditional probability comparison are elementary/inherited. Candidate technical increment is the combination of the exact six refreshable witnesses of the QM-22 exterior, the all-state estimate with explicit C_6, and the translated union estimate (A) surviving the specified logarithmic tuning. No priority claim or independent proof review.

Actually executed deterministic JS diagnostics (seed 20261210): 500 finite independent Bernoulli product models with unequal coordinate probabilities <=p, each checked for the partial concentration estimate and the normalized fully localized bound (1000 checks); 48 incidence checks on N=5,...,12 for the six witness corners. All 1048 PASS. These are finite product and geometry diagnostics, not Wilson simulation, numerical certification or full repository suite. The companion qm23-test.mjs reproduces the controls.
