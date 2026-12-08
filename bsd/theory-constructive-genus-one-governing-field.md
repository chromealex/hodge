# BSD — forced four-dimensional Selmer block and a fixed governing field for cross-factor parities

Follow-up to theory-constructive-genus-one-paired-support.md at 20fe8352. We use the actual signed factors of the prime-index progression, rather than independent formal prime patterns. The new conclusions are a forced nonsingular four-dimensional block and a finite Galois field controlling cross-factor row parities at primes with three specified Legendre bits zero. Neither proves exact rank two infinitely often, analytic rank, or BSD.

## 1. Input

Use d=187, H:Y^2=X(X+2d)(X+8d), P=(9d,3d^2) and the selected prime indices l=61 mod 578880 from theory-constructive-genus-one-semiprime-progression.md. The signed division-polynomial terms are W=psi_l^H(P), C=3 V_l>0 and g=d^((l^2-1)/2). Put
    A=(C-2W)/g, B=(C+2W)/(5g), n0=W/g.
Both A,B are positive, coprime, nonsquares, 1 mod 24, prime to 5610, and quadratic nonresidues modulo 5 (A=2 mod 5 and AB a square at 5). Write a=sf(A), b'=sf(B), b=a*b', where sf denotes the positive squarefree part. Each of a,b' is >1, 1 mod 24 and a nonresidue modulo 5. All variable primes q|b have good reduction on H, ord(P mod q)=4l and X(lP)=4d mod q. All satisfy (66/q)=(51/q)=1. These are inputs from the preceding proofs, not new assumptions.

Retain the residual alternating Monsky matrix S=[[D0,K],[K^T,H0]] of the preceding note (H0 here denotes a matrix):
    D0=diag(u)+u*u^T,
    K=J+diag(v)+v*v^T+u*w^T,
    H0=diag(w)+w*u^T+u*w^T+w*w^T,
where u_q=[2/q], v_q=[3/q], w_q=[-1/q], lambda_q=[5/q], brackets are additive Legendre bits, and J_qr=[r/q] off-diagonal with J_qq=lambda_q+sum_(r!=q)J_qr. The pure 2-Selmer dimension is 2+nullity(S), and two independent rational points are already proved.

## 2. A forced four-dimensional nonsingular block

Let r=omega(b), let e be the all-ones vector on its r primes and z the indicator of primes dividing a. Both a and b' are nontrivial, so e,z are independent. Work over F_2. The individual factor congruences give
    u.e=v.e=w.e=u.z=v.z=w.z=0,
    lambda.e=0, lambda.z=1.
Also J e=lambda and J+J^T=w*w^T+diag(w) by reciprocity. Therefore K e=lambda+v and K^T e=lambda+v+w. On the span U=<e,z>, the restrictions as bilinear forms of D0 and H0 vanish: their diagonal contributions are sums of u or w over all primes or the a primes, and their rank-one contributions vanish by the displayed dot products. The restriction of K to U x U in basis (e,z) is
    [[0,1],[1,c]], c=z^T K z.
The diagonal upper-left entry is e.lambda+e.v=0, and the two off-diagonals equal one by the displayed formulas for K e and K^T e. Thus S on the four independent vectors (e,0),(z,0),(0,e),(0,z) has Gram matrix
    G=[[0,0,0,1],
       [0,0,1,c],
       [0,1,0,0],
       [1,c,0,0]].
It is nonsingular independently of c and every mutual symbol. Consequently the ambient space splits orthogonally as this four-space and its orthogonal complement, even if S is singular: for any vector, subtract its unique projection onto the four-space obtained by solving the system with G. The complement has dimension 2r-4. Therefore
    rank(S)=4+rank(S on the complement),
    nullity(S)=nullity(S on the complement),
    2 <= pure 2-Selmer dimension <= 2r-2.
Exact rank two with trivial 2-primary Sha is equivalent to nonsingularity of the complementary alternating form. At r=2 the complement is empty, recovering the semiprime theorem. At r=3 it is a single alternating two-by-two block. No pair partition of the primes or individual u,v,w restriction was used in this proof.

## 3. Exact cross-factor row parity identities

Since 5B-A=4n0, and gcd(A,B)=1, n0 is a unit at every variable prime. Define h_q=[n0/q] using its signed value (n0 may be negative). For q|a the equation gives [B/q]=lambda_q+h_q; for q|b' it gives [A/q]=w_q+h_q. Replacing A,B by their squarefree parts preserves these symbols. Thus
    (J z)_q = h_q + w_q*(1+z_q).
For q in a the sum over a includes J_qq and cancels all internal row entries, leaving lambda_q plus the cross-factor symbols, hence h_q; for q in b' it is the cross-factor sum directly. Using the dot products of section 2 yields
    K z=h+w*(e+z)+v*z,
    K^T z=h+w+v*z,
where vector products marked * between vectors in this line are coordinatewise. For the second identity use J+J^T=w*w^T+diag(w) and w.z=0. Taking e dot the first identity and using section 2 gives the unconditional relation
    sum_(q|b) h_q=1.
These equations control the cross-factor row sums, not the individual cross-factor entries or the entries within either factor. The same identities give an explicit arithmetic input to the four-space projection.

## 4. Fixed finite Galois field governing h at split primes

Let F=Q(i,sqrt(2),sqrt(3),sqrt(11),sqrt(17)), a multiquadratic field. For a variable prime q with u_q=v_q=w_q=0, the splitting conditions (66/q)=(51/q)=1 imply (11/q)=(17/q)=1. Hence q splits completely in F. Conversely every variable prime splitting in F has the three bits zero.

On H over F fix any R with 2R=P and any S8 with 2S8=Q4, where
    Q4=(4d,12d*sqrt(2d)).
The duplication formula gives 2Q4=(0,0). All four halves of P and all halves of either sign of Q4 belong to H(F). Indeed the three square roots of x-e_j at P are 3sqrt(d), sqrt(11d), sqrt(17d), and at Q4 are 2sqrt(d), sqrt(6d), sqrt(12d), all in F. The elementary halving formula chooses roots r_j whose product is -y, then gives the half point with coordinates x+sum_(i<j)r_i*r_j and -y-(sum r_i)*(sum_(i<j)r_i*r_j). Substitution into the cubic and the tangent duplication formula verifies it. The four sign choices with the prescribed product give all four halves since H has full rational 2-torsion.

The nonzero element eta=y(S8)/y(R) has a square class in F independent of the choices, even if Q4 is replaced by -Q4. In fact for a nonzero 2-torsion point T=(e_j,0), the addition formula gives
    y(Z+T)=-B_j*y(Z)/(x(Z)-e_j)^2,
    B_j=product_(k!=j)(e_j-e_k).
Every root difference is a square in F (they are signed 2d,6d,8d), and -1 is a square there. Hence the ratio under translation is a square. Negation multiplies y by -1, also a square. Any two halves of the same point differ by 2-torsion. In particular every Q-automorphism of F sends eta to its own square class: it sends R to a half of P and S8 to a half of either sign of Q4. Thus L=F(sqrt(eta)) is Galois over Q, and if nontrivial over F its subgroup Gal(L/F) of order two is central.

At a variable prime q splitting in F, reduce at any prime above q. All relevant half points are integral in the affine chart at q: their doubles reduce to the finite nonzero points P or +/-Q4, so the halves do not reduce to infinity or to 2-torsion, and their y-coordinates are units. The same is true of lR since its double is lP, of order four. Apply the division-polynomial chain rule
    psi_(mn)(Z)=psi_m(nZ)*psi_n(Z)^(m^2).
It follows by comparing divisors [mn]^*(O)-(mn)^2(O) and leading coefficients at O. Equating the two orders of m=2,n=l gives
    psi_l(P)*psi_2(R)^(l^2)=psi_2(lR)*psi_l(R)^4.
All quantities are nonzero in F_q, because lR has order eight. Since psi_2(Z)=2y(Z) and l is odd, this identity implies
    (W/q)=(y(lR)/y(R) / q).
Here the right-hand side is the quadratic character of the indicated finite-field ratio. Since lP has x-coordinate 4d, lR is a half of +/-Q4. The independence of the square class just proved remains valid after reduction (all denominators are units). As g is a square,
    (-1)^h_q=(n0/q)=(eta mod q / q).
The extension L/F is unramified at these primes because eta is a unit and q is odd. The right-hand side therefore equals the sign of the central Frobenius in Gal(L/F). It is independent of the prime of F over q by centrality. This is a fixed field independent of l; the conclusion is restricted to variable primes splitting in F.

The field is genuinely quadratic over F. For q=433, direct finite-field arithmetic gives P=(384,121), R=(40,21), 7P=(315,271), 7R=(412,272), 14P=(0,0), 4P=(137,80), 28P=O. All of -1,2,3,11,17 are squares mod 433. The ratio y(7R)/y(R)=281 mod 433 has 216th power 432, so eta is a nonresidue there. This witness has index 7, not a prime in the chosen index progression; it establishes nontriviality of the fixed field, not a specialization on that progression.

## 5. Consequences and limits

If every variable prime of a selected specialization is 1 mod 24, all split in F and the cross-factor identities simplify to K z=h and K e=lambda; K is symmetric and H0=0. Each bit h is then a Frobenius bit of the same fixed field L. The sum of the bits is odd, so the product of these central Frobenius elements is the nonidentity element. In particular not every variable prime can split in L. This is an actual necessary condition on the support of the elliptic denominator sequence, not merely a modeled residue pattern. It does not impose that every variable prime is 1 mod 24. Nor does it determine the individual mutual Legendre symbols. The complementary Selmer form of section 2 can still be singular. No Chebotarev argument is used to infer realization in the sequence.

## 6. Handoff and verification

- New symbolic results: an unconditional four-dimensional nonsingular block on the selected progression; exact cross-factor row parities; a fixed Galois field governing those parities at split primes.
- Exact arithmetic checks: 1,100 synthetic residual matrices of 2–12 variable primes with the prescribed two-factor parity conditions, all four-space Gram matrices PASS. Independently checked 7 finite-field examples q<60000 with q=1 mod 24, (11/q)=(17/q)=1, ord(P)=4l for prime l!=5 and X(lP)=4d, comparing the division-polynomial character with all choices of halves of P and both signs of lP. All PASS; five nonresidues and two residues. This includes the explicit 433 witness. These are finite checks of algebra, not a census of specialized twists or evidence of infinite exact rank.
- No repository-wide test suite or formal proof checker was run. No independent analytic rank computation.
- Next gap: control the complementary form, in particular individual within-factor Legendre symbols, or obtain an independent rank upper bound. Analytic rank, odd-primary Sha and BSD remain unresolved. No mathematical priority claim.
