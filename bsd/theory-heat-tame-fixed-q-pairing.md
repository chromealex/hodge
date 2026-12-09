# BSD heat — remove p-division from the tame pairing at a fixed conductor

Continuation of d4bbb8f8a10f386346cdba7f3083cf1bdd51e8a7, including the parallel mod-p nonvanishing transfer analysis. Goal: construct the p-independent quantity requested in its Section 4.1. We do so at fixed q, not uniformly over q, and do not claim a proof of Sha finiteness.

## 1. Statement

Let E=E34:y^2=x^3-1156x, K=Q(i), q split and good, q>=5, N=#E(F_q), and choose lambda above q. Let p>=5 be good, p|(q-1)/2, p not dividing N. In particular q!=p. Use the marked nontorsion Gaussian points Xplus,Xminus and their denominator generators d_X from HEAT-033. Write z=-x/y near the identity. Define in the local field

    W_q(X)= z([N]X)/(Psi_N(X)*d_X^(N^2)).

This depends on q, lambda, X, not p. The points [N]X are nonidentity formal points since the reduction has order dividing N. The denominator is nonzero since X is nontorsion. In the E34 setting q does not divide N: all rational 2-torsion reduces faithfully, so 4 divides N, and the Hasse bound implies N<2q for q>=7 (at q=5 a direct count suffices); hence q cannot divide N. (The Hasse inequality q+1+2sqrt(q)<2q holds for q>=7.) At a point with finite nonidentity reduction R, the local ratio z([N]X)/Psi_N(X) is a unit with reduction N/(D Psi_N(R)), where D is the invariant derivation D x=2y, D y=3x^2-1156. At a formal point X, the ratio is z(X)^(N^2) times a unit reducing to a sign. In both cases W_q(X) is a unit. Let W_q=bar W_q(Xplus)/bar W_q(Xminus) in F_q^*. Let log_g be the discrete logarithm for a primitive root g. Then the actual pairing as defined in HEAT-033 (Jaswal Definition 4.1, equation 4.1) satisfies

    4 N^2 j_(q,p) = log_g W_q mod p.                 (1)

This holds simultaneously for every admissible test prime p at a FIXED q. The definition of W_q is arithmetic, not a CRT lift of previously computed residues.

## 2. Proof

Let Y be the unique local p-division of X, by good reduction, p!=q, p not dividing N. It is nontorsion. Use the classical multiplication chain rule for division polynomials, twice:

    Psi_N([p]Y) Psi_p(Y)^(N^2)
      = Psi_(Np)(Y)
      = Psi_p([N]Y) Psi_N(Y)^(p^2).

Here every factor is nonzero. Work in K_lambda^*/(K_lambda^*)^p. In this quotient the p^2-power disappears. Since [N]Y is formal, the standard Laurent expansion for odd p gives Psi_p([N]Y)=p z([N]Y)^(1-p^2) times a principal unit. Principal units are p-th powers at q != p by Hensel. The formal multiplication law yields z([N]X)=p z([N]Y) times a principal unit. Therefore

    Psi_p(Y)^(N^2) = z([N]X)/Psi_N(X)   in K_lambda^*/(K_lambda^*)^p.

Divide by d_X^(N^2). Apply the tame logarithm used in HEAT-033, i.e. strip valuation using a fixed uniformizer and reduce the unit part, then take log_g modulo p. This is a homomorphism annihilating p-th powers; any uniformizer ambiguity for an element whose valuation is divisible by p has zero effect. The right hand side is itself a unit as verified below. The left has valuation divisible by p before applying the logarithm because N is invertible modulo p. In the formal case this is also seen directly from the Laurent expansion. Taking the ratio for Xplus and Xminus proves (1).

Unit and derivative computation: if R!=O is the reduction, it is killed by N. Since N is prime to q, the map [N] is etale, and Psi_N has a simple zero at R. The derivative of the formal coordinate z composed with [N] in the invariant tangent direction at R is N, because invariant differentials satisfy [N]^* omega=N omega and dz at O equals omega at O. Thus the quotient of the two functions extends regularly at R and has nonzero reduction N/D Psi_N(R). The point X specializes to R and d_X is a unit. This works even at 2-torsion (where D x=0 but D y!=0). If X is formal, the leading term of Psi_N is a sign times N z^(1-N^2); [N] scales z by N to leading order. Thus the quotient is a sign times z(X)^(N^2) times a principal unit. Dividing by d_X^(N^2) yields a unit because v(z(X))=v(d_X). The sign has no effect on a logarithm modulo an odd p. This is the formal formula of HEAT-033 raised to N^2, now derived from the same uniform object.

## 3. Consequence for the conjectural coefficient comparison

The integer quaternion sum S_q of HEAT-029 can be formed with full integer logs modulo q-1, independently of p. With (1), the desired C_(34,p)=1/2 identity reduces to a signed congruence. Indeed j^2=(log W)^2/(16N^4) and the sign in the actual comparison must be retained: Theorem 8.2 gives M_2=(34/q) S_q/2, and the stated target M_2=-(1/2)N*j^2. Consequently the correct signed congruence is

    16 N^3 (34/q) S_q + (log_g W_q)^2 = 0 mod p.    (2)

This corrects the missing minus sign in Section 4.1 of the parallel transfer note. Equation (2) is a *target*, not an identity established here. Let R_q be the product of distinct good primes >=5 dividing (q-1)/2 but not N. Then (2) for all admissible p at fixed q is equivalent by CRT to divisibility by R_q of one explicitly defined integer, with any fixed integer representative of log_g W_q. Independence of the lift follows since R_q divides q-1. No p-dependent point division remains. There is still no proof of the divisibility as q varies. Even a proof for one q would address only finitely many test primes.

## 4. Checks and prior art

Actual sources searched today 2026-12-09: Katherine E. Stange, Division polynomials for arbitrary isogenies, Research in Number Theory 12 (2026), article 53, https://link.springer.com/article/10.1007/s40993-026-00741-2 (abstract and introduction retrieved), describes the standard chain rule. Jaswal, Tame theta elements and the Tate–Shafarevich group of congruent number curves of rank two, https://manvirjaswal.github.io/papers/congruent-rank-two/ (indexed description of Definition 4.1 and derived heights retrieved), and https://hexagonmath.org/2612.00903v1 (deposit says primarily AI-generated without human understanding). The proof above uses only the explicit pairing definition, not the preprint's Fitting or quaternion theorem. Mazur–Stein–Tate, Computation of p-adic heights and log convergence, Documenta Math. extra (2006), indexed sections 2.3–2.4 and 2.8, describes related local denominator and sigma expressions. No claim of novelty for the chain rule, local invariant derivation, or height formalism. The specialized fixed-q reformulation is a candidate deduction; independent priority and full literature audit pending. No PDF was opened as a document.

The standalone checker evaluates normalized division polynomials by recursion in dual numbers (value and invariant derivative). It checks the finite-field formula N/D Psi_N(R) at nonidentity rational points R, including 2-torsion, against the independently computed p-division and Psi_p value. It uses exact BigInt arithmetic. Initial draft attempted a Fermat inverse modulo composite N; removed the loop before execution and used extended Euclid. Executed the exact committed function in the connector runtime: {"status":"PASS","checks":13933,"rows":[{"p":5,"q":41,"N":52,"points":25,"twoTorsion":3},{"p":5,"q":61,"N":72,"points":26,"twoTorsion":3},{"p":5,"q":241,"N":212,"points":26,"twoTorsion":3},{"p":5,"q":281,"N":272,"points":26,"twoTorsion":3},{"p":5,"q":401,"N":404,"points":26,"twoTorsion":3},{"p":5,"q":421,"N":452,"points":26,"twoTorsion":3},{"p":5,"q":541,"N":584,"points":26,"twoTorsion":3},{"p":7,"q":29,"N":40,"points":25,"twoTorsion":3},{"p":7,"q":113,"N":100,"points":26,"twoTorsion":3},{"p":7,"q":197,"N":200,"points":26,"twoTorsion":3},{"p":7,"q":281,"N":272,"points":26,"twoTorsion":3},{"p":7,"q":337,"N":356,"points":26,"twoTorsion":3},{"p":7,"q":421,"N":452,"points":26,"twoTorsion":3},{"p":7,"q":449,"N":436,"points":26,"twoTorsion":3},{"p":11,"q":89,"N":80,"points":26,"twoTorsion":3},{"p":11,"q":353,"N":320,"points":26,"twoTorsion":3},{"p":11,"q":397,"N":360,"points":26,"twoTorsion":3},{"p":13,"q":53,"N":68,"points":26,"twoTorsion":3},{"p":13,"q":157,"N":180,"points":26,"twoTorsion":3},{"p":13,"q":313,"N":340,"points":26,"twoTorsion":3},{"p":13,"q":521,"N":500,"points":26,"twoTorsion":3}]}. This tests the finite-field identity before the global denominator normalization; it does not compute actual theta or the quaternion sum. Formal case proved by Laurent expansion, not tested here by q-adic arithmetic. No full repository test suite or formal proof checker was run.

## 5. Handoff

Files: this note, heat-tame-fixed-q-pairing-check.mjs, ORIGINAL-PROOFS.md. The global bottleneck is now a purely finite-field/division-polynomial congruence (2), uniform as q varies, plus the outstanding actual-theta identification if using the quaternion model. The change removes p-division from the pairing and establishes the desired fixed-q object, but does not produce a global rational number independent of q, does not exclude infinitely many exceptional test primes, and does not settle bad 17 or prove finiteness of Sha. Next: seek a proof of (2) using the finite-field rational function N/D Psi_N and the quaternion weight, with sign conventions checked. Avoid claiming a CRT reformulation is the desired divisibility proof.
