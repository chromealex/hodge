# PROOF-F59 — joint norm descent and the mixed class-group obstruction

## Objective and exact outcome

Continue F58's uniform research program, not the enumeration of exponent pairs. For distinct odd primes q,r and any integer m>=3, consider a signed primitive relation

 b^q+c^r=sigma*a^m, sigma=+1 or -1,

with nonzero pairwise coprime integer bases. Construct a joint norm descent of rank qr over Q that simultaneously induces the two F58 pure/cyclotomic descents for this target leg. Prove its full ideal valuation pattern and identify the additional, mixed class-group condition. Prove also that merely requiring two Selmer classes with equal rational norm to arise as norms of one Selmer class cannot give a contradiction when gcd(m,qr)=1. This is an exact surjectivity theorem, not an assertion that the corresponding linear element exists.

For three distinct odd prime exponents these constructions apply cyclically to all three target legs. No new unrestricted signature is excluded. Cases where the two input exponents are equal or include 4 are outside this joint theorem; F58's separate descent remains applicable.

## 1. Joint finite etale algebra and its norms

Set E_u=Q[u]/(u^r-b), E_v=Q[v]/(v^q-c), and E=E_u tensor_Q E_v. The variables here denote classes of the corresponding indeterminates. As b,c are nonzero and the characteristic is zero, both defining polynomials are separable. The algebras are finite products of number fields, of ranks r,q,qr respectively. Use this formulation even if an input base is a perfect power, so no irreducibility assumption is silently made. If both polynomials are irreducible then E is a field: the compositum of their chosen root fields has degree divisible by both r and q and at most rq, so has degree exactly rq. The algebra of rank rq identifies with this field.

Write N_u=N_(E/E_u), N_v=N_(E/E_v), and use the norm to Q on each algebra. For gamma=u+v, the characteristic-polynomial identities, with q,r odd, give

 N_u(gamma)=u^q+c,
 N_v(gamma)=b+v^r,
 N_(E/Q)(gamma)=b^q+c^r=sigma*a^m.

Indeed the norm of t+w in Q[w]/(w^n-d) for odd n is t^n+d. The same holds over any of the finite etale coefficient algebras. It follows either from multiplication determinants or by multiplying over all roots. Since the absolute norm is nonzero, gamma and both partial norms are invertible in their respective rational algebras.

These partial norms are precisely the two orientations of the norm equation for this target, including the reducible/cyclotomic cases. For instance when c=D0*z0^q is the q-power-free decomposition and D0>1, Q(v)=Q(D0^(1/q)) for a chosen root, and v^r is a scalar times a qth root of the q-power-free part of c^r. Since gcd(q,r)=1, v and v^r generate the same field. The other orientation is analogous.

## 2. Unique joint prime away from q,r

Let O_E be the product of the rings of integers of the field factors; ideals, valuations, norms and class groups for a product are understood componentwise. Every prime ideal dividing gamma lies over a rational prime dividing a, because its norm is sigma*a^m.

Suppose ell|a with ell not in {q,r}. By primitivity b,c are ell-units. The local polynomial orders at ell are etale over Z_ell (their discriminants are ell-units) and hence are already the products of the maximal unramified orders. Their tensor product is etale as well. A residue-field point for gamma=0 satisfies

 u^r=b, u^q=-c, v=-u.

Choose integers R,S with rR+qS=1. The unique possible u in any extension of F_ell is

 u=b^R*(-c)^S.

This is a nonzero element of F_ell. Conversely the compatibility b^q=(-c)^r follows from the original equation modulo ell (r odd), and ensures the displayed u satisfies both equations: its rth power is b^(rR)*(-c)^(rS)=b^(rR+qS)=b, and similarly its qth power is -c. Hence exactly one prime of O_E over ell divides gamma, with residue degree one. Its valuation equals the absolute norm valuation m*v_ell(a).

Thus away from q,r there is an exact mth-power ideal, not merely a necessary mod-m condition. The conclusion covers ell=2, where signs may coincide but the Bezout identity remains valid. It also covers products of fields.

## 3. Exact exceptional valuations over q and r

Suppose q|a and put h=v_q(a). Both b,c are q-units. The same Bezout calculation in residue fields specifies a unique rational residue u_bar of a root u^r=b participating in gamma=0. As r!=q, Hensel lifts u_bar to a unique u0 in Z_q satisfying u0^r=b. All other components of E_u at q are unramified and none of their tensor factors can contain a prime dividing gamma, since the reduction of u would have to be u_bar.

In the distinguished component E_u=Q_q, the remaining polynomial is v^q-c. Put T=u0^q+c. We have

 (u0^q)^r+c^r=b^q+c^r=sigma*a^m.

As T is divisible by q and u0,c are units, the quotient of the sum of rth powers by T is congruent to r*(u0^q)^(r-1) mod q, a unit because r!=q. Thus v_q(T)=m*h>=3. In particular c is congruent to (-u0)^q modulo q^2. By F58's q-adic unit criterion, c has a unique qth root delta in Q_q and the remaining local algebra splits as Q_q x Q_q(zeta_q). In the linear component gamma=u0+delta; the q-adic LTE identity gives

 v_q(u0+delta)=v_q(u0^q+delta^q)-1=m*h-1.

In the cyclotomic component gamma=(u0+delta)+delta*(zeta_q-1). The first summand has normalized valuation (q-1)(mh-1), the second exactly 1. Thus the valuation is 1. Both residue degrees are one. Denote the two distinguished primes of O_E by P_(q,0),P_(q,1). The contribution is precisely the exceptional factor P_(q,1)/P_(q,0) times an mth-power ideal.

If r|a, interchange (q,c,v) and (r,b,u). This gives two distinguished primes P_(r,0),P_(r,1) with valuations mh'-1 and 1, h'=v_r(a). If a characteristic does not divide a there is no exceptional contribution above it. Hence, writing

 I=product_(ell in {q,r}, ell|a) P_(ell,1)/P_(ell,0),

the joint exact ideal identity is

 (gamma)=I * J^m

with J integral. When neither q nor r divides a, I is the unit ideal. For an actual solution the exact necessary class-group condition is [I] in m Cl(E), or [I]=0 in Cl(E)/m Cl(E). This follows by taking ideal classes and does not assume class number one or absence of torsion.

At q|a, the two exceptional primes lie above the same distinguished linear prime of E_u and both have relative residue degree one. Their ideal norms to E_u cancel. To E_v they map with relative residue degree one to the two distinct exceptional primes of the q-degree descent; this follows because the chosen E_u component is Q_q and the two tensor factors are exactly those of E_v at q. The analogous statement holds at r. Thus N_u(I) is precisely the exceptional ideal I_u for the r-degree orientation, while N_v(I) is I_v for the q-degree orientation. These identities are also valid when the algebras are reducible.

## 4. Separate class obstructions and the mixed component

Let C_m(A)=Cl(A)/m Cl(A) for a finite etale Q-algebra A. Norm and extension of ideals induce maps on these quotients. Denote extension maps E_u->E and E_v->E by i_u,i_v. The standard tower identities yield

 N_u i_u=q,  N_v i_v=r,
 N_u i_v=0,  N_v i_u=0

on these class quotients. The cross identities come from the tensor product: N_u(i_v J) is the extension to E_u of the rational norm ideal N_(E_v/Q)J, which is principal. These identities can be checked locally from ideal norms or from the base-change identity for norm line bundles; they are valid componentwise for finite products.

Assume gcd(m,qr)=1. Choose A0=q^(-1) mod m and B0=r^(-1) mod m. The two projections give a split surjection

 C_m(E) -> C_m(E_u) direct_sum C_m(E_v).

Its section is (x,y) -> A0*i_u(x)+B0*i_v(y). Thus there is a direct summand H_m consisting of classes with both partial ideal norms zero. The exceptional class has the exact decomposition

 [I] = A0*i_u([I_u])+B0*i_v([I_v])+Delta,

 Delta=[I]-A0*i_u(N_u[I])-B0*i_v(N_v[I]) in H_m.

The joint class obstruction vanishes if and only if both separate class obstructions vanish and Delta=0. This identifies precisely where genuinely additional class-group information could lie. We do not assert that Delta is nonzero for any hypothetical solution, nor that it always is nonzero; the latter cannot hold in the nonexceptional placement I=1. No field-by-field computation of Delta was performed here. When gcd(m,qr)!=1 the exact ideal identity remains valid but the splitting argument does not apply.

## 5. A limitation theorem: equal Selmer norms always have a simultaneous lift

Use the multiplicative Selmer group S_m(A) defined in F58, componentwise for finite etale algebras. Extension preserves it: if valuations are divisible by m, multiplying by ramification indices preserves divisibility. Norm preserves it because valuations of a norm are sums weighted by residue degrees. The same norm-extension and tensor-product identities hold now in multiplicative notation for power classes; in particular the cross partial norm of an extended class is its rational norm, extended as a scalar.

Again assume gcd(m,qr)=1 and let A0,B0 be as above. Define the fiber product of the two groups over S_m(Q), using their rational norm maps. Every pair (x,y) in this fiber product has common rational norm class n. In S_m(E) form

 z=i_u(x)^A0 * i_v(y)^B0 * n^(-A0*B0),

where the last rational class is embedded diagonally. Its norm to E_u is

 N_u(z)=x^(q*A0) * n^(B0-q*A0*B0)=x,

and its norm to E_v is y by the same calculation with r*B0. Exponents are interpreted modulo m. This is a homomorphic section of the joint norm map. Conversely any z has partial norms with equal rational norm by transitivity. Consequently

 S_m(E) -> S_m(E_u) times_(S_m(Q)) S_m(E_v)

is split surjective. No assumption on any class group or unit rank is used. If m is odd, S_m(Q) is trivial: a rational number with all prime valuations divisible by m is a rational mth power, since its sign is also an mth power. For even m the group consists of the two sign classes.

The statement also extends to the affine valuation cosets of F58 whenever the joint exceptional ideal class obstruction vanishes. Indeed choose beta with (beta)=I*J0^m for a fractional ideal J0, which exists exactly when [I] is in m Cl(E). Divide a proposed pair of compatible classes by N_u(beta),N_v(beta). Their valuations now vanish mod m by section 3 and the ratios have equal rational norm by transitivity. The section just constructed lifts them. Multiplying back by beta gives an element of the joint affine class coset. Thus equality of rational norms alone cannot give a further contradiction once the joint ideal class condition is satisfied.

This is NOT a lift of actual primitive integer solutions. It constructs a power class in the common algebra, not an element of the required form gamma=u+v with the prescribed b,c and perfect-power constraints. It need not give the correct exact norm as an integer, only the specified norm classes modulo mth powers. Nor does it prove compatibility across the three different target algebras. In particular it would be incorrect to claim that all simultaneous arithmetic restrictions have now been shown tautological.

## 6. Apply cyclically to all three legs

For distinct odd prime exponents p,q,r write the signed primitive equation a^p+b^q+c^r=0. Apply sections 1–5 with target a and inputs b,c, then cyclically with target b and target c. In all three cases the target exponent is coprime to the two input exponents.

There is an exact common ambient finite etale algebra

 F=Q[U,V,W]/(U^(qr)-a, V^(pr)-b, W^(pq)-c),

of rank (pqr)^2 over Q. The three target algebras embed into it: for the target a use u=V^p,v=W^p; for b use U^q,W^q; for c use U^r,V^r. Independence of the corresponding restricted monomial basis proves these are embeddings even when the algebras are products. The three distinguished elements are respectively

 V^p+W^p, U^q+W^q, U^r+V^r.

Each has absolute norm in its own target algebra equal to the negative of that target term. Its principal ideal is supported only at primes over the corresponding original base, and the same remains true after extension to F. By primitivity these supports are pairwise disjoint. This provides a single ambient setting for investigating the three exact ideal/power-class constraints. Disjoint support is not a contradiction: it records a necessary property inherited from primitivity.

In F the defining relations also give U^(pqr)+V^(pqr)+W^(pqr)=0. This is simply the original equation written in radicals, not an application of FLT over Q: U,V,W need not be rational. In particular neither the common embedding nor this identity is a proof of Beal.

## 7. What the next uniform stage must do

We have reduced the compatibility question to two different problems.

(A) For each target with an exceptional characteristic prime, investigate the mixed ideal-class summand H_m. The quantity Delta is an explicit necessary obstruction missed by the two separate norm projections. It cannot provide a general obstruction in the nonexceptional case, where I is trivial.

(B) Impose the simultaneous *element-level* conditions on the three distinguished elements in F, rather than only their power classes and norm classes. In particular the split-surjectivity theorem rules out a proof based solely on matching the two Selmer norms for a given target with coprime degrees. One needs additional global restrictions on actual linear representatives, or a uniform height/radical inequality as in F58. No candidate uniform height inequality was proved here.

We have not obtained a bound on exponents, coefficients or the size of the joint fields. The rank qr of a target algebra and rank (pqr)^2 of the common algebra themselves grow with the exponents. Consequently the result is a uniform theorem about the structure of possible solutions, not a finite reduction of the entire Beal conjecture.

## 8. Verification and limitations

Executed verifyF59.mjs in the JS tool runtime:
 - 30 exact absolute norm determinants, including reducible cases, signed inputs and zero-input polynomial-identity fixtures (the zero-input fixtures are not etale descent examples);
 - 180 exact partial norm determinants;
 - 60 finite-field root enumerations, covering 1945 compatible nonzero residue pairs;
 - 60 exceptional q/r-adic valuation fixtures using exact integer lifts;
 - 197006 exact modular exponent compatibility checks for the section formula, including even m and composite m coprime to qr.

All passed. The norm determinants use BigInt Bareiss elimination with exact divisions; the finite-field tests exhaust the stated finite residue sets. The local fixtures test the valuation identities, not the existence of genuine primitive perfect-power solutions. The abstract class-group and Selmer statements above are algebraic proofs, not extrapolations from those fixtures. No independent class-group or regulator computation in composita, no separate Node/CAS run, no new Beal signature, no full verification of F13–F57, no Mac BNF action. The prior conditional branch counts are unchanged.

Reproduce: node beal-search/verifyF59.mjs

Mathematical dependencies: F58 for the q-adic unit criterion, multiplicative Selmer exact sequence and affine coset definition; standard ideal norms, extensions of ideals, unramified finite etale algebras over Z_ell and Hensel lifting. The joint valuation calculation, mixed-class decomposition and explicit section are derived here. No claim of priority in the mathematical literature or external peer review.
