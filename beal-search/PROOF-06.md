# PROOF-06 — finite audit of local solubility for distinct odd prime exponents

## Scope and status

Let x<y<z be distinct odd primes. We establish a finite sufficient audit for all-unit local solutions at odd primes, and execute it for all 120 triples with exponents at most 31. This is a local-solubility result, not a proof or disproof of Beal and not a claim of research priority. A local solution is not necessarily a positive integral solution.

## Lemma 1. Surjective power map

Let p be an odd prime. If at least one of x,y,z is coprime to p-1, the corresponding power map on F_p^* is surjective. If the free coordinate is C, choose A=B=1 and solve C^z=2. If the free coordinate is A, choose C=1, B=-1 and solve A^x=2; if B is free, interchange the addends. All three residues are nonzero. Thus a possible all-unit obstruction must have p congruent to 1 modulo each of x,y,z. Since p is odd and the exponents are distinct odd primes, this means p=1 mod 2xyz.

## Lemma 2. Additive character bound

Let H_e be the subgroup of nonzero e-th powers in F_p, d_e=gcd(e,p-1), and n_e=(p-1)/d_e. Let F_e(t)=sum_{u in H_e} exp(2 pi i t u/p). The indicator on F_p^* of H_e is the average of the d_e multiplicative characters trivial on H_e (cyclicity of F_p^*). For t nonzero, the trivial character contributes -1. Every nontrivial multiplicative character has Gauss sum of absolute value sqrt(p): expanding the square and substituting u/v=r gives p-1 for r=1 and -1 for r!=1 in the inner additive sum; the total is p by the vanishing sum of the nontrivial character. Hence |F_e(t)| <= (1+(d_e-1)sqrt(p))/d_e <= sqrt(p).

By additive character orthogonality the number T of triples (u,v,w) in H_x x H_y x H_z with u+v=w is
T = n_x n_y n_z/p + (1/p) sum_{t!=0} F_x(t) F_y(t) F_z(-t).
Parseval gives sum_t |F_e(t)|^2 = p n_e. Using the bound on F_x and Cauchy-Schwarz for the remaining factors yields
T >= n_x n_y n_z/p - sqrt(p n_y n_z).
In particular T>0 if (p-1)^4 > p^3 d_x^2 d_y d_z. Bernoulli's inequality yields (p-1)^4/p^3 >= p-4. Since d_x^2 d_y d_z <= x^2 y z, every p>x^2 y z+4 satisfies the sufficient condition. Every subgroup witness lifts to nonzero base residues by the definition of H_e.

## Theorem. Finite exceptional set

Combining Lemmas 1 and 2, the only odd primes that need explicit inspection for all-unit solubility are p=1 mod 2xyz with p<=x^2 y z+4. This is an upper bound on the possible exceptional set, not a necessary-and-sufficient analytic criterion. Enumerate these primes and find or exclude a triple of nonzero base residues. Since all exponents are odd, swapping the RHS coordinate can be achieved by negating one or both of the other base residues as appropriate; swapping addends is immediate. Therefore an all-unit witness for the sorted signature suffices for all six permutations.

## Corollary. Local solubility for 120 exponent multisets

For the 10 odd primes 3,5,7,11,13,17,19,23,29,31, choose any three distinct exponents: 120 multisets. There are exactly 88 exceptional (signature, prime) pairs in the above finite audit. Each has a nonzero witness, stored in results/proof-local-06.json. The independent verifier reconstructs the complete prime lists using an Eratosthenes sieve, verifies modular equations using exact BigInt exponentiation, and checks all six orientations. Thus all 120 multisets have all-unit solutions at every odd prime.

For each odd p, at least one exponent is not divisible by p; at the all-unit witness the derivative in that variable of A^x+B^y-C^z is nonzero modulo p. Fix representatives of the other variables and apply the ordinary simple-root Hensel lemma. This produces a solution in Z_p with all coordinates units, hence solutions modulo every power of p. There is no all-unit solution at p=2, by parity.

For every p (including 2) the three primitive branches with exactly one coordinate divisible by p are locally soluble: use the residue triples (0,1,1), (1,0,1), (1,-1,0), respectively. Fix the divisible variable at the integer p, and choose one of the two unit variables whose exponent is not divisible by p (possible because the exponents are distinct primes); fix the remaining unit at its indicated representative and lift the chosen variable by the simple-root Hensel lemma. The divisible coordinate has valuation exactly one, the other two valuation zero. All three resulting p-adic coordinates are nonzero. These are existence statements, not claims that every prescribed residue or valuation lifts.

Consequently the primitive local divisibility pattern at p=2 must have exactly one even base, and at odd p all four primitive patterns occur locally (all units, or exactly one divisible coordinate). No additional prime is forced to divide an individual base solely by the local equation and primitivity. Independent local solutions are not a single global solution.

## Universal warning: finite congruences alone cannot contradict the equation

For any finite list of positive integer moduli, choose M>=2 divisible by every modulus. The positive pairwise coprime bases A=M, B=M+1, C=M(M+1)+1 have residues (0,1,1) modulo M. Thus A^x+B^y=C^z modulo all the selected moduli, for arbitrary positive exponents. This is not a solution of the exact equality in general. It demonstrates that a finite collection of congruences, even with positivity, bases >1 and pairwise coprimality, cannot by itself rule out all candidates. Congruences combined with genuine global constraints may still contribute to a proof.

## Next mathematical boundary

To rule out primitive global integral points, pursue global restrictions, e.g. Frey curves and level-lowering for specific signature families, or explicit determination of rational points on suitable curves. The 2025 survey of Ratcliffe and Grechuk (doi:10.1016/j.exmath.2025.125688) is a starting point for selecting already solved and still open cases. No unproved conjecture or unreviewed claimed proof is assumed here. The above elementary character and Hensel arguments are written out for human review; no Lean verification has been performed.
