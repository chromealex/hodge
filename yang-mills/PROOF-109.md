# Stage 109 — posterior history gain and a finite retained-window physical correlation criterion

Scope: actual finite periodic spatial SU(2) Wilson theory, beta>=0, positive normalized physical transfer P in stationary L2(mu), time spacing a>0. Use the actual restored stationary path (Stages27,35,37,73) and Stage108's internal posterior identity. The selected spatial set F is plaquette independent and omitted at every time. New quantitative finite-window criterion for the FULL physical gap and a precise replacement of the internal posterior by retained temporal information. No uniform bound on the needed retained correlation, nonperturbative running scale or continuum construction is proved. Independent analytic review required.

## 1. Actual retained-window approximation input

Let H be the full gauge-invariant stationary slice Hilbert space, L=I-P, q(f)=<f,L f>. For integer n>=1 use the actual stationary retained window [-n,1+n]: all spatial links outside F on every slice and all temporal links between them. Denote its sigma algebra by W_n. In particular W_n does NOT contain the selected spatial endpoint fields. In the actual stationary law, Stage35 gives for every physical slice vector f

    ||f(V_0)-G_f||^2_path <= q(f)/c,
    G_f=E[f(V_0)|W_n],
    c=(1-theta)(1-b^2)>0,
    theta=tanh(beta),

whenever 2 beta |F| theta^(n-1)<=b<1. The proof uses fixed-endpoint conditional product chains and projective contraction to remove endpoint data; no stationary product law for the deleted links is assumed. The estimates hold for complex functions by real and imaginary parts. For beta=0 the same result holds directly from independent Haar links in the restored law; one may take n=1 and c=3/4. The retained sigma algebra is stable under the full spacetime gauge action, so G_f is gauge invariant. For centered f the predictor is centered and ||G_f||<=||f||.

We will use any certified c in (0,1] and integer n satisfying this approximation. It is an estimate on the actual path, not on the single-slice retained projection. It also applies to the all-direction private selected set of Stage105; products are not needed for this estimate.

## 2. Identify the missing Stage108 posterior as temporal information

Use the Stage108 three-slice exterior Z, central retained Y (all central raw links outside F), and central products X; put T=sigma(Y,X), B=sigma(Z,X). They are nested. Define V=T join W_n and write E_T,E_B,E_V for actual path conditional projections. For the embedded central observable f_0=f(V_0), the additional retained-history gain is

    H_n(f)=||(E_V-E_T) f_0||^2.

Because V contains W_n, the residual R_n(f)=||(I-E_V) f_0||^2<=q(f)/c. Stage108 identifies B_int(f)=||(I-E_B) f_0||^2<=2q(f) and B_post(f)=||(E_B-E_T) f_0||^2. The two exact nested variance decompositions give

    ||(I-E_T) f_0||^2 = B_int+B_post = R_n+H_n,
    B_post-H_n=R_n-B_int,
    -2q(f)<=B_post(f)-H_n(f)<=q(f)/c.                 (1)

No nesting between B and V is needed. The quantities are actual path forms, not marginal densities or estimates of the bare products alone. For a normalized physical band vector of deficit at most d, the errors can be capped by one. In particular under a/c->0, a->0, bounded physical energy, the unresolved posterior agrees up to vanishing absolute error with the information gained by adjoining retained temporal history to the coarse central data. This does NOT prove that either quantity is small. It identifies exactly where a surviving low-energy internal mode can be encoded: the temporal history of retained fields, rather than only the central products. No estimate that such history is redundant given (Y,X) is asserted.

## 3. Finite observation windows and their actual correlations

Let w=2n+1 be the number of temporal intervals in the retained window. Shift G_f by n time steps, using the unitary stationary path shift S. Set F_f=S^n G_f; it is a gauge-invariant L2 function of the retained positive window [0,w]. Let JF=E[F|V_0] for such a window function, with conditioning on the complete spatial slice. J maps physical window functions to physical slice functions by gauge invariance. Stage37's exact splitting of the restored stationary density into time halves given the complete slice implies, for F,G in the positive window algebra and integer ell>=1,

    E[overline(Theta F) S^ell G]=<JF,P^ell JG>_mu.

Here Theta is time reflection about slice 0, reversing temporal-link orientations. To justify this even though the retained process need not be Markov: given the full slice V_0 the negative and positive halves of the restored stationary path are conditionally independent and related by reflection; conditioning the future functional at V_ell and using the Markov property of the FULL physical orbit process gives P^ell JG at V_0. Gauge invariance of JF,JG allows use of the physical transfer instead of a raw gauge-dependent kernel. Bounded cylinder functions give the identity directly by finite-window density integration, and L2 approximation extends it. This is a finite-cutoff stationary path identity, not a reconstruction of a continuum QFT.

Define rho_{n,ell} as the supremum of absolute correlation between centered unit L2 gauge-invariant functions of the retained past window [-w,0] and retained future window [ell,ell+w]. All temporal links within the respective windows are allowed, but none of the omitted spatial links F. Reflection identifies the two past/future observable spaces with the same positive-window space, so the displayed identity holds for any such pair. Both predictions J are centered contractions. If d_* is the full centered deficit infimum, positivity of P gives

    0<=rho_{n,ell}<=(1-d_*)^ell.                      (2)

The strict gap at a fixed finite volume is already known; no quantitative weak-coupling bound is assumed. In particular rho_{n,ell} is a correlation in the EXACT induced retained path law. It is not the correlation of a guessed Markov coarse dynamics, nor a maximum over a finite list of loop observables.

## 4. Energy-relative detection of every low physical band

Take a normalized centered f in the spectral band of L below or equal to d in [0,1), and write r=1-d. Then q(f)<=d and

    Re <f_0,f_n>=<f,P^n f> >=r^n,
    ||f_0-f_n||^2<=2(1-r^n).

Write F=F_f and e=f_n-F. Since F is the orthogonal conditional projection of f_n onto the shifted retained window, ||e||^2=epsilon<=d/c and <f_n,e>=epsilon. This gives the improved increment estimate (real parts suffice for complex f)

    Re <f,JF> = Re <f_0,F>
       >= r^n-epsilon-sqrt(2(1-r^n)epsilon).          (3)

Indeed <f_0,e>=<f_n,e>+<f_0-f_n,e>. This uses the orthogonality of the projection, not merely a generic triangle estimate of order sqrt(epsilon). In particular using 1-r^n<=nd and sqrt(2n/c)<=n+1/(2c),

    Re <f,JF> >= 1-B d,   B=2n+3/(2c).

Let E_r be the full physical spectral projection onto [r,1] for P. Since f is in its range, ||E_r JF|| >= (1-Bd)_+. If this bound is positive, F is nonzero and centered, with norm <=1. By reflection positivity and spectral calculus,

    rho_{n,ell} >= <JF,P^ell JF>/||F||^2
                 >= r^ell (1-Bd)_+^2
                 >= (1-ell d)_+ (1-Bd)_+^2
                 >= 1-(ell+2B)d.                    (4)

When 1-Bd<=0 the final right side is nonpositive, so the inequality still holds even if F vanishes. The last scalar product estimate follows from (1-x)(1-y)^2>=1-x-2y for x,y in [0,1], and is trivial when either clipped factor vanishes. The argument works for arbitrary band superpositions and requires no overlap hypothesis on a chosen basis of loops. It does not assert that F recovers a vector from only one retained time slice.

Taking d down to the infimum of centered spectral deficits (or using spectral bands approaching that infimum), we conclude the actual full-space gap criterion

    d_* >= (1-rho_{n,ell})/(ell+4n+3/c),
    Delta_phys=-log(1-d_*)/a >= (1-rho_{n,ell})/[a(ell+4n+3/c)].  (5)

If d_*=1 the last inequality holds trivially. A certified upper on rho may replace rho in the formula. Thus the retained finite-window correlation criterion detects all low-energy states, including the omitted internal modes of Stage108, without supposing that the coarse central algebra is spectrally complete. The use of a finite retained history is essential. No retained correlation upper strictly below one at the requisite scale is supplied here.

## 5. Explicit actual window budget and conditional physical equivalence

For beta>0, set k=ceil(2 beta/(69/100)) so 2^-k<=exp(-2 beta)<=1-tanh(beta). The inequality log 2>69/100 follows from the first three positive terms of the series 2 sum_(j>=0) (1/3)^(2j+1)/(2j+1). Put h=ceil(log2(max(1,4 beta |F|))), which is computed conservatively by first ceiling its argument to an integer, and take

    n=1+h 2^k,     c=(3/4)2^-k.

Then theta^(n-1)<=exp(-h)<=2^-h and 2 beta |F| theta^(n-1)<=1/2. This certifies the Stage35 approximation with b=1/2 and the stated c. The analytic unrounded sufficient window from Stage35 is n=O(exp(2 beta)(1+log(1+beta |F|))) at fixed b. The rational dyadic rounding uses the slightly larger exponential slope 2 log(2)/(69/100), still strictly below the conditional Stage17 slope 3 pi^2/11 (e.g. use log 2<7/10, pi>3). The implementation preserves symbolic n when materialization would exceed its resource guard.

Consider a sequence with a->0, a n->0, a/c->0 and integer ell with a ell->tau in (0,infinity). If the actual retained history correlation is uniformly <=rho_0<1 along the sequence, (5) gives liminf Delta_phys >=(1-rho_0)/tau>0. Conversely if liminf Delta_phys>=G>0, (2) gives limsup rho_{n,ell}<=exp(-tau G)<1. Thus under these two small-window/error conditions, uniform positive gap is equivalent to uniform nontrivial retained-window correlation suppression at fixed positive physical separation. This is an equivalent criterion, NOT a proof of either property.

The small-window/error conditions are compatible with Stage17's UNPROVED physical scale a comparable to beta^(51/121) exp[-(3 pi^2/11) beta] when log(1+|F|)=O(beta), e.g. fixed physical spatial volume along such a trajectory. They are not asserted for arbitrary joint volume growth. The formula can instead be evaluated at any supplied certified finite spacing, independent of that trajectory. No positive gap in an arbitrary thermodynamic limit, nonperturbative scale law, continuum existence/nontriviality or extension beyond SU(2) is obtained.

## 6. Implementation and review

retained-history-correlation.mjs computes exact rational physical-gap budgets for supplied certified c,n,ell,rho; necessary history-correlation lower bounds for hypothetical low bands; posterior-history difference intervals; and a conservative actual Stage35 symbolic window using log2>=69/100. It also checks the increment identity in an exact four-slice binary hidden Markov observation example (the full hidden chain is reversible and positive, observed bits are independent noisy emissions given hidden states). The example is an algebra diagnostic, not Wilson spectrum data. The calculator does not estimate the actual retained maximal correlation. The next obligation is to control that full induced retained-history correlation at fixed physical separation, rather than repeat marginal holonomy estimates. All analytic arguments, including inherited lemmas, require independent review. No novelty or formal verification claim.
