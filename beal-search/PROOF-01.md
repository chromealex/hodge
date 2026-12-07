# Beal Search: exact reductions and coverage argument

## Scope
This is a proof of the mathematical reductions used in a finite search, not a proof of the Beal conjecture and not formal verification of the program. All exponents, bases and power values in the search are positive; the search allows exponents 2..127 only to support positive control tests. Beal targets must have all exponents greater than 2.

## Lemma 1: normalized exponent set
For each integer e > 2, either e has an odd prime divisor p or e is a power of 2 divisible by 4. In the first case b^e = (b^(e/p))^p; in the second b^e = (b^(e/4))^4. Replacing a base by a positive integral power preserves its prime support. Thus a primitive solution exists if and only if a primitive solution exists with all exponents in {4} union the odd primes. This is an infinite set. If the bound on the right-hand power is N, every base >=2 satisfies e <= floor(log2 N); base 1 can be represented by exponent 3. The four signatures tested here are a subset, not an exhaustive normalized exponent catalog.

## Lemma 2: pairwise coprimality
For A^x+B^y=C^z, if a prime divides two bases, the equality implies that it divides the third. Consequently gcd(A,B,C)=1 is equivalent to pairwise coprimality for exact solutions. In particular it is sound to discard a pair of enumerated bases if their gcd is greater than 1.

## Lemma 3: eliminate the most expensive coordinate
Fix the ordered exponents (x,y,z) and a positive bound N on C^z. Since both addends are positive, all three powers are at most N. Let k be an index of a smallest exponent. Enumerate the bases of the other two powers from 1 to floor(N^(1/e)) inclusive; recover the missing power W uniquely by rearranging the equality (sum if missing RHS; difference otherwise). Reject unless 1 <= W <= N. Check whether W is an exact e_k-th power by integer root and exact multiplication. This enumerates every possible solution within the specified bound. When the left exponents coincide, retaining only A<=B removes duplicate swaps and no unordered solutions. Otherwise the program covers all inequivalent left/right assignments for the selected exponent multiset.

## Lemma 4: residue sieve is necessary, not sufficient
For any integer modulus m>=2 let R_e(m)={a^e mod m : 0<=a<m}. An exact e-th power belongs to R_e(m). For selected coprime wheel factors, let M be their product. For an outer base a, determine all residues r modulo M of the inner base b for which the reconstructed W belongs to R_e(m) for every factor m. Each positive b has a unique residue r and occurs exactly once in the progression r+tM (zero residue starts at M). Thus an exact solution cannot be skipped by the wheel. Extra prime moduli are checked after forming the exact W. There is no probabilistic filter and no floating point root test. The final equality and gcd are checked again before output.

## Arithmetic
The C++ kernel restricts N<=10^36; 2N fits unsigned 128-bit arithmetic. Powers of enumerated bases are bounded by N. Integer root comparisons divide the limit by the base before multiplying, avoiding overflow. The largest possible base for exponents >=2 is 10^18, which fits uint64_t. JSON counters and the power limit are written as decimal strings to avoid loss of precision in consumers. Base bounds and hit bases are JSON integers (parse with an exact-integer parser, e.g. Python).

## Independent tests
Python enumerates small power sets with arbitrary-precision integers and compares the exact solution set with both the modular and unfiltered C++ paths. Tests include primitive solutions with exponent 2, nonprimitive controls, base 1, boundary inclusivity, adjacent sharding, high positive powers and invalid input rejection. This reduces implementation risk but is not a formal proof of code correctness or a mathematically independently reviewed finite certificate.
