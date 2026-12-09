# PROOF-AR71 — Common ideal and universal coupled singular profile

## 1. Scope and actual advance

Retain AR70: A^p+B^q=C^r, positive pairwise coprime integers A,B,C>1, distinct odd primes p,r,q, q|B, p,r not dividing B, and C not a pth power, A not an rth power. No exponent-order restriction. Put X=C^(1/p), Y=A^(1/r), E_p=Q(X), E_r=Q(Y), K=Q(X,Y), N=pr and alpha=X-Y. The earlier AR69 Hecke certificate remains hypothetical. We give an exact common local profile for the two marginal descents and the mixed component, with one rational parameter; prove that the mixed component is nonzero for ALL q<pr in this scope, even q<max(p,r); and derive a third independent class/regulator obstruction. This is a refinement of AR49, AR52, AR54 and AR70, not a proof of the impossibility of all three obstructions.

## 2. A single ideal above the prime divisors of B

The distinct prime degrees imply [K:Q]=pr: the degree is divisible by both primes and at most their product. The tensor order Z[X,Y] has basis X^i Y^j for 0<=i<p,0<=j<r. Its trace matrix is the tensor product of those of Z[X] and Z[Y] by linear disjointness. Its discriminant is therefore disc(T^p-C)^r disc(T^r-A)^p. At any rational l|B this is an l-unit, by primitivity and the hypotheses on p,r, so the order index is prime to l and the maximal order modulo l is the product etale algebra given by the two reduced polynomials.

The norm of alpha is the product over all p*r pairs of radical conjugates, namely C^r-A^p=B^q. If a prime of K over l divides alpha, the residue roots x,y satisfy x=y=t with t^p=C, t^r=A. They are nonzero. Choose integers a,b with ar+bp=1; then t=A^a C^b modulo l is uniquely determined and rational. Conversely this value has both powers as claimed because C^r=A^p mod l. Thus exactly one prime P_l of K over l divides alpha, and this prime has e=f=1, using the etale order presentation. Its valuation on alpha is q*v_l(B). In particular
 (alpha)=J^q, J=product_(l|B) P_l^(v_l(B)), Norm_K/Q(J)=B.
This holds even when q divides the degree of the normal closure; no descent through such a degree is used.

The relative norms of alpha are alpha_p=X^r-A and alpha_r=C-Y^p. The prime P_l restricts to the unique degree-one prime in each marginal field dividing its factor; relative ideal norm has residue degree one. Consequently the qth-root ideals J_p,J_r of AR70 are precisely N_(K/E_p)(J) and N_(K/E_r)(J). This is an exact common ideal underlying both descents, not a relation equating their classes.

## 3. Exact coupled local profile

Work over Q_q. From C^r=A^p mod q² and the same Bezout formula R0=A^a C^b, both equations R0^p=C and R0^r=A hold mod q². Lift by Hensel to rational q-adic units R_X^p=C and R_Y^r=A with R_X=R_Y=R0 mod q². The full integral local algebra of K is Z_q[T,U]/(T^p-1,U^r-1) by X=R_X T,Y=R_Y U. Put t=U/T. Since p,r are coprime, t generates the algebra, with t^N=1 (the geometric roots are distinct and the monomial transformation is invertible). Explicitly t^r=T^(-r) and t^p=U^p generate T,U respectively. Set
 e=(1/N) sum_(i=0)^(N-1) t^i.
It is the idempotent for the component t=1, corresponding to T=U=1. It is the only component where alpha is not a unit at q. Normalize its valuation by removing q^(q*v_q(B)), a qth power, leaving all other components unchanged.

Let f=ord_N(q), M=q^f-1, and L(v)=(u^M-1)/q mod q for the normalized local units u, as in AR70. The exponent M kills all residue units, and its residue is -1. It agrees with the marginal logarithms using their own residue-degree exponents, because for f'|f the ratio (q^f-1)/(q^f'-1) is 1 mod q. In particular L commutes with relative norms and residue traces, and the total trace of L(alpha) is zero since Norm(alpha)=B^q. Let a=L(R_X)=L(R_Y), a single rational scalar in F_q. It is the ordinary Fermat quotient (R0^(q-1)-1)/q mod q and is determined by the actual bases mod q². Define in the integral etale algebra
 W=1-t+e, w=L(W).
This is a unit (W=1 on the exceptional component, W=1-t on the others). Away from that component alpha=R_X*T*(1-t) mod q² and L(T)=0 because T is torsion of order p. Thus L(alpha)=a+w on all nonexceptional components. The unknown exceptional normalized unit contributes one scalar, which is uniquely determined by the trace-zero condition. Writing Tr for the total residue trace (N times constant monomial coefficient), we obtain the EXACT identity
 L(alpha)=v0+a*v1,
 v0=w-Tr(w)*e,
 v1=1-N*e.
In particular for fixed (p,r,q) both vectors v0 and v1 are computed without A,B,C. All dependence on the unknown bases in this entire local profile is through a single scalar a. The inversion t->t^(-1) preserves e and sends W to W times a torsion unit which is -t^(-1) off t=1 and 1 there. Therefore w, v0 and v1 are even under inversion. They have trace zero (w need not itself have trace zero). No inversion is asserted to be a global field automorphism.

This formula fixes the singular component that would be lost by dividing by 1-t^q. It gives the same scalar for both marginal norm images and the mixed part, not three independently selectable local parameters. It does NOT prove global realizability of the profile for a hypothetical solution or yield a contradiction solely from its local equation.

## 4. Three independent global components, with no restriction on the normal closure

Let V(F) be the q-virtual unit group modulo qth powers, U(F) the unit quotient, and C(F)=Cl(F)[q]. All are F_q vector spaces. Use the classical exact sequence 0 -> U(F) -> V(F) -> C(F) -> 0. Rational virtual units have trivial class since q odd. Norm and inclusion on units, virtual units and ideal classes commute with this sequence. On each of the three spaces of K define P_p=(1/r)j_p N_(K/E_p), P_r=(1/p)j_r N_(K/E_r). They are idempotents. For distinct marginal fields the cross-norm is the rational norm by the norm base-change identity. This is also true for ideal norms and extensions: it follows by the pushforward/pullback identity for the Cartesian product of fields after using linear disjointness, or by checking primes with local degrees. On virtual units it is directly the usual field norm; on class q-torsion it follows from the virtual-unit exact sequence and its surjection. Rational norms on all three spaces are trivial, so P_p P_r=P_r P_p=0. Thus the third projector P_m=1-P_p-P_r is the simultaneous relative norm kernel. This gives a direct decomposition into three spaces without averaging by the potentially q-divisible normal closure degree.

The exact sequence restricts to each summand. In particular on the mixed part the unit rank is
 h_m=(N-1)/2-(p-1)/2-(r-1)/2=(p-1)(r-1)/2
by the signatures (one real embedding, rest complex pairs) and the absence of odd torsion in roots of unity of these real fields. The dimension of its class group summand is
 c_m=dim Cl(K)[q]-dim Cl(E_p)[q]-dim Cl(E_r)[q]>=0.
For the ideal J its mixed class is the same projector applied to [J]. Thus J itself couples the actual marginal and mixed ideal classes, even though arbitrary class vectors in these summands are independent.

The residue algebra F_q[t]/(t^N-1) has trace-zero vectors with zero constant coefficient. The marginal normalized traces retain the exponents divisible by r for E_p and by p for E_r, respectively; the mixed projector retains precisely those divisible by neither. This follows by averaging over U or T roots. These local projections commute with L and inversion. The mixed even and odd spaces both have dimension h_m, pairing exponents i,N-i. Denote by rho_m the rank of the odd localization on the mixed unit quotient; it is <=h_m. The odd kernel in mixed virtual units has dimension at most h_m+c_m-rho_m. The same holds for the two marginal kernels as in AR70. Let x_m=P_m[alpha]. Its localization is P_m(v0+a*v1), necessarily even, and its class-group image is P_m[J]. The two marginal components are (1/r)[alpha_p] and (1/p)[alpha_r] included in K, respectively. All three live in independent direct summands.

## 5. Mixed nonpower in the full range q<pr

The formula for the finite logarithm gives, for G=phi(L(alpha)), where phi(t)=t^q is the residue Frobenius,
 (1-t^q) G=a*(1-t^q)-H_q(t),
 H_q(t)=sum_(i=1)^(q-1) t^i/i.
This follows by binomial expansion on nonexceptional components; at t=1 both sides are zero since H_q(1)=0. It agrees with the AR52 formula in the singular case, but is established here directly in the degree-pr field with no assumption q>max(p,r).

Suppose P_m L(alpha)=0. Frobenius preserves all exponent divisibility classes, so G has support in S={i mod N:p|i or r|i}. If q<N and an integer m in [1,q-1] has neither m nor m-q in S, the coefficient m on the left vanishes but the right has coefficient -1/m, nonzero (there is no folding of H_q in this range). Such an m exists except possibly (p,r)=(3,5) up to order, because at most 2 floor((q-1)/p)+2 floor((q-1)/r) integers are excluded, strictly less than q-1 if 2/p+2/r<1. For (3,5), q distinct and q<15 gives q=7,11,13. Use m=4 at q=11 and m=2 at q=13. For q=7, coefficient 6 of the displayed identity is G_6=-1/6 since predecessor 14 is outside S; coefficient 13 is -G_6 since 13 is outside S and predecessor 6 lies in S, yet the right side is zero there. This is impossible. These support arguments are the same elementary mechanism as AR52, with the old ordering restriction removed for the local small-field proof.

Consequently for every triple of distinct odd primes q<pr in AR70's singular scope,
 P_m L(alpha) != 0,
 and x_m is nonzero globally. Equivalently the explicitly computed mixed affine line P_m v0 + F_q P_m v1 does not meet zero. Its direction is nonzero (every mixed coefficient of v1 is -1). Therefore the intercept is nonzero even in the quotient by that direction. This gives a genuinely base-independent local target, modulo the common scalar. The nonzero mixed odd-kernel class forces
 c_m+h_m-rho_m >= 1.
For q>=pr the same exact profile remains valid and can be tested using folded coefficients, but this proof gives no uniform assertion of nonvanishing there.

In particular for p=3,q=11, every prime r>=5 distinct from 11 has q<3r. Together with AR70, if 7 is inert in E_3 and AR63/64 is correct, we now obtain THREE independent nonzero classes and three necessary inequalities:
 c_3+1-rho_3 >= 1,
 c_r+(r-1)/2-rho_r >= 1,
 c_m+(r-1)-rho_m >= 1.
The second and third inequalities do not require AR63. Even if the cubic inertness hypothesis is absent, the r and mixed conditions still hold. If the odd ranks are full in every summand, the corresponding class-group summands must each contain nontrivial 11-torsion; in the three-class case dim Cl(K)[11]>=3. Conversely if all class groups have no 11-torsion, the three odd unit ranks must all be deficient in that case. These are restrictions on hypothetical solutions, not uniform impossibility statements.

## 6. Exact compatibility test stronger than dimensions alone

For i=p,r,m write V_i for the corresponding global summand, O_i for its odd localization, and M_i=L(ker O_i), a subspace of its even trace-zero residue space. For any actual solution the SAME a must satisfy
 P_i v0 + a P_i v1 in M_i  for i=p,r,m.
Each condition is linear in a and defines an empty set, a singleton, or all F_q. The intersection must be nonempty; when the actual bases are specified their actual a must belong to it. This can be checked by row reduction using certified unit generators and lifts of a full basis of the q-class group, or a certified containing image. For each fixed field pair one can also simply test v0+a*v1 in L(V(K)) for all a: the component formulation is equivalent by the direct decomposition. It is not three independent choices of a and it cannot be evaluated from class numbers and ranks alone. In particular the dimension inequalities by themselves do not establish incompatibility; the global image spaces are essential. No global class groups or unit images for new cores have been computed in this stage. No claim that this local test is sufficient for the original equation.

## 7. Reciprocity limitation and status

Ordinary q-Hilbert symbols of these actual factors after adjoining mu_q are trivial. Away from q their valuations are multiples of q, so after removing local powers both are units and the Kummer extension there is unramified; unit reciprocity is trivial on it. At q the fields before adjoining mu_q are unramified and the cyclotomic inertia group acts nontrivially on mu_q while fixing both radicands. Naturality forces the symbol to be 1. At infinity it is trivial. Thus pairing the two classes directly gives no new contradiction (cf. AR51). A nontrivial cyclotomic-character pairing or some other genuinely global constraint is still needed. This is a specific limitation, not a proof against all reciprocity methods.

Classical background: q-Selmer exact sequence, SageMath p-Selmer groups of number fields, https://doc.sagemath.org/html/en/reference/number_fields/sage/rings/number_field/selmer_group.html (checked), norm and local logarithms, Dirichlet, and AR51/52/54 for earlier internal developments. The common ideal, singular affine profile including exceptional component, and mixed nonpower without ordering are recorded PRIORITY UNRESOLVED; no comprehensive novelty audit or independent review. Exact JS ring tests and finite residue root checks are not new number-field class computations. No actual AR69 GP log, no new complete family exclusion, no general Beal proof. Reproduce node beal-search/verifyAR71.mjs.
