# QM-8 — weighted finite-size criterion without translation covariance and with boundary-energy defects

Baseline 0e3382e29912eca252ca9c2f0562fbf7ccab58ee, 2026-12-10. Follow QM-7 and preserve concurrent Hamiltonian work. No continuum gate is closed.

## 1. Operator strengthening of QM-7

Retain the periodic index torus, finite symmetric noncommutation offsets N, N_side >= 2n, projections P_x, unweighted H_w, weights c >= 0, W_w, autocorrelation K, A=min_{v in N} K(v)>0, and B=sum_v (K(v)-A)_+ from QM-7. Write s=sum c>0 and m=n^D. Put H=sum_x P_x. No translation covariance of P_x is assumed. The geometric covering identities are sum_w H_w=m H, sum_w W_w=s H, and QM-7's operator upper bound sum_w W_w^2 <= A H^2+B H (the proof uses only commutation outside N and the projection anticommutator bound).

Suppose H_w >= gamma (I-Pi_w) uniformly, where Pi_w projects onto ker H_w and gamma>0. For any vector f put h_w=<f,H_w f>, b_w=<f,W_w f>. Both nonnegative. Since W_w Pi_w=0, Cauchy-Schwarz gives
    b_w^2 <= ||(I-Pi_w)f||^2 ||W_w f||^2
             <= (h_w/gamma) ||W_w f||^2.
When h_w=0, b_w=0 and the ratio below is defined as zero. Summing and applying weighted Cauchy-Schwarz again,
    sum_w ||W_w f||^2 >= gamma sum_w b_w^2/h_w
       >= gamma (sum_w b_w)^2/(sum_w h_w)
       = gamma s^2/m <f,H f>.
The case <f,Hf>=0 is trivial. Thus, as an OPERATOR inequality on the entire Hilbert space,
    H^2 >= (gamma s^2/m - B)/A H.                         (1)
It gives the same threshold tau_n=m B/s^2 and prefactor kappa=s^2/(m A) as QM-7, without translation-eigenvectors or isolated eigenvalues. In particular it holds for inhomogeneous projection terms on the periodic index geometry, or a common reducing subspace if the local hypotheses hold there. This does not cover arbitrary open index boundaries with nonuniform window multiplicities.

## 2. Wilson boundary-energy defect

Use the actual Wilson measure mu and block projections P_x=I-E_x in L2(mu) as in QM-1 through QM-3. Each window decomposes over the sigma-algebra of the exterior of its union of updated links. Let G_w be multiplication by the indicator of a measurable set of good exterior configurations, and J_w=I-G_w. These commute with H_w, W_w, and Pi_w, because all these operators are decomposable over that exterior. Assume the fibre gap is >= gamma on the good set only; impose no uniform gap on the remaining fibres. Equivalently G_w H_w >= gamma G_w(I-Pi_w).

Define the bounded positive bad-energy operator D_bad=sum_w J_w W_w. It obeys 0<=D_bad<=sH. For f, let h=<f,Hf>, b_good,w=<f,G_w W_w f>, h_good,w=<f,G_w H_w f>. Apply the preceding argument to G_w f:
    ||W_w f||^2 >= ||W_w G_w f||^2
                  >= gamma b_good,w^2/h_good,w.
Again zero denominators are omitted. Sum and use sum h_good,w <= m h and sum b_good,w=s h-<f,D_bad f>. For h>0,
    A <f,H^2 f> + B h
       >= gamma (s h-<f,D_bad f>)^2/(m h).                (2)
No estimate of the probability of bad configurations alone has been substituted for their energy. In particular if on a low-energy spectral band of H, namely E_(0,L], the form bound
    <f,D_bad f> <= delta s <f,Hf>, 0<=delta<1,            (3)
holds for every f in that band, then H^2 >= kappa[gamma(1-delta)^2-tau_n] H as a quadratic-form inequality there. Consequently if g=kappa[gamma(1-delta)^2-tau_n]>0, the positive spectrum of H is contained in [min(L,g),infinity): any nonzero spectral projection strictly below both L and g would contradict this form inequality. No assumption of an existing global positive gap is needed. A uniform choice of n, gamma, delta, L over cutoff and volume yields BP under the previously established route hypotheses. For delta=0 we recover (1).

This is a relaxation of the sufficient all-boundary assumption; not a demonstration of (3) for Yang-Mills. The local gap on good boundaries still needs proof uniform in cutoff, and (3) is a new interacting input. It would be enough to prove (3) on arbitrarily low positive spectral bands rather than on every L2 function. The criterion remains consistent with the massless U(1) control: its two hypotheses cannot jointly hold with a uniform positive margin if BP fails.

## 3. Why rarity alone cannot prove (3)

On a product space with independent Bernoulli(p) variables x,b, take the update projection P_x and bad exterior event b=1. The function f=1_{b=1}(x-p) satisfies P_x f=f and J_bad f=f. Therefore <f,J_bad P_x f>=<f,P_x f> for every p>0, although mu(b=1)=p tends to zero. This also survives normalizing f. It refutes the proposed replacement of local bad-energy concentration by event probability alone. It does not refute (3), which is a collective low-band inequality. Need control of energy-weighted conditional measures of slow modes, not just vacuum/Wilson probability of a rough boundary.

## 4. Review and diagnostics

Prior art: weighted-window method Lemm and Xiang, arXiv:2112.07756, DOI 10.1088/1751-8121/ac7989 (abstract inspected); boundary finite-size criteria Lemm and Mozgunov, DOI 10.1063/1.5089773 (introduction inspected). Cauchy-Schwarz, direct-integral decomposition and the QM-7 upper bound are standard or inherited. Candidate incremental contribution is the all-vector two-stage Cauchy-Schwarz lower bound and the energy-weighted bad-exterior version (2)-(3), not a claim of priority. No exhaustive novelty audit or independent review.

Executed qm8-test.py with Python/NumPy: 60 operator inequalities for inhomogeneous nearest-neighbour projection chains, 240 good-boundary form inequalities on product Bernoulli controls and 4 rare-event checks. All 304 passed at stated floating-point tolerances. These are not Wilson simulations or rigorous numerical certificates. Full repository suite not run. Next concrete target: derive (3) using the actual Wilson conditional block dynamics, with control of slow-mode energy concentration; investigate conditional local gap on good exterior configurations. QM-8 is a conditional criterion, not a proof of BP, IR or the Clay mass gap. SSC-03 through SSC-07 and BP-03 remain open.
