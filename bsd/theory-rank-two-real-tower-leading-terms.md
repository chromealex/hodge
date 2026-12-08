# BSD — ordinary Heegner orbit saturation and the relative real leading term

Continuation of theory-rank-two-exact-anticyclotomic-tower.md at a9564e32. We pass from the p-adically regularized system to ordinary algebraic Heegner points, determine their integral orbit index at 5, and give an exact relative real leading-term identity. The result uses the previous exact tower theorem for E_34/F and thus the stated theorems of the recent preprint with their H1 hypothesis; it does not prove H1 or the general BSD conjecture. The identity deliberately retains the base real leading term.

## 1. Inputs and notation

E:y^2=x^3-1156*x, F=Q(sqrt(-111)), p=5, h(F)=8, good split primes 2,17,5, a_p=-2. F_n/F is the degree m=5^n anticyclotomic layer with group G_n and generator sigma. Write C_s for the ring class field of conductor 5^s (C_0 the Hilbert class field). Let P_s be the ordinary Heegner point in E(C_s) from the modular parametrization phi used in a9564e32. Write c_E for its Manin constant (a 5-unit in that construction). The earlier exact results are:
- rank E(F_n)=ord L(E/F_n,s) at 1 = 5^n+2;
- E(F_n) tensor Z_5 is Z_5[G_n] plus two trivial Z_5 summands, with gluing index 5^n;
- the regularized norm-compatible system z_n=(sigma-1)y_n has norm-compatible integral Mordell-Weil quotients y_n and primitive derived trace D=y_0. The existence and membership of the quotient were proved under the verified base conditions at 2a2bad7c; the primitivity is the deduction from the preprint at a9564e32.

Source verification in the current turn: M. Calonge Fabregat, arXiv:2611.09192v1, https://arxiv.org/html/2611.09192v1, section 5.6 (actual regularization formula and bottom vanishing), Theorems 5.9, 7.4, 7.6, Lemma 7.3. We use its stated identities, not an independent full proof audit. For complex input use Cai–Shu–Tian, Explicit Gross–Zagier and Waldspurger formulae, Algebra Number Theory 8 (2014), 2523–2576, DOI 10.2140/ant.2014.8.2523, Theorem 1.1 at https://msp.org/ant/2014/8-10/ant-v8-n10-p05-p.pdf (PDF index 4 visually inspected). Also checked Darmon, Rational points on modular elliptic curves, Theorem 3.20, PDF index 49 at https://www.math.mcgill.ca/darmon/pub/Articles/Research/36.NSF-CBMS/chapter.pdf. For the standard ring class degree formula use h(O_f)=h(O_F)*f*prod_{ell|f}(1-(D_F/ell)/ell)/[O_F^*:O_f^*], as in Cox's class-number theorem (formula checked in the ring class number article at https://pphmjopenaccess.com/jpjana/article/download/4711/2148/13931#page=3). For conductor-discriminant use Hasse's theorem, e.g. Conrad, History of class field theory, Theorem 5.8, https://kconrad.math.uconn.edu/blurbs/gradnumthy/cfthistory.pdf#page=13 (search excerpt). No priority claim.

We use the real height pairing over F in exactly the convention of the explicit Gross-Zagier theorem (relative to F). At higher layers for comparisons keep this same pairing on algebraic points, rather than multiply it by the layer degree. When defining a field-relative regulator at F_n explicitly multiply the pairing by [F_n:F]=m. This avoids mixing absolute and relative height normalizations. In particular the ratio below is in this specified height and period convention; no numerical base regulator or absolute analytic Sha is asserted.

## 2. Saturation of the orbit of a raw Heegner point

Since 5 splits and F has only two units, the ring class degree for s>=1 is 8*4*5^(s-1)=32*5^(s-1). The anticyclotomic 5-primary tower is the pro-5 part of these ring class fields, so F_n is the unique degree 5^n subextension of C_(n+1), and C_s intersect F_n=F_(min(n,s-1)) for s>=1. In particular [C_(n+1):F_n]=32 for every n>=0. Define the actual ordinary point
    H_n=Tr_(C_(n+1)/F_n) P_(n+1) in E(F_n)
and use the same notation for its image in the free Mordell-Weil lattice. Do not confuse H_n with a field. Let L_n^Z=E(F_n)/torsion, A_n^Z=(L_n^Z)^(G_n), B_n^Z=ker(N_n:L_n^Z->L_n^Z). Their 5-adic completions are the lattices used in a9564e32. In fact A_n^Z is the image of E(F)/torsion: the torsion subgroup of E(F_n) has order prime to 5 by the established p-group argument, so its H^1 for G_n vanishes by averaging, and the invariant exact sequence gives the assertion.

Let alpha be the 5-adic unit root of X^2-a_p X+5. In L_n=L_n^Z tensor Z_5 the source regularization reads for n>=1
    z_n=alpha^(-n-1) H_n - alpha^(-n-2) res(H_(n-1)).
To verify the lower trace term, C_n intersect F_n=F_(n-1); the restriction of Gal(C_(n+1)/F_n) to C_n maps bijectively to Gal(C_n/F_(n-1)) since both have order 32. Hence the lower sum is exactly res(H_(n-1)), not a degree-5 multiple. At n=0 the trace of P_0 to F is torsion by ordinary Gross-Zagier and the already established central vanishing of the first derivative over F. The trace of its restriction from C_1 to F is four times that trace, also torsion. Norm compatibility of the regularized system and z_0=0 therefore give H_0=0 in the free lattice (the regularization at conductor 5 is alpha^-1 P_1-alpha^-2 P_0). Thus recursively
    H_n=alpha^(n+1) z_n + alpha^-1 res(H_(n-1)).
In particular H_n has trace zero, by induction using N_n z_n=0. Its rational free-lattice trace is zero because the free lattice injects into its completion.

For clarity, y_n itself generates a saturated regular summand of L_n. Its norm is the primitive D in A; since A is saturated in L_n, D is nonzero modulo 5 L_n. The norm in F_5[G_n]=F_5[T]/T^m is T^(m-1). Therefore the translates of y_n give an injective map of the regular module modulo 5 (a nonzero annihilating ideal would contain T^(m-1)). Over Z_5 this is an injective saturated copy of Z_5[G_n]. Its quotient is free rank two and trivial over Q_5 by the exact earlier constituent counts, hence trivial integrally. It follows already that B_n tensor Z_5 is exactly (sigma-1)Z_5[G_n]y_n=Z_5[G_n]z_n: every trace-zero element maps to zero in the trivial free quotient, and trace zero in the regular module is the augmentation ideal.

By compatibility of z_n, restriction of z_j to F_n equals N_(n/j) z_n, where N_(n/j) is the group-ring norm of Gal(F_n/F_j). Iterating the recursion gives
    H_n = A_n(sigma) z_n,
    A_n(sigma)=sum_(j=1)^n alpha^(2j+1-n) N_(n/j).
Its augmentation is a 5-unit, since all terms except j=n are multiples of 5 and the last is alpha^(n+1). The group ring Z_5[G_n] is local (reduction mod 5 is F_5[T]/T^m); thus A_n(sigma) is a unit. This proves
    Z_5[G_n] H_n = B_n^Z tensor Z_5.
Consequently C_n^Z=Z[G_n]H_n is a full-rank sublattice of B_n^Z, with finite index I_n=[B_n^Z:C_n^Z] prime to 5. This is a result about an actual raw algebraic point and its orbit, not an evaluation of arbitrary 5-adic scalars in the real numbers. We do not compute I_n at other primes.

## 3. Explicit projection ratios across layers

For chi a character of exact order 5^k, 1<=k<=n, put e_chi=(1/5^n) sum_g chi(g)^(-1) g at level n, with the analogous definition at level k. Compare the projections after restriction from level k. The trace relation gives e_chi z_n=5^(-(n-k)) e_chi z_k. The relative norm N_(n/j) acts on chi by zero if j<k, and by 5^(n-j) if j>=k. At level k, e_chi H_k=alpha^(k+1) e_chi z_k. Thus
    e_chi H_n=5^(-(n-k)) S_(n-k) e_chi H_k,
    S_d=sum_(r=0)^d alpha^r beta^(d-r), beta=5/alpha,
    S_0=1, S_1=-2, S_d=-2 S_(d-1)-5 S_(d-2).
Here S_d is a rational integer by the recurrence, and S_d=(-2)^d mod 5, hence is a 5-unit and nonzero. The displayed equality holds over Qbar_5 by the calculation. It also holds for complex projections: raw points are rational vectors and the coefficients of e_chi belong to a cyclotomic number field; embed that number field into Qbar_5, use injectivity of scalar extension, then embed into C. This argument does not assign a real value to alpha or any general 5-adic coordinate.

## 4. Real regulator of the raw orbit

Fix n>=1, m=5^n, and use the fixed real positive definite pairing h over F described in Section 1 on L_n^Z. Extend it to a Hermitian pairing on the complex vector space. For every chi!=1, define h_chi(n)=h(e_chi H_n,e_chi H_n)>0. The Gram matrix of the m conjugates of H_n is a real symmetric circulant matrix; orthogonal Fourier projections give its eigenvalues m*h_chi(n) for chi!=1 and zero for the trivial character. Its kernel is precisely the span of the all-ones vector because the orbit spans B_n^Z over Q. Since N_n H_n=0 and there are no other rational relations, the first m-1 translates form a Z-basis of C_n^Z: every relation is an integer multiple of the all-ones relation. The Gram determinant of this basis is a principal cofactor of the full Gram matrix. The adjugate of the matrix is (product of its nonzero eigenvalues) times the orthogonal projection onto the kernel, whose diagonal entries are 1/m. Thus
    R_h(C_n^Z)=m^(m-2)*prod_(chi!=1) h_chi(n),
    R_h(B_n^Z)=m^(m-2)*prod_(chi!=1) h_chi(n)/I_n^2.
The established gluing index J_n=m and orthogonality of invariants and trace-zero subspace now give
    R_h(L_n^Z)=R_h(A_n^Z)*m^(m-4)*prod_(chi!=1) h_chi(n)/I_n^2.
These formulas are exact real identities, and the Gram determinant is in the specified fixed F-height convention.

## 5. Gross-Zagier, discriminant and exact relative quotient

Let f be the normalized weight-two newform of E. Set
    C=8*pi^2*(f,f)/(sqrt(111)*deg(phi)).
All primes dividing the conductor split in F, and the conductor 5^(k+1) is prime to the elliptic conductor. The character of order 5^k of G_k is primitive of ring class conductor 5^(k+1) by the degree computation in Section 2; u=1 and gcd(N,D_F)=1 in Cai–Shu–Tian's formula. The unnormalized character sum over C_(k+1) of P_(k+1) is the sum over G_k of its trace H_k weighted by chi (or inverse chi, giving the same height), namely 5^k e_chi H_k. Therefore Theorem 1.1 in the height convention of Section 1 gives
    L'(E/F,chi,1)= C * 5^(k-1) * h_chi(k).
Using Section 3, multiply these identities over every nontrivial character of G_n. Write L_n^* for the leading Taylor coefficient at 1 of L(E/F_n,s), so L_n^*=L_0^* prod_(chi!=1) L'(E/F,chi,1) by exact Artin factorization and the rank-one nontrivial orders already established. This does not evaluate L_0^*. Let
    V_n=prod_(k=1)^n S_(n-k)^(phi(5^k)).
Then V_n is a nonzero integer prime to 5. The product of projection heights and the regulator identity give
    L_n^*/R_h(L_n^Z)
       = (L_0^*/R_h(A_n^Z)) * C^(m-1)
           * 5^(2n-3(m-1)/4) * I_n^2/V_n^2.
Indeed the exponent in R_h(L_n^Z) from the factors m^(m-4) and h_chi(n)=5^(-2(n-k))*S_(n-k)^2*L'(chi)/(C*5^(k-1)) is
    n*(m-4)+sum_(k=1)^n (-2n+k+1)*phi(5^k)
        = 3(m-1)/4-2n.
The sum uses sum k*phi(5^k)=n*m-(m-1)/4. No unknown real normalization factor is suppressed.

To display cancellation of the conductor powers, define the field-relative quotient
    Q_n = L_n^* sqrt(|disc(F_n)|)/(Omega_C^m * R_rel(F_n)),
    R_rel(F_n)=m^(m+2)*R_h(L_n^Z),
where Omega_C=int_(E(C)) i*omega_E wedge conjugate(omega_E), and the height pairing in R_rel is the field-relative one obtained by multiplying the fixed F-height by m. In particular Q_0=L_0^* sqrt(111)/(Omega_C*R_h(A_0^Z)). This explicitly fixes the period and regulator conventions, so it is not dependent on silently identifying differently normalized heights. The same minimal differential applies in the tower: at bad primes extension is unramified, at ramified primes over 5 there is good reduction, and the chosen global minimal model remains minimal. The period is the product over the m complex places. The Manin differential relation phi^*omega_E=c_E*2*pi*i*f(z)dz and integration over X_0(N) give Omega_C=8*pi^2*c_E^2*(f,f)/deg(phi). Hence C=Omega_C/(c_E^2 sqrt(111)).

The conductor-discriminant formula gives
    sqrt(|disc(F_n)|) = 111^(m/2) * 5^(sum_(k=1)^n (k+1)*phi(5^k)).
The conductor of the character is the ideal (5^(k+1)) in F: the two local conductor exponents agree by anticyclotomic inversion and complex conjugation, and their common value is the minimal ring class conductor exponent (the character is trivial on the diagonal rational ideles). Equivalently this follows from the ring-class idelic unit description at the two split places. There is no other ramification. The conductor exponent sum equals n*m+3(m-1)/4. Thus in Q_n/Q_0 all powers of 5 arising from discriminant, regulator degree scaling, and Gross-Zagier cancel, as do the complex period factors, leaving
    Q_n/Q_0 = ( I_n / (c_E^(m-1) V_n) )^2.
This is the promised relative square formula in the specified convention. All three factors inside the square are rational integers with 5-unit valuations, so the ratio is a positive rational square and a 5-unit, without assuming the BSD leading-term conjecture. In particular Q_n is rational iff Q_0 is rational. No p-adic valuation of an unknown real number Q_0 is taken; it is the ratio that is rational. The formula says nothing about rationality or the value of Q_0 itself. It is not a formula expressing the complex base second derivative in terms of D; the base term persists unchanged. If a different constant scaling of the real height is used, it must be changed consistently in both the Gross-Zagier constant and the regulator, not omitted.

## 6. Handoff

- Proved all-layer saturation at 5 for the actual unregularized trace-zero Heegner orbit, an exact rational Lucas recurrence for its projections, and a real Gram determinant formula. No actual coordinates or heights of higher-layer Heegner points computed.
- Used explicit classical Gross-Zagier and conductor-discriminant formulas to derive the relative square identity in a fully specified convention. It follows from the earlier exact tower result, whose application of the recent preprint assumes H1 for this independently certified base curve.
- Executed rank-two-real-tower-exponent-check.mjs (exact integer recurrence and exponent cancellation for n=1..8). This verifies algebraic bookkeeping only, not the underlying arithmetic hypotheses, real leading terms or actual indices.
- The remaining I_n away from 5, the base real quotient Q_0, and a genuine complex/p-adic comparison are unknown. No computation of full Sha or higher-layer primary Sha size; no full repository suite, external CAS, or formal proof audit. No general rank-two converse or BSD proof; no priority claim.
- Next: a rank-sensitive comparison for the invariant base factor is still required. The exact relative identity exposes why even all nontrivial Heegner character heights do not by themselves determine L''(E,1).
