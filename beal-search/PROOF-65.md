# PROOF-65 — explicit residue-character independence certificates

Implement the Stage64 character test for degree-one good split primes.
For each prime p<=500, p=1 mod 3, p outside {2,3,13}, enumerate roots
v of the committed field polynomial, omega of X^2+X+1, and nonzero
square roots s of delta*(3*omega-1). The previously certified order
and discriminant results ensure each tuple defines a degree-one prime
of L and its conjugate has the opposite s. At good primes the tower
order is maximal: the polynomial index has support only 2,3,13;
the two quadratic defining discriminants are units there by Stage25.
Alternatively each integral tuple extends uniquely to a p-adic
embedding by simple-root Hensel lifting. The residue map is therefore
a genuine prime evaluation. Check numerator and denominator nonzero
before evaluating a ratio.

The known gP and gR from Stages40 and39 are evaluated by their integral
anti-norm factors. The cubic character is exponentiation to (p-1)/3
followed by comparison with 1,omega,omega^2. The selected independent
rows are [{"model":"864a1","witnesses":[{"p":19,"v":12,"omega":11,"s":4,"characters":[0,2]},{"p":19,"v":13,"omega":7,"s":1,"characters":[2,1]}]},{"model":"864b1","witnesses":[{"p":61,"v":7,"omega":13,"s":27,"characters":[0,2]},{"p":61,"v":7,"omega":47,"s":26,"characters":[2,2]}]},{"model":"864c1","witnesses":[{"p":7,"v":3,"omega":4,"s":2,"characters":[1,1]},{"p":7,"v":4,"omega":2,"s":2,"characters":[1,2]}]}].
All three pairs are thus independently certified as cube classes
in L*/L*^3. For a1,b1 both are ordinary virtual units by earlier
support proofs. For c1 neither may be counted as ordinary; their
valuation vectors are independent by Stage40. No new global element
is constructed and these independence results agree with the earlier
local proofs. No basis of integral relative units is certified.
The bounded degree-one scan is not a Chebotarev completeness
certificate or an ideal-class generation certificate.

Executed exact BigInt modular arithmetic in the connector.
All prime tests use trial division, all roots are evaluated directly,
and character multiplicativity is checked on nine combinations per
accepted tuple; conjugate characters are checked for each factor.
The complete accepted rows and independent witnesses are retained.
Standalone Node was not separately executed. Counts:
[{"model":"864a1","primePairChecks":46,"skips":0,"conjugateChecks":92,"productChecks":414,"rank":2,"witnesses":[{"p":19,"v":12,"omega":11,"s":4,"characters":[0,2]},{"p":19,"v":13,"omega":7,"s":1,"characters":[2,1]}],"ordinaryBoth":true,"unitBasisCertified":false},{"model":"864b1","primePairChecks":52,"skips":0,"conjugateChecks":104,"productChecks":468,"rank":2,"witnesses":[{"p":61,"v":7,"omega":13,"s":27,"characters":[0,2]},{"p":61,"v":7,"omega":47,"s":26,"characters":[2,2]}],"ordinaryBoth":true,"unitBasisCertified":false},{"model":"864c1","primePairChecks":48,"skips":0,"conjugateChecks":96,"productChecks":432,"rank":2,"witnesses":[{"p":7,"v":3,"omega":4,"s":2,"characters":[1,1]},{"p":7,"v":4,"omega":2,"s":2,"characters":[1,2]}],"ordinaryBoth":false,"unitBasisCertified":false}]
Next generalize the input to externally certified compact factors,
then combine the residue matrix with ordinary localization and actual
ideal-support checks. No new numerical class bound, obstruction
rank or Selmer bound; all four cases open. Mac BNF untouched.
