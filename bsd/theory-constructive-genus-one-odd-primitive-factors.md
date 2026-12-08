# BSD — two odd-valuation primitive factors on an infinite prime-index progression

Follow-up to theory-constructive-genus-one-denominator-sequence.md at f50aedb5. We strengthen the earlier two-prime denominator conclusion to the squarefree part itself on an infinite, explicitly prescribed prime-index subsequence. The proof uses a single modular division-polynomial witness and periodicity, not a census of specialized curves. No assertion of originality, exact rank two for infinitely many fibers, analytic rank, odd-primary Sha finiteness, or BSD is made.

## 1. Setting and conclusion

Retain d=187 and the integral curve
    H: Y^2=X(X+2d)(X+8d),
    P=(9d,3d^2)=(1683,104907).
The point P has infinite order by the preceding Nagell-Lutz argument. For positive odd k, write
    X(kP)=d*t_k^2, t_k=m_k/n_k>0,
with m_k,n_k coprime positive integers. Full 2-Kummer gives
    t_k^2+2=11u_k^2, t_k^2+8=17v_k^2
for rational u_k,v_k. For admissible k, the previous note proved
    D_k=(m_k-2*n_k)*(m_k+2*n_k),
    b_k=sf(D_k/5),
    rank E_(5610*b_k)(Q)>=2.
Here D_k is the positive denominator of the x-coordinate in the 2-isogenous sequence as defined in that note, and sf is the positive squarefree representative of a positive rational square class.

**Proposition.** There are infinitely many prime indices l=41 mod 578880 for which t_l lies in a fixed bounded real interval inside (2,infinity), all admissibility conditions hold, and each of the two coprime positive factors of D_l/5 has a prime divisor of odd valuation. In particular omega(b_l)>=2, both such primes are primitive denominator divisors, and their reduction order for P on H is exactly 4l. Different prime indices give disjoint variable prime supports. This does not claim that omega(b_l)=2.

## 2. Admissibility on the progression

At 2 and 3 the integral model of H has singular special fiber, but the reduction of P is nonsingular and of order two in the smooth-point group. Indeed it is (1,1) modulo 2 on y^2=x^3, where the x partial derivative is nonzero, and (0,0) modulo 3 on y^2=x(x-1)^2, where the x partial derivative is nonzero. Negation fixes these respective points. Reduction on points with nonsingular reduction is a group homomorphism to the smooth group of the cubic. Thus for odd k the reduction of kP equals that of P at each place. The identity X(kP)=d*t_k^2, with d a unit at both places, implies t_k is a 2-adic unit and t_k belongs to 3 Z_3.

At 5, H has good reduction and P has order four modulo 5: its x-coordinate is 4d modulo 5, and the duplication formula from the preceding note gives 2P=(0,0) modulo 5. For k=1 mod 20, (k-1)P lies in the second formal-group neighborhood at 5, since 4P lies in the first and multiplication by 5 maps the first into the second. Translation by P on the smooth integral elliptic curve implies X(kP)=X(P) mod 25. Consequently (t_k^2-4)/5=1 mod 5 in Z_5, hence is a 5-adic square and has valuation zero. Both the oddness and k=1 mod 20 requirements hold for k=41 mod 578880.

The arguments at 11 and 17 in the preceding note continue to give t_k^2-4 a local unit at those primes. In the real identity component of H(R), P corresponds to an irrational angle since P is nontorsion. Choose an open arc around P on which t_k=sqrt(X(kP)/d) belongs to a fixed bounded interval inside (2,infinity). Vinogradov's equidistribution for prime multiples of an irrational angle in a fixed reduced progression gives infinitely many such primes l=41 mod 578880, since gcd(41,578880)=1. See Bhakta, Loughran, Rydin Myerson and Nakahara, The elliptic sieve and Brauer groups, Proc. London Math. Soc. (2023), https://doi.org/10.1112/plms.12520, section 3.5 (published HTML checked). The qualitative version suffices. No density estimate for squarefree twist parameters is implied.

## 3. Division-polynomial normalization and cancellation

Let psi_j be the usual division polynomials of H and
    W_j=psi_j(P), Phi_j=X(P)*W_j^2-W_(j-1)*W_(j+1).
They are integers and X(jP)=Phi_j/W_j^2 for j>0. For odd j, Phi_j/d is a nonnegative rational square, because X(jP)=d*t_j^2. In fact Phi_j=d*c_j^2 for a positive integer c_j: d is squarefree and the valuation of the rational square Phi_j/d cannot be negative at a prime dividing d (it would be at least -1 and even), nor at any other prime.

Put g_j=gcd(c_j,abs(W_j)). Then m_j=c_j/g_j and n_j=abs(W_j)/g_j. Every prime of g_j is a bad-reduction prime of the displayed integral H model: at a good prime an integral point's division-polynomial numerator and denominator cannot have a common factor. See Ayad's theorem as stated in V. Mahe, Prime power terms in elliptic divisibility sequences, arXiv:1002.4202, Theorem 2.2.1, p.7 (PDF index 6, visually checked); we use only the no-cancellation assertion at a good prime. The discriminant of H is supported on 2,3,11,17, as follows from its three roots. Therefore every prime of g_j is among 2,3,11,17. No exact formula for bad-prime cancellation is required.

## 4. A modular certificate at p=2161

Take the auxiliary prime p=2161 (primality checked exactly). All of -1,2,3,5,11,17 are quadratic residues modulo p: Euler's criterion gives their 1080th powers equal to 1. Thus g_j is a nonzero square modulo p, and dividing by 5 preserves quadratic-residue status. Negating either c_j or W_j merely exchanges the two expressions c_j +/- 2 W_j up to sign, and -1 is a square.

The reduction of P on H(F_p) has exact order 268=4*67. The checks are
    4P=(314,1250), 134P=(0,0), 268P=O
in H(F_2161). Hence Silverman's periodicity theorem for division polynomials over finite fields gives a period dividing
    268*(2161-1)=578880.
Reference: J. H. Silverman, p-adic properties of division polynomials and elliptic divisibility sequences, Math. Ann. 332 (2005), 443-471, https://arxiv.org/pdf/math/0404412, Theorem 1 and Corollary 9 (PDF indices 1 and 5 visually checked). The usual division-polynomial convention may differ by the sign (-1)^(j-1) from the local-parameter normalization in that paper; the displayed period is even, so the same period is valid. In particular W_j and Phi_j are periodic modulo p with that period.

At j=41 the exact modular calculation gives
    W_40=968, W_41=930, W_42=1623,
    Phi_41=854=187*975^2 mod 2161.
Also 41P=(1670,1020) modulo p, independently checking Phi_41=1670*930^2. The two residues
    975-2*930=-885, 975+2*930=2835
both have 1080th power 2160 mod p. Thus both are nonzero quadratic nonresidues. For any j=41 mod 578880, c_j is one of +/-975 modulo p and W_j=930 modulo p. Because g_j and -1 are squares, both m_j-2*n_j and m_j+2*n_j are nonzero quadratic nonresidues mod p, irrespective of the signs involved in taking positive numerators and denominators.

For reproducibility the finite witness was checked by exact finite-field group addition and the following standard division-polynomial recurrence (all arithmetic modulo 2161). Set x=1683,y=104907,a=10d,b=16d^2, b2=4a,b4=2b,b8=-b^2. The initial values are
    W_0=0, W_1=1, W_2=2y,
    W_3=3x^4+b2*x^3+3*b4*x^2+b8,
    W_4=W_2*(2*x^6+b2*x^5+5*b4*x^4+10*b8*x^2+b2*b8*x+b4*b8).
These are 197,823,1328 for W_2,W_3,W_4 modulo 2161. For larger indices use
    W_(2h+1)=W_(h+2)*W_h^3-W_(h-1)*W_(h+1)^3,
    W_(2h)=W_h/W_2*(W_(h+2)*W_(h-1)^2-W_(h-2)*W_(h+1)^2).
The divisor W_2 is invertible modulo p. The witness was found by a small modular search; the infinite-prime conclusion follows from periodicity and equidistribution, not extrapolation. No factorization of the huge rational-coordinate numerators at index 41 or of any specialized curve was needed.

## 5. Odd valuations in BOTH primitive factors

For the selected prime indices l, the preceding exact denominator formula applies. Because m_l,n_l are odd and coprime, the two positive factors m_l-2*n_l and m_l+2*n_l are odd and coprime. The earlier formal-group valuation identity at 5 gives v_5(D_l)=v_5(D_1)+v_5(l)=1, since D_1=5 and l!=5. Alternatively this follows directly from t_l^2-4 having valuation one and n_l being a 5-adic unit.

Divide the unique factor containing 5 by 5, and leave the other unchanged. Call the resulting positive coprime integers A_l,B_l. Their product is D_l/5. Both are still nonzero quadratic nonresidues modulo 2161 by section 4. Therefore neither is a perfect square in Z. Each has at least one prime divisor of odd valuation. As the factors are coprime, these primes are different and both survive in b_l=sf(D_l/5).

Every prime dividing D_l/5 is outside 2,3,5,11,17 and has exact reduction order 4l for P, by the proof in the preceding denominator-sequence note (the argument uses t_l^2=4 mod q and the duplication formula). Thus the two odd-valuation primes are primitive and satisfy q >= (sqrt(8l)-1)^2. For distinct prime indices, these supports cannot intersect. Consequently the proposition produces infinitely many distinct twists with at least two new squarefree prime factors without needing the earlier Faltings argument to discard repeated square classes.

## 6. Scope and actual verification

The improvement is from two distinct primitive denominator primes to two distinct primitive primes of ODD valuation on an infinite prime-index subsequence. It does not bound omega(b_l) above. In particular it does not prove infinitely many semiprime b_l or nonsingularity of the residual Monsky matrix. The modular certificate was checked using exact integer arithmetic, modular scalar multiplication, the division-polynomial recurrence and Euler's criterion. The proof has not been independently machine-formalized. No large-index point search, factorization census, or independent analytic-rank computation was performed.

The precise conjecture-level gap remains: an independent upper bound for the specialized rank or a theorem forcing the residual Selmer matrix nonsingular infinitely often, together with the analytic rank comparison. General BSD and the original restricted rank-two converse remain open in this investigation.
