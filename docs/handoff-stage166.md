# HODGE — stages 165–166: split rational polarization, complement square classes and the limit of local tests

Base: 5629f9b6ea9e858e4afe3a9918d901b532630f36 (stage 164).

Scope. Compute the rational isometry class of the full five-dimensional form and its orthogonal complements. Prove a density statement for rational directions with prescribed positive norm square class, then compare the existing Frobenius complement discriminants. This identifies a precise limitation of trying to deduce ordinary Betti rationality from the polarization and local quadratic forms alone. It does not show that the coefficient curve contains a rational point or exclude either test point. Earlier rational-cycle identifications and Frobenius computations remain explicit dependencies.

## 1. Stage 165: rational isometry of the full five-dimensional form

Use stages 36, 128, 136 and 164. The rational Fourier coordinates are

    S_0=a0+i sqrt(3)b0, S_1=a1+i sqrt(3)b1, S_2=a2,
    S_3=conj(S_1), S_4=conj(S_0).

The rational vector space is identified with Q^5 by (a0,b0,a1,b1,a2). All five coordinates are independent over Q, since the Fourier transform identifies the original rational cycle space with Q(zeta_6)^2 x Q. By stage 164 the polarization is a positive rational scalar times the form

    Q0 = 2 a0^2+6 b0^2-54 a1^2-162 b1^2+64 a2^2.

Introduce the rational invertible linear change

    X=a0+9 b1, Y=2(a0-9 b1),
    Z=b0+3 a1, W=6(b0-3 a1), R=8 a2.

Then exactly Q0=XY+ZW+R^2. In particular its Witt index is two over Q, its determinant square class is 1, and its real signature is (3,2). The absolute normalization of the true polarization remains unknown; multiplying Q0 by a rational scalar does not change its orthogonal group. We use Q0 for norm square classes throughout, not the differently normalized Q_* of stage 164 or the intrinsic integral norm. In the fixed three-dimensional real-period subspace of stage 160, Q0=(3/16)Q_*, as computed in stage 164.

The fixed subspace is specified by a0=a1=a2=A, with b0,b1 free. Its form is 12 A^2+6 b0^2-162 b1^2, of signature (2,1) and nonzero determinant. Its orthogonal complement is rationally hyperbolic, not just split over R. For example in the coordinate order above, the two vectors

    h1=(12,0,4,0,3),
    h2=(-60,0,44,0,39)

are both orthogonal to the subspace and isotropic, and their bilinear pairing under the diagonal Gram matrix of Q0 is -3456. They are independent and span the two-dimensional complement. This explicitly decomposes the ambient form into the three-dimensional candidate subspace and one hyperbolic plane.

Let v be any rational vector of Q0-norm nu>0. The vector (1,nu,0,0,0) in the split coordinates also has norm nu. By Witt extension, the isometry of the two rational one-dimensional nondegenerate subspaces taking the latter vector to v extends to an ambient rational isometry. (This is the standard extension theorem for nondegenerate quadratic spaces over fields of characteristic different from two.) The complement of (1,nu,0,0,0) in the first hyperbolic plane is the line spanned by (1,-nu,0,0,0), of norm -nu. Hence

    v^perp ~= H perp <1,-nu>,

where H is the hyperbolic plane represented by ZW. This also follows by the rational Witt cancellation theorem. Its determinant in Q*/Q*^2 is nu: the hyperbolic plane has determinant -1 modulo squares, the binary form has determinant -nu. Over any characteristic-zero field extension the rank-four complement has Witt index two if nu is a square and Witt index one otherwise, because the binary summand is isotropic exactly when nu is a square and Witt cancellation applies. In particular over Q_l this gives the split or nonsplit local orthogonal group from the norm square class. Rescaling the entire original form multiplies a rank-four determinant by a fourth power, which leaves this complement discriminant unchanged.

Thus the discriminant of the rational complement of a hypothetical Hodge vector is exactly the square class of its Q0-norm. The normalized form Q_* alone would instead give the class of 3 Q_*(v), because Q0=(3/16)Q_* on the fixed subspace. This factor of 3 is essential when comparing the different conventions.

## 2. Stage 166: no norm square class is forbidden by the real coefficient inequalities

We now prove an all-neighborhood statement, not an enumeration of vectors up to bounded height. In the normalized chart c4=1, put alpha=c2/c4, beta=c0/c4. Let

    q(alpha,beta)=(3/16)*(3 alpha^2+30 alpha+6 beta+59).

This is Q0 on the corresponding rational coefficient vector. On the actual real Hodge-line curve it is positive by stage 164. For EVERY positive rational delta, the rational coefficient pairs whose Q0-norm has square class delta are dense in the open region q>0 of this real chart.

Proof: fix any real pair (alpha0,beta0) in this open region, and set t0=sqrt(q(alpha0,beta0)/delta)>0. Choose rational alpha and positive rational t approaching alpha0 and t0 respectively, and define exactly

    beta=( (16/3)*delta*t^2 -3 alpha^2-30 alpha-59 )/6.

Then beta is rational, q(alpha,beta)=delta*t^2, and by continuity beta approaches beta0. This proves the claimed density. Clearing denominators and dividing by the coordinate gcd gives a primitive integral vector in the coefficient coordinates without changing its norm square class. The same applies to the actual saturated lattice, since passing to its primitive generator also rescales by a nonzero rational factor. No bound on the resulting primitive height is claimed.

In particular this density holds in any open subset of the inequalities alpha<-5, beta>16/3 of stage 164; it also holds in every arbitrarily small open neighborhood of an actual real Hodge-line point. This does NOT establish density of rational points ON the real Hodge curve, or even the existence of a single rational point on it. It only demonstrates that open real constraints together with a chosen rational norm square class do not exclude rational coefficient directions. In particular shrinking an interval certificate to any finite nonzero width cannot, by itself, eliminate all rational candidates of any specified positive norm class.

A useful extension covers finitely many local square-class constraints. Let S be a finite set of rational primes, and prescribe one square class delta_p in Q_p*/Q_p*^2 at each p. There is a positive rational delta realizing all these classes. For an explicit construction use representatives p^e_p u_p with e_p in {0,1} and u_p a p-adic unit (specified mod p for odd p, mod 8 for p=2). Put M=prod_(p in S) p^e_p. Choose a positive integer k coprime to every p in S whose unit residues satisfy k*(M/p^e_p) congruent to u_p mod p or mod 8 as appropriate. These simultaneous conditions are solvable by the Chinese remainder theorem, and adding a sufficiently large multiple of the modulus makes k positive. Then delta=M k realizes the requested valuations and unit square classes. Here the local fact is elementary: for odd p a unit is a square iff its residue is a nonzero square, by Hensel lifting, and for p=2 an odd unit is a square iff it is 1 mod 8. The latter follows by lifting an odd square root one binary digit at a time (for a lift from modulus 2^m to 2^(m+1), add 2^(m-1) to the current odd root if necessary, m>=3). Applying the explicit density construction with this delta gives rational directions in every real positive neighborhood meeting all the prescribed compatible local norm conditions. The statement allows one choice of square class per prime; contradictory prescriptions at the same prime are not claimed realizable.

## 3. What the Frobenius calculations would imply, and the missing bridge

Use the earlier computations of stages 34 and 40, not new point counts. The rank-five Tate-normalized Frobenius at each of the relevant good reductions has exactly one torsion eigenline (the eigenvalue is a sign, while the other four eigenvalues are not roots of unity). The determinant square classes of the complement to that line computed there are

| good prime | complement discriminant |
|---|---:|
| 13 | 166 |
| 31 | 193 |
| 43 | 282 |

The first fiber uses primes 31,43 and the second uses 13,31. The table refers to the relevant reductions of those fibers as computed in the earlier stages. In Q_53 the Legendre symbols of 166,193,282 are respectively +1,-1,+1. None is divisible by 53, so each unit square class is decided by these symbols. In Q_193 their valuations are respectively 0,1,0. Thus the complement discriminants of the two witness primes differ at each of the auxiliary primes 53 and 193, for either fiber.

Fix a comparison between the rational Betti lattice tensored with Q_l and the l-adic realization at the same geometric fiber, with its polarization. If a hypothetical rational Betti Hodge line becomes stabilized by a positive power of each of the two chosen Frobenius elements, the image of the line must be the unique torsion eigenline of each. Here stabilization of a line is enough: it is nonisotropic since the Betti norm is positive rational and nonzero in Q_l, so an orthogonal operator acting on it has scalar +1 or -1. Stabilization by a power implies that the vector is fixed by a further power. The absence of other roots of unity among the eigenvalues then forces the image line to be precisely the unique torsion eigenline. Its complement would have the same local discriminant at both places, namely the square class of Q0(v) in Q_l. The displayed incompatibility excludes this simultaneous line stability. This rederives the earlier potential-Tate obstruction in the explicit rational Fourier form; it is not a new exclusion of ordinary Hodge vectors. The argument is unchanged by conjugating the representatives of the Frobenius conjugacy classes, since their complement discriminants are invariant under orthogonal conjugation.

The crucial missing step is still the stabilization assumption. Ordinary rational Betti Hodge type supplies no demonstrated relation between this single vector and the torsion eigenlines of these Frobenius operators. The Betti-to-etale comparison of the whole cohomology and its cup form does not identify the ordinary Hodge subspace with a Galois-invariant subspace. In particular the determinant calculation cannot be used to impose both local classes on the same ordinary Hodge vector without supplying that extra comparison. The known full arithmetic SO5 result does not fill the gap either; it excludes potentially Tate or suitably motivated classes, not an arbitrary rational Betti Hodge class. We make no unconditional claim that either individual Frobenius preserves the hypothetical line.

To illustrate exactly the distinction, the new certificate constructs rational pairs inside the coarse, previously certified stage-158 coefficient boxes

    x=8/1331: alpha in [-7.286626,-7.286625],
              beta in [31.738810,31.738811],
    x=27/125: alpha in [-5.712892,-5.712891],
              beta in [11.756594,11.756595].

In each box it gives one rational pair for each Q0 norm square class 1,166,193,282. The construction uses the rational midpoint alpha, the rational midpoint beta to determine a positive target square, and an integer-square-root floor at scale 10^12 to choose t. It then uses the exact rational expression for beta in section 2 and verifies both strict box membership and the square-class identity. No numerical period continuation is repeated, and no assertion is made that any of these eight rational pairs satisfies the exact two Hodge equations. The witnesses simply show compatibility of each individual norm class with these real enclosures. The all-neighborhood theorem explains why higher precision alone would not turn such compatibility checks into a rationality proof.

## 4. Verification and research decision

Run from the repository root:

    node audit/stage166-split-norm-classes.mjs

The dependency-free script checks 25 entries of the split-form Gram identity, the two isotropic vectors, their orthogonality and mutual pairing, two local square-class comparisons, and the exact norm and interval conditions for eight constructive witnesses. The same function was executed in the JS tool runtime: PASS, 52 counted comparisons. The rational density theorem and the complement isometry proof hold independently of these finite checks. The Frobenius data and earlier rational period identification are explicit dependencies; no new point counting, l-adic comparison, full historical regression, CI run or independent expert review was performed.

Research decision: the quadratic form is fully split and its rank-four complements admit the explicit classification above. No single positive square class is intrinsically excluded by the real Hodge coefficient inequalities. Compatible finite local quadratic-form constraints can be realized by rational directions arbitrarily close to either real target line. The incompatible Frobenius classes would be decisive only with a justified common line-stability theorem. Thus norm or discriminant comparisons alone cannot close this gap. It would be invalid to identify the constructive rational points in boxes with actual Hodge vectors, or to infer that no other arithmetic constraint can exist. Neither ordinary invariant Hodge rank is determined (both remain 0 or 1). The general Hodge conjecture remains open. No priority claim.

Files: this handoff, the exact split-form and density-witness audit, README summary.
