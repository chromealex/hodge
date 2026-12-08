# HODGE — stages 309–310: exceptional-free auxiliary module and degree-balanced basis

Base: e9d753182417ad7864eb5cce43bc7355bf3f7b93. Scope: replace repeated differentiation of a single auxiliary row by a basis of the whole module of simultaneous approximants. Obtain a determinant with no ordinary exceptional zeros away from the contact center, and near-optimal row degrees for all contact orders. The degree estimate uses the earlier cyclic determinant and hence the historical geometric irreducibility. The module construction itself needs only the local rational connection. No ordinary Hodge-rank determination.

## 309. The full polynomial module has an exact monomial determinant

Fix either rational marked origin a, put u=(c-a)/a, and let F=F_a(u) be the normalized local fundamental matrix, F(0)=I. Let S(u) be its last three columns, corresponding to initial vectors e3,e4,e5. Write S in a 2-by-3 upper block A and a 3-by-3 lower block B. Here A(0)=0, B(0)=I_3. All formal coefficients are rational. For m>=1 define the Q[u]-module
    M_m={p in Q[u]^(1x5): p S=0 mod u^m}.
This is exactly the space of simultaneous auxiliary rows of stage 306, with no degree bound imposed yet. In the truncated ring Q[u]/u^m, B is invertible. Let T be the degree <m polynomial representative of A B^(-1). A row (p_L,p_R) is in M_m iff p_R+p_L T is divisible by u^m, so
    W_m = [[I_2,-T],[0,u^m I_3]]
is a polynomial module basis. This elementary construction proves freeness and full rank, without monodromy. Its determinant is u^(3m). Every polynomial basis of the same module has determinant a nonzero rational constant times u^(3m), since the units in Q[u] are the nonzero constants. Therefore every such basis has rank five at EVERY u!=0 (even at complex parameters), not merely at all but finitely many ordinary points. At u=0 this assertion is false: the required contact gives the rank-two constraint.

The linear map p -> p S mod u^m onto (Q[u]/u^m)^3 is surjective, by choosing p_L=0 and using B^(-1). Hence the quotient has Q-dimension 3m. In particular all 3m scalar coefficient constraints on unrestricted polynomial rows are independent, though they can be dependent after a degree truncation. No normality of a finite-degree contact matrix is assumed.

### Construct a reduced basis by one scalar constraint at a time

Start with the five standard rows. Process the coefficient of order n for columns 3,4,5, with n=0,...,m-1 in increasing order. Suppose the current rows are a polynomial basis for all preceding constraints. Take the discrepancy of each row for the next scalar condition. At least one discrepancy is nonzero: otherwise the entire current module would satisfy the new condition. This contradicts surjectivity of the truncated map just proved, since one can prescribe all earlier coefficients to be zero and this coefficient to be one. Among rows with nonzero discrepancy choose the one with smallest leading pair (degree, leading column), with leading column defined as the rightmost nonzero coefficient at the row degree. Subtract the corresponding constant discrepancy ratio times that pivot row from each other row with nonzero discrepancy; then multiply the pivot row by u.

The operation gives a basis for the new module. For an arbitrary polynomial linear combination of the old rows, its new discrepancy is the sum of the constant coefficients of the multipliers times the old discrepancies. Indeed multiplying a row by u lowers the relevant coefficient order by one, and all lower orders already vanish. After the constant eliminations only the pivot has a nonzero discrepancy, so precisely its multiplier must be divisible by u. This proves spanning and independence at each step. Each step multiplies the determinant by u, with no other determinant change. Starting from I gives determinant exactly u^(3m).

The five leading columns remain distinct. Inductively the pivot has minimal leading pair among the rows that change. Subtracting a scalar multiple of the pivot from any other such row cannot cancel the latter's strictly larger leading monomial in degree-then-column order. Multiplication by u raises the pivot degree by one and leaves its leading column unchanged. Thus the basis is row-reduced: the five leading coefficient rows are independent, since their rightmost nonzero positions are distinct. With d_i the row degrees, the coefficient of u^(sum d_i) in its determinant is the determinant of those leading coefficient rows, which is nonzero. Therefore
    sum_i d_i=3m.
The basis also has the predictable-degree property: the leading pair of a nonzero polynomial combination is the largest of the leading pairs of the multiplied rows, since their leading columns differ and hence the largest leading monomial cannot cancel. In particular the dimension of auxiliary rows of degree <=d equals exactly
    sum_i max(0,d-d_i+1).
This computes the actual rank profile in every degree from five integers, without assuming all truncated linear systems have maximal rank.

## 310. Balanced degrees, canonical basis, and height cost

The improved simultaneous cyclic estimate of stage 307 says that any nonzero p in M_m of degree d satisfies ord_a Delta_p>=max(0,3m-6). The degree bound <=5d+10 and the conifold factor of order six (at a different point) imply 3m-6<=5d+4. Consequently every nonzero module row has
    d>=l_m=max(0,ceil((3m-10)/5)).
Together with the exact sum of the five reduced degrees this yields
    l_m<=d_i<=3m-4l_m<=3m/5+8
for all i and m. In particular we obtain five simultaneous auxiliary forms with FULL contact m, degrees at most 3m/5+8, and evaluated rank five at every target distinct from the origin. No differentiation or loss of contact is needed. The leading asymptotic degree-to-contact ratio is 3/5 and is optimal for module bases, since their determinant has degree 3m. This improves the degree and contact tradeoff of the derivative construction at stage 308, but not its exponential height assertion.

For a reproducible canonical representative, label rows by their leading columns, divide each by its leading coefficient, and eliminate nonleading monomials in column j of degree >=d_j using shifted monic row j. Take the largest reducible monomial first. Every subtraction removes it and introduces only smaller monomials; the order on the nonnegative degrees and five columns is well-founded. The row's own leading monomial is kept and never altered by these reductions. This yields the monic reduced basis with all off-diagonal entries in column j of degree <d_j, and diagonal entry monic of degree d_j. Its determinant is u^(3m) (the leading coefficient determinant is one). The reduced basis is unique for the given monomial order: the difference of two monic rows with the same leading monomial would be a module row supported only on monomials u^j e_i with j<d_i, contradicting the predictable-leading-pair property. The same property shows these 3m nonleading monomials are a vector-space basis of the quotient by M_m.

### Explicit sufficient arithmetic height, not yet exponential

For each reduced row write its leading monomial plus an unknown linear combination of those 3m quotient monomials. The map from their span to the 3m truncated contact coefficients is an isomorphism by the preceding quotient basis and surjectivity. Thus one square rational system of size 3m gives the unique coefficients of each row, with the right-hand side equal to minus the truncated contact values of its leading monomial. Use the stage-308 common clearing D_s=B_s(b_den-a_num)^s at s=m-1 and the coefficient bound 2^(80+m). After clearing, all matrix and right-hand-side entries are integers of absolute value <=H0=2^(80+m) D_s (including zero entries from monomials of degree above the truncation). Cramer's rule gives an integer representative for each monic row by multiplying by the nonzero determinant of the common coefficient matrix. Hadamard's inequality bounds all its coefficients, including the leading one, by
    (sqrt(3m) H0)^(3m).
Clearing individually to primitive rows only decreases their heights. Because log H0=O(m) at fixed a by the previous exponential transport lemma, the sufficient log-height is O(m^2), not O(m). This new construction trades the exponential height guarantee of stage 308 for stronger contact and absence of exceptional points. No exponential height theorem for reduced module bases is claimed. In particular the two previous guarantees cannot be combined merely by citing both theorems.

For any rational target u0!=0, the determinant of the canonical rational basis evaluated there is exactly u0^(3m). After clearing the rows to primitive integers the determinant becomes a nonzero constant times this monomial, and after clearing evaluation denominators it is still nonzero. This is a true evaluated independence statement for the coefficient rows. It is not independence of the evaluated period values themselves.

### Exact fixtures

The audit implements the scalar-discrepancy basis update through m=10 in both directions. It checks every update, the distinct leading positions, exact degree sum, the universal degree window, and canonical reduction at selected orders. It verifies all contact equations and the exact polynomial determinant after primitive integer clearing, and evaluates the determinant at the opposite marked point. Actual coefficient heights (maximum decimal digits in a primitive integer row) are:
| origin | m | reduced degrees by leading column | maximum primitive coefficient digits | common rational coefficient denominator digits |
|---|---:|---|---:|---:|
| 27/125 | 1 | 0,0,1,1,1 | 1 | 1 |
| 27/125 | 2 | 0,1,1,2,2 | 1 | 1 |
| 27/125 | 3 | 1,1,2,2,3 | 3 | 1 |
| 27/125 | 5 | 3,3,3,3,3 | 8 | 2 |
| 27/125 | 8 | 5,5,5,5,4 | 24 | 19 |
| 27/125 | 10 | 6,6,6,6,6 | 46 | 41 |
| 8/1331 | 1 | 0,0,1,1,1 | 1 | 1 |
| 8/1331 | 2 | 0,1,1,2,2 | 1 | 1 |
| 8/1331 | 3 | 1,1,2,2,3 | 3 | 1 |
| 8/1331 | 5 | 3,3,3,3,3 | 8 | 3 |
| 8/1331 | 8 | 5,5,5,5,4 | 32 | 27 |
| 8/1331 | 10 | 6,6,6,6,6 | 63 | 56 |
These finite heights are not a proven asymptotic rate. A higher-order exact rational test (m=24) exceeded the execution limit and is not reported as passing; the checked range was deliberately reduced. The theorem for all m follows from the basis and multiplicity arguments, not extrapolation.

## Verification and research boundary

Run node audit/stage310-approximant-module.mjs. Equivalent exact rational and integer execution in the JS runtime: 1426 counted checks PASS. No full regression, CI, independent referee review, or fresh proof of the historical geometric irreducibility and coefficient arithmetic. No remote analytic smallness or arithmetic special-value theorem. In particular the local contact constraints depend only on the differential equation and a complex initial subspace that includes the possible Hodge period vector, not on the rational Betti lattice. They do not prove that the actual Hodge vector is rational or irrational. Both marked invariant Hodge ranks remain 0 or 1. No general Hodge proof or counterexample.
