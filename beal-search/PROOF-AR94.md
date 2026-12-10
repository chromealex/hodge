# PROOF-AR94 — Full jet determinant and uniform conditional disk bound

## Scope
Continue AR93, with C/E, T/Q and the known point t=-2, U=1. This stage proves a uniform analytic bound conditional on rank J(E)<=14, without assuming transversality or computing a particular annihilator. The rank hypothesis is not certified. Earlier conditional Beal reductions and the open nonrational forms remain unchanged.

## 1. Exact jets
Let p be one of 67,199,1123,11551. These primes split E completely; they are outside 2,3,5,11. Write x_i for the three p-adic roots of X^3=5, ordered by increasing least residue, e_i=1-4x_i+2x_i^2, v_i=x_i-2. In the disk t=-2+h, h in p Z_p, there is a unique branch U_i congruent to 1 modulo p, by Hensel and AR93. The identity (x_i-2)^3=-3e_i gives
 U_i^11=(1-4h+2h^2-h^3/3)(1+h/v_i)^(-3).
All coefficients in its unique formal eleventh root with constant 1 belong to Z_p, by recursive coefficient comparison since 11 is a unit. The same holds for all integral powers of U_i. By AR93, the pulled-back differentials are
 D_ij(h)=3e_i x_i/(11v_i^2) * (1-4h+2h^2-h^3/3)^((j-10)/11) * (1+h/v_i)^(-2-3(j-10)/11)
 for j=0,...,4. Their Taylor coefficients are integral at every depth. Define M with rows n=0,...,14 and columns (i,j) in the indicated order, entries [h^n]D_ij. Exact truncated binomial arithmetic in F_p gives:
 p=67: roots 32,45,57; det=46.
 p=199: roots 10,65,124; det=112.
 p=1123: roots 671,769,806; det=1006.
 p=11551: roots 3643,8916,10543; det=8117.
In every case M is invertible over Z_p. Computation uses only coefficients up to degree 14, hence all factorial denominators in the truncated binomial expansions are units. This is a finite exact certificate of nondegeneracy, not an approximation to a real determinant.

## 2. Bound independent of unknown annihilator
Assume rank J(E)<=14. For any one of these primes the Q_p span L of simultaneous abelian logarithms of J(E) in the product of the three Lie algebras has dimension <=14. Choose a nonzero annihilating functional and scale its coordinates a_ij in the differential basis to be integral, at least one a unit. Let F(h) be its pairing with the logarithm of the Abel-Jacobi image relative to the known point. Then F(0)=0 and F'(h)=sum a_ij D_ij(h)=sum b_n h^n. This uses the invariant differential identity for the abelian logarithm, so the Taylor primitive agrees with F on this disk. All b_n are integral, and invertibility of M implies some b_n with 0<=n<=14 is a unit. In particular F is not identically zero, and its order of vanishing at zero is at most 15, with no assumption that F'(0) is nonzero.

Now put h=pw for w in Z_p:
 F(pw)=sum_(m>=1) b_(m-1) p^m w^m/m.
At least one coefficient with m<=15 has valuation <=15. For m>15 all coefficients have valuation >=m-v_p(m)>15: if m<p this is immediate, and if m>=p>=67, v_p(m)<=m/p gives m-v_p(m)>=m(1-1/p)>=66. The coefficients tend to zero. Thus the largest index of a coefficient with maximal p-adic absolute value is <=15. Strassmann's theorem (or Weierstrass preparation) gives at most 15 zeros, counting multiplicity in Z_p. Every global rational point of T whose AR93 image is in this specific disk has F(h)=0, since its Jacobian difference belongs to J(E); the AR93 inverse proves that at most one such point corresponds to each h. Therefore the disk contains at most 15 rational points of T. This bound holds for every nonzero annihilator, not only a selected favorable one.

The four disk bounds are separate, not a global bound of 60; they concern the same known point at different primes. They do not cover other residue branches U_i mod p or other t residues, nor prove uniqueness. Even existence of an annihilator depends on the rank hypothesis (or a weaker independently certified logarithm span dimension <=14). By AR92 the rank hypothesis follows if R_high<=3 or r11-c(1)<=3; neither has been certified. No numerical Mordell-Weil computation, saturation or annihilator construction is asserted.

## 3. Replay and priority
verifyAR94.mjs reproduces the four exact determinants. Equivalent JavaScript arithmetic was executed and returned the four full ranks and determinants above; standalone Node invocation not performed. The classical abelian logarithm, Hensel lifting, Strassmann and Weierstrass preparation are not claimed original. Reference for Strassmann: Keith Conrad, Infinite series in p-adic fields, section 10, https://kconrad.math.uconn.edu/blurbs/gradnumthy/infseriespadic.pdf (search excerpt consulted). Specific jet certificates and conditional disk bound PRIORITY UNRESOLVED; no comprehensive novelty audit. Next: certify rank or logarithm dimension, then extend the determinant computation to all nonsingular residue branches and investigate exceptional disks. Construct explicit annihilators to lower the bound and combine with Mordell-Weil sieve. No full family exclusion.
