# BSD — degree-eight subfield and one-sided certified class-rank algorithm

Follow-up to theory-constructive-genus-three-cm-local-logarithm.md at 2f257080. We obtain a further exact decomposition of the relevant class group, explicit absolute polynomials and their discriminant factorizations, and a one-sided class-group certification algorithm. This is a more economical sufficient computation, not a computed class rank for the large field. We also audited elliptic-unit bounds: they provide potential character-specific index control, but we have no computed index for this character. No new Sha vanishing, complex rank result or general BSD proof is claimed.

## 1. Rank, not order, suffices

Retain the fixed large D and cyclic extension F/K, K=Q(i), pi=3+2i, G=C12, with faithful character chi on E_D[pi]. We have established c=dim Hom_G(Cl(F)/13,E_D[pi]) >=1, c odd, and dim Sha(E_D/Q)[13]=c-1. Thus any unconditional upper bound c<=2 suffices for triviality of the entire 13-primary Sha. In particular write r_F=dim Cl(F)/13. It suffices to show r_F<=2 even if the 13-adic valuation of h_F is very large. An upper bound on the number of cyclic factors divisible by 13 is weaker than a bound on their orders.

## 2. A new explicit subfield of absolute degree eight

Let H be the unique order-three subgroup of G, C=F^H. The degree-twelve relative polynomial from the earlier note is
    g_D(z)=z^12+(44-40i)D^2 z^8+(112-64i)D^4 z^4-64*pi*D^6.
The root z generates F over K. The three roots of the cubic polynomial in z^4 are distinct (the discriminant computation below also implies separability), and H acts transitively on them: the degree of z^4 is three by the relative irreducibility of g_D (and its stabilizer has order four). Thus
    Nm_(F/C)(z)^4 = 64*pi*D^6.
Since D is even, put d=D/2 and w=Nm_(F/C)(z)/(4D). Then w^4=pi*d^2. The quartic is Eisenstein at pi because D is prime to 13. It follows that C=K(w). Over Q its explicit polynomial is
    P_C(x)=x^8-6*d^2*x^4+13*d^4.
Indeed i=(w^4/d^2-3)/2 is recovered, so w generates C over Q. Its degree is eight. The field F is the compositum BC, since B=F^(order-two subgroup), and the fixed subgroups have trivial intersection. This gives another explicit relative description, in addition to the prior quadratic tower over B.

For completeness the three nontrivial characters of C/K are the powers chi^3,chi^6,chi^9. By the local conductor exponents computed in the fixed-class-number note their exponents at lambda=1+i are respectively 4,2,4, at pi each is 1, and at every odd rational l|D exactly the first and third are ramified with exponent 1 at each prime above l. Hence conductor-discriminant gives
    |disc(C/Q)|=4^4*2^10*13^3*(D/2)^4=2^14*13^3*D^4.
This is a 210-digit field discriminant, compared with the 630 digits for F. It is still large; no class-number computation is assumed easy.

## 3. Exact faithful-sector subtraction

Over F_13 all 12 characters are distinct and split. Fix the labeling chi^j, 0<=j<12. From h_B=1 the even-character components of Cl(F)/13 vanish. Extension and norm for the cyclic degree-three extension F/C give
    (Cl(F)/13)^H ~= Cl(C)/13,
because their composites are multiplication by 3 and the sum over H, and 3 is invertible mod 13. This identifies the H-invariants exactly, without any class-number relation conjecture. Thus r_C=dim Cl(C)/13 is the sum of the multiplicities of chi^3 and chi^9 (the even components in C are zero). Consequently
    r_F-r_C = sum_(j in {1,5,7,11}) dim (Cl(F)/13)(chi^j).
In particular c<=r_F-r_C. The sufficient condition improves to
    r_F-r_C<=2 => c=1 => Sha[13^infinity]=0.
It still concerns a global class-group calculation. It removes the two order-four odd characters even if their class groups are large. It does not bound any of the four faithful components individually or assert that they are equal.

## 4. Absolute polynomial and exact discriminant support

The real and imaginary parts of g_D are
    R=x^12+44D^2*x^8+112D^4*x^4-192D^6,
    I=-40D^2*x^8-64D^4*x^4-128D^6.
At z, I(z) is nonzero (its degree is less than the relative minimal polynomial). Thus i=-R(z)/I(z) lies in Q(z). The absolute polynomial R^2+I^2 is irreducible of degree 24, namely
    P_F=x^24+88D^2*x^20+3760D^4*x^16+14592D^6*x^12
             +9984D^8*x^8-26624D^10*x^4+53248D^12.
Direct exact resultant computations at parameter one give
    disc(P_F at D=1)=2^564*13^11,
    disc(P_C at d=1)=2^32*13^3.
The root scaling by sqrt(D) and sqrt(d) gives respectively
    disc(P_F)=2^564*13^11*D^276,
    disc(P_C)=2^32*13^3*d^28.
The scaling exponents are n(n-1)/2 at n=24 and n=8. These are polynomial discriminants, not field discriminants. Comparing with the field discriminants yields the exact order indices
    [O_F:Z[z]]=2^261*D^132,
    [O_C:Z[w]]=2^7*d^12.
Most importantly, every possible prime divisor of either polynomial discriminant is in the known list of prime divisors of 13D. We can provide this list to maximal-order initialization rather than asking a CAS to factor huge unstructured polynomial discriminants. The supplied JS test computes the two base discriminants by exact fraction-free determinant of Sylvester matrices, checks the index formulas and the character labeling, and exhaustively checks the implication on 15625 small illustrative dimension tuples. The general implication is the linear-algebra argument above, not the finite dimension tests.

## 5. One-sided computational certification

The current PARI/GP official documentation, General number fields, section bnfcertify (https://pari.math.u-bordeaux.fr/dochtml/html-stable/General_number_fields.html#bnfcertify), explicitly says that bnfcertify(bnf,1) certifies that the actual class group is a quotient of the computed one; unlike the full certificate it does not require the fundamental units. The same documentation warns that bnfinit without subsequent certification is provisional (GRH-dependent). Its nfbasis, nfinit and nfcertify sections describe specifying the primes for maximal-order computation and certifying the result.

Let A be the finite abelian group reported by bnfinit for F. If bnfcertify(bnf,1) returns 1, the quotient property implies the exact inequality
    r_F <= dim A/13 = #{j : 13 divides bnf.cyc[j]}.
No fundamental-unit index, exact class number, or correct identification of individual ideal generators is needed for this abstract rank bound. A quotient certificate is sufficient even when A has extra cyclic factors. If the bound u<=2 is obtained, our previous results imply c=1. If u>2, and the class group of C can be fully certified with rank r_C, then the stronger test u-r_C<=2 suffices. For subtraction it is essential to have an EXACT rank or independent LOWER bound for C: a quotient upper bound for C cannot be subtracted from an upper bound for F. The driver uses full bnfcertify on C only in relative mode and only if the simpler criterion fails. Both tests retain the known lower bound c>=1 as a consistency check. If neither sufficient test passes, the output is inconclusive, not a proof of nonzero Sha.

The new GP driver bsd/genus-three-cm-class-bound.gp has three explicit modes:
    gp -q bsd/genus-three-cm-class-bound.gp
    BSD_MODE=quotient gp -q bsd/genus-three-cm-class-bound.gp
    BSD_MODE=relative gp -q bsd/genus-three-cm-class-bound.gp
The default checks the prime factorization and polynomial discriminants only. The other modes initialize the maximal order with the full known prime list, require the expected field discriminant and successful nfcertify, compute a provisional class group, and demand a successful quotient certificate before printing any unconditional conclusion. The relative mode additionally requests the fully certified C rank if necessary. A run can be very expensive, fail, or never obtain a certificate within practical resources. No runtime or memory guarantee is made. The GP executable was not available in the execution environment for this stage; the driver is supplied for local use and has NOT been executed or syntax-tested in GP. Only the exact JS checks and an independent SymPy discriminant computation were executed. No class-group value for F or C has been obtained.

## 6. Elliptic-unit audit and the remaining task

Elliptic units are a natural candidate for controlling this particular character rather than computing all class groups. Rubin's Euler Systems, chapter II section 3, Theorem 3.1 (https://swc-math.github.io/notes/files/99RubinES.pdf, search excerpt retrieved) gives class-group character divisibility by an appropriate elliptic-unit index under its hypotheses, including conditions at primes above p. We have not established an effective value or upper bound for the relevant character index, nor independently checked every hypothesis and normalization for an application of this theorem to our field. In particular knowing the rank-one unit space and its local logarithm does not bound the global elliptic-unit index. We therefore do not invoke that result to claim a class-group bound. The exact quotient algorithm above is an alternative independent route.

## 7. Handoff

- New mathematical results: explicit degree-eight field C, discriminant, exact faithful-sector rank identity, and sufficient certified upper-rank tests. Explicit absolute polynomials for F and C and their complete polynomial discriminant factorizations.
- Added exact JS regression and opt-in GP computation driver. Executed JS checks (including 15625 character-dimension instances) and independent symbolic base discriminants; PASS. GP unavailable here, driver not run. No repository-wide test suite or formal proof checker was run.
- Remaining: obtain a certified upper bound for F, or for its faithful-character sector. The algorithm is prepared, not completed. No claim of large-curve Sha[13] vanishing, complex analytic rank equality, infinite analytic rank-two family, full leading-term BSD or general BSD. No priority claim.
