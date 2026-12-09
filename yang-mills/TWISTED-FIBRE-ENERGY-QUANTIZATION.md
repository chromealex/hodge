# Uniform approximate critical-energy quantization on the magnetic fibre

Baseline 9500f8b6d4c49adf187acb3d1d542e5b1be7faf8, 2026-12-09. Follow TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md and TWISTED-FIBRE-FLOW-BASIN.md. This gives a uniform diffusive-time dissipation bound away from quantized classical critical energies, conditional on entry into a bounded rescaled-action region. It is not a Wilson-measure entry theorem, a quantum spectral gap, or closure of a historical continuum gate.

## 1. Statement

Use the original signed two-dimensional SU(2) Wilson fibre with n=N^2 faces, S=sum_p (1-Re Q_p), F_p=Im Q_p, and the round product metric as in the two preceding notes. Put E=n S, g=||grad S||, h=n g. For every fixed K>0, consider E<=K and n>=max(16,8K). Define the limiting critical-energy set
    L={0} union { (m*pi)^2/2 : m positive odd integer }.
For every epsilon>0 and delta>0 there exist c>0 and n0 depending only on K,epsilon,delta such that
    epsilon<=E<=K and dist(sqrt(2E), {pi,3pi,5pi,...})>=delta
        => h>=c                                              (1)
for n>=n0. In particular any sequence with bounded E and h->0 as N->infinity has all its energy accumulation points in L. This is a uniform statement about ALL original link configurations in the indicated action range, with no chart assumption on individual links.

## 2. A root chosen by averaging, not by a long-tree maximum bound

The exact force identity from TWISTED-FIBRE-FLOW-BASIN.md is g^2=<F,L_U F>. For each root o use the translated tree from the critical-classification note: first move in positive vertical direction along the root column, then positive horizontal direction along the destination row, with offsets in {0,...,N-1}. Let T_{o,x} transport F_x back to o along this path; let W_i(o) be the two positive length-N winding holonomies. Define
    A_o=sum_x |T_{o,x}F_x-F_o|^2,
    B_o=sum_i |Ad_(W_i(o)) F_o-F_o|^2.
Telescoping each path and Cauchy-Schwarz bound the squared residual by its length times the sum of the squared covariant edge differences on it. For each fixed displacement, translating the path over all roots counts every directed edge of a given direction exactly the number of steps of that direction. Its length is at most 2(N-1), so summing over displacements and dividing by n gives
    average_o A_o <= 4 n g^2.
For the winding paths of length N, each directed edge in its direction occurs in N translated loops. Thus average_o B_o <= g^2. Choose a single root with A_o/n+B_o<=5g^2. At this root
    A_o<=5n g^2, B_o<=5g^2.
Move to the exact translated tree gauge, so the transported values are the actual imaginary parts of the corrected plaquettes in that gauge. In this gauge the global ordered relation from section 1 of TWISTED-FIBRE-CRITICAL-CLASSIFICATION.md holds: product Q_j=-C, where C=W_1 W_2 W_1^{-1} W_2^{-1}. The translated negative-face location is immaterial because the product of all central signs remains -1. Root windings and all norm estimates are unchanged up to conjugation.

## 3. Quantization estimate

Write r=n|F_o| and d_j=1-Re Q_j. Since S<=K/n, all scalar parts are positive and |F_j|<=sqrt(2K/n)<=1/2. Using sum |F_j|^2=2S-sum d_j^2 and sum d_j^2<=S^2, the reverse triangle inequality in the direct sum of n imaginary spaces gives
    |r-sqrt(2E)| <= sqrt(n A_o)+sqrt(n sum d_j^2)
                  <= sqrt(5) h+K/sqrt(n) =: eta.             (2)
For |v|<=1/2, a positive-scalar unit quaternion with imaginary part v has logarithm (arcsin|v|) v/|v|, with zero defined continuously. Its chord distance from exp(v) is at most arcsin|v|-|v|<=|v|^3 (integrate the derivative on [0,1/2]). The quaternion exponential on imaginary vectors is 1-Lipschitz in chord norm, by its differential or the integral derivative formula. Telescoping products of unit quaternions therefore gives
    |exp(n F_o)+C| <= sum_j (|F_j-F_o|+|F_j|^3)
                   <= sqrt(5) h+(2K/n)^(3/2) =: zeta.      (3)
Here all F_j refer to the tree gauge, and sum |F_j|^3 <= (sum |F_j|^2)^(3/2). No commutation of different Q_j is presumed.

If r>0, let u=F_o/|F_o| and v_i=Im W_i. The exact adjoint chord identity yields 2|v_i cross u|=|Ad_(W_i)F_o-F_o|/|F_o|. Decompose v_1 along and perpendicular to u; since |v_i|<=1, |v_1 cross v_2|<=|v_1 cross u|+|v_2 cross u|. Also |C-I|=|W_1 W_2-W_2 W_1|=2|v_1 cross v_2|. Consequently
    |C-I| <= sqrt(2 B_o)/|F_o| <= sqrt(10) h/r.             (4)
Combining (3)-(4),
    |exp(n F_o)+I| <= zeta+sqrt(10) h/r.
For any r>=0 the distance to the positive odd multiples of pi lies in [0,pi]; the chord from exp(nF_o) to -I equals 2 sin(distance/2). Hence distance <= (pi/2) times the chord. The distance function is 1-Lipschitz, so
    dist(sqrt(2E), odd*pi)
        <= eta+(pi/2)(zeta+sqrt(10) h/r)                    (5)
whenever r>0. If r=0, (2) already bounds sqrt(2E) by eta.

For E>=epsilon, put b=sqrt(2epsilon). Choose n0 sufficiently large that K/sqrt(n)<=min(b/4,delta/4) and (pi/2)(2K/n)^(3/2)<=delta/4. If h<b/(4 sqrt(5)), (2) gives r>=b/2. Then (5) is at most
    delta/2 + C_epsilon h,
    C_epsilon=sqrt(5)+(pi/2)(sqrt(5)+2 sqrt(10)/b).
Taking c=min(b/(4 sqrt(5)),delta/(2 C_epsilon)) proves (1), including its endpoints by the contrapositive with h<c. Compactness of bounded real energies and (1) prove the accumulation-point claim; no compactness of the link fields themselves is required.

## 4. Exact low-action critical values

At any critical point with S<1 every Q_j has positive real part. In the exact tree gauge the preceding classification shows either F=0 (so S=0) or all F_j equal a single nonzero F and both windings commute with F. In the latter case all Q_j=exp(alpha u), alpha=arcsin|F| in (0,pi/2), and their product is -I. Thus n alpha=m*pi with m positive odd, and
    E_m(N)=n^2(1-cos(m*pi/n)).
Every such value with S<1 is attained by the explicit commuting configuration in the basin note with its angle pi/n replaced by m*pi/n (the central corner sign works because m is odd). At fixed m, E_m(N)->(m*pi)^2/2. Quantization is therefore a real saddle obstruction, not an artifact of the inequality. The new statement (1) excludes even approximately critical configurations uniformly between these limiting energies.

## 5. Physical-time consequence and the remaining barrier

Along exact independent fibre-only gradient flow, use tau=s/n. Then dE/dtau=-h^2. Once E<=K it stays there. The total Lebesgue measure in tau of times with E>=epsilon and distance in (1) at least delta is at most K/c^2, even if the flow is followed forever. In particular it must reach either E<epsilon or a delta-neighborhood in sqrt(2E) of an odd multiple of pi by any tau>K/c^2, if it starts in E<=K. This is a uniform diffusive-time statement, or physical diffusion time sigma=(aN)^2 tau at fixed compact physical size aN.

It does NOT bound residence time inside a saddle neighborhood. For instance the explicit m=1 stationary configuration has E=E_1(N). For every fixed finite N and any prescribed finite T, continuous dependence on initial conditions gives an open neighborhood whose trajectories remain above theta E_1(N) until time T, for every fixed theta<1 (shrink the neighborhood as needed). By the previous almost-sure relaxation theorem, almost every member of that neighborhood nevertheless converges to a flat field eventually. This rules out any deterministic finite entry deadline on all eventually relaxing initial data. The open neighborhood has positive Haar and finite-beta Wilson probability at fixed N, with no useful uniform lower bound asserted. A probabilistic saddle-escape estimate is indispensable.

The exact open tasks are now separated: (a) show a bound on original-Wilson probability of E>K after bounded physical smoothing time; (b) bound the original-measure time spent near the finitely many relevant saddle levels, uniformly in N and tuned beta; (c) transfer the resulting flow observations to a nontrivial quantum low-energy retention/collective contraction estimate and decompactify. The deterministic bound here addresses the complementary time outside saddle neighborhoods only. It establishes none of (a)-(c), does not apply to full spatial flow with mixed base plaquettes, and does not prove a strict continuum IR inequality.

## 6. Prior art, diagnostics, handoff

The general idea of quantized Yang-Mills critical energies on surfaces is classical; see M. F. Atiyah and R. Bott, The Yang-Mills equations over Riemann surfaces, Phil. Trans. R. Soc. Lond. A 308 (1983), 523-615, DOI 10.1098/rsta.1983.0017. See also A. Ramos and S. Sint, Symanzik improvement of the gradient flow in lattice gauge theories, DOI 10.1140/epjc/s10052-015-3831-9, for standard lattice flow context. Preliminary search retrieved classical continuum critical-set literature and lattice flow descriptions, not an exact match to the finite magnetic Wilson approximate-critical estimate (1) with these uniform constants and averaged-root proof. Only publicly indexed excerpts/metadata were examined; novelty and independent correctness review remain open. No priority claim is made for exact critical-energy quantization itself.

Arithmetic diagnostics in the JS execution environment: 24 explicit finite-size critical-level evaluations across N=4,8,16,32,64,128, and 20,002 scalar checks of the arcsin and chord bounds passed. These checks are floating-point diagnostics of auxiliary identities, not tests of arbitrary link configurations, independent proof verification, or a full repository run. No executable source changed. Candidate result: (1)-(5) and the uniform complementary residence-time bound. Preserve this complete proof in ORIGINAL-PROOFS.md. No numbered milestone or historical gate closure; strict infrared inequality and mass gap remain open.
