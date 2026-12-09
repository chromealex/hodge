# PROOF-AR76 — String-motivic direction: hypergeometric periods and exact equivariant twist detection

## 1. Scope and actual result

Retain AR74–75 and their hypotheses. In particular P=zeta_p, Q=zeta_r, K=Q(X,Y), L=K(P,Q), M and F are the two fixed fields of AR74, nu is an element representing a possible compatible virtual-unit class, mu=R(nu), and h,d,b are the normalization constants of AR75. Set kappa=mu/h. The discriminant model of the rectangle curve over M is
 C_kappa: Y²=d*(kappa²*u^(2q)+b*kappa*u^q+1).
Here q is an odd prime distinct from p,r. Over a field containing theta with theta^q=1/kappa, u=theta*v identifies it with C_1: Y²=d*(v^(2q)+b*v^q+1). For a compatible class and q<pr, AR75 proves kappa is not a qth power in L. No actual compatible representative has yet been obtained.

This stage uses the mathematical apparatus associated with string-theory research, specifically periods and their hypergeometric arithmetic analogues, without assuming any physical conjecture. It gives (i) an explicit Picard-Fuchs equation and rank-two period decomposition, (ii) exact character-sector Frobenius traces at split primes, with a universal nonvanishing proof, and (iii) separation of distinct mixed classes by finitely many labelled trace tests for fixed cores. It also proves a limitation: complex periods and ordinary good-prime traces modulo q cannot by themselves distinguish these twists. No arithmetic rational-point exclusion is deduced.

## 2. Picard-Fuchs equation, direct exact differential proof

Fix q and d!=0 and vary b in the complex affine line excluding +/-2. The smooth projective curve C_1 has genus q-1 because its degree-2q polynomial has 2q distinct roots. Its holomorphic differentials are omega_j=v^(j-1) dv/Y for 1<=j<q. With rho(v,Y)=(zeta_q*v,Y), their eigenvalues under pullback are zeta_q^j. Complex conjugation exchanges the characters in Hodge cohomology. Thus H^1(C_1,C) has q-1 nontrivial character sectors of dimension two (one H^(1,0) and one H^(0,1) dimension in each); the invariant sector is zero.

Set alpha=j/q and t=v^q. On the curve the period differential becomes 1/(q*sqrt(d))*t^(alpha-1) dt/sqrt(D), with D=t²+b*t+1, using t^alpha=v^j and sqrt(D)=Y/sqrt(d). Locally constant cycles give periods Pi_j(b). Let f=t^(alpha-1)/sqrt(D) and
 P=(1-alpha)+(1/2-alpha)*b*t-alpha*t².
Direct differentiation gives the exact identity
 [(b²-4)*partial_b²+2*b*partial_b+alpha*(1-alpha)] f
 = partial_t[t^alpha*P/D^(3/2)].
To verify, after dividing by f and multiplying by D², the left polynomial is
 (3/4)*(b²-4)*t²-b*t*D+alpha*(1-alpha)*D²,
 and the right polynomial is
 (alpha*P+t*P')*D-(3/2)*t*P*(2t+b).
Their coefficients agree identically. The primitive on the right is single-valued as a meromorphic function on the original curve, by t^alpha=v^j and the indicated choice of sqrt(D). Integrate around locally transported closed cycles avoiding its poles (possible locally in b). Gauss-Manin differentiation and exactness give
 (b²-4)*Pi_j''+2*b*Pi_j'+alpha*(1-alpha)*Pi_j=0.
Put z=(2-b)/4. Then the equation is
 z(1-z)*Pi_zz+(1-2z)*Pi_z-alpha*(1-alpha)*Pi=0,
 the Gauss hypergeometric equation with parameters (alpha,1-alpha;1).

The regular singular points are z=0,1,infinity, with local exponent pairs (0,0),(0,0),(alpha,1-alpha). Monodromy is irreducible in dimension two: if a common invariant line existed, both local monodromies at 0 and 1 would act on it with eigenvalue 1, hence so would their inverse product at infinity, which has neither eigenvalue 1. Since some period of a nonzero holomorphic differential is nonzero, its analytically continued periods span this rank-two solution space. The sector j and sector q-j have the same differential equation, though they need not be identified as labelled arithmetic sectors. At q=11 there are ten rank-two sectors and five distinct parameter pairs up to this symmetry.

For nonzero kappa constant in b, u=theta*v gives the same differential equations, with the differential u^(j-1)du/Y differing by the constant theta^j. Thus the geometric period local system after this coordinate change cannot detect the Kummer class of kappa. Periods of the original chosen differentials do carry the coordinate normalization factor; we do NOT claim all numerical periods are identical without that normalization. In particular no obstruction from the universal complex equation alone can separate mixed classes.

## 3. Exact finite-field sectors and uniform nonvanishing

Let ell be an odd rational prime with ell=1 mod q, and work over F_ell with nonzero d,kappa and b²!=4. These conditions give smooth reduction of the displayed even-degree curve. Fix a primitive qth root zeta in F_ell, and choose a primitive complex (or characteristic-zero coefficient-field) qth root xi to label its powers. The character chi:F_ell*-><xi> is defined by t^((ell-1)/q)=zeta^k iff chi(t)=xi^k. Let phi be the quadratic character with phi(0)=0. Define
 S_j=sum_(t in F_ell*) chi(t)^j * phi(d*(t²+b*t+1)), 0<=j<q.
These are explicit cyclotomic integer sums, finite-field analogues of period data. Substitution t->1/t shows S_j=S_(q-j). Completing the square and counting y²=x²-a for a!=0 gives sum over F_ell of phi(t²+b*t+1)=-1: the latter conic has ell-1 affine points because (x-y)(x+y)=a. Hence S_0=-2*phi(d), subtracting the t=0 term as well. If lambda=(1-xi) in Z[xi], its residue field is F_q and chi(t)=1 mod lambda. Thus for EVERY j,
 S_j = -2*phi(d) mod lambda != 0,
 since q odd. In particular no S_j vanishes in characteristic zero. This argument does not require an estimate or numerical search.

Let Fr be the ell-power Frobenius morphism on C_kappa and rho the rotation u->zeta*u. They commute. Count fixed points of rho^m Fr on the smooth projective curve. At u nonzero the equation is u^(ell-1)=zeta^(-m), which forces t=kappa*u^q to lie in F_ell*, and its character to be chi(t)=chi(kappa)*xi^(-m). Each such t has exactly q possible u in the algebraic closure, all fixed in the stated sense; the Y coordinate must lie in F_ell. The points over u=0 and infinity each contribute 1+phi(d), since the leading coefficient is d*kappa², and rho acts trivially on these fibers. The exact fixed point count is therefore
 Fix(rho^m Fr) = ell+1+sum_(j=1)^(q-1) xi^(mj)*chi(kappa)^(-j)*S_j.
Here the trivial-character sum S_0 cancels the 2*phi(d) correction from the two fibers. Frobenius has zero differential so these fixed points are simple. By the Grothendieck-Lefschetz trace formula for the morphism rho^m Fr, and Fourier orthogonality in m, the Frobenius pullback trace on the xi^j eigenspace of rho^* in H^1_et is exactly
 T_j(kappa)=-chi(kappa)^(-j)*S_j, 1<=j<q.
This uses Frobenius as the point-power morphism and its pullback, avoiding a sign convention about arithmetic vs geometric Galois Frobenius. The character labels are fixed by the same zeta throughout. Rank two for each sector also follows from smooth proper base change and the characteristic-zero decomposition of section2, or comparison after a good lift of the roots of unity and coefficients. No invariant sector contribution occurs. The formula is an exact trace statement, not an assertion that the whole arithmetic motive is determined by one trace.

Nonvanishing of S_j proves that for any fixed j!=0 the ratio T_j(kappa)/T_j(1) determines chi(kappa) uniquely, since q is prime. All q possible residue twists have different labelled trace profiles. The ordinary trace at m=0 need not separate them: for example inverse characters have the same ordinary count by S_j=S_(q-j), and other accidental coincidences can occur. Moreover ordinary counts modulo q are identical for ALL twists:
 #C_kappa(F_ell) = ell+1+2*phi(d)+q*s_k,
 where chi(kappa)=xi^k and s_k=sum_(chi(t)=xi^k) phi(d*D(t)).
Thus #C_kappa(F_ell) = 2+2*phi(d) mod q. Each labelled trace is also congruent to 2*phi(d) mod lambda. These are exact limitations of ordinary mod-q point-count filters, not a proof of equality of all residual Galois representations.

## 4. Global mixed classes are exactly what the labelled trace comparison detects

For fixed cores and the same P,Q, consider two possible representatives nu_1,nu_2 in K* which are virtual units. Put kappa_i=R(nu_i)/h. Their ratio equals R(nu_1/nu_2). On V(K) the mixed projector is P_m; AR74 proves that the signed rectangle operator on the included classes in L*/L*^q kills the marginal summands and is injective on the mixed summand. It also proves inclusion into L is injective (L unramified at q and has no mu_q, so any qth root is unique and descends). Therefore
 kappa_1/kappa_2 in L*^q iff P_m[nu_1]=P_m[nu_2].
Extend to E=L(mu_q), which is Galois over Q, and whose degree over L divides q-1. Norm proves inclusion L*/L*^q -> E*/E*^q is injective, so the equivalence holds also in E. This statement remains true even if q divides the degree of L/K.

If the mixed classes coincide, their residue characters agree at every good prime of E at which both coefficients are units, because the ratio is a global qth power. Their labelled traces from section3 then agree. If the mixed classes differ, the Kummer extension E((kappa_1/kappa_2)^(1/q))/E is cyclic of degree q. By Chebotarev, the E-primes with nonidentity Frobenius have density (q-1)/q. Removing finitely many bad primes and primes of residue degree >1 over Q leaves the same prime-ideal density, since there are O([E:Q]*sqrt(T)) higher-degree primes of norm <=T. Such a degree-one prime lies over a rational ell splitting completely in E, since E/Q is Galois. At it, the residue character of the ratio is nontrivial, hence the labelled traces differ in every nonzero sector by section3. The rational detecting primes have positive lower density at least (q-1)/(q*[E:Q]), by dividing the prime-ideal count by [E:Q]. The conclusion is about labelled traces at a specified prime above ell; arbitrary forgetting of the labels can lose this information.

More generally, for a finite-dimensional subspace W of mixed virtual-unit classes for fixed cores, map W injectively into E*/E*^q by the rectangle. Kummer duality and Chebotarev permit selecting at most dim W degree-one primes of E with residue character functionals jointly injective on W. Choose a nonzero class in the current kernel and a detecting prime for it, then repeat; each choice lowers the kernel dimension. Avoid any finite set of bad primes, including poles and nonunit places of representatives of a basis. For candidate nu, the universal h is fixed, so comparing the labelled trace to a reference candidate recovers the same residue functional on differences of mixed classes. Thus in principle finitely many exact equivariant trace data distinguish every candidate mixed class in a fixed affine compatible set. No actual such primes or compatible representatives are supplied here; this is a separation theorem, not an exclusion theorem. It does not impose a new constraint on an arbitrary twist merely by knowing its labelled traces, and no global modular compatibility with the actual factor has been proved.

## 5. Exact computation and limits

verifyAR76.mjs checks the cleared polynomial Picard-Fuchs identity for 1200 parameter fixtures, and exact finite-field character buckets, direct point counts for every q-power twist, nonvanishing and separation in the cyclotomic integer coefficient representation, and injectivity of the shifted trace profiles. It uses no numerical complex period evaluation. For the cyclotomic signature p=3,r=5,q=11 at ell=331 the fixture b=265,d=126 gives ordinary counts indexed by character exponent k=0,...,10:
 [290,257,422,334,378,290,290,378,334,422,257].
Only five distinct ordinary counts occur, but all eleven cyclically shifted equivariant profiles are distinct. All counts agree modulo11 (residue4). These are counts of universal finite-field twist models, not reductions of certified compatible Beal candidates. The prime was selected solely to split the cyclotomic roots, not certified to split a particular radical number field.

Literature: NIST DLMF section 15.10, https://dlmf.nist.gov/15.10 (standard hypergeometric equation and exponents); Hypergeometric motives from Euler integral representations, JLMS DOI 10.1112/jlms.70424 (https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.70424, retrieved excerpt), for the general arithmetic framework; Grothendieck-Lefschetz trace formula for endomorphisms, e.g. de Jong, Etale Cohomology, theorem 6.17 (retrieved excerpt), https://www.math.columbia.edu/~dejong/wordpress/wp-content/uploads/2015/04/EtaleCohomology.pdf; Chebotarev and Kummer duality as AR73. Classical period equations, character sums, equivariant trace theory and Kummer theory are not claimed original. The specific mixed-class application and uniform nonvanishing detector are PRIORITY UNRESOLVED; no comprehensive prior-art audit or independent review. This is a mathematical connection inspired by string theory, not a physical derivation of an arithmetic theorem, nor a construction of Calabi-Yau mirror symmetry. No global class groups, ranks, actual compatible nu, rational points, or AR69 Hecke certificate computed. No general Beal proof.
