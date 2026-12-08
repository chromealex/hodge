# BSD — the fixed CM intermediate field has class number one

Follow-up to theory-constructive-genus-three-cm-class-selmer.md at f1d7c287. We determine the full ordinary class group of the fixed degree-12 field B, by a small, exact Minkowski certificate independent of GRH. We also give the discriminant of the degree-24 field F and reduce its 13-class calculation to the odd CM characters. The large field class number itself remains unknown. No complex rank-two converse, Sha[13] vanishing for the large curve, or BSD proof is claimed.

## 1. Fixed field and CM reciprocity

Keep K=Q(i), lambda=1+i, pi=3+2i, pibar=3-2i. As established in the previous note,
    B=K(r), f_rev(r)=r^6+(-11+10i)r^4+(7-4i)r^2+pi=0,
is the degree-six extension obtained by adjoining the x-coordinate of a nonzero point of E_1[pi], or equivalently its reciprocal r. The field F=K(E_D[pi]) is a cyclic degree-twelve extension of K containing B, with Galois action chi_D on E_D[pi]. Its quotient modulo the sign subgroup is independent of the quadratic twist D.

We identify B with the ray class field of K of modulus lambda^2*pi. The standard CM Frobenius description for E_1:y^2=x^3-x sends a prime ideal away from 2 and 13 to its primary generator alpha (the unique generator congruent to 1 modulo lambda^3), reduced modulo pi on E_1[pi]. This is the CM theorem with the indicated differential action of i. See E. Kowalski, Analytic problems for elliptic curves, section 3, equation (3.24), https://people.math.ethz.ch/~kowalski/analytic-pbs.pdf (search excerpt checked, not a full PDF review), and the main theorem of CM for the prime-ideal statement (B. Conrad, https://math.stanford.edu/~conrad/vigregroup/vigre04/mainthm.pdf, Theorem 3.5). In particular the inert prime generator is -p. The sign quotient is identified with the squares in F_13^* by alpha -> alpha^2 mod pi, with i=5 mod pi. If a generator is congruent to 1 modulo lambda^2 and pi, the unit needed to make it primary is +/-1, so its squared residue is one. Thus by reciprocity and Chebotarev this character factors through the ray class group for lambda^2*pi. The latter has order
    #(O_K/lambda^2)^* * #(O_K/pi)^* / 4 = 2*12/4=6.
Here K has class number one, and its four units inject into the combined residue group. Since B has degree six, it is the entire ray class field of that modulus.

The inertia at pi is the whole group C6 (also follows from the Eisenstein polynomial). The inertia at lambda has order two: quotienting it out gives the ray class field of modulus pi, of degree 12/4=3. The nontrivial inertia character at lambda has conductor exponent two, since (O_K/lambda)^* is trivial. All five nontrivial characters are ramified at pi with exponent one; three are ramified at lambda with exponent two. By the conductor-discriminant formula for abelian number fields (J.S. Milne, Class Field Theory, Theorem 3.25, https://www.math.ucsd.edu/~csorense/teaching/math204B_W19/Milne_CFT.pdf, theorem search excerpt checked),
    d_(B/K)=lambda^6*pi^5,
    |disc(B/Q)|=4^6*2^6*13^5=97332232192.
In the cubic quotient unramified at lambda, Frobenius at lambda is represented by 1+i modulo pi, up to Gaussian units. Its residue is 6, whose fourth power has order three. Hence its residue degree in B is three, so there is exactly one prime of B above 2, of norm 8 (e=2 over K, f=3, g=1). Above pi there is exactly one prime of norm 13. At pibar, the primary generator 3-2i has residue 6 mod pi, with square 10 of order six, so there is no prime of small norm above pibar.

## 2. Exhaustive Minkowski reduction

B has degree twelve, signature (0,6). Minkowski's theorem (Milne, Algebraic Number Theory, Theorem 4.3, https://www.jmilne.org/math/CourseNotes/ANT301.pdf, theorem search excerpt checked) gives one integral ideal of norm at most
    M=(4/pi_real)^6*(12!)/(12^12)*sqrt(97332232192)=71.4086898...
in each ideal class. The script certifies M<72 by an exact integer inequality using pi_real>314/100, so the approximate decimal is not used as a proof.

For an unramified prime ideal of K with primary generator a+bi, residue degree in B is the multiplicative order of (a+5b)^2 mod 13. Its absolute prime norm is (a^2+b^2)^f. All candidates of norm <=71 are exhausted by rational primes <=71, and for inert primes only p=3,7 can even have p^2<=71. For split primes use a positive odd coordinate a, an even coordinate b and the primary sign making a+b=1 mod 4, together with the conjugate. The script enumerates this finite list and computes the exact orders and norms. The only prime ideals in B of norm <=71 are:
    norm     count
      8        1
     13        1
     41        6
     61        6.
At 41 the splitting ideal of K has generator 5+4i, at 61 it is -5+6i. Both square residues are one; their conjugates do not split completely. Thus these are two orbits of six prime ideals each. No prime ideal of smaller norm than 8 exists, and the ramified cases and conjugate prime over 13 were included separately above.

## 3. Explicit principal generators

All required prime ideals are principal by the following exact norm certificate. The integral element r has relative norm pi and absolute norm 13, proving that the prime over pi is principal. Also
    |Nm_(B/Q)(r-1)|=64=8^2,
    |Nm_(B/Q)(r-i)|=512=8^3.
Since there is a unique prime of norm 8 above 2, these two elements generate its second and third powers, so their quotient generates the prime itself. The quotient is integral because its ideal is integral; no assumption that Z[i][r] is the maximal order is used.

For the other two prime orbits take
    g_61=r^2+(1-i)r+i,
    g_41=(-2-i)r^2+(-2-2i)r+2-i.
Their exact relative norms are 320-384i and -20480-16384i respectively. Their absolute norms are
    249856=61*8^4,
    687865856=41*8^8.
The factorization of these principal ideals therefore consists of a power of the already principal prime above 2 and exactly one prime of norm 61 or 41, respectively. It follows that one prime in each orbit is principal; Galois conjugation makes all six primes in each orbit principal. Since every class has an ideal of norm at most 71, all classes are trivial:
    Cl(B)=0, h_B=1.
This is a proof about the maximal order, even though the displayed elements lie in the suborder Z[i][r]. It does not require the index of that suborder.

For reproducibility, the norm calculation uses s=r^2 with minimal polynomial
    s^3+A*s^2+B0*s+C=0,
    A=-11+10i, B0=7-4i, C=pi.
The relative norm down the quadratic step sends a*r^2+b*r+c to (a*s+c)^2-b^2*s. Its norm from K(s) to K is the determinant of its multiplication matrix on 1,s,s^2, reducing s^3=-A*s^2-B0*s-C. All operations are in Gaussian integers; the accompanying JS script checks the five exact norm identities and the splitting list, as well as the rational Minkowski inequality. The coefficients were found by finite search for small elements, but the displayed identities are a deterministic proof, not a class-number estimate or an empirical fit.

## 4. Discriminant of the remaining field

For the fixed large even squarefree D of the previous note, F=K(E_D[pi]) has CM character chi_D=chi_1 times the quadratic character of K(sqrt(D))/K. At pi the inertia has order 12 by the preceding explicit Eisenstein result; the other prime pibar has unramified etale action. The conductor exponent at pi for each of the eleven nontrivial powers is one (tame ramification). At each odd rational l|D the quadratic twist character is ramified of conductor exponent one at every prime of K over l, whereas the base character is unramified. Thus exactly the six odd powers of chi_D are ramified there.

At lambda, the base CM character on inertia has order four and conductor exponent three, by the primary-generator description modulo lambda^3; its square has exponent two and its fourth power is unramified. The local quadratic extension K_lambda(sqrt(D))/K_lambda has conductor exponent four. To see the latter, D=2 times an odd integer, so the two quadratic extensions Q_2(sqrt(D)) and Q_2(sqrt(-D)) both have discriminant exponent three, whereas Q_2(i) has exponent two. They are distinct, and the local biquadratic conductor-discriminant formula gives discriminant exponent 3+3+2=8 over Q_2. The tower formula over K_lambda then gives relative discriminant exponent 8-2*2=4 (residue degree one); for a quadratic extension this is also its conductor exponent. Consequently each odd power of chi_D has conductor exponent four at lambda (the lower-conductor base factor cannot cancel the top ramification), the three powers with exponent 2 mod 4 have conductor exponent two, and the other powers are unramified. Reduction of Gaussian unit values modulo pi is injective, so these statements about the finite CM character are unchanged modulo 13. Equivalently the base and twist local characters have values in the group of order four on inertia. Applying conductor-discriminant gives
    d_(F/K)=lambda^30*pi^11*product_(l|D,l odd)(l)^6,
    |disc(F/Q)|=4^12*2^30*13^11*(D/2)^12=2^42*13^11*D^12.
Here (l) means the principal ideal of K, with norm l^2 whether l splits or is inert. This is a discriminant of the field, not of the polynomial order. For the actual D it has 630 decimal digits (the script reports the exact digit count). Therefore direct Minkowski enumeration for F is not a practical continuation of the method that succeeds for B.

## 5. Consequences for the 13-Selmer criterion

Write A_F=Cl(F)/13 and G=Gal(F/K)=C12. By the previous note the desired quantity c is dim Hom_G(A_F,E_D[pi]), and
    dim Sha(E_D/Q)[13]=c-1, c>=1.
The involution tau generating Gal(F/B) acts trivially on the plus part and by -1 on the minus part. Extension and norm on class groups identify the 13-primary plus part with the 13-primary class group of B, since the two composites are multiplication by 2 and 1+tau, respectively. Because h_B=1, the entire 13-primary class group of F is in the minus part. In particular only the six odd characters of C12 can occur. The exact sufficient relative class-number test of the previous note now simplifies to
    v_13(h_F)=1 => c=1 => Sha(E_D/Q)[13^infinity]=0.
Indeed h_B=1 and c>=1. Even if the valuation exceeds one, the desired single eigenspace can still have dimension one; the valuation test is sufficient, not necessary. No estimate bounding h_F or its desired eigenspace is established here. We have eliminated the intermediate-field class number exactly, not computed the giant relative class group.

A natural next step is a character-specific elliptic-unit calculation or another exact 13-primary class-group algorithm in the relative extension. One must certify the correct eigenspace; approximate analytic class numbers or a conditional CAS result without certification are not proof. In particular the existence of the known everywhere-unramified cyclic extension proves 13|h_F but does not prove that the 13-part has order exactly 13.

## 6. Handoff

- New unconditional fixed-field theorem: explicit ray class description, exact discriminant, finite Minkowski reduction, and full class number one. All five norm identities, the finite splitting orders, the candidate-prime list and the integer bound M<72 were executed and checked. Standard CM and class-field inputs as cited; no claim to independently reprove those theorems.
- Additional discriminant formula for F and elimination of its entire even-character 13-class sector. The script evaluates the exact discriminant formula for the given D. The remaining large class-group dimension is not computed.
- No repository-wide test suite, PARI/Magma class-group computation or proof assistant was run. No new analytic rank result, Sha[13^infinity] vanishing for the large curve, or general BSD proof. No priority claim.
