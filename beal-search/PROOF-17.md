# PROOF-17 — local seventh-power character at the inert prime 7

## Scope and dependencies

Continue the necessary-condition descent of PROOF-15 and PROOF-16 for the primitive signed equation U^4+V^3=W^13. Use their hypotheses, the field polynomial f_j(X)=P(X)R(X)^3-j(X-1), the three targets, and the previous local filters in Stage 09. The new calculation concerns 864a1 and 864b1 only. For both, Stage 09 requires r=j/1728=V^3/W^13 to reduce to 6 at 7 (the projective denominator is nonzero). In particular all U,V,W are 7-adic units. In fact W=1 mod 7: V^3 is plus or minus one, W^13=W mod 7, and r=6 forces W to be plus or minus one; U^4=2W mod 7 excludes minus one. Here j0=-216 or -13824, and j=j0 mod 7 since 1728=6 mod 7. The target 864c1 has additional r=0 branch and is not included in this stage. All four global target/twist pairs remain open.

## 1. The local character

For the two treated models, f_j0 modulo 7 is irreducible of degree 14 (certified by the Rabin criterion and checked independently by SymPy). The discriminant of the power basis is prime to 7, by PROOF-12. Thus 7 is inert and the completion K_7 is unramified of degree 14 over Q_7. Put q=7^14 and A=(Z/49Z)[X]/(f_j0); its reduction is k=F_q. The polynomial generator is v.

For a local unit a define L(a)=(a^(q-1)-1)/7 mod 7, computed in A by dividing the coefficients of the numerator, all divisible by 7. This is additive on multiplication by binomial expansion modulo 49. The local unit group is the product of Teichmuller units (order q-1, prime to 7) and principal units; for the latter the seventh powers are exactly 1+49 O_K7, by the unramified 7-adic logarithm. Hence L induces an isomorphism O_K7^*/O_K7^{*7} -> (k,+). On a scalar 1+7s its value is -s. This is an exact calculation of the local power class, not an approximation of p-adic coordinates.

By PROOF-15, Norm(alpha)=W^14; by PROOF-16, alpha=lambda^7 gamma^2 and the valuations of gamma are multiples of 7. At 7, W and lambda are units, so gamma is a unit. Norm(gamma)=plus or minus W^7/lambda^49, a seventh power in Q_7. Norm compatibility of the character (sum over the 14 Frobenius conjugates) implies Tr_k/F7 L(gamma)=0. The trace map is a nonzero F7-linear functional because the finite-field extension is separable, even though its degree is divisible by 7. Its kernel has dimension 13; scalar constants lie in the kernel because Tr(1)=14=0 in F7. The quotient by scalar characters thus has dimension 12.

## 2. Enumerate all necessary local classes

Write j=j0+7t modulo 49, W=1+7s modulo 49. Both t and s range over F7; allowing all choices is necessary but does not assert that they extend to global solutions.

The reduction of u, the parameter of the transported line, must be one of r_i=v^(7^i), i=0,...,13, in k. For each such residue let u_i be the unique root of f_j0 modulo 49 reducing to r_i (ordinary Hensel lifting). The unique lift for j=j0+7t is
u_{i,t}=u_i+7t*(r_i-1)/f'_j0(r_i) modulo 49,
as is seen from f_j=f_j0-(j-j0)(X-1); the derivative is a unit.

Let b_i=L(u_i-1)-L(v-1) and d_i=-1/f'_j0(r_i) in k. The previous lift equation gives L(u_{i,t}-1)=L(u_i-1)+t*d_i. Hence
L(alpha)=b_i+t*d_i-s,
L(gamma)=4*(b_i+t*d_i-s),
where 4 is the inverse of 2 in F7. The scalar lambda^7 contributes zero. This finite set contains every possible local image of a global solution satisfying the earlier reductions. It does not impose the full symplectic 13-congruence, genus-2 condition or the global seventh-power ideal class, so some of its members may not come from any global solution.

The certificate stores all 14 triples (r_i,b_i,d_i) per model in the power basis of k. Enumerating all i,t,s gives exactly 686 distinct vectors per model; deleting the constant coefficient (quotienting by scalars) gives exactly 98. The ambient trace-zero spaces have respectively 7^13=96889010407 and 7^12=13841287201 elements. The linear span of the 686 vectors has full rank 13: the restriction is a union of affine subsets, not a further linear equation. No bound on global Selmer-set size follows solely from these cardinalities.

## 3. Exact verification

The JavaScript generator computes in the degree-14 polynomial ring modulo 7 and 49. It certifies irreducibility, enumerates the Frobenius orbit and checks the Hensel roots. It separately evaluates the seventh-power character of the actual product W*(u-1)/(v-1) for every one of the 686 choices per model, and checks all 1372 resulting trace conditions. It also checks the compressed affine formula, the Frobenius equivariance of L(u_i-1) and the span rank. All passed.

A separate Python implementation using SymPy's irreducibility test and independently implemented convolution/reduction and left-to-right powering was run on the Stage 12 base polynomials. It recomputed the Hensel roots, characters, affine directions and counts for both models. It gave the same compact orbit checksum (base-257 modulo 2^127-1):
100308774163028364200836100606512928164.
The actual comparison in this session was by that checksum and exact counts, not by a cryptographic digest or file-by-file comparison. The committed Python verifier supports direct comparison of all coefficients against the JSON certificate with --certificate. The generator was executed as JavaScript in the tool environment; the standalone Node runner was not executed here.

## 4. Remaining global arithmetic

PARI/GP, Sage and cypari2 are unavailable in this runtime. An exploratory LLL reduction of the maximal-order embedding lattice and enumeration of signed sums of up to three distinct reduced basis vectors found no nontrivial units in any of the three fields (exact norm checks; numerical embeddings used only to choose candidates). This is not a completeness result for units and supplies no class-group information. No 7-torsion group, independent unit basis modulo seventh powers, or global Selmer set has been computed.

For future certified global generators gamma_j of the space V_7 from Stage 16, calculate their local characters with the same basis and intersect the image of their F7-linear combinations with the 686-element set. The known target-point case and all four surviving modular cases still require global analysis. For 864c1, treat the split residue algebra at 7 and the repeated roots of f_j at r=0 separately. Run the existing proof_class16.gp with a functioning PARI/GP installation and inspect certification before asserting global class-group or fundamental-unit data. No claim of proving the signature or the Beal conjecture; no research-priority or external-review claim.
