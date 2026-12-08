# BSD — prescribed splitting and the discriminant cost

Addendum to theory-stage30-euler-discriminant-audit.md at 36764b32. The objective is to exclude an embedding Q/Z in Sha(E/Q), not to enumerate curves. Here we prove that minimal-degree splitting fields of locally soluble genus-one torsors can satisfy arbitrary finitely many complete-local-splitting conditions, and use an unconditional Dedekind zeta identity to quantify the cost in root discriminant. This identifies a missing estimate in the proposed route; it does not prove that estimate or the desired exclusion. No arithmetic experiment or proof-assistant verification was performed. No originality in the literature is claimed.

Sources:
- L. Radicevic, Capitulation discriminants of genus one curves, arXiv:2212.00838v1, https://arxiv.org/pdf/2212.00838 . Original printed pages 3 and 4 (indices 2 and 3) visually inspected. Theorem 1.3 gives an unconstrained splitting field of degree N for odd index N, and Remark 1.6 leaves the asymptotics of c(N) open. It does not impose specified local splitting.
- A. Zaman, Bounding the least prime ideal in the Chebotarev density theorem, arXiv:1508.00287v3, https://arxiv.org/pdf/1508.00287 . Lemma 2.1, original printed p.5 (index 4) visually inspected. We use only the unconditional logarithmic derivative identity for the Dedekind zeta function at real s>1; no GRH, Chebotarev bound, or stronger unverified zero estimate is required.
- The period-index argument for locally soluble genus-one torsors is given in theory-stage28.md, section 5. We give the additional local approximation argument below.

## 1. Minimal-degree splitting fields with arbitrary finite local splitting conditions

Let C/Q represent a locally soluble elliptic torsor xi of period N>=2. Its index equals N. In particular there is a Q-defined line bundle D on C of degree N (by the rational divisor-class and Brauer argument of stage28). Riemann-Roch gives dim_Q H^0(C,D)=N.

**Proposition.** For every finite set S of rational primes, there is a number field L of degree N, totally real and in which every q in S splits completely, with C(L) nonempty.

Proof. Include the real place with the specified finite places. At each such completion F of Q the curve has an F-point; choose it as the origin to identify C_F with E_F. The fixed degree-N line bundle determines a point of Pic^N(C_F), or equivalently a point T in E(F) in the group-sum convention. Choose N-1 F-points P_1,...,P_(N-1), and put P_N=T-sum_i P_i. They can be chosen so that all N points are distinct: the forbidden equalities are proper closed algebraic subsets of E^(N-1), of empty interior in the local analytic manifold. For example the equation P_N=P_i has nonzero differential in the P_i coordinate (multiplication by 2); all local fields here have characteristic zero. The open subset of distinct choices is therefore nonempty, including when N=2. Their sum has the required Picard class, so the resulting reduced divisor of N rational points is in |D|(F). This uses the chosen local point and the identification Pic^0(C_F)=E(F), not weak approximation on the elliptic curve itself.

The locus of sections of D whose zero divisor consists of N distinct F-rational points is open near this section in the projective space |D|(F): each simple zero persists under a sufficiently small local perturbation by Hensel's lemma (nonarchimedean case) or the real implicit function theorem. At the real place all N simple zeros are real. Since the total degree stays N there can be no remaining zeros after these N local zeros are accounted for. Thus weak approximation in the rational projective space |D|=P^(N-1) produces one Q-rational section with these properties at every specified place. Its effective zero divisor has degree N. Every closed point on C has degree divisible by N (restriction/corestriction applied to xi); consequently the zero divisor must be a single closed point of degree N and multiplicity one. Its residue field is L. The local divisor descriptions give L tensor_Q Q_q=Q_q^N for q in S and L tensor_Q R=R^N. This proves the proposition. No irreducibility theorem, rank hypothesis, or bound on heights of sections is used.

In particular the field can avoid ramification at any preassigned finite set of primes. This is NOT a result confining all ramification to some fixed finite set: new primes may ramify. The proof uses local approximation but does not control the absolute discriminant.

## 2. An unconditional discriminant lower bound with prescribed splitting

Let L be any totally real number field of degree N and absolute discriminant D_L, and rd(L)=D_L^(1/N). Suppose all primes in a finite set S split completely. For real s>1 put
    A_S(s)=sum_{q in S} log(q)/(q^s-1),
    psi(t)=Gamma'(t)/Gamma(t).

The Euler product gives
    -zeta'_L(s)/zeta_L(s) >= N A_S(s).
The standard explicit formula (Zaman, Lemma 2.1) is
    -zeta'_L(s)/zeta_L(s)
      = (1/2)log D_L + 1/(s-1) + 1/s
        + (N/2)(psi(s/2)-log pi)
        - sum_rho Re(1/(s-rho)),
where rho runs over the nontrivial zeros with multiplicity. For s>1 every real part in the zero sum is positive, since Re(rho)<=1. Dropping that sum gives a valid upper bound on the logarithmic derivative. Combining and dividing by N proves the exact unconditional inequality
    log rd(L) >= 2 A_S(s) + log pi - psi(s/2)
                         - (2/N)(1/s+1/(s-1)).          (1)
The gamma term follows from the totally real factor pi^(-Ns/2) Gamma(s/2)^N. No zero hypothesis is involved.

**Corollary.** For any sequence of totally real fields L_j whose degrees tend to infinity and in which every fixed rational prime eventually splits completely, rd(L_j) tends to infinity.

Proof. For any positive target B, the identity
    sum_q log(q)/(q^s-1) = -zeta'(s)/zeta(s)
and the simple pole of the Riemann zeta function at s=1 show that the full sum grows without bound as s decreases to 1 from above. First choose a fixed s>1 so close to 1 that the full value 2A(s)+log pi-psi(s/2) is greater than B+2. Then choose a finite S whose partial sum yields a value greater than B+1 (the prime series converges for this fixed s). For all sufficiently large j, those primes split and the 1/N_j term in (1) is smaller than 1. Thus log rd(L_j)>B. This proves the result with quantifiers in the required order, not by inserting s=1 into a divergent prime series.

The result is a number-field theorem unrelated to the existence of nontrivial Sha; in particular it applies to the fields constructed in section 1 if their specified splitting sets exhaust the primes and their degrees grow. This explains why freely adding more local splitting conditions to a bounded-root-discriminant claim is not harmless.

## 3. Simultaneous prime periods and why the unconstrained upper bound cannot finish the argument

Suppose for contradiction that there is an injective homomorphism i:Q/Z->Sha(E/Q). For any N, write xi_N=i(1/N mod Z). For each prime p|N, the primary component of xi_N is a unit multiple of xi_(p^a), a=v_p(N). Hence a field splits xi_N if and only if it splits each of these primary classes: restriction respects the direct sum of primary groups. Every such field has degree divisible by N. Section 1 constructs a common splitting field of degree exactly N satisfying any prescribed finite complete-splitting conditions.

For example, for distinct primes p_1,...,p_r, choose degree-p_i fields splitting xi_(p_i), recursively including the previously ramified primes in the next field's required splitting set. Their compositum has degree exactly product p_i, since its degree is divisible by each distinct p_i and at most their product. It splits all the indicated classes. The fields have pairwise coprime discriminants, by construction. The usual discriminant formula for linearly disjoint number fields with coprime discriminants gives
    rd(L_1 ... L_r)=product_i rd(L_i).
Thus even with disjoint ramification there is no cancellation of their root discriminants. We do not claim the chosen fields realize the minimal possible discriminants.

To sharpen the previous proposed sufficient inequality, define R_E(N,S) as an upper bound, if independently established, on the root discriminant of a degree-N totally real splitting field in which S splits completely, valid for every locally soluble torsor of exact period N under E. A sufficient condition for excluding a nonzero p-torsion Sha class is that, for some prime p and some S and s>1, a proved bound satisfies
    log R_E(p,S) < 2 A_S(s) + log pi - psi(s/2)
                                  - (2/p)(1/s+1/(s-1)).
This follows directly by combining the asserted existence with (1). In the restricted rank-two setting the parity argument would then give rank two.

However, Radicevic's Theorem 1.3 is only an upper bound for a field with no prescribed signature or finite splitting. The field realizing that bound and the field from section 1 need not be the same. In particular we cannot set R_E(N,S)=c(N)^(1/N) H_E^(2-2/N) on the basis of his theorem. Even a bounded root discriminant independently of N for unconstrained fields would not establish this uniform bound after local splitting conditions were imposed. The corollary shows a genuine obstruction to having a uniform bound when both degree and the splitting set increase.

No uniform constrained upper bound with a sufficiently small cost of imposing S is proved in this work. Nor is there a theorem that the hypothetical simultaneous-primary torsors have such unusually small constrained discriminants. Consequently (1) is a useful diagnostic inequality but not a proof of the required Sha statement. A claim to have resolved BSD by mixing the upper and lower bounds on different fields would be invalid.

## 4. Decision

The new results concern elementary weak approximation and unconditional discriminant bounds. They are necessary limitations and do not supply a new arithmetic input excluding the divisible Sha direction. The all-prime strategy remains blocked. Preserve the stop rule of stage30: no further chain of reformulations is warranted unless an independent estimate, global-point construction, or applicable published theorem actually discharges the missing hypothesis.

No new rank equality, no bounded-discriminant capitulation construction with the prescribed splitting, and no proof of BSD are claimed. No code or numerical tests were performed.
