# BP-03 — exact center/quotient decomposition and a conditional topological obstruction

Baseline 0ba63611982c4300e25022f3b85b76f66fd39d2b, 2026-12-09. Follow BP-03-GAUSSIAN-COLLECTIVE-FILTER.md. Test an all-function two-level variance approach based on the exact SU(2) -> SO(3) quotient, rather than a fixed dictionary of local probes. We show that the frozen-quotient center block form cannot uniformly control even the actual physical conditional residual on the tuned trajectory. This rules out a particular order of elimination by a conditional center Poincare estimate. It is not a failure of the original full Wilson block inequality, since full block updates also change the quotient. It does not cover the center-even subspace or a coupled two-level method. No mass gap.

## 1. Exact conditional center law

Use the original untwisted four-dimensional isotropic periodic SU(2) Wilson law mu on side N even, N>=4, with weight exp(beta sum_p Re U_p), beta>0. Positive links are indexed by their bases and directions. Let V_e=Ad U_e in SO(3). Choose a measurable SU(2) lift L_e(V_e) and write U_e=s_e L_e, s_e in {+1,-1}. Normalized Haar disintegrates as SO(3) Haar times uniform signs: for each quotient element the two lifts are equiprobable by center invariance. Applying this independently on raw links gives the exact conditional law of all signs at fixed V:

    pi_V(s) proportional to exp(beta sum_p r_p(V) (d s)_p),
    r_p(V)=Re L_p(V),    (d s)_p=product_(e in boundary p) s_e.

Here inverses have no effect on a central sign; d is the cellular coboundary written multiplicatively. All statements are independent of changing lifts (relabel the signs). This is the standard center/quotient formulation, with the exact plaquette constraints automatically enforced by using link signs. The conditional law is invariant under ordinary Z2 vertex gauges and under multiplication by every closed sign cochain, including a nontrivial seam cocycle that reverses a winding sign.

Fix 0<t<1. Call a quotient field aligned if lifts can be chosen with r_p>=t on every plaquette. Equivalently, all |r_p|>=t and the cochain of negative lift-plaquette signs is a coboundary. This latter condition is essential: a large absolute trace alone is insufficient on a frustrated background. For an aligned V use such lifts. Let F denote the event that the sign cochain is flat, i.e. (d s)_p=+1 on every face. The following estimates hold uniformly for every such V, with no assertion that aligned backgrounds are typical.

## 2. Low-temperature estimate in the exact conditional law

Put D(s)={p:(d s)_p=-1}. Every such defect cochain is exact, hence closed. Under four-dimensional cellular duality its support is a union of dual plaquettes with even incidence at every dual edge. In particular every connected component under adjacency by a common dual edge is itself an even-incidence surface. A nonempty component contains at least six dual plaquettes: pick one face; each of its four edges requires at least one other face, and distinct faces share at most one edge on the stipulated torus, giving at least five faces. Every closed dual surface has even cardinality for even N. To see the parity, in additive F2 notation use the dual link cochain a_i(x)=sum_(j<i) x_j mod 2. It is periodic because N is even, and its coboundary equals 1 on every elementary dual face. Pairing this exact cochain with the closed dual surface gives zero, so its cardinality is even. This proves the claimed minimum, without needing each component to be individually a boundary.

For every allowed exact defect set D the number of sign preimages is the same |ker d|, by the homomorphism property. Thus after dividing the conditional partition function by the contribution of D=empty, its value is
    Z'=sum_(D exact) exp[-2 beta sum_(p in D) r_p],
including a term 1 for the empty set. Each connected component S of D has activity bounded above by exp(-2 beta t |S|). There are 6 N^4 dual faces and the face adjacency graph has maximum degree at most 20, since four edges each belong to six faces. Connected subsets of size k containing a specified face number at most 20^(2(k-1)): choose a deterministic spanning tree and a traversal of length 2(k-1) starting there, which records all visited vertices. Summing over roots overcounts harmlessly.

Ignore all compatibility and exactness restrictions on the component collections to upper-bound Z' by the product over all nonempty connected face sets S of size >=6 of (1+exp(-2 beta t |S|)). Taking logs gives
    0<=log Z'<= 6 N^4 sum_(k>=6) 20^(2(k-1)) exp(-2 beta t k)
              <= C N^4 exp(-12 beta t)               (1)
when 400 exp(-2 beta t)<=1/2, with an absolute C. In particular
    p(V):=pi_V(F^c)=1-1/Z'<=log Z'<=C N^4 exp(-12 beta t).
This is an elementary finite-volume upper, potentially vacuous if the right side is large. It does not assume independent plaquettes or apply the small-surface estimate to the actual unconditional SO(3) marginal.

## 3. Topological witness for the frozen-quotient block sampler

Fix one positive winding loop in direction 1, W(s)=product of s_e on that loop. A seam cochain in direction 1 is closed and reverses W, so E_pi W=0 and Var_pi W=1 exactly, at every aligned field (indeed for arbitrary coefficients r_p). It is invariant under Z2 vertex gauges.

For a half-open translated n^4 cube B of positive link bases with 1<=n<N, sample s and s' independently conditionally on their identical outside-B signs, with stationary marginal pi_V. If both are flat, then s/s' is closed and equals +1 on the exterior. There exists a parallel direction-1 winding loop entirely outside B: choose a value of coordinate 2 outside the block's cyclic coordinate-2 interval. The ratio has winding sign +1 along that loop and hence also along the original loop, since a closed sign cochain has identical products on homologous winding loops. One can verify the homology assertion by multiplying the elementary plaquette constraints in the strip between parallel loops. Therefore W(s)=W(s') if both are flat. The conditional variance formula yields
    E_pi Var_pi(W | signs outside B)
      = (1/2) E |W(s)-W(s')|^2
      <=2 Pr(s or s' nonflat)<=4 p(V).
There are N^4 block translations. The optimal frozen-quotient constant, with the same n^(-4) normalization as the original BP, therefore obeys
    omega_center(V;n,N)
       <=4 (N/n)^4 p(V)
       <=C (N/n)^4 N^4 exp(-12 beta t).             (2)
This is a variational upper on the full center gauge-invariant sign sector, using a center-odd winding observable. It is not a bound for the center-even subspace; winding signs are invariant under local gauges but transform under the global one-form center symmetries.

At beta=(kappa+o(1))log N, kappa=11/(3 pi^2), any fixed t>1/(3 kappa) makes N^4 exp(-12 beta t) tend to zero. For t=.95 the exponent is 4-12 t kappa approximately -.235225. For any sequence n/N bounded below by a positive constant and n<N the bound tends to zero. Thus even when the ratio of physical box sizes is held fixed, the frozen-quotient constant cannot be bounded below uniformly in the cutoff on aligned backgrounds. We use the conventional normalized Wilson trace coupling; the assumption about tuning is explicit, not derived here. The restriction even N poses no obstacle to this conditional counterexample along such a sequence.

## 4. An actual Wilson residual counterexample, not merely a measure-zero exterior

Write V=(Ad U_e)_e, H=sigma(V), and define the actual center-only block form
    D_n^cent(f)=n^(-4) sum_B E_mu Var_mu(f | V, original U outside B).
Consider the following open set of quotient fields: there exists a lift of every link within a sufficiently small chord cap about I, say radius min((1-t)/16,1/(8N)). Require this for all links and take its saturation under all SO(3) vertex gauges. Call the resulting measurable open set A. It has strictly positive quotient probability at every finite N,beta since the original density is strictly positive relative to product Haar. There is no lower bound asserted on that probability as N grows. For a field in A choose the corresponding lifts, including vertex gauge copies if needed. Telescoping the four face factors and the N winding factors shows r_p>=t on all faces and the real trace of the chosen lifted winding loop is strictly positive. These properties survive common vertex gauge rotations (lift the quotient vertex gauges to SU(2)); hence A satisfies the alignment assumption. All sign configurations above A have nonzero real winding trace.

Define a globally gauge-invariant bounded physical function on the actual original compact links
    f(U)=1_(V in A) sign(Re U_wind),
using zero at a vanishing trace if needed. On A its sign equals W(s) in the aligned lift coordinates, and off A f=0. The sign of a Wilson loop trace is gauge invariant at its root. The quotient event is gauge invariant by construction, and multiplying by a closed sign seam leaves V and A unchanged while reversing the loop trace. Hence
    E[f|V]=0,    Var_mu(f)=mu(V in A)>0.
Conditioning on V and outside-B U is exactly the same as fixing V and outside-B signs in any chosen lift. Apply section 3 pointwise on A and use zero variance off A:
    D_n^cent(f) <= C (N/n)^4 N^4 exp(-12 beta t) ||f||_2^2.   (3)
Thus no volume/cutoff-uniform comparison
    E_mu Var(f|V) <= C0 D_n^cent(f)
can hold for ALL original gauge-invariant L2 functions along the indicated trajectory. This conclusion integrates against the true Wilson measure, not a law supported on one prescribed exterior. The rare-event localization is legitimate for an all-function inequality: normalization cancels the positive probability of A exactly. There is no typicality conclusion for A.

## 5. What is and is not ruled out

The original block form is
    D_n(f)=n^(-4) sum_B E_mu Var(f | original U outside B).
The frozen-quotient form is smaller than D_n by nested conditional expectation. Equation (3) therefore does not upper-bound D_n(f). Full block updates can change V and leave A, and the term lost in freezing V may be decisive. In particular the center-fibre residual inequality with D_n on the right, instead of D_n^cent, is NOT disproved. The conditional witness is also nonlocal (winds around the whole box) and center-odd, so it is not a counterexample to a local-cyclic criterion restricted to bounded-support or center-even probes. The same center mechanism can occur in Abelian theories with a Z2 subgroup; it is not a non-Abelian origin of the gap.

There is a useful exact all-function variance identity behind the distinction. For each B let O_B=sigma(U outside B), C_B=sigma(V, U outside B). Then O_B subset C_B and
    D_n(f)=D_n^cent(f)
          + n^(-4) sum_B ||E[f|C_B]-E[f|O_B]||_2^2.
Both terms are nonnegative, by orthogonal conditional projections. The missing second term is the exact place where quotient changes enter, including their coupling to center-odd functions. It is not equal in general to the block form of E[f|V] on the quotient marginal. Treating them as equal, or assuming a uniform frozen center inequality first, loses the required coupled response. The formula is standard total variance, not a new gap estimate.

A possible next step is a coupled decomposition using updates of V and the signs in the same block, or focusing on the original local-cyclic observable class with an explicit quantum bridge, instead of requiring a uniform conditional mixing constant for all sign fibres. Center variables may be useful for spin-foam/representation reorganizations, but this negative result supplies no positive collective BP. Do not iterate center-only barrier estimates as progress on the mass gap. BP-03 collective, BP-04 through BP-07, original BP and the six historical continuum gates remain open.

## 6. Literature and diagnostics

The SO(3) x Z2 decomposition and the global periodic constraints are established, e.g. A. Alexandru and R. W. Haymaker, Vortices in SO(3) x Z(2) simulations, arXiv:hep-lat/0009012, and Vortices and monopole distributions in Z(2) x SO(3) lattice gauge theory, Nucl. Phys. B Proc. Suppl. 94 (2001), 543-545, DOI 10.1016/S0920-5632(01)00862-3. Low-temperature topological ground-state degeneracy of Z2 gauge theory is classical; see Yokomizo, Teotonio-Sobrinho and Barata, Phys. Rev. D 75, 125009 (2007), DOI 10.1103/PhysRevD.75.125009. Public abstracts/indexed excerpts consulted, not a full priority audit. No originality claim for the quotient decomposition, low-temperature expansion, topological obstruction, or elementary total variance. Candidate technical negative increment: the explicit tuned block constant (2), and its actual gauge-invariant L2 residual realization (3) with positive-probability localization and precise distinction from full-block energy. Independent proof review and exact prior-art comparison remain open.

JS diagnostics: 150740 parity, incidence and parallel-loop existence checks at N=4,8,12, and numerical check of the exponent at t=.95. These test geometry and scalar arithmetic, not simulation of the original measure or estimation of typical quotient fields. No executable files changed or full repository suite run. Archive full candidate negative derivation in ORIGINAL-PROOFS.md. No numbered continuum milestone or gate closure.
