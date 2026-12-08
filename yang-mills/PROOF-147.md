# Stage 147 — disconnected second-order obstruction to selective square dressing

Scope: actual finite periodic spatial continuous-time SU(2) Hamiltonian and Stage45 vacuum; extents >=5, single odd direction i of length L>=16. Analyze the actual second Taylor coefficient of Stage146's transformed auxiliary squared-window operator. It suffices to use the admissible singleton window c=I. Prove a nonzero disconnected two-face contribution and a quantitative obstruction on the entire free complement in both Haar and the absolute nuclear Fourier norm. This is a negative result about the particular generator, not a no-go theorem for a physical gap. Independent review required.

## 1. Second coefficient and its disconnected part

Use Stage146's Haar-unitary coordinates, n_l=A_l-3, T0=sum n_l^2 for singleton windows. Let hat T=T0+t T1+t² T2+..., and S be precisely the bounded skew generator defined in Stage146. All coefficients below are Taylor coefficients, not derivatives with factorials. At fixed finite lattice on the common graph domain the actual conjugation gives
    exp(-t S) hat T exp(t S)=T0+t W1+t² W2+O_lattice(t³),
    W2=T2+[T1,S]+(1/2)[[T0,S],S]
       =T2+(1/2)[T1+W1,S].
This follows from the actual finite-volume graph-domain expansion established in Stage146 (analytic smooth coefficient bounds and bounded graph generator). For a clean-ended transition W1 vanishes face by face.

Let p,q be distinct elementary faces with disjoint raw links AND disjoint vertex sets. Consider a label input and a final label output obtained by a specified fusion transition on each face, clean on both faces initially. Since they are disjoint, applying either transition leaves the other's local clean test unchanged. Write n for the vector of initial layer excesses, u and v for their respective nonnegative increments, a and b for their face incidence vectors (three times number of face links in each layer). Here use ordinary dot product, c=I. A clean face's T1 transition coefficient multiplying its projected half-trace multiplier is
    P_p(n)=-(2n+u) dot a /6,
and its generator coefficient is
    S_p(n)=-P_p(n)/G_p(n), G_p(n)=|n+u|²-|n|².
Analogous definitions hold for q. The actual T2 cross contribution from this pair is (2 a dot b/36) times the product of the two projected half-trace multipliers. Indeed each first-order layer multiplier in Haar is -a_l s_p/6 or -b_l s_q/6. Their product in the layer square gives this coefficient. Other second-order layer multipliers consist of the center shift, the second coefficient of the logarithmic vacuum and the square of its first gradient. Stage45's second vacuum coefficient is formed by contracting derivatives on a common raw link, so its two-face declarations are overlapping, as are the gradient-square terms. Their parities cannot yield the union of the two disjoint faces' eight distinct boundary edges. A center term has zero parity. This excludes these contributions, including their products with the diagonal n_l.

For clarity no other two-face parity declaration can contribute to the selected final block: a pair with a shared edge has symmetric difference of at most six edges, whereas the required parity difference has eight; a disjoint pair must partition the two separate vertex components of this eight-edge set into four-cycles, so it is exactly p,q. A repeated face also has empty XOR. On the two possible intermediate paths, the prescribed final labels uniquely determine the intermediate fusion labels because the supports are disjoint and each is acted upon once. The products of the projected multiplication maps commute. Along both paths all four transitions are clean-ended; thus [W1,S] has zero contribution. The resulting scalar multiplying the product of projected half traces is exactly
    B(p,q;n)=2 a dot b/36
      +(1/2)[ P_q(n+u) S_p(n)+P_p(n+v) S_q(n)
              -S_q(n+u) P_p(n)-S_p(n+v) P_q(n) ].      (1)
The global-energy dependence of S_p is retained here; treating distant S terms as commuting would give an unjustified omission.

## 2. Empty-empty cancellation but empty-occupied obstruction

If p is empty then a=u and S_p=1/6 on its forward transition, independent of n. Put Rq=S_q(n). Direct substitution in (1), using
    S_q(n+u)-Rq = [u dot b/3-2(u dot v) Rq]/[G_q(n)+2 u dot v],
gives
    B(p,q;n)=(u dot b-6(u dot v) Rq)/36
                 * [1+G_p(n)/(G_q(n)+2 u dot v)].      (2)
In particular if q is also empty, b=v, Rq=1/6, the disconnected term cancels exactly. This does not hold for all clean faces.

Take q incident to one straight fundamental longitudinal edge of a winding path, with source layer m. Select its label-zero shared-edge channel, which replaces that link by the three-edge staple. Stage123's fusion identity gives a projected half-trace product equal to one fourth of the normalized deformed trace. For q the two affected layer increments and incidence vector are
    v=(3,3), b=(9,3)
in layers m,m+1. Choose p a transverse empty plaquette entirely in layer m, with vertex set disjoint from q and from the input path. Then a=u=(12,0). Assume the initial free layer excess is zero in these two layers; other layers are arbitrary and do not enter (1) because c=I. The four gap and linear/skew coefficients are
    p first:    G=144, T1=-24, S=1/6;
    q first:    G=18,  T1=-6,  S=1/3;
    p after q:  G=216, T1=-36, S=1/6;
    q after p:  G=90,  T1=-42, S=7/15.
The direct T2 coefficient is 6. The commutator bracket in (1) is -34/5. Hence the exact remaining coefficient B is 13/5, or equivalently (2) gives 36/36*(1+144/90)=13/5.

The normalized transverse plaquette trace 2s_p has Haar norm one and is independent of the normalized deformed winding trace, so the normalized output is their product. The p multiplication contributes the additional factor 1/2. Thus the exact normalized Haar matrix element of W2 is
    <(2s_p) f_deformed, W2 f_input> = (13/5)*(1/4)*(1/2)=13/40.      (3)
This is a finite-volume Taylor coefficient of the actual transformed operator. The two faces can be arbitrarily far apart transversely while sharing their source layer. The value is independent of transverse distance. It cannot be eliminated by subtracting a scalar multiple of identity.

## 3. Quantitative obstruction on the free complementary block

Choose an input f_d equal to the normalized single-detour winding trace of Stage125, using the face at longitudinal source 0. Its free layer excess vector has n_0=n_1=3 and n_l=0 otherwise. Its singleton square eigenvalue is 18, and f_d lies in Q0=I-P0. Choose m in {2,...,L-2}, giving L-3 choices. On the unchanged line edge of layer m take the positive side detour in the fixed other transverse direction (one per m suffices). This is a simple double-detour loop, disjoint in its changed vertices from the first detour by the same geometry as Stage125; extents >=5 and L>=16 are more than sufficient. Both source and target layer excesses before this additional change are zero. At source layer m the input winding path meets only the original transverse position, and q meets precisely two transverse positions there. For p take any elementary transverse plaquette in layer m avoiding these two vertices. Each vertex belongs to four transverse plaquettes, so at least A_perp-8 choices remain, A_perp the transverse area. These p are disjoint from the entire original path and the new detour, and disjoint in vertices from q. The new output f_out=(2s_p) f_double is normalized in Haar, physical and single-odd, and remains in Q0. The calculation (3) applies unchanged; any preexisting excess outside m,m+1 cancels from the denominators at c=I.

All these (m,p) outputs are mutually orthogonal: the mod-two label difference from the fixed input identifies the two added faces, one of them longitudinal and the other transverse; since their boundary components are vertex disjoint the pair is uniquely determined. Also the longitudinal edges determine m. Their full raw label supports therefore differ. There are at least K=(L-3)(A_perp-8) such outputs. As (T0_Q+I)^-1 f_d=f_d/19, this yields the actual Haar operator norm lower (or a lower on the norm of the indicated image on the common domain)
    ||Q0 W2 Q0 (T0_Q+I)^-1||_Haar >= (13/760) sqrt(K).       (4)

For the absolute Fourier norm use Stage125's exact nuclear coefficient formula for simple fundamental loop full traces: a loop of length n with 2b changes between forward/backward raw orientation has norm 2^(n-b). The one-detour input norm is 2^(L+1), the double-detour winding trace norm is 2^(L+2), and the transverse elementary plaquette trace norm is 2^(4-1)=8. The plaquette and winding trace use disjoint raw links, so the nuclear norm of their product is the product by tensor multiplicativity. Thus every selected output has nuclear norm 16 times the input norm. On the selected output label block (3) gives the full component, not just one inner product: the unique pair and unique two intermediate label patterns give the product of the two projected multipliers. Each projected component is the specified simple-loop contraction, which is unique on its cycle (the disconnected product has disjoint vertices). Therefore no cancellation within that block is possible. Summing distinct output blocks in the absolute norm gives
    ||Q0 W2 Q0 (T0_Q+I)^-1||_Fourier >= (26/95) (L-3)(A_perp-8).  (5)
A diagonal scalar background shift leaves (3)-(5) unaffected. In particular a length- and area-uniform bound on this second bare relative coefficient is impossible even with singleton windows. A uniform analytic relative bound on a fixed disk for this particular conjugated family, with any analytic scalar counterterm, would imply bounded second Taylor coefficients by Cauchy, contradicting (5). This does not establish a singularity of the actual resolvent, an actual spectral gap closure, or failure of a different generator. It is specific to the Stage146 representation; a second-order non-scalar conjugation could change these transitions, but would need its own linked control.

## 4. Decision and remaining tasks

Stage146's first-order theorem is unchanged. The stronger conjecture that its nonlocal generator yields a linked second-order expansion simply by canceling disconnected pairs is false: the empty-empty identity holds but the empty-occupied pair above does not cancel. Since the auxiliary square contains cross terms in the same layer even at arbitrarily large transverse separation, these are not ordinary local interactions. It is inadmissible to count only overlapping plaquette supports in an estimate on W2. The obstruction already occurs at c=I, so it precludes a uniform theorem over all window shapes by that route; no claim is made for every particular non-singleton shape.

A subsequent approach should either construct a genuinely linked dressing of the physical Hamiltonian itself (whose original potential is local, unlike the auxiliary square) or explicitly cancel the nonlocal terms with additional controlled generators. It must not infer convergence from the first-order bound or assume distant terms vanish. No actual fixed-coupling complementary gap, weak-spatial-coupling mass gap, continuum existence, running scale or isotropic Wilson continuum equivalence is proved. Independent analytic review required; no novelty or formal verification claim.

winding-disconnected-square-obstruction.mjs checks the exact two-face coefficients, the empty-face cancellation, the rational norm lower budgets and transverse geometry. Tests are arithmetic and combinatorial diagnostics, not independent review of the analytic argument or numerical Wilson spectra.
