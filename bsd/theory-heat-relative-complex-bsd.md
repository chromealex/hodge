# BSD heat — relative complex leading terms and exact primary BSD valuations

Continuation of HEAT-020 at 9931583f437f2825caf050407588b3546dbc6c56. This stage compares the actual complex leading coefficients at different finite layers of the two-variable CM tower, without assuming the absolute BSD leading-term formula at the base. The result is a relative p-valuation identity for two previously rank-certified curves. It inherits the arithmetic and integral Iwasawa certificates of HEAT-018--020; it is not a general rank-two converse, an absolute leading-term equality, or a full Sha finiteness theorem.

## 1. Inputs and literature audit

Keep K=Q(i), E_D:y^2=x^3-D^2*x, (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. The inherited results of HEAT-018--020 give rank and complex order four over K and every finite L inside K_infty, E(L)=E(K), finite p-primary Sha in every finite L, trivial base p-primary Sha, and the exact formula
    log_p #Sha(E/L)[p^infinity]
       = 4*((p+1)*(p^b-1)/(p-1)+(a-b)*p^b-a-b)
when Gal(L/K) has invariant factors p^a,p^b, a>=b>=0. We also inherit the central shifted integral Katz measure G and its exact finite-character valuation 2/((p-1)*p^(j-1)) at every nontrivial character of order p^j. The two-variable height, integral main conjecture, branch identification and exact Selmer control hypotheses in those notes are essential. This stage does not independently re-establish them.

Sources actually checked on 2026-12-09:
- Kenichi Bannai and Shinichi Kobayashi, Algebraic theta functions and p-adic interpolation of Eisenstein-Kronecker numbers, Duke Math. J. 153 (2010), 229--295, DOI 10.1215/00127094-2010-024, arXiv:math/0610163v4, https://arxiv.org/pdf/math/0610163. The actual PDF, zero-based indices 25,43,44,45 (preprint pp.26,44--46) was visually inspected: Corollary 2.11 (Damerell algebraicity), Theorem 3.11 (including its ramified Gauss-sum multiplier and the trivial local character convention), and Corollary 3.12. This is the full interpolation input, rather than only the nonzero unnamed constant of Agboola--Howard Theorem 2.1.1.
- Miquel Calonge Fabregat, Elliptic units, derived Heegner classes and the p-adic Birch and Swinnerton-Dyer quotient of CM elliptic curves of rank two, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, actual HTML Section 2.1 (period and embedding), Proposition 2.1, Lemma 3.1, Section 3.2 and introduction read. This identifies the Bannai--Kobayashi measure, shifted by x, used in HEAT-017/018 and its unit period normalization. The absolute complex/p-adic quotient comparison remains conjectural in that source and is NOT used here.
- Hida--Tilouine, Anti-cyclotomic Katz p-adic L-functions and congruence modules, Ann. Sci. ENS 26 (1993), 189--259, DOI 10.24033/asens.1671, https://www.numdam.org/item/10.24033/asens.1671.pdf, pp.192--193 (zero-based PDF indices 4,5 visually inspected), independently displays the local epsilon factors and the primitive interpolation convention. We use the precise Bannai--Kobayashi formula for our measure, not a tacit equality of every normalization of the Katz measure.
- For the number-field BSD quotient convention: On the Iwasawa Invariants of Mazur--Tate Elements of Elliptic Curves at Additive Primes, QJM, DOI 10.1093/qmath/haag041, Section 3.3, Conjectures 3.6--3.7 (publisher text retrieved), and Jetchev--Skinner--Wan, The Birch and Swinnerton-Dyer formula for elliptic curves of analytic rank one, Cambridge J. Math. 5 (2017), section 7.1, equation (7.1.b) (indexed excerpt only, not a full PDF inspection). We use the relative field height convention and the discriminant factor explicitly.
- Searches on relative BSD for CM curves in abelian towers, finite-order Katz interpolation and growth of Sha located substantial standard Iwasawa and CM literature. No comprehensive literature or proof audit. Artin factorization, Damerell algebraicity, local Gauss identities, conductor-discriminant and all the published interpolation and Iwasawa theorems are established. The candidate is the specialized relative comparison for every finite subextension of these two towers, using their anisotropic height certificates and exact primary orders. No claim of worldwide priority or proof of the published inputs.

## 2. Exact relative quotient, with all geometric factors retained

Let L/K be finite inside K_infty, d=[L:K]=p^(a+b), G_L=Gal(L/K) and C_L its finite character group. For F=K or L use the BSD-normalized quotient
    Q_F=L^*(E/F,1)*sqrt(|Delta_F|)/(Omega_(E/F)*Reg_rel(E/F)).
Here the period Omega_(E/F) includes the usual Neron differential ideal correction; the Tamagawa component group orders are not included. Reg_rel uses the height pairing scaled by the degree over Q, i.e. the unnormalized sum of local heights. If an absolute-height convention is used, that scaling must be inserted to make the BSD formula equivalent. The first nonzero Taylor coefficient is L^*(E/F,1)=lim_(s->1) (s-1)^(-4)L(E/F,s), including the factorial when written as a derivative.

Since E(L)=E(K), the actual free Mordell-Weil lattice is unchanged. Therefore
    Reg_rel(E/L)/Reg_rel(E/K)=d^4.
The torsion subgroup is unchanged by the same theorem. All finite Tamagawa factors are prime to p: good reduction gives one, and potentially good reduction has geometric component group order at most four. The curve has integral j and hence potentially good reduction at all finite places, also after extension. These component-order facts hold in residue characteristic 2 and 3 as well; no potentially multiplicative reduction occurs.

Use omega=dx/(2y) from the rational equation. At either p-place it is a Neron differential and remains so after any extension (good reduction). All other places of L/K are unramified, so the base local minimal differentials remain minimal. Thus the finite differential-ideal norm correction for omega over L is the d-th power of the corresponding correction over K; that correction is a rational p-unit, since all its support is away from p. This avoids silently assuming that the short equation remains globally minimal over K at 2 or that L has class number one. All archimedean places are complex, with d such places for L and one for K. The period lattice of omega is Omega_infty*Z[i], with Omega_infty real positive, as in Calonge Fabregat Section 2.1 for the positive parameter D^2. The complex period in the convention integral of |omega wedge conjugate(omega)| is 2*Omega_infty^2; another standard convention differing by a power of 2 gives the same p-valuation, but one convention is fixed throughout. Consequently
    Omega_(E/L)/Omega_(E/K)=u_L*Omega_infty^(2(d-1)),
where u_L is a nonzero rational p-unit (indeed a power of the base differential correction times 2^(d-1)). It has no hidden p-power factor.

Write psi for the type (1,0) Hecke character of E. Artin factorization and rank stability give
    L^*(E/L,1)/L^*(E/K,1)
       = product_(chi in C_L, chi!=1) L(psi*chi,1)*L(bar(psi)*chi,1).
All factors are nonzero by HEAT-018. Define the algebraic normalized product
    P_L = product_(chi!=1) (L(psi*chi,1)/Omega_infty)
                              *(L(bar(psi)*chi,1)/Omega_infty).
Its algebraicity is the critical-value theorem (Damerell, as in Bannai--Kobayashi Corollary 2.11) applied to the inverse type (1,0) character in their conventions: L((psi*chi)^(-1),0)=L(bar(psi)*chi^(-1),1) since psi*bar(psi)=Norm. The conductor period in that theorem may be Omega_infty/f_phi rather than Omega_infty; their ratio is a nonzero algebraic number because K has class number one. Thus every normalized critical value here is algebraic. The same applies to the conjugate CM character by conjugating ideals or coefficients. This does not prove algebraicity or rationality of either base leading coefficient divided by the regulator.

The tower is unramified outside p, so let Delta(L/K)=v_p(N_(K/Q) disc(L/K)). The tower discriminant identity gives
    sqrt(|Delta_L|/|Delta_K|)=2^(d-1)*p^(Delta(L/K)/2).
The BSD-normalized ratio is therefore exactly
    Q_L/Q_K = d^(-4)*sqrt(|Delta_L|/|Delta_K|)*P_L/u_L.     (1)
In particular this ratio is a nonzero algebraic number, independently of any rationality conjecture for Q_K itself. Fix the algebraic embedding into Qbar_p used in the Katz interpolation, extending the selected embedding of K. We use its valuation, normalized v_p(p)=1; no rationality or independence from every possible embedding is asserted without proof.

## 3. The full ramified interpolation multiplier

Fix the prime mathfrak p of K used for the measure, with i_p(psi(mathfrak p))=beta=p/alpha of valuation one, and i_p(psi(bar(mathfrak p)))=alpha a unit with alpha!=1 modulo p. Put e_mathfrak p(chi) for the conductor exponent of a finite character at that prime; exponent zero means unramified. The conductor support of psi is prime to p, and twisting by a character of K_infty/K does not change it away from p. Thus in Bannai--Kobayashi Theorem 3.11 one may fix their auxiliary conductor f and put phi=psi*chi, k=1,l=0.

In their notation, the formula specializes to
    Omega_p^(-1) L_(p,f)(phi)
       = (1-phi(mathfrak p)/p) tau_phi(chi_mathfrak p)
                  L_(f bar(mathfrak p))(phi^(-1),0)/Omega,
where the period Omega generates the lattice Gamma_E/f; hence Omega=Omega_infty/f_0 for a generator f_0 of f. In particular its conversion to Omega_infty contributes only f_0, a p-unit. Omega_p is a unit by the formal multiplicative group isomorphism at good ordinary reduction. The measure here is the central shifted Bannai--Kobayashi measure of HEAT-018, as in Calonge Fabregat Section 2.2: L_(p,f)(psi*chi) is evaluation of x*mu at the finite character chi. Its restriction to the pro-p branch and its group-coordinate parametrization are the ones in Section 3.2 of that source. Any integral unit multiple from the inherited characteristic-ideal normalization does not change a finite-character valuation.

For a ramified local finite character theta=chi_mathfrak p of conductor p^e, e>=1, the multiplier in Theorem 3.11 is
    tau_phi(theta) = (phi*tilde(theta)^(-1))(mathfrak p^e)
                         /p^e * G(theta).
Here tilde(theta)=theta composed with the rational norm, with precisely the unramified extension at mathfrak p described in the theorem, and G(theta) is the ordinary primitive local Gauss sum with a primitive additive character of Z/p^e. The source states tau_phi=1 when theta is trivial. The algebraic Hecke character phi*tilde(theta)^(-1) is psi times an unramified finite-order character at mathfrak p, since this operation removes its local finite ramification without changing its infinity type. The factor involving its value on mathfrak p^e divided by p^e has valuation zero: psi(mathfrak p) has valuation one and the finite-order value is a root of unity. This is why the conductor power p^e in the interpolation formula must not be dropped separately.

The Euler factor at mathfrak p is 1 if ramified; if unramified it is 1-alpha^(-1) times a root-of-unity modification in the second term, i.e. 1-alpha^(-1)*chi(mathfrak p). A root of unity of p-power order reduces to 1 modulo the maximal ideal of Qbar_p, so this is a unit by nonanomalous reduction. Removing the Euler factor at bar(mathfrak p) likewise gives 1 if ramified or 1-alpha^(-1)*chi(bar(mathfrak p))^(-1) if unramified. The bad conductor Euler factors are already absent from the primitive L-function because the p-power twist is unramified there. Thus ALL the omitted Euler factors have valuation zero, with the stated conventions. The period/conductor constants also have valuation zero.

Write F(chi)=G evaluated at chi in the shifted elliptic central branch (the notation F does not refer to a field here). The preceding formula proves the exact valuation relation
    v_p(F(chi)) =
      v_p(L(bar(psi)*chi^(-1),1)/Omega_infty)
             + v_p(G(chi_mathfrak p))                      (2)
for chi!=1, with G(1)=1 in this formula. It is not legitimate to replace the Gauss valuation by zero. No choice of a particular p-power character's Gauss sum is needed below.

## 4. Pairing inverse characters cancels the discriminant

For any finite subgroup C of the characters of Gamma, the involution chi -> chi^(-1) preserves C and the local conductor exponent. The local Gauss identity for a primitive character theta of conductor p^e is
    G(theta)G(theta^(-1))=theta(-1)*p^e.
Here theta has p-power order, so theta(-1)=1; even without that equality the sign is a p-unit. One may change a primitive additive character by a unit without altering valuations. Thus the sum of the two Gauss valuations is e. There is no nontrivial self-inverse global character since p is odd. The trivial local character contributes zero by convention even for a nontrivial global character. Consequently
    sum_(chi in C,chi!=1) v_p(G(chi_mathfrak p))
           = (1/2) sum_(chi in C) e_mathfrak p(chi).        (3)

For C=C_L, the inherited anisotropic valuation theorem gives
    V(a,b):=sum_(chi!=1) v_p(F(chi))
       =2*(p+1)*(p^b-1)/(p-1)+2*(a-b)*p^b.
Indeed each nontrivial character of order p^j contributes 2/((p-1)*p^(j-1)), and the number of characters of order dividing p^j is p^(min(j,a)+min(j,b)). Apply (2)--(3), using inversion to permute the characters:
    sum_(chi!=1) v_p(L(bar(psi)*chi,1)/Omega_infty)
       = V(a,b)-(1/2) sum_(chi in C_L) e_mathfrak p(chi).  (4)

For the other CM character, use the ideal-conjugation identity
    L(psi*chi,s)=L(bar(psi)*chi^c,s),
where chi^c(a)=chi(conjugate(a)). This is an identity of complex functions by changing ideals in the Dirichlet series, not a claim that the two algebraic values have the same valuation under an arbitrary embedding without this identity. The two-variable tower is invariant under conjugation. Its conjugate subgroup C_L^c is the character group for the conjugate field L^c and has the same abstract invariant factors p^a,p^b, even if L itself is not Galois over Q. Apply (4) to that subgroup, noting e_mathfrak p(chi^c)=e_bar(mathfrak p)(chi). Adding both CM contributions gives
    v_p(P_L)=2 V(a,b)
          -(1/2) sum_(chi in C_L)(e_mathfrak p(chi)+e_bar(mathfrak p)(chi)).
By the abelian conductor-discriminant formula the sum on the right is exactly Delta(L/K), since both primes have norm p and there is no ramification elsewhere. Hence
    v_p(P_L)=2 V(a,b)-Delta(L/K)/2.                        (5)
This accounts for arbitrary finite subextensions, not just those in which the two local conductor exponents are symmetric. Pairing only the conjugate CM branches without the separate inverse-character pairing would not justify the factor 1/2.

For additional explicit discriminant control, if the two inertia images in G_L have orders p^r,p^s, respectively, character restriction onto each cyclic image is surjective, with fibers of size d/p^r or d/p^s. Local principal units at either split p-place form Z_p; the image of the tame units is trivial in the pro-p tower. A local character of inertia order p^j (j>=1) therefore has conductor exponent j+1, and an unramified character has exponent zero. Consequently
    Delta(L/K) =
      (d/p^r)*sum_(j=1)^r (j+1)*phi(p^j)
      +(d/p^s)*sum_(j=1)^s (j+1)*phi(p^j).
This is independent of the number of unramified local characters in the decomposition group once the inertia images are fixed. In particular the conductor-discriminant exponent need not depend only on (a,b), but the normalized comparison below does. The two sums are even in total because inverse pairs have equal exponents.

## 5. Relative primary BSD valuation identity

Take valuations in (1). The period unit u_L and the factor 2^(d-1) are p-units, and the regulator contributes -4(a+b). Substituting (5) gives the cancellation
    v_p(Q_L/Q_K)
       = -4(a+b) + Delta(L/K)/2 + 2 V(a,b)-Delta(L/K)/2
       = 2 V(a,b)-4(a+b)
       = 4*((p+1)*(p^b-1)/(p-1)+(a-b)*p^b-a-b).           (6)
The HEAT-020 primary order formula has exactly this exponent. In particular
    v_p(Q_L/Q_K)
       = log_p #Sha(E/L)[p^infinity]
           - log_p #Sha(E/K)[p^infinity].
The last base term is zero for both fixtures. Since torsion and all finite Tamagawa factors are p-units (torsion is even unchanged), this is precisely the relative p-part of the BSD leading-term prediction in the stated convention. Dividing by the primary Sha order ratio gives an algebraic p-unit at the fixed embedding. This does not identify that unit or prove that it equals 1. It also does not give a p-adic realization of Q_K itself or show that the quotient is rational; the expression v_p(Q_L/Q_K) is justified by the algebraicity of the ratio, not by an assumed p-adic embedding of a real transcendental regulator.

For example, the first full square layer has d=p^2 and r=s=1. The discriminant exponent is 4p(p-1), while V(1,1)=2(p+1). For E34 at p=5 this gives Delta=80, v_p(P_L)=24-40=-16, and v_p(Q_L/Q_K)=-16+40-8=16. For E210 at p=13 it gives Delta=624, v_p(P_L)=56-312=-256, and v_p(Q_L/Q_K)=-256+312-8=48. The negative valuations of the uncorrected algebraic product are consistent with the very large positive discriminant term. Dropping that term or the Gauss factors separately would lead to the wrong comparison. Every cyclic finite subextension has b=0 and relative valuation zero, in agreement with HEAT-020.

If the absolute p-part of BSD over K were independently established in a suitable rational realization, (6) would propagate that valuation identity to every finite L. Conversely the present proof merely compares relative valuations and leaves the absolute base quotient unknown. It supplies no general complex order upper bound and does not prove the conjecture q_p=q_infinity. Even the inherited base ranks were established independently before this argument. No argument here implies full Sha finiteness or the full BSD leading-term formula.

## 6. Exact checks and handoff

The companion JavaScript script executes:
- two direct polynomial-ring checks of the primitive wild Gauss identity at conductors 25 and 169, representing the character and additive roots by powers of a primitive p^2-th root, multiplying integer polynomials and reducing modulo Phi_(p^2);
- 24 finite character enumeration fixtures at p=5,13, with (a,b)=(1,0),(1,1),(2,1),(2,2), and three invertible inertia-basis matrices, checking individual conductor sums, discriminant parity, and (6) against the HEAT-020 order exponent. In particular the same invariant factors can give different discriminant exponents under changes of inertia images.
All executed PASS in the JavaScript tool environment. These are exact checks of the Gauss identity and combinatorial arithmetic, not direct evaluations of the actual Hecke L-values or of the primary groups over high-degree fields. No full repository Node suite, fresh arithmetic height replay, actual higher-field regulator computation or independent formal proof checking was performed.

- HEAT-021 recorded in ORIGINAL-PROOFS.md as candidate application, priority pending. The argument uses known theorems and inherited arithmetic certificates. No new general BSD theorem.
- Next: a rationality/Galois-equivariance audit of the relative normalized product and a precise account of its p-adic unit (beyond the valuation) may refine this relative comparison. The main research bottleneck remains the absolute base rank-sensitive complex comparison; repeating relative tower computations cannot by itself solve the general BSD problem.
