# HODGE — stages 299–300: diagonal matrix Pade and exact projective polarization

Base: 2da1e76487aec534d2abc0b48be842e5656fa9d7. Scope: implement diagonal right matrix Pade through a finite range and exploit the actual rational Gram matrix of the five-class connection. Derive a structure-preserving approximation to the projectively normalized transfer. No special-value independence theorem or ordinary Hodge-rank improvement.

## 299. Diagonal matrix Pade and the rational-isometry obstruction

Retain the optimal Mobius transfer G(w) from stage 298, normalized G(0)=I with G(1) the transfer from c0=27/125 to c1=8/1331. Write G=sum A_j w^j. For right diagonal [n/n] put Q(w)=I+sum_(j=1)^n Q_j w^j and require
    sum_(j=1)^n A_(n+i-j) Q_j=-A_(n+i), i=1,...,n.
This is one square 5n-by-5n block linear system with five right-hand sides. When invertible it uniquely determines the normalized denominator, and P is the degree-n truncation of GQ. Then G-PQ^(-1)=O(w^(2n+1)) near zero. The test implementation solves the exact rational system, verifies each of these coefficient equations independently, and evaluates P(1)Q(1)^(-1) when defined. No symmetry of the denominator matrices or global convergence is presumed.

All tested orders 1..6 have an invertible block system and an invertible evaluated denominator. Apply the determinant test of stage 298 to the ACTUAL common reduced denominator, after evaluation and all cancellations:
| n | diagonal Pade denominator digits | binary exponent | Taylor denominator digits | cleared residual >1 certified? |
|---:|---:|---:|---:|---|
| 1 | 25 | 1 | 6 | yes |
| 2 | 50 | 1 | 12 | yes |
| 3 | 76 | 2 | 17 | yes |
| 4 | 99 | 2 | 24 | yes |
| 5 | 124 | 1 | 28 | yes |
| 6 | 151 | 2 | 34 | yes |
These are finite diagnostics, not asymptotic bounds. In particular a diagonal order of contact is not an estimate of the actual remainder at w=1.

### The explicit horizontal pairing

Use s=1-c and g=1/s. The symmetric rational matrix H(c)=g K(c) in the stage-288 pole basis has the following entries (indices 1..5; unspecified entries above the diagonal are zero, reflect by symmetry):
    K15=1, K24=-1, K33=1,
    K25=-9/s, K34=3/s, K35=(20c+7)/s^2,
    K44=(14-5c)/s^2,
    K45=(-10c^2+35c+56)/s^3,
    K55=(c^3+217c^2+238c+273)/s^4.
Direct differentiation gives D H=(M H+H M^t)/(1-c) with D=6c partial_c and M as in stage 288. One derivation uses the Euler-jet basis D^j b1, whose companion coefficients are c/(1-c) times (120,274,225,85,15). Its Gram entries H04=g,H13=-g,H22=g (zero-indexed) and the entries with smaller index sum zero follow the same bilinear derivative rule as stage 251, now D H_ij=H_(i+1,j)+H_(i,j+1) for i,j<4. Set H23=Dg/2, H14=-3Dg/2, H24=(D-a4)H14+a3*g, H33=D H23-H24, H34=D H33/2, H44=D H34-sum a_j H3j. The triangular rising-factorial change to the b basis gives the matrix displayed above. The full differential identity is checked by rational symbolic simplification. Its determinant is (1-c)^(-5) by the anti-triangular shape. Thus G(w) H(c0) G(w)^t=H(c(w)), by uniqueness for the matrix linear ODE. Conditional on the earlier irreducible geometric monodromy and the polarized residue identification, H is proportional to the actual polarization pairing in this frame: two invariant nondegenerate pairings on the irreducible orthogonal representation differ by a scalar. The displayed transfer identity itself needs only the differential identity, not this geometric comparison.

Any rational matrix X satisfying X H(c0) X^t=H(c1) would have
    det(X)^2=det H(c1)/det H(c0)=(2662/3375)^5,
impossible because the binary valuation of the right side is odd. This is a genuine all-input obstruction to exact polarization preservation by a rational matrix in this moving frame. It is not a transcendence statement over algebraic numbers. In particular one should not impose these exact equations on a rational Pade denominator at the original endpoint and expect a solution.

## 300. A rational Cayley construction for the projective transfer

Let J be the constant anti-diagonal form with entries (1,-1,1,-1,1). The normalized K=H/g admits an explicit rational unit-lower-triangular congruence B K B^t=J. Starting with the standard rows e1,...,e5:
  - replace e5 by e5-K55 e1/2;
  - replace e_i by e_i-K_i5 e1 for i=2,3,4;
  - add K44/2 times the current row 2 to row 4, and K34 times current row 2 to row 3.
Here K44,K34 are the ORIGINAL matrix entries (they are unchanged by the first pair of operations). The first pair makes rows 2,3,4 orthogonal to the modified row 5 and makes row 5 isotropic. The remaining three-dimensional block has pair entry -1 and middle norm 1, so the last operations give the indicated constant Gram. All transformations have determinant one. This is a rational congruence valid at every ordinary c, not a choice of real square roots.

Set
    alpha(w)=sqrt(g(c(w))/g(c0)), alpha(0)=1,
    O(w)=alpha(w)^(-1) B(c(w)) G(w) B(c0)^(-1).
Then O(0)=I, O J O^t=J and det O=1. The scalar square root is uniquely defined as a formal Taylor series at zero with rational coefficients, since its constant term is 1. At the real endpoint alpha(1)=sqrt(2662/3375), in the explicit quadratic field Q(sqrt(330)). Thus G(1)=alpha(1) B(c1)^(-1) O(1) B(c0). The known algebraic determinant has been separated from the ten-dimensional orthogonal part, not mistaken for evidence of transcendence.

In the formal disk use the Cayley coordinate
    C(w)=(O(w)-I)(O(w)+I)^(-1).
It is a rational-coefficient matrix series, C(0)=0, with C J+J C^t=0 by the orthogonality identity. Each of its coefficient matrices lies in the same ten-dimensional rational linear Lie algebra (use the right-pairing convention). Truncate at degree n to C^[n](w). Whenever I-C^[n](1) is invertible, put
    O^[n](1)=(I-C^[n](1))^(-1)(I+C^[n](1)).
This is EXACTLY orthogonal, of determinant one, because the skew identity implies congruence of the two factors and equality of their determinants by adjunction. The same construction as a rational function near zero agrees with O(w) through order n. At the endpoint the rational projective approximation
    X_n=B(c1)^(-1) O^[n](1) B(c0)
satisfies
    X_n H(c0) X_n^t=alpha(1)^(-2) H(c1)
exactly. Multiplying X_n by alpha(1) restores the true polarization over the quadratic field. This gives a structure-preserving rational construction without solving quadratic constraints for 25 unknown entries. It is not itself a diagonal Pade approximation of G, and its degree/order of contact must not be confused with [n/n]. In particular the Cayley coordinates can have extra poles where O+I is singular; we have not proved their Taylor radius or convergence at the target. An endpoint inverse for a truncation does not establish invertibility for the true O(1)+I.

Exact rational diagnostics for this construction:
| n | defined at endpoint | rational projective denominator digits | binary exponent |
|---:|---|---:|---:|
| 1 | yes | 32 | 5 |
| 2 | yes | 53 | 5 |
| 3 | yes | 77 | 5 |
| 4 | yes | 98 | 5 |
| 5 | yes | 118 | 5 |
| 6 | yes | 141 | 5 |
The denominators are for X_n over Q, not the scalar-lifted matrix in the quadratic number field. Comparison with the ordinary rational Pade denominators is consequently only descriptive. We do not apply the determinant test of stage 298 directly to X_n: its determinant has been altered by the algebraic scalar, and a test for proximity to G(1) would then be meaningless. No analytic remainder estimate, reduced-denominator asymptotic, or favorable evaluated scalar form has been proved for this family.

## Verification and limits

Run node audit/stage300-polarized-pade.mjs. Equivalent exact rational arithmetic executed in JS runtime: 96 counted checks PASS. The script constructs the transformed coefficient series through order 12, solves the diagonal systems, verifies coefficient matching and the endpoint identities, checks the rational Gram congruence on explicit fixtures, builds the scalar square root and normalized orthogonal Taylor series and verifies their coefficient identities, and verifies the skew Cayley coefficients and exact projective polarization at the endpoint. The differential Gram identity was separately checked with exact symbolic rational functions in SymPy. The finite normality and denominator diagnostics are not extrapolated. No full regression, CI, independent mathematical review, or fresh verification of historical geometric inputs. No proof of the requisite complex period irrationality or either marked ordinary invariant rank. The determinant obstruction and structure-preserving construction are exact, but preserving a known quadratic relation is not proof of any missing linear period relation.
