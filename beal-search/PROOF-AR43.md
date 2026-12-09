# PROOF-AR43 — Cubic divisor, exact rank two, and exclusion of the final dyadic (3,5) branch

## 1. Statement and dependency boundary

Let C: x^3+y^5=2 be the genus-four curve, J its Jacobian, and O its unique point at infinity. We prove that rank J(Q)=2 and that the smooth infinity disk with nonzero rational parameter t=x/y^2 in 2 Z_2 contains no rational points. Here the upper bound rank <=2 is taken from AR40 and its independent certificate, also reproduced via the distinct 5-isogeny certificate AR42-FIVE-DESCENT. The lower bound and disk exclusion are proved below. We do not assume BSD, GRH, a rank conjecture, a known full Mordell-Weil basis, or saturation of the subgroup generated here.

Combined with the global reductions AR33, AR36–38, and the simultaneous pure-field exclusion AR42, this excludes ALL positive coprime integers A,B>1 satisfying A^3+B^5=2^r for any integer r>=3. Indeed only r=15k+1, k>=1, could remain, and the resulting rational point (A/2^(5k), B/2^(3k)) lies in the excluded disk, with parameter valuation k. This theorem concerns the dyadic sum signature (3,5,r) only. It does NOT prove the full generalized Fermat signature (3,5,r) with arbitrary right-hand base, the dyadic difference case, the general Beal conjecture, or the complete set C(Q) outside this disk. All exclusions depend on the earlier certificates, not merely on the finite numerical tests in this stage. No independent human review has yet been obtained.

## 2. A second rational divisor from a cubic field

A bounded discovery search over small quadratic polynomials in y found the exact identity
 y^5+(-y^2+y-1)^3-2
 = -(y^3-y^2-1)(y^3-3y^2+3y-3).
Let f(Y)=Y^3-Y^2-1. It is irreducible modulo 2 (neither element of F_2 is a root), hence over Q and Q_2. Let y_i be its three roots and x_i=-y_i^2+y_i-1. The factorization proves that each Q_i=(x_i,y_i) is on C. The divisor D=Q_1+Q_2+Q_3-3O is rational; let P=[(1,1)-O] in J(Q), and denote the class of D also by D. The two classes need not be a saturated integral basis.

Both x_i and y_i are 2-adic units: f has unit constant and irreducible degree-three residue, and x_i reduces to a nonzero quadratic polynomial at an element of degree three. Therefore the local parameters t_i=x_i/y_i^2 are units. In Q[Y]/f,
 t_i=y_i^2-2y_i,
 t_i^3+t_i^2+4t_i+3=0.
The latter polynomial is also irreducible modulo 2. The trace sequence T_n=sum_i t_i^n is integral and satisfies
 T_0=3, T_1=-1, T_2=-7,
 T_n=-T_(n-1)-4T_(n-2)-3T_(n-3) for n>=3.
The verifier independently computes every trace used by the matrix of multiplication by t^n on Q[Y]/f, as well as checking both polynomial identities. The discovery search is not used as a completeness argument.

## 3. Abelian logarithm coordinates at 2

We use the differential basis and formal primitives from AR39/AR41, re-derive their expressions here. Put t=x/y^2, z=1/y; then z+t^3=2z^6. Write z=-t^3 h, where h=1-2t^15 h^6. For |2t^15|_2<1 the implicit equation has the unique integral solution congruent to 1 modulo the maximal ideal, by contraction (or formal recursion and convergence). Write Z=2t^15 and h=H(Z)=sum b_j Z^j, with b_0=1 and b_j=(-1)^j binom(6j,j)/(5j+1) for j>=1 by Lagrange inversion. The coefficients are integers by the recursion H=1-Z H^6. We have x=t^(-5)h^(-2), y=-t^(-3)h^(-1). At finite points omega=dx/y^4 is regular (at y=0 use the curve equation); at O the four independent forms y^2 omega, x omega, y omega, omega have orders 0,1,3,6. Thus they form a basis, since genus=4.

With D_t=t d/dt=15Z d/dZ, their coefficients relative to dt are respectively
 -5-2D_t(h)/h,
 t*(-5-2D_t(h)/h),
 t^3*(5h+2D_t(h)),
 t^6*(-5h^2-2hD_t(h)).
For d in {1,2,4,7} write c_(d,j) for the coefficient of Z^j in the indicated parenthetical differential factor (the first factor is shared by d=1,2). All are integers and c_(d,0)=-5,-5,5,-5 respectively. Their primitives with constant zero are
 I_d(t)=sum_(j>=0) c_(d,j) 2^j t^(d+15j)/(d+15j).

The primitives compute the abelian logarithm, not a path integral chosen through a singular fiber. As in AR41, pass to a finite local extension containing a=2^(1/15). The scaling X=x/a^5,Y=y/a^3 identifies C with X^3+Y^5=1, a smooth projective curve with good reduction at 2 (the complete-intersection model of AR39, constant a unit; affine and infinity Jacobian criteria). The infinity coordinates become T=a*t and 1/Y=a^3*z. For P, for each Q_i, and for every linked-denominator candidate, both coordinates are in the maximal ideal, so all are in this good-reduction infinity disk. In particular at Q_i, v_2(t_i)=v_2(y_i)=0 and h=-z/t^3 is the integral solution of the displayed implicit equation. The same holds for P with t=1. The Abel-Jacobi map based at O sends this disk into the formal group of the good-reduction Jacobian. The pullbacks of the invariant forms under that map are the given curve differentials, so the unique primitives vanishing at O agree with the corresponding formal abelian logarithm coordinates. Pulling back through the scaling gives the same I_d(t) in the original differential basis. This uses standard formal logarithm functoriality and trace additivity and does not assume good reduction of the original J over Q_2.

Consequently
 L_d(P)=I_d(1),
 L_d(D)=sum_i I_d(t_i)=sum_(j>=0) c_(d,j) 2^j T_(d+15j)/(d+15j).
Both are Q_2-valued by rationality and trace. The logarithm is a group homomorphism, so linear independence over Q_2 of log columns implies independence of the corresponding rational divisor classes. A rank bound on J(Q) gives the same upper bound for the dimension of their Q_2-log span.

## 4. Certified logarithm minors

Compute the logarithms after multiplying by 16, modulo 2^32, using j=0,...,64. Every included scaled term is integral, as checked exactly. For every omitted j>=65 we have d+15j <= 7+15j < 2^floor(j/2) (check j=65,66 and induct with step 2). The trace T_n is integral. Thus the scaled tail term has valuation at least j+4-v_2(d+15j)>32, tending to infinity. The same bound applies at P; no missing term changes the residues. The coefficient recursion, Lagrange inversion, inverse series, odd denominator inversions and traces are checked in the exact verifier. In row order (1,2,4,7), the resulting residues are:
 16 L(P) mod 2^32 = (3458258796,1213994500,3503815292,2951802896)
 16 L(D) mod 2^32 = (2227984764,3367585588,3561350060,689771568).
For both columns the individual coordinate valuations are (-2,-2,-2,0). More importantly, define the 2-by-2 minor M_ab=L_a(P)L_b(D)-L_b(P)L_a(D). For rows 1,4,7:
 (16^2 M_14) mod 2^32 = 1403981952,
 (16^2 M_17) mod 2^32 = 1632566400,
 (16^2 M_47) mod 2^32 = 1963797632.
Each has valuation 7 in the scaled residue, so
 v_2(M_14)=v_2(M_17)=v_2(M_47)=-1.
These are certified finite residues with controlled infinite tails, not floating-point estimates. Any one proves that P,D have independent logarithms. Hence rank J(Q)>=2; AR40 supplies rank<=2, so the exact rank is 2. The classes therefore span J(Q) tensor Q; no integral index or generators are needed for the rank or annihilator conclusions.

## 5. Exclusion of every nonzero point in the dyadic infinity disk

Let Q be a rational point with nonzero parameter t in 2 Z_2 and in the infinity chart with z in 2 Z_2. Write k=v_2(t)>=1. In particular any original linked-denominator candidate has t=A2^k/B^2, z=2^(3k)/B, so belongs to the chart. The contraction z=-t^3+2z^6 on 2 Z_2 gives the above formal branch uniquely. Each primitive I_d(t) has leading valuation d*k-v_2(d); for j>=1, the additional term valuation is at least j+15j*k-v_2(d+15j)+v_2(d)>0 relative to the leading term. For instance d+15j<2^(15j) for all j>=1,d<=7, proving strict dominance. In particular the log Q has valuations k,4k-2,7k in rows 1,4,7.

Use the determinant of the three log columns P,D,Q on rows 1,4,7. Expanding in the Q column gives terms (with signs) of exact valuations
 v_2(M_47 I_1)=k-1,
 v_2(M_17 I_4)=4k-3,
 v_2(M_14 I_7)=7k-1.
The first is strictly smaller than both others for ALL k>=1: the respective gaps are 3k-2>=1 and 6k>=6. Therefore the determinant is nonzero and has valuation k-1. Thus the three rational divisor classes are independent, contradicting rank J(Q)=2. Equivalently the differential M_47*y^2 omega - M_17*y omega + M_14*omega (with coefficients in Q_2) is a certified annihilator of the rational log span, and its integral never vanishes at a nonzero point of this disk. This proves exclusion of the entire disk (apart from O) by one uniform inequality, not a numerical search over k or a finite local sieve.

## 6. Consequence for the original equation

The earlier AR33, AR36–38 and AR42 proofs reduce any coprime positive odd A^3+B^5=2^r with A,B>1,r>=3 to r=15k+1 with k>=1. (If the original right side is even, coprimality forces both A,B odd.) Its rational point on C is x=A/2^(5k), y=B/2^(3k), with t=A2^k/B^2 and z=2^(3k)/B, so v_2(t)=k>=1 and v_2(z)=3k. Section 5 excludes that point. All other residues were excluded by the prior exact simultaneous pure-field descent, not by the new rank proof. Hence there are no solutions of the specified primitive dyadic (3,5) sum branch. This does not exclude arbitrary bases C on the right, or arbitrary exponents outside this branch.

## 7. Reproduction, sources and review status

Run node beal-search/verifyAR43.mjs. The stored exact BigInt verifier rechecks the factorization, cubic irreducibility mod2, parameter identities, 968 traces by multiplication and recurrence, series coefficients through order 64, tail estimates, exact scaled residues and minors, plus 32 synthetic disk parameters to test the uniform determinant formula. The finite examples are not used to extrapolate the universal determinant result: that follows from the strict valuation inequalities in section 5. Initial discovery and logarithm evaluation used independent Python/SymPy/integer arithmetic; the JS verifier executed as stored in the connector runtime. No separate Node, Magma, Sage or PARI run was performed. No changes were made to the user's BNF calculation.

Classical background: Schaefer's explicit cyclic-cover descent (Math. Ann. 310 (1998), 447–471, corrected arXiv:1507.08325), used in the prior rank certificates; formal abelian logarithms and Chabauty theory as in AR39/AR41. Actual searches 2026-12-09 checked related generalized Fermat literature (Ratcliffe–Grechuk survey, Expositiones Mathematicae 43 (2025), 125688, DOI 10.1016/j.exmath.2025.125688), recent parity results (DOI 10.1112/blms.13094 and 10.1112/plms.70083), and targeted searches for the exact curve and cubic factor. The parity theorems are not used. No complete published resolution of this specific dyadic branch was established by the preliminary searches; no exhaustive prior-art audit, no scientific priority claim, no independent human review. Status: PRIORITY UNRESOLVED. Candidate specialized result: rational cubic divisor, certified logarithm minors, exact rank and uniform dyadic disk exclusion, combined with earlier global certificates. The general Beal conjecture remains open.
