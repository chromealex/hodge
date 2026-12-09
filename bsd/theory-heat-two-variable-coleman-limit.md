# BSD heat — two-variable unit norms and separation of the limiting normalization

Continuation of HEAT-023 at 9060d6848014104f14b296d7355eafe336e140cd. This stage establishes a two-variable Coleman norm estimate, isolates the unit contribution to the limiting relative coefficient, and evaluates the limiting ordinary Euler correction for the two fixtures. It does NOT compute the remaining nonunit characteristic product or prove an absolute BSD formula.

## 1. Hypotheses and literature

Keep E_D:y^2=x^3-D^2*x, K=Q(i), (D,p)=(34,5),(210,13), Gamma=Gal(K_infty/K)=Z_p^2. Inherit all arithmetic, rank, integral characteristic-ideal, height and actual interpolation hypotheses of HEAT-018--023. In particular use the anisotropic quadratic reduction of the characteristic generator, its exact order two at augmentation, and the explicit interpolation normalization and mod-p calibration of HEAT-021/022. None is independently re-established here. In HEAT-020 the monic characteristic generator for one constituent was f(X,Y)=det(X I-Y B(Y)) after choosing a basis of Gamma; the arguments below also apply to any integral generator differing by a unit.

Literature actually checked 2026-12-09: Peter Schneider and Otmar Venjakob, A splitting for K_1 of completed group rings, Comment. Math. Helv. 88 (2013), 613--642, DOI 10.4171/CMH/298, https://ems.press/journals/cmh/articles/12188 (publisher abstract read), explicitly generalizes the Coleman norm to uniform pro-p groups. Romyar Sharifi, Iwasawa Theory, Chapter 5, Coleman theory, https://www.math.ucla.edu/~sharifi/notes/iwasawa-ch05.html (HTML retrieved, Coleman norm definition and subsequent congruence discussion) treats the usual one-variable operators. These are established constructions, not newly discovered here. The earlier repository note theory-rank-two-cyclotomic-coleman-limit.md already proves a one-variable Coleman limit and a norm-fixed unit ambiguity. We instead consider the simultaneous rank-two norm, whose behavior is different. The previous interpolation formulas and CM reciprocity are inherited from HEAT-021--023 and their documented source audits, not freshly re-audited in full. No external PDF was analyzed as a document in this stage. No exhaustive priority or independent proof audit. Candidate contribution is the specialized quantitative estimate and its application to separation of the relative BSD unit and Euler contributions, not a novelty claim for generalized norms or the formal logarithm.

## 2. Simultaneous rank-two norm: the unit contribution has a simple limit

Let O be the integers of a complete unramified extension of Q_p (allow the completed maximal unramified extension), with residue field k and Witt Frobenius sigma. Write R=O[[X,Y]], z=1+X,w=1+Y. Define the injective O-linear ring map
    phi(h)(X,Y)=h(z^p-1,w^p-1).
The source ring R is finite free of rank p^2 over phi(R) with basis z^i w^j, 0<=i,j<p, by Weierstrass division in both variables (equivalently the completed group-ring coset basis). Define N h as the algebra norm with its result transported back along phi. It is multiplicative, and
    phi(N h)=prod_(xi^p=eta^p=1) h(xi*z-1,eta*w-1).
The product identity follows by splitting the finite extension over the fraction field after adjoining the roots; the determinant identity then holds integrally. In particular N(phi h)=h^(p^2).

Modulo p the extension is the purely inseparable degree-p^2 extension with phi(X)=X^p, phi(Y)=Y^p. Its norm is the p^2-th power in the source algebra. The resulting identity in the target variables is
    N h = phi(sigma^2 h) mod p.
Here sigma acts on coefficients only; the two-variable substitution phi on the right is essential. For O=Z_p this is N h=phi(h) mod p, not N h=h mod p as in the one-variable norm.

The trace of multiplication by z^i w^j in the indicated basis is zero unless i=j=0, when it is p^2. Indeed the action permutes basis positions by translation of (i,j) modulo p; it has no diagonal entry unless this translation is zero. Thus every trace from R to phi(R) lies in p^2 phi(R). For any k>=1 and h in 1+p^k R, apply the p-adically convergent log series and log Norm = Trace log (a standard determinant identity, or verify after diagonalizing in the fraction field). Since log h belongs to p^k R and the trace is divisible by p^2, exponential gives
    N(1+p^k R) subset 1+p^(k+2) R.
This proof includes k=1; merely discarding higher terms of a determinant expansion would not justify that case. The operators commute with coefficient Frobenius.

For h in R^* define P_n(h)=(N^n h)(0,0). Iterating the norm identity gives
    P_n(h)=prod_(xi^(p^n)=eta^(p^n)=1) h(xi-1,eta-1),
including the trivial pair. From the mod-p identity write N h=phi(sigma^2 h)*u with u in 1+pR. For n>=2,
    N^n h = (sigma^2 N^(n-2) h)^(p^2) * N^(n-1)u,
so
    P_n(h) = sigma^2(P_(n-2)(h))^(p^2) mod p^(2n-1).       (1)
All P_n are units. Reduction gives bar(P_n)=bar(h(0,0))^(p^(2n)). Write [a] for the Teichmuller lift of a residue and <v>=v/[bar(v)] for the principal-unit part. Frobenius preserves p-adic valuation, and the p^2-th power raises the valuation of a principal unit minus one by two (or the unit is one). Equation (1), starting with <P_0>,<P_1> in 1+pO, proves inductively
    <P_n(h)> = 1 mod p^(n+1) for n even,
    <P_n(h)> = 1 mod p^n for n odd.
For n=0 the even statement is just the definition. For even n>=2, the error exponent 2n-1 is at least n+1; for odd n>=3 it is at least n. This is a uniform bound, not a claim of optimal precision.

If the residue of h(0,0) belongs to F_(p^2), its p^(2n)-th powers are the same residue. Consequently
    lim_n P_n(h) = [bar(h(0,0))],
    lim_n prod_((xi,eta)!=(1,1), orders dividing p^n)
                h(xi-1,eta-1) = 1/<h(0,0)>.              (2)
In particular this holds for all Z_p-coefficient units and for the units of the actual measure needed below. For arbitrary unramified coefficients we only assert the principal-unit estimate; the Teichmuller factor can vary with n. Formula (2) differs from the one-variable norm-fixed limit: the higher coefficients of a rank-two unit do not contribute to this full square-layer limit.

## 3. Apply to the characteristic and interpolation products

Use F for the actual shifted integral Katz measure of HEAT-021/022 in the chosen augmentation coordinates, C_0 for its fixed period/conductor interpolation unit, and f for an integral characteristic generator over Z_p as above. The inherited integral main-conjecture matching gives
    F/C_0 = f*h,    h in O[[X,Y]]^*.
The mod-p quadratic form of f is defined over F_p and anisotropic; the quadratic form of F/C_0 is its nonzero scalar multiple by bar(h(0,0)). By the calibration of HEAT-022 for a cyclic subgroup of size p, that scalar has (p-1)-st power one: any extra nonzero F_p scalar in choosing the form is killed by that exponent. Thus bar(h(0,0)) belongs to F_p. Equation (2) applies, including when the actual coefficients of F are not in Z_p.

For the full square layer let C_n be the group of all characters killed by p^n and d_n=p^(2n). Put V_n=2(p+1)(p^n-1)/(p-1) as in HEAT-021 and define
    D_n(f)=p^(-V_n) prod_(chi in C_n, chi!=1) f(chi).
Each primitive cyclic orbit of order p^j contributes a normalized unit in 1+p^j Z_p: evaluate f at the corresponding primitive roots, divide by (zeta-1)^2, and take the ordinary local cyclotomic norm (the value divided by (zeta-1)^2 is a unit by anisotropy). The norm of zeta-1 is p, so exactly p^2 is removed for each orbit. Hence D_n(f) is in 1+pZ_p and D_n(f)/D_(n-1)(f)=1 mod p^n. Let D_infty(f) be the resulting limit. This definition uses a NONUNIT series f and cannot be simplified by the unit-norm argument of Section 2.

In the notation of HEAT-022 write R(C_n)=p^(-V_n+E_p(C_n)/2)*prod_(chi!=1) A(chi), with A(chi)=L(bar(psi)*chi,1)/Omega_infty. The exact interpolation formula of that stage gives
    R(C_n)=D_n(f) * [P_n(h)/h(0,0)] *
             alpha^(E_p(C_n)) / U_eul(C_n).                (3)
Here U_eul is the product of the two indicated Euler multipliers over nontrivial characters unramified at their respective places. To see the equality rather than just an equality of valuations, pair inverse characters: their Gauss products are exactly p^e for a compatible fixed primitive additive character, and the finite-order factors from removing local ramification are inverse to one another (the conductor exponent is fixed in each pair and the finite character and its norm pullback are inverted together). Thus they multiply to one. The period unit is already divided out in F/C_0. Equation (3) uses exactly the HEAT-021/022 interpolation convention; if another convention is used, its factors must be rechecked.

We now evaluate the limit of U_eul for these actual primes. The pro-p ray-class description over K gives Gamma equal to the product of the two local principal-unit groups up to the finite prime-to-p global units. Indeed K has class number one and |O_K^*|=4, and the pro-p completion of the local units at each split p-place is 1+pZ_p. Its product is torsion-free of rank two and gives this full Z_p^2 extension. In the quotient by inertia at one p-place, the Frobenius there is, up to inversion, the principal-unit component of a Gaussian generator of that prime evaluated at the other p-place. This follows by dividing the local uniformizer idele by the global generator, leaving its unit at the conjugate place; finite units and reciprocity inversion do not affect whether it is primitive. It is a topological generator of the remaining Z_p if its Fermat quotient modulo p is nonzero.

For p=5 take the Gaussian prime 2+i, and the other embedding i=7 modulo 25. Its unit value is 9 mod25, with (9^4-1)/5=2 mod5. For p=13 take 3+2i, and the other embedding i=99 modulo 169. Its unit value is 32 mod169, with (32^12-1)/13=2 mod13. The indicated roots square to -1 modulo p^2; at the other prime the Gaussian generator is a uniformizer by its norm p. The conjugate prime has the same primitivity property. Thus at both p-places, in both fixtures, Frobenius generates the inertia quotient. This check is independent of the height computations.

For C_n the characters unramified at a given place form a cyclic group of order p^n. Their values on Frobenius run through all p^n-th roots of unity once. Let u=alpha^(-1), where the ordinary unit root alpha is in Z_p^* and u mod p is not 1. By the explicit HEAT-021 Euler factors, the product over these characters excluding the trivial global character is
    prod_(xi^(p^n)=1,xi!=1) (1-u*xi)
       = (1-u^(p^n))/(1-u).
Inverting the character values has no effect. Multiplying the two p-place contributions gives exactly
    U_eul(C_n) = ((1-u^(p^n))/(1-u))^2.
Since u^(p^n) tends to [bar(u)] in Z_p, the limit of U_eul is the square of the unit (1-[bar(u)])/(1-u). Also E_p(C_n)=p^n sum_(j=1)^n (j+1)phi(p^j). It is divisible by (p-1)p^n, so alpha^(E_p(C_n)) tends to one, including its Teichmuller part. Hence (2)--(3) give the exact reduction
    R_infty = D_infty(f)/<h(0,0)> * ((1-u)/(1-[bar(u)]))^2. (4)
Here R_infty is the limit of the actual normalized one-branch critical-value product. All factors except D_infty(f) and the augmentation unit of h are explicit or fixed by the inherited period convention. Equation (4) does not give a new formula for the actual numerical value of h(0,0).

## 4. Relative BSD limit and what still cannot be inferred

Let v=2/c_K, the rational p-unit of HEAT-022 accounting for the fixed differential-ideal correction. The full square character subgroup C_n is stable under complex conjugation, so HEAT-023 gives
    U_n = v^(d_n-1) R(C_n)^2.
Since d_n=p^(2n), the geometric factor tends to 1/<v>. Therefore the resulting expression for the relative limit is
    U_infty = <v>^(-1) *
        ( D_infty(f)/<h(0,0)> * ((1-u)/(1-[bar(u)]))^2 )^2. (5)
This is a separation of the unknown characteristic-product contribution and leading normalization, not an evaluation of them. Formula (5) is invariant under replacing f by f*g for an integral unit g and h by h/g: by (2), D_infty(f*g)=D_infty(f)/<g(0,0)>, which cancels the change in the denominator. This checks that the formula does not depend on the arbitrary generator of the characteristic ideal.

It follows in particular that higher coefficients of the UNIT h, with h(0,0) held fixed, cannot alter this limit. Conversely an arbitrary multiplication of the measure by a constant principal unit c, with interpolation units artificially held fixed, changes the resulting normalized character product limit by c^(-1) on one branch, hence c^(-2) on the full square product. It preserves the characteristic ideal, all finite-character valuations, residual quadratic form and higher norm congruences (its contribution at order p^j is c^phi(p^j), in 1+p^j Z_p). Taking c=1+p gives a formal countermodel to determining the limit from those constraints alone. This is NOT a different normalization of the same actual L-function with its periods fixed; it is a logical illustration of the insufficiency of the formal constraints. It need not preserve actual interpolation values. The absolute base quotient remains unknown, and neither (5) nor equality of the relative leading-term valuations supplies a general complex rank-sensitive comparison.

## 5. Checks and handoff

The companion exact arithmetic check computes full square character products of four model units c+aX+bY+dXY at p=5,13, n=1,2. Write the unit as A(w)+B(w)z and use the exact product over z^m=1, A(w)^m+B(w)^m for odd m=p^n, then compute the product over w as the circulant determinant in Z/(p^(n+2))[w]/(w^m-1). Modular Gaussian elimination uses only unit pivots (the matrix is invertible modulo p because the original element is a unit in the local finite group ring). It checks the principal-unit norm estimate, without assuming independent roots or approximate numerical evaluation. It also checks both actual Gaussian prime unit residues above. 18 checks PASS in JavaScript, with circulant dimensions up to 169. These are model unit-norm checks and two exact local Frobenius checks, not evaluations of the actual Katz series, f, h(0,0), or U_infty. Full Node suite and independent formal verification were not run.

- HEAT-024 added to ORIGINAL-PROOFS.md as candidate application, priority pending. Standard generalized Coleman norms and reciprocity excluded from novelty.
- Next: use actual critical values or an actual presentation of the Selmer module to evaluate D_infty(f) and the normalized augmentation unit; these are genuinely missing inputs. More formal restatements alone will not determine them. The general BSD conjecture, absolute complex leading term and full Sha finiteness remain open.
