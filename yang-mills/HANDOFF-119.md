# Stage 119 handoff

Parent 248634dae32ea49754450d699b4d52bcfaef3980. Scope yang-mills only.

Results: choose Stage118's n=(A-h)/2 negative temporal source-seam vertices N excluding transverse coordinates x_j=0,x_k=0; enough capacity (L_j-1)(L_k-1), no transverse wrap edge has both endpoints N. Free outer temporal links at N simultaneously by R(theta)=cos(theta)+e2 sin(theta), theta pi->0, q=v=q_+ fixed. Exact total half-trace gain 2[n(1+c)+b_N](1+cos theta), b_N transverse crossing count; all original faces included. With all temporal I rotate q=v in e1 circle from q_+ to q_-; exact gain 2(s-c)[A-K1(s+c)]>=0 for c<=s<=1 by L_k>=3. Reverse first leg at q_-. Full Wilson action max equals initial action, exact zero excess minimax for specified endpoints with temporal links free, fixed Q and spatial endpoints. Does not prove quantum mixing.

New actual gauge-invariant D on both outer time bonds: all N-crossing temporal traces <=0 and incoming i nonwrap traces <=-1/2. Contains Stage118 wells and its E<g region for chosen exterior; neighborhoods have negative margins. Haar-preserving center flip of selected temporal links changes action <=-2n on D, fixes all spatial data. Thus Pr(D|all spatial fields and other temporal links)<=exp(-2 beta n); in particular conditioned on full endpoints. Actual physical relative q_(3,D)(f)<=exp(-2 beta n) q_3(f) for ALL L2 physical f. This removes one concrete temporal obstruction at controlled relative cost, not all exterior problems. No collective good-region lower, quantum gap, scale law or continuum proof. Independent review open; dependencies Stages35,117,118.

Tests: 22/22 exact rational geometry and direct quaternion plaquette-action assertions executed in JS isolate with identical function bodies emitted into module. Node CLI and full runner not executed here. No actual numerical Wilson integral.

Run:
    node yang-mills/joint-holonomy-bypass-test.mjs
    node yang-mills/joint-holonomy-bypass-cli.mjs budget 100 1 100000 100000 100000 0 1
    node yang-mills/joint-holonomy-bypass-cli.mjs diagnostic 3 4 5 0 1
    node yang-mills/run-all.mjs

Next: actual collective neutral physical energy; use the temporal crossing-sign structure to derive a nonperturbative correlation or Dirichlet comparison, without confusing a classical path or an explicit rare event with a quantum spectral gap.
