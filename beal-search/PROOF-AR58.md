# PROOF-AR58 — Removing tame exceptions and two shallow scale tests

## 1. Elementary tame-prime criterion for fixed cores
Use AR55 notation A=A0*a^r, C=C0*c^p, N=pr, with primitive positive bases and distinct odd primes q>max(p,r). The equation is
 A0^p*a^N+B^q=C0^r*c^N.
If a prime l divides either core, then l cannot divide B by primitivity. Suppose instead r does not divide A0*C0 and r divides B. Primitivity makes a,c units modulo r. Since q>=2,
 (a/c)^N=A0^(-p)*C0^r mod r^2.
Raise to r-1. Since N is divisible by r, Euler's theorem annihilates the left side, and also C0^(r*(r-1))=1. Hence (A0^(r-1))^p=1 mod r^2. The group 1+r Z/r^2 Z has order r, and p is invertible modulo r, so necessarily A0^(r-1)=1 mod r^2.
Symmetrically, if p does not divide A0*C0 and p divides B then C0^(p-1)=1 mod p^2. These are necessary conditions only; passing one does not imply a solution.
Therefore the tame exceptions are automatically absent if, for each of p,r, either the prime divides a core, or its corresponding opposite-core Fermat quotient is nonzero.

## 2. Application to the two reported runs
For A0=2,C0=3,p=3,r=5, primitivity already excludes 3|B. If 5|B, the preceding lemma requires 2^4=1 mod 25, which fails (16 != 1). Equivalently (a/c)^15=243/8=21 mod 25 would imply 1=21^4=6 mod 25. Thus 5|B is impossible for every q>5, independently of any BNF, local q conditions or size of the integers.
For q=7,11 the user-reported certified AR55 runs (RUN-01 and RUN-02) excluded all unit ratios a/c mod q^2. The missing q|B case with a,c units is impossible, as 243-8*t^15 never vanishes mod either prime for t a unit. Therefore the exact strengthened consequence of the reported runs is:
 8*a^15+B^q=243*c^15 has no primitive positive solution for q in {7,11} with q not dividing ac.
No further restriction on B is needed. This statement remains dependent on the reported arithmetic execution; the AR58 modular lemma itself is unconditional. No independently exported arithmetic matrices have yet been received.

## 3. Two exact shallow scale classes
Retain general AR55 fixed cores with q not dividing A0*C0; suppose p,r do not divide B (e.g. by section 1). Allow q dividing a or c. Primitivity implies not both. If q divides either then q does not divide B. The local field K=Q(X,Y), X^p=C0, Y^r=A0, is unramified at q and X,Y are units at every prime over q. The AR54 global virtual-unit exact sequence and mixed projector do not require q not dividing ac: only the target used unramifiedness. Here unramifiedness holds because the fixed cores are q-units, even though A,C may no longer be q-units. The global virtual-unit condition on Gamma follows directly from factor valuations in AR49, whose proof of disjoint supports outside p,r does not assume q not dividing AC. In fact at q all factors are units in this shallow-scale situation because one radical is a q-unit and the other is divisible by q. Thus Gamma(t) is a global virtual unit under the equation and has well-defined residue log modulo q^2.

If t=a/c has v_q(t)>=1, then the exact AR55 expression expands in O_K localized at q:
 Gamma(t)=(X-tY)^N*(C0^r-A0^p*t^N)/((X^r-A0*t^r)^p*(C0-t^p*Y^p)^r)
         = 1-N*t*Y/X mod q^2.
Indeed r,p,N>=3, so all terms involving t^r,t^p,t^N disappear, and the constant factor is X^N*C0^r/(X^(rp)*C0^r)=1. In the reciprocal chart s=c/a with v_q(s)>=1, exchange radicals, cores and exponent labels. Both signs from the odd degrees cancel; the exact ratio is the same Gamma, and
 Gamma(1/s)=1-N*s*X/Y mod q^2.
Thus for v_q(a)=1 and q not dividing c, every residue t=q*u (u nonzero mod q) yields a nonzero scalar multiple of the single residue log z_a=log(1-N*q*Y/X). Likewise v_q(c)=1 gives scalar multiples of z_c=log(1-N*q*X/Y). This follows because (1+q*v)^u=1+q*u*v mod q^2 and the residue log is additive. If v_q(a)>=2 or v_q(c)>=2, the corresponding log is zero: this particular modulus cannot exclude such scales.

Let J be the full virtual-unit image in the residue log quotient from AR55. If z_a is outside J then the entire branch v_q(a)=1 is excluded; if z_c is outside J then the entire branch v_q(c)=1 is excluded. No scanning of q-1 separate lifts is needed. If either vector is inside J, no conclusion for its branch. These are global conditional tests, not yet arithmetic exclusions. For a certified trivial class group J is exactly the image of the fundamental units. The new GP implementation deliberately restricts to that case, which includes the previously reported degree-15 field; it refuses fields with nontrivial class group rather than using an incomplete virtual-unit image. Generalization to nontrivial class group can use the certified class lifts from AR55.

## 4. Status
The tame-prime proof uses elementary Euler/Fermat congruences, no originality claim. The first-order two-chart application to the mixed virtual unit is a refinement of AR54/55; priority unresolved, no full literature audit. The JS regression checks exact modular congruences and Taylor identities in finite radical rings, not number-field unit logs. New GP script unexecuted in this environment. No claim that either shallow branch is excluded until actual certified data are available. If both are excluded for q=7 or 11 then a hypothetical primitive solution of that fixed-core family must have q^2 dividing ac; the deep branch is open. No general Beal proof.
