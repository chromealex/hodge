# HODGE — stages 195–196: a quadratic cusp approximation and an unconditional two-point height gap

Base: dd7e3a37b5bbfc76774a9d03fefecce7bdcd3f54 (stage 194).

Scope. Return to the positive logarithmic moment representation and extract a pointwise arithmetic consequence near the maximally unipotent cusp. A rational Hodge coefficient pair produces an algebraic number of degree at most two approximating a single constant built from zeta(3) and pi. The approximation has a nonzero signed leading error. Combining it with elementary resultant separation gives a lower bound for the product of the projective heights of two hypothetical rational Hodge lines at sufficiently separated cusp parameters. This does not assume the algebraicity, irrationality or transcendence of that constant. The conclusion is asymptotic, with existence constants, and does not decide the two marked parameters. Earlier rational period and moment comparisons and the cusp expansion of stages 158–162 are explicit dependencies.

## 1. Stage 195: exact algebraic comparison curve

Write L=log(1/x), x in (0,1), and Y=-log U for the product-beta variable of stage 158. Denote the probability measure at x=0 by mu. Define T_j=M_j/M_0 as in stages 158–162, and introduce dimensionless variables

    y=T_2/pi^2,   h(y)=T_4/pi^4.

The coordinate y is strictly increasing with L. Define

    C=420*zeta(3)/pi^3 >0,
    t=sqrt(y-5)

for sufficiently large L. Here t is only an auxiliary positive variable, NOT the original Dwork parameter T or its sixth root. The following calculations use the exact asymptotic comparison at x=0, not replacement of the actual moments by their leading values.

For completeness the moment-generating function at x=0 is, near e=0,

    E_mu[exp(eY)]
       = prod_(l=1)^5 Gamma(l/6-e)/(Gamma(l/6)*Gamma(1-e))
       = 6^(6e)*Gamma(1-6e)/Gamma(1-e)^6.

This follows from the beta integral and the gamma multiplication formula. Taking the logarithm and the convergent Taylor expansion of log Gamma(1-e) gives the first four cumulants

    kappa1=6 log 6,
    kappa2=30*zeta(2)=5*pi^2,
    kappa3=420*zeta(3),
    kappa4=7740*zeta(4)=86*pi^4.

The centered fourth moment is kappa4+3*kappa2^2=161*pi^4. With u=E Y=6 log 6 and v=Var Y=5*pi^2, the comparison moments p_j(L)=E[(L+Y)^j] satisfy

    p_2/pi^2 = ((L+u)/pi)^2+5,
    p_4/pi^4 = ((L+u)/pi)^4
                +30*((L+u)/pi)^2+4*C*((L+u)/pi)+161.

Eliminating L gives the dimensionless algebraic comparison function

    h0(y)=y^2+20*y+36+4*C*sqrt(y-5).

Set delta(y)=h(y)-h0(y). Stage 162 proved the nonzero first tilt correction, using the exact moment-shift identity Delta_var+Delta_mean^2=28 and E U=5/324. In the present dimensionless normalization it says

    delta(y(L)) ~ (140/(81*pi^4))*L^2*exp(-L).

In particular delta is positive for all sufficiently large L. We will also use a coarse derivative bound delta'(y(L))=O(exp(-L)*(1+L)^m) for some fixed m, where the prime is d/dy. Here is why that bound does not require differentiating an uncontrolled asymptotic equivalence. Write the moment expansions explicitly as T_j=p_j+x*q_j+O(x^2*(1+L)^j), where q_j is the polynomial of stage 162. By differentiating the remainder kernel x^2 U^2/(1-xU) and the polynomial (L+Y)^j, the same polynomial-exponential bound holds for its first L derivative, uniformly for L>=log 2. Division by M_0 bounded away from zero preserves such bounds. The function h0 has polynomial growth and polynomially bounded derivatives at large y, so substitution of these controlled expansions into h0(T_2/pi^2) gives the claimed derivative bound after dividing the L derivative by y'(L)~2L/pi^2. No effective numerical value of m is needed.

At the actual unique double-zero coefficient pair of stage 160, use dimensionless y and h to write exactly

    alpha=-h'(y)/12,
    beta=(y*h'(y)-h(y))/24.

Put

    A=-6*alpha-15 = h'(y)/2-15,
    B=24*beta-10*A+11 = (y-5)*h'(y)-h(y)+161.

On the comparison curve h0, denoting the corresponding values by A0,B0, direct differentiation gives

    A0=t^2+C/t,
    B0=t^4-2*C*t.

The actual deviations are

    A-A0=delta'/2,
    B-B0=t^2*delta'-delta.

Define for the actual A,B at sufficiently large L

    s=(A+sqrt(A^2+3*B))/3,
    C_hat=(A-s)*sqrt(s),
    Z=C_hat^2.

The square roots here are positive real ones. Since A0~t^2, B0~t^4, and the deviations are exponentially small times fixed powers of L, these expressions are well-defined for all sufficiently large L. They satisfy s~t^2 and C_hat->C. A direct elimination, valid without approximation, gives

    3*s^2-2*A*s-B=0,
    Z=s*(A-s)^2,
    (A^2+3*B)*s=9*Z+4*A*B,
    27*Z^2+2*A*(9*B-A^2)*Z-B*(A^2-B)^2=0.

For example reduce the cubic s*(A-s)^2 using the first quadratic to get the third equality, substitute into that quadratic, and expand. The displayed equation is the actual algebraic constraint, not an identity satisfied by C^2 at the actual parameters. For large L, B>0 and A^2-B is nonzero: its comparison value is 4*C*t+C^2/t^2>0 and the perturbation is exponentially small. Thus the equation in Z has negative constant term and positive leading coefficient; it has exactly one positive root. Our Z is that root.

## 2. The signed error: cancellation of the first derivative term

The pointwise quantity C_hat admits a particularly simple first variation at A0,B0. Treat A,B as independent coordinates of the smooth algebraic function C_hat. At the comparison point s=t^2, differentiate 3*s^2-2*A*s-B=0:

    ds=(2*s*dA+dB)/(6*s-2*A0),
    dC_hat=t*dA+(A0-3*s)*ds/(2*t).

Use dA=delta'/2, dB=s*delta'-delta. Since 6*s-2*A0=2*(3*s-A0), the delta' terms cancel exactly and

    dC_hat=delta/(4*t).

This cancellation is important: the leading error depends on the known value correction rather than an unproved sign of a differentiated asymptotic. The first-variation formula yields an asymptotic for the actual finite perturbation. Indeed along the straight segment from (A0,B0) to (A,B) the discriminant A^2+3B is asymptotic to 4*t^4, and s~t^2, uniformly as L tends to infinity. The first and second partial derivatives of the algebraic formulas for s and C_hat are bounded by fixed powers of 1+L there (differentiate the displayed square roots; their denominators stay bounded away from zero). Taylor's theorem bounds the quadratic remainder by a polynomial in L times exp(-2L), using the derivative bound on delta from section 1. This is o(L*exp(-L)). Since t~L/pi, the leading term is therefore

    C_hat-C ~ (35/(81*pi^3))*L*exp(-L),
    Z-C^2 ~ (70*C/(81*pi^3))*L*exp(-L).

In particular Z>C^2 for all sufficiently large L, and Z is bounded there. This is an all-large-L asymptotic statement, not an empirical fit to period data.

## 3. Stage 196: algebraic height of the positive root

Suppose now that the actual pair alpha,beta is rational. Write it as (p/d,q/d), where d>0 and gcd(d,p,q)=1. Let H=max(d,abs(p),abs(q)) as in stage 164. This is the projective height in the fixed rational coefficient coordinates; it is not the height of x.

Then A=a/d and B=b/d with

    a=-6*p-15*d,
    b=24*q-10*a+11*d.

Multiplying the exact quadratic equation by d^5 gives the integer polynomial

    P(Z)=27*d^5*Z^2
          +2*a*(9*b*d-a^2)*d^2*Z
          -b*(a^2-b*d)^2.

Its leading coefficient is nonzero and the unique positive root is the actual Z above. Thus Z is algebraic of degree at most two. The coefficient height (maximum absolute integer coefficient) of this polynomial is at most 120000000 H^5: |a|<=21H, |b|<=245H, and 245*(21^2+245)^2<120000000, while 2*21*(9*245+21^2) and 27 are smaller than this constant. The same bound with this explicit constant works for every rational candidate, not just for small denominators. We do not claim the polynomial is irreducible or its height minimal.

A useful refinement in the cusp regime is that the polynomial height is O(d^5*(1+L)^6). Indeed A~t^2, B~t^4, A^2-B~4Ct and |9B-A^2|=O(t^4). In the rational quadratic before multiplying by d^5 its two nonleading coefficients are therefore O((1+L)^6). This refinement is not needed for the projective-height gap below.

## 4. An unconditional arithmetic gap between separated rational points

Take two hypothetical rational Hodge coefficient pairs at parameters L1,L2 with L2>=L1+log 4 and L1 sufficiently large. Write Zi for their associated positive quadratic roots and Hi for their projective heights. The signed asymptotic in section 2 implies that

    Zi-C^2 ~ K*Li*exp(-Li),   K=70*C/(81*pi^3)>0.

For L1 sufficiently large the relative asymptotic errors may both be bounded by, for instance, 1/10. The function L exp(-L) decreases for L>1; at L2>=L1+log 4 the ratio to L1 exp(-L1) is at most (1+log 4/L1)/4. Consequently the second error is less than half of the first for all sufficiently large L1, uniformly in L2. In particular Z1 and Z2 are distinct positive algebraic numbers and

    0<|Z1-Z2| <= K1*L1*exp(-L1)

for some fixed constant K1. The sign and separation in L are essential: without distinctness one cannot invoke root separation.

Here is an elementary separation estimate in the required case. For each Zi choose its primitive irreducible integer polynomial Pi_min of degree at most two. It divides the displayed integer quadratic over Q, and by Gauss's lemma also divides its primitive part over Z. If the two minimal polynomials coincided in degree two, the distinct positive roots would be conjugates, contradicting uniqueness of the positive root of either of the original quadratics. They also cannot coincide in degree one. Hence their resultant is a nonzero integer.

For an integer polynomial of degree at most two define its Mahler measure M(P) as the absolute leading coefficient times the product of max(1,abs(root)) over all roots, with multiplicity. For the original quadratic, one root is bounded and positive, and the other is negative; its leading coefficient times the absolute value of the latter is bounded by the absolute linear coefficient plus the leading coefficient times the bounded positive root, by the sum-of-roots formula. Thus M(P)<=K2*height(P), with a fixed constant for all sufficiently large L. Multiplicativity of the displayed root-product formula and the fact that nonzero integer polynomials have Mahler measure at least one give M(Pi_min)<=K3*Hi^5.

Use the product formula for the resultant of the two minimal polynomials, with degrees m1,m2<=2 and leading coefficients a1,a2. Bound all root-difference factors except |Z1-Z2| by 2*max(1,abs(root1))*max(1,abs(root2)). The resulting upper bound for the absolute resultant is

    2^3*M(P1_min)^2*M(P2_min)^2*|Z1-Z2|.

Here the exponents 2 are valid upper bounds on the degrees, and the omitted factors in the measure product are at least one. Since the resultant has absolute value at least one, this proves

    |Z1-Z2| >= K4*(H1*H2)^(-10)

for a fixed K4>0. Combining the two inequalities gives the unconditional two-point gap

    H1*H2 >= K5*(exp(L1)/L1)^(1/10).

Equivalently, writing x1=exp(-L1),

    H1*H2 >= K5*(1/(x1*log(1/x1)))^(1/10),

whenever x2<=x1/4 and both parameters lie sufficiently close to zero. This statement needs no assumption about the arithmetic nature of C^2. One can also combine the same resultant argument with the denominator refinement in section 3 to replace H1*H2 by d1*d2 and retain explicit polynomial factors in (1+L1),(1+L2); we do not need that weaker-in-L form here.

In particular it is impossible to have two such separated rational Hodge points both with projective heights o((exp(L1)/L1)^(1/20)) along a sequence tending to the cusp. This is a joint lower bound, not a uniform upper bound for a hypothetical vector at a specified algebraic parameter. It does not show that there are infinitely many such points, that their individual heights have any fixed upper bound, or that a given rational point of the parameter line cannot be Hodge.

For clarity a separate conditional consequence is available if C^2 is algebraic of degree m. Its fixed minimal polynomial and Pi_min have no common root for sufficiently large L unless they coincide; coincidence is impossible eventually because Zi>C^2, Zi->C^2, and the fixed polynomial has only finitely many roots. The same resultant bound, now with the fixed polynomial on one side, gives |Zi-C^2|>=K6*Hi^(-5*m). It would imply an individual lower bound Hi>=K7*(exp(Li)/Li)^(1/(5*m)). This is explicitly conditional on algebraicity of C^2, not asserted here. No irrationality measure or special-value theorem for zeta(3)/pi^3 is used.

## 5. Verification and research limits

Run node audit/stage196-cusp-quadratic-gap.mjs. The exact rational audit checks the auxiliary quadratic and elimination identities, the cancellation of delta' in the differential formula, the integer coefficient clearing and the uniform polynomial height constant. Executed in the JS tool runtime: PASS, 54 counted checks. These are algebraic checks, not numerical quadrature or a test of the asymptotic theorem on a finite sample. The cumulant, controlled derivative, Taylor expansion and resultant arguments above establish the stated asymptotic and all sufficiently large parameter conclusions under the earlier moment comparisons. No new external period theorem is invoked.

No effective cutoff for the cusp regime or explicit gap constant K5 was calculated. No exact evaluation of the two marked points, independence of their periods, new historical full regression, CI run or independent expert review. Earlier period identification and cusp expansion remain dependencies. In particular neither invariant ordinary Hodge rank is determined (0 or 1). The result is a genuine necessary height restriction for two hypothetical rational points, but it does not supply the missing pointwise upper bound or comparison theorem and cannot be used to claim a proof or counterexample to the Hodge conjecture. No novelty or priority claim.

Research decision: the positive integral representation now yields a signed quadratic approximation and an unconditional arithmetic gap in a cusp regime. An individual pointwise exclusion still requires more than a lower bound for coefficient heights or a two-point separation inequality. Further work should target a theorem that controls the unknown denominator at a marked parameter, or an applicable special-value theorem, rather than a finite enumeration.

Files: this handoff, the exact elimination/variation audit and README summary.
