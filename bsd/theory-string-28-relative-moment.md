# BSD-STRING-28 — Fermat-quotient comparison and exact relative residue evidence

Base 71c3a58e3afa5d5dfa0ec2931c9b498ef5629c32. This stage establishes an all-prime analytic moment identity, a finite-precision comparison criterion, and a stronger cross-check of existing data. It does NOT prove the conjectural comparison uniformly, nonvanishing at every prime, or new primary Sha closure.

## 1. Analytic second moment without the lower-level term

Let p>=5 be good ordinary for E34, alpha the unit root, B(a/b) the integral twisted plus symbol (16 times the full Neron real-period symbol, as in STRING-26). For n>=0 write j_n(a) for the exponent of 1+p in the Teichmueller projection of a modulo p^(n+1), in 0..p^n-1 (j_0=0). Set U_n=sum_{a mod p^(n+1), p not dividing a} B(a/p^(n+1))*binom(j_n(a),2). U_0=0.

For each fixed a modulo p^n, its p lifts have j_n running through j_(n-1)+b*p^(n-1), b=0,...,p-1, in some order. This follows from the isomorphism of the principal-unit quotient with the additive cyclic group and the compatible Teichmueller decomposition. Summing binom(j,2) over the lifts is p*binom(j_(n-1),2) modulo p^n: expand the quadratic polynomial and use p|sum b and p|sum b² (p>=5). Hence the exact finite-precision identity for the stabilized measure is

    c2_raw = alpha^(-n-1) (U_n - p/alpha * U_(n-1)) mod p^n, n>=1.

The same argument applies to the linear moment. At n=1 the lower term vanishes even before summing over base residues modulo p. Define q_p(a)=(a^(p-1)-1)/p mod p, computed modulo p² before dividing. Then j_1(a)=-q_p(a) mod p. Exact c1=0 (central vanishing plus ordinary functional equation, or rank lower bound from ordinary CM main conjecture) implies sum B(a/p²) q_p(a)=0 mod p, because the lower-level linear term also vanishes. Therefore the all-good-ordinary-prime identity is

    2 a_p² c2_raw = sum_{a mod p², units} B(a/p²) q_p(a)² mod p.

No theorem comparing this sum with Mordell-Weil heights has been used. This is a specialization of the usual ordinary measure and its moments, not a new interpolation theorem. The j-lift argument works at arbitrary precision, not just for small primes. The new JS replay uses the prior exact 48-entry Manin vector, computes the Fermat quotient directly instead of a discrete-log table, checks constant and linear moments mod p, and reproduces raw c2 at 5,13,29,37,41,53,61. No independent rederivation of that vector.

## 2. Arithmetic side and the missing comparison

For R=P,Q,P+Q let u_R=-Phi_N/W_N as in STRING-27, with S=[12]R and N=#E(F_p). The first digit of the normalized sigma height is

    H(R)=q_p(u_R)/((p-1)(12N)²) mod p,

where q_p extends to units modulo p². Let D_p be the determinant of the pairing with diagonal H(R) and off-diagonal (H(P+Q)-H(P)-H(Q))/2. The standard regulator convention with pairing H(P)+H(Q)-H(P+Q) gives 4D_p in rank two. Replacing the 1/p log normalization by 1/log_p(1+p) multiplies the determinant by (p/log_p(1+p))². The p-adic BSD leading coefficient prediction with trivial Sha and saturated basis, Tamagawa product 16 and torsion order 4 is consequently the scalar equality

    c2_raw = 64 (1-alpha^(-1))² (p/log_p(1+p))² D_p.

The raw period factor 16 is inherited from STRING-26. The scalar equality is a CONJECTURAL comparison in this scope, stronger than equality of characteristic ideals up to units. Rubin's main conjecture does not prove this scalar equality merely by identifying ideals. Even if primary Sha is zero, the exact scalar formula as written presupposes full arithmetic Sha factor 1 in the usual p-adic BSD formula; a prime-to-p factor would still be a p-unit. No assertion that this full group has order 1 is made.

In particular the first-digit candidate is

    a_p² c2_raw = 64 (a_p-1)² D_p mod p,

or equivalently, by Section 1,

    sum B(a/p²) q_p(a)² = 128 (a_p-1)² D_p mod p.

The left side is a weighted symbol sum and the right a determinant of three explicit division-polynomial Fermat quotients. This makes the desired independent identity precise, but does not prove it. An absolute congruence mod p is insufficient when both sides vanish. If D_p !=0, v=v_p(D_p), and the analogous relative congruence holds after dividing both sides by p^v (i.e. modulo p^(v+1) before division, with the full unit factors), then c2_raw has valuation exactly v. Together with independent saturation, and the published ordinary CM leading-term theorem, that suffices to prove primary Sha vanishing. A uniform relative congruence without uniform nonvanishing of D_p would still not settle every prime. The unit factors themselves must not be discarded at higher precision.

## 3. Executed cross-check

Merged the two disjoint inherited HEAT tables res1000.txt (through 1000) and res2000.txt (above 1000 through 2000), rather than using only the second as in STRING-27. Joined all 146 ordinary primes to the inherited independently computed STRING-27 height JSON, checking trace a_p=p+1-N, central/linear residues, and coverage. For the sole exceptional prime 61 used c2_raw=1525 mod 61² from cert2-out.txt and D_p=35990 mod 61³. At every other prime used first digits.

All 146 first nonzero digits satisfy the predicted relative scalar comparison: a_p²(c2_raw/p^v)=64(a_p-1)²(D_p/p^v) mod p, with v=0 except v=1 at 61. At 61 both sides are 60 mod 61. No simultaneous higher-order case remains in this finite table. In addition at p=5 and p=13, where inherited analytic coefficients mod p² are available, used the actual Hensel unit root and log_p(1+p)/p=1-p/2 mod p² to compare the scalar formula mod p²: predicted and actual 8 mod 25, 21 mod 169, respectively. All checks passed. These comparisons reuse actual existing analytic/height data and do not independently recompute the whole census. They are stronger than zero-pattern agreement, not a uniform proof. The first seven independent direct Fermat-moment replays are new executions, not a new computation of the exceptional second digit.

## 4. Prior art and next target

Mazur–Stein–Tate, Computation of p-adic heights and log convergence, https://wstein.org/papers/pheight/ (indexed section 2.8 gives log/p normalization); Stein, The Birch and Swinnerton-Dyer, indexed Definition 2.30 gives pairing H(P)+H(Q)-H(P+Q); Harvey, Efficient computation of p-adic heights, DOI 10.1112/S1461157000000528 (publisher abstract); Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, DOI 10.2969/jmsj/90699069, and On Derivatives of Kato's Euler System and the Mazur-Tate Conjecture, DOI 10.1093/imrn/rnaf012 (actual publisher abstracts retrieved). The latter works explicitly address leading-term conjectures via zeta derivatives and regulators. They are not here invoked as a proof of this scalar formula; their hypotheses must be checked before applying any individual theorem to this CM curve. The scalar prediction is a specialized p-adic BSD comparison, not a new conjecture of general scope. The finite moment simplification and residue audit have unverified priority. Indexed extracts were consulted, no full PDF analyzed or expert review. Next investigate the CM elliptic-unit reciprocity law and whether its derived classes supply the determinant comparison independently, rather than merely encoding the Selmer characteristic ideal.

Reproduce node bsd/string-relative-moment-check.mjs from any directory. The exact JS functions executed in the connector runtime; saved script reads the committed input tables relative to its own file. No repository-wide tests, no independent full analytic/height recomputation, no new Sha closure.
