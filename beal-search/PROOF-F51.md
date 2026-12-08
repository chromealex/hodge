# PROOF-F51 — exact local factors and rational torsion bound

For the F50 quartic (conditional on its identification with the required modular curve), the projective gradient ideals in all three affine charts over F3 and F5 are unit ideals, certified by Groebner bases. Thus the displayed plane quartic has smooth proper reduction at both primes and genus three. Its Jacobian has good reduction there.

Enumerate the disjoint charts (a:b:1), (a:1:0), (1:0:0) over each of F_p, F_{p^2}, F_{p^3}. The extension fields are represented by polynomial quotients by monic irreducible polynomials selected using SymPy. All evaluation is exact modular integer arithmetic. Executed counts at p=3: 4,28,28; p=5: 6,36,126.

For s_n=p^n+1-N_n, Newton's identities give c_0=1 and k*c_k=-sum_{i=1}^k c_{k-i}s_i. The functional equation determines the remaining coefficients. L_3(T)=1+9T^2+27T^4+27T^6; L_5(T)=1+5T^2+25T^4+125T^6. Evaluating at 1 gives orders 64 and 156. See https://magma.maths.usyd.edu.au/magma/handbook/text/1471 for the standard point count conversion.

At a good prime p, reduction is injective on prime-to-p rational torsion. At 3 the prime-to-3 part divides 64; at 5 the prime-to-5 part divides 156. Together these exclude both 3 and 5 primary torsion and all odd primes, and bound the 2-primary order by gcd(64,156)=4. Thus rational torsion order divides 4. This does not bound the free rank. No point classification, new Beal exclusions, or independent verification of the F50 modular interpretation is claimed. Next: determine rational 2-torsion using bitangents or descent, and certify a rank upper bound. Mac BNF untouched.

Execution: Python/SymPy local point-count script ran successfully; no Sage/Magma rank computation. The F49 counts are unchanged.
