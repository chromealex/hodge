# PROOF-AR75 — Universal Dickson quotients and the mixed Kummer obstruction to their descent

## Scope and status

Retain AR74's distinct odd primes p,r,q, coprime nonpower cores prime to q, pure radicals X,Y, K=Q(X,Y), L=K(P,Q) with P=zeta_p, Q=zeta_r, and the fields M=L^<i_p i_r>, F=L^<i_p,i_r>. Here i_p and i_r invert the corresponding roots of unity and fix K. Let nu be a representative of a compatible AR73 virtual-unit class and assume q<pr, so AR74 proves mu=R(nu) is not a qth power in L. No actual compatible nu has yet been obtained; statements about such nu are conditional on its existence. The original hyperelliptic rectangle curve C_nu has genus q-1 over F, degree [F:Q]=pr(p-1)(r-1)/4. We give two universal Dickson quotient curves of genus (q-1)/2, whose coefficients belong to a real cyclotomic subfield independent of nu and the cores. Their quotient maps and the corresponding Jacobian decomposition are defined after an explicitly necessary degree-q extension of F for this construction. We also obtain an exact degree restriction on the images of AR74 points. This is a geometric and arithmetic reduction, not a rank computation or a full family exclusion.

## 1. A universal normalization constant

Use U=P/Q+Q/P, V=PQ+(PQ)^(-1), delta=V-U and w=aY/(cX), as in AR74. Write R=(1-Uw+w²)/(1-Vw+w²). Let
 h=(P/Q-Q/P)/(PQ-(PQ)^(-1)).
Both numerator and denominator are nonzero: P/Q and PQ have odd order pr. The constant h is real, lies in M, and either single inversion sends it to h^(-1). Furthermore h²=(U²-4)/(V²-4). Neither h nor h² is zero. If h²=1 then U²=V²; since U!=V this gives U+V=0. But U+V=(P+P^-1)(Q+Q^-1)!=0 for odd prime orders. Hence h!=±1. Put
 d=U²-4,
 b=-2*(UV-4)*h/d.
Then b is invariant under both single inversions, because d is sent to d/h² while h is inverted. Also b!=±2: the discriminant of the degree-two polynomial (U-2-(V-2)R)(U+2-(V+2)R) in R has distinct roots, as established in AR74, and substituting R=h*t gives d*(t²+b*t+1). The constants d and h depend only on P,Q.

## 2. Necessity of a degree-q extension for the natural reflection

The translations sigma:X->PX and tau:Y->QY, fixing cyclotomic constants, have orders p,r. For mu=R(nu) the normalized averages of both translations kill its class; multiplicatively each corresponding norm is exactly 1 by the rectangle cancellation. Suppose h/mu were a qth power in L. Its norm to the cyclotomic field Q(P,Q), over the group of pr translations, would show h^(pr) is a qth power there. Since gcd(pr,q)=1, h is a qth power in the cyclotomic field by Bezout. This would make mu a qth power in L, contradicting AR74. Therefore h/mu is not a qth power in L or M.

Let theta be the unique real qth root of h/mu at the chosen real embedding of M. The polynomial T^q-h/mu is irreducible over M (indeed over L). Elementary proof: a proper monic irreducible factor of degree k with 1<=k<q would have constant term equal, up to sign, to a product of k roots. Raising that term to q gives, up to sign, (h/mu)^k. Since q is odd and gcd(k,q)=1, Bezout forces h/mu to be a qth power. Thus M'=M(theta) has degree q over M.

Let i be the nontrivial automorphism of M/F. It sends h/mu to its reciprocal. Extend i to M' by theta->theta^-1; the defining equation and irreducibility give an automorphism of order two. Write F' for its fixed field. Then [F':F]=q, M'=MF', and F' is real at the chosen embedding. This is the degree-q field needed to define the natural quotient maps.

In the coordinate u of AR74 the two groups of q geometric branch points of the discriminant cover lie over u^q=A=(U-2)/((V-2)*mu) and u^q=B=(U+2)/((V+2)*mu). A reflection of the form u->k/u must either exchange these two groups (k^q=AB=(h/mu)^2) or fix both (k^q=A²=B²). The second case is impossible: A!=B and A+B=0 would imply UV=4, whereas |U|,|V|<2 at the chosen real embedding. In the first case a root k in M would imply h/mu is a qth power since q is odd; more explicitly k^q=(h/mu)^2 and Bezout for 2,q yields theta in M. The same obstruction applies over L. Conversely in M' take k=theta². Thus the natural reflection is absent over M and requires an extension of degree divisible by q over M; the degree-q extension constructed above suffices. We do NOT assert that every other conceivable endomorphism or every other isogeny decomposition is impossible over F.

## 3. Two universal quotient curves and actual descent to F'

Over M the rectangle curve has the birational discriminant model
 Y0²=(U-2-(V-2)R)*(U+2-(V+2)R), R=mu*u^q,
 Y0=2*(R-1)*w+U-R*V.
Indeed the quadratic equation for w is (R-1)w²+(U-R*V)w+(R-1)=0. Over M', set v=u/theta so R=h*v^q. Then
 Y0²=d*(v^(2q)+b*v^q+1).
There are non-hyperelliptic involutions s_+:(v,Y0)->(v^-1,Y0/v^q) and s_-:(v,Y0)->(v^-1,-Y0/v^q), differing by the hyperelliptic involution. Let D_0(x)=2, D_1(x)=x and D_n=xD_(n-1)-D_(n-2) be Dickson polynomials with parameter 1. The recurrence implies D_n(v+v^-1)=v^n+v^-n.

Set x=v+v^-1 and define
 Z_+=Y0*(v+1)/(v^((q+1)/2)*(1-h)),
 Z_-=Y0*(v-1)/(v^((q+1)/2)*(1+h)),
 d_+=d/(1-h)^2, d_-=d/(1+h)^2.
Direct algebra gives
 C_+: Z_+²=d_+*(x+2)*(D_q(x)+b),
 C_-: Z_-²=d_-*(x-2)*(D_q(x)+b).
These are the two quotient maps over M': x and Z_+ are invariant under s_+, and x and Z_- under s_-. In either case v satisfies T²-xT+1=0 and Y0 is recovered rationally from v and the relevant Z at generic points, so the maps have degree exactly two. Each polynomial is squarefree: the q roots of D_q(x)+b correspond to inversion-pairs among the 2q distinct nonzero roots of v^(2q)+b*v^q+1; none is v=±1 since b!=±2. The inversion map has no other ramification points. Hence there are q distinct roots in x, none at x=±2. Both polynomials have degree q+1, giving genus (q-1)/2.

All three constants b,d_+,d_- are invariant under i_p,i_r and belong to
 F_cyc=Q(P+P^-1,Q+Q^-1), [F_cyc:Q]=(p-1)(r-1)/4.
This is the universal coefficient field, independent of both cores and nu. The quotient maps themselves descend to F' (not just to M'). Indeed under the semilinear automorphism i of M'/F', w is fixed, R goes to R^-1, U,V are exchanged, and the discriminant coordinate satisfies i(Y0)=-Y0/R. With theta inverted, i(v)=v^-1 and i(Y0)=-Y0/(h*v^q). Thus i(x)=x. The unnormalized numerator of Z_+ is sent to minus itself divided by h and that of Z_- to itself divided by h; the factors 1-h and 1+h transform by the same respective rules. Consequently x,Z_+,Z_- are invariant, and the displayed rational maps are defined over F'. This verifies descent, not merely the existence of geometric isomorphisms. For p=3,r=5,q=11, F_cyc=Q(sqrt(5)), F has degree30, and F' degree330; the quotient curves of genus5 have equations over F_cyc.

## 4. Jacobian decomposition and geometric isogeny

Write g=(q-1)/2. Over F' the two quotient maps of degree two induce pullbacks of holomorphic differentials with disjoint eigenspaces for the non-hyperelliptic involution s_+. These assertions may also be checked over M': s_+ exchanges v^(j-1)dv/Y0 with -v^(q-j-1)dv/Y0, 1<=j<=q-1, so each eigenspace has dimension g. The hyperelliptic involution acts by -1 on all differentials, hence the two quotients correspond to opposite eigenspaces. It follows that the homomorphism
 Jac(C_+) x Jac(C_-) -> Jac(C_nu)
given by sum of pullbacks is an isogeny over F': it has full-rank tangent map in characteristic zero and both sides have dimension q-1. Equivalently one can use the pushforward maps and their duality with pullback. This is classical quotient-Jacobian theory, with descent of the maps established in section3.

Over M'(mu_q) the rotation rho:(v,Y0)->(zeta_q*v,Y0) is defined. It satisfies s_+ rho s_+=rho^-1. The endomorphism rho-rho^-1 on the full Jacobian is invertible up to isogeny: its eigenvalues on the holomorphic differential basis are zeta_q^j-zeta_q^(-j), nonzero for every j=1,...,q-1 because q is odd prime. It exchanges the two reflection eigenspaces by anticommutation with s_+. Thus the two quotient Jacobians are isogenous over M'(mu_q), and over that extension Jac(C_nu) is isogenous to Jac(C_+)². No claim that these isogenies or all the rotation endomorphisms descend to F, F' or F_cyc. In particular no rank estimate for any of the varying arithmetic fields follows automatically.

## 5. A necessary degree-q point condition on the universal curves

For an AR74 point with a genuine finite positive rational scale ratio, u is a nonzero element of M and w is in F. The preceding quotient maps give points on both C_+,C_- over F' with common x=v+v^-1. This x is NOT in F. Indeed if it were, v would have degree at most two over M by T²-xT+1, whereas v=u/theta generates M'/M of prime degree q>2. Thus [F(x):F]=q and F(x)=F'. Moreover
 D_q(x)=R/h+h/R in F.
Therefore x has explicit minimal polynomial D_q(T)-(R/h+h/R) over F (monic degree q with root x, and degree already q). Here R is the explicit cross ratio of AR74 and its ratio w is still subject to the rational scale filter. This is a restriction on the degree-q points needed, not a claim that the universal curves lack such points. It identifies exactly why simply computing their F_cyc-rational points would not solve the original problem.

One possible next step is to use these fixed quotient curves and the equation D_q(x)=R/h+h/R to study degree-q points with the prescribed field and norm constraints, or exploit the known structure for arithmetic over F. No rank computation, exclusion of such points, or uniform obstruction has been achieved. In particular genus reduction trades a factor two in genus for a factor q in field degree, not a guaranteed computational acceleration.

## 6. Verification and provenance

Related Dickson quotient and Jacobian decompositions are known, e.g. Counting points on hyperelliptic curves of type y²=x^(2g+1)+a*x^(g+1)+b*x, Finite Fields and Their Applications (2020), DOI 10.1016/j.ffa.2020.101757, and J. Ellenberg, Endomorphism algebras of Jacobians, section 3 (dihedral real multiplication). Retrieved literature excerpts checked; no originality claim for Dickson identities, quotient-Jacobian decompositions, dihedral isogenies or Kummer irreducibility. Specific mixed-class obstruction to the natural reflection, explicit descent over degree-q F', universal coefficient field and exact degree-q image condition are recorded PRIORITY UNRESOLVED; no comprehensive novelty audit.

verifyAR75.mjs checks finite-field identities in eight synthetic signatures, including quotient formulas, reflection and rotation identities, descent coefficients and differential eigenvalue identities. It does NOT compute characteristic-zero field degrees, compatible virtual units, rational points, Jacobians, ranks, or actual isogenies; those algebraic implications are proved symbolically above. No standalone Node run claimed, no GP/BNF computation, no actual AR69 certificate, no new complete family exclusion and no general Beal proof.
