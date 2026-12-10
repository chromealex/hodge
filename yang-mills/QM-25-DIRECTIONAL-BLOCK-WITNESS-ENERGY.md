# QM-25 — replicated non-Abelian boundary witnesses and directional block-energy budget

Baseline 36589a12c60895f836dc459996e83418b9a6bb09, 2026-12-10. Return to QM-9's actual physical-size closed-cube block dynamics, rather than identify QM-24's microscopic energy with it. Improve the energy-defect estimate for a modified class of boundary events. No good-fibre gap or continuum gate is proved.

## 1. Geometry and replicated witnesses

Use QM-9's closed cubes with integer fine side b>=2 and stride b; periodic block index side M>=2n+1, n>=4. H=sum_x P_x, P_x=I-E_x. Noncommuting offsets are contained in the 80 nonzero offsets of infinity norm <=1. For a window R_w=w+[0,n-1]^4 use the lower normal face in direction 1, Y_w=w+{-1}x[0,n-1]^3, m=n^3. The fine coordinate normal to the window is -1 at the witness loops, as in QM-9. In each witness block place K=floor(b/2)^3 pairs of tangential plaquette loops in planes (2,3) and (2,4), with anchor tangential offsets in {0,2,...,2(floor(b/2)-1)}^3. Each pair has seven distinct links and two private opposite links. Different pairs have disjoint link sets, since their unit vertex boxes are disjoint. They are all exterior to the window, lie in the witness block, and are in the Markov blanket of the window (each tangential link has its normal-translated counterpart at coordinate zero).

Use QM-9's conditional commutator anti-concentration with its C*=12 C0^(5/3), and set t=1/[4 sqrt(C*) (1+6 beta)]. Each individual pair's bad event (commutator chord norm <=t) has conditional probability <=1/16 given all links except its two private links. For any j distinct pairs, the conditional probability of their simultaneous bad events given the witness-block exterior is <=16^-j: sequentially condition on the complement of each private pair, using measurability of all the other events, and apply the tower property. No independence of the Wilson law is asserted. Define J_{w,y} to mean at least ceil(K/2) pairs in block y are bad. By the subset union bound
    E_y J_{w,y} <= binom(K,ceil(K/2)) 16^-ceil(K/2) <= 2^-K = p_b.
All J_{w,y} are exterior to the window union. Define J_w to mean at least ceil(m/2) of its m witness blocks have J_{w,y}=1. This differs from QM-9's single-pair per block event; it is not claimed to contain every bad event of QM-9 or QM-22. Its commutator threshold is 25 times QM-9's example threshold. On U(1) all commutators are trivial, so its good set is empty.

## 2. Directional multiplicity estimate

Use arbitrary nonnegative translated weights c(k) on [0,n-1]^4, s=sum c>0, W_w=sum_x c(x-w)P_x, D_bad=sum_w J_w W_w. Put
    s_j=sum_{k:k_1=j} c(k), omega=max_j s_j/s.
For x in R_w, y in Y_w can have infinity distance <=1 only if x_1-w_1=0. At most 3^3=27 choices of y are near x. Thus J_w <= (m/2-27)^-1 sum_{y far from x} J_{w,y}. As in QM-9, with h=<f,Hf> and S=sum_{w,x,y far} c(x-w)||P_y P_x f||^2, the conditional split through E_y and Minkowski give
    <f,D_bad f> <= (sqrt(p_b m s h)+sqrt(S))^2/(m/2-27).          (1)
For clarity, ||J_{w,y} E_y P_x f||^2<=p_b||P_x f||^2 and the other summand is bounded by ||P_y P_x f||. The event commutes with P_x because it is exterior to x, and far P_x,P_y commute.

Fix an ordered pair (x,y). Its contribution can occur only when x_1-y_1 modulo M lies in {1,...,n}, with unique k_1=x_1-y_1-1 in [0,n-1]. Sum of its weights over windows is at most s_{k_1}<=omega s: possible k=x-w are a subset of that layer, and each occurs only once. The reverse directed pair cannot occur, since M>=2n+1 and the reversed normal offset is not in {1,...,n}. Because far pairs commute, ||P_y P_x f||^2=||P_x P_y f||^2. The selected directed pairs thus account for at most half the full ordered commuting-pair sum, before multiplication by the weight bound. Expand H^2, subtract H, and bound each potentially negative ordered pair via Re<P_x f,P_y f>>=-(||P_x f||^2+||P_y f||^2)/2. The exceptional graph has degree at most 80, so the full far ordered sum is <=<f,(H^2+79H)f>. This proves
    S <= (omega s/2) <f,(H^2+79H)f>.                           (2)
In particular on spectral band [0,L] of H, (1)-(2) imply the QM-8 weighted relative-energy bound for this explicit J_w:
    <f,D_bad f> <= delta s h,
    delta=min(1,(sqrt(p_b n^3)+sqrt(omega (L+79)/2))^2/(n^3/2-27)).  (3)
No spatial covariance of f or prior global gap is assumed. The estimate holds on the invariant observable space. The improvement over QM-9 is the normal-slice weight and directed-pair factor 1/2, in addition to the smaller near count. For weights with omega=O(1/n) and p_b=o(n^-4), the coefficient is O(n^-4) for fixed L; at fixed n and b->infinity, p_b tends to zero. Do not equate the uniform weight illustration with the optimized QM-7 weights or their finite-size threshold.

## 3. Numerical constants and limits

For n=50, L=1, uniform weights omega=1/50, b=6 gives K=27 and p_b<=2^-27. Formula (3) yields delta<=0.000013694281145 (rounded upwards), with limiting upper coefficient 0.000012805531990 as b grows. QM-9's old example n=50, p=10^-4, alpha=1/2 gives 0.002495122609 before upward rounding. The approximately 182-fold comparison involves DIFFERENT bad events and uniform weights in the new example, not a same-event operator domination. For general weights use actual omega and compute the corresponding QM-7 threshold. The same-event geometric refinement alone also applies to QM-9's original single-pair events with p_b replaced by p=10^-4. The stronger witness field improves control of widespread small commutators, not all badly conditioned fibres.

The estimates remain valid at fixed physical block size along the Wilson cutoff trajectory b=ell/a. A uniform conditional gap on the new good set, at the relevant cutoff trajectory, exceeding tau_n/(1-delta)^2, remains OPEN. Replication of microscopic witnesses is still a UV condition; QM-10's ordered-limit Gaussian obstruction can be extended to these disjoint pairs by assigning private links rotations of order beta^-1/2 at fixed b. There is no assertion of a physical-scale coercivity estimate or a continuum gate closure. The block result is a stronger version of a previously available energy-defect route, not a new bridge to the physical Hamiltonian.

## 4. Prior art and checks

Lemm and Xiang, Quantitatively improved finite-size criteria for spectral gaps, arXiv:2112.07756 (abstract inspected); Hartarsky, Bisection for kinetically constrained models revisited, ECP 26 (2021), DOI 10.1214/21-ECP434 (abstract indexed). Weighted windows, conditional subset bounds and projection anticommutator budgets are standard or inherited. Candidate incremental result is the directional multiplicity refinement of QM-9 and the replicated actual boundary geometry; no priority or independent correctness claim. Specialist novelty review remains open.

Executed deterministic JS controls: 14,560 witness-link incidence checks across b=2,...,16; 753,520 ordered weight-incidence enumerations for n=2,...,6 on side 2n+1 with uniform and product weights; 26,864 accumulated offset-weight and reverse-direction checks; 512 binomial checks. All 795,456 passed, plus evaluation of the constants above. An initial JS parse error (negative exponent parentheses) was corrected before the successful run. These are geometry/combinatorics diagnostics, not Wilson simulations or independent proof verification. No full repository suite run. qm25-test.mjs reproduces the controls.
