# BSD — explicit CM doubling automorphism and character-specific class certificate

Follow-up to theory-constructive-genus-three-cm-class-bound.md at 52b1e772. We give an exact low-degree expression for the generator of the CM Galois action whose class-group eigenspace is the remaining Selmer obstruction. This replaces a bound for the sum of four faithful characters by an exact character-specific computation. The computation of the large class group has not been completed. No new Sha vanishing, complex rank equality, or BSD proof is claimed.

## 1. Input and precise target

Retain the fixed 51-digit positive even squarefree D, E:y^2=x^3-D^2*x, K=Q(i), pi=3+2i, F=K(E[pi]) and its cyclic group G of order twelve. Previous notes identify
    c=dim_F13 Hom_G(Cl(F)/13,E[pi]), c>=1 and c odd,
    dim Sha(E/Q)[13]=c-1.
The field F is generated over K by z=2D*t(T), where T is a nonzero point of E[pi] and t=-x/y. Its relative minimal polynomial is
    z^12+(44-40i)D^2*z^8+(112-64i)D^4*z^4-64*pi*D^6.
Over Q it has the explicit degree-24 polynomial PF of the preceding note, and the recovered CM element is i=-R(z)/I(z) for the real and imaginary parts R,I of the relative polynomial. We keep this choice of i and pi throughout; choosing the conjugate representation without changing the character would be an error.

## 2. A closed formula for the correct generator of G

Since 2 has order twelve in F_13^*, the automorphism sigma taking T to [2]T generates G and acts on E[pi] by chi(sigma)=2. This determines the correct character without computing all field automorphisms, finding a prime whose Frobenius generates G, or assuming that the four faithful class-group components have equal dimensions.

Put r=D/x(T), s=r^2, w=z^4/D^2. The preceding kernel polynomial gives
    s^3+(-11+10i)s^2+(7-4i)s+3+2i=0,
    w=16s/(1-s)^2.
We derive t(2T)/t(T) using only duplication. For T=(x,y),
    A=x(2T)/x=(1+s)^2/[4(1-s)],
    y(2T)/y=(3-s)(1-A)/[2(1-s)]-1.
Thus
    t(2T)/t(T)=2(1-s)(1+s)^2/(1-5s-5s^2+s^3).
All denominators are nonzero: T and 2T have exact order 13, so neither is a point at infinity or a 2-torsion point, and neither has x=0 or x=+/-D.

In the cubic algebra of s, direct reduction gives
    w=(3-2i)s^2+(-10+52i)s-17+6i,
    t(2T)/t(T)=((1-i)s^2+(-2+18i)s+5-5i)/16.
Substituting the first expression into the following polynomial and reducing gives the second exactly:
    J(w)=-[(432+144i)+(168-72i)w+(3+i)w^2]/256.
Consequently
    sigma(z)=z*J(z^4/D^2), sigma(i)=i.
The formula is independent of the size of D except for the indicated scaling. It is not a heuristic reconstruction of a Galois automorphism: it is the ordinary doubling formula on the actual kernel point. The accompanying exact rational-arithmetic check verifies these identities by multiplication in Q(i)[s]/(the cubic), and verifies the iterates separately in the cubic algebra of w,
    w^3+(44-40i)w^2+(112-64i)w-64*pi=0.
It confirms that w is fixed precisely at positive exponents 3,6,9,12 among 1..12, z is fixed only at exponent 12, and sigma^6(z)=-z. The latter is the involution of F/B, and sigma^3 generates the order-four subgroup fixing the cubic field K(w). Thus the automorphism is independently checked in the exact defining algebras. A separate symbolic calculation of the same low-degree reductions was performed using SymPy; it agrees.

## 3. Exact extraction of the single needed class-group component

Write A=Cl(F)/13 as an F_13-vector space of dimension n. In any basis let M be the matrix of the covariant action of sigma on ideal classes. Since G is cyclic of order 12 prime to 13, the action is semisimple: X^12-1 splits in F_13 with distinct roots. The desired Hom space is the left 2-eigenspace, equivalently its dimension equals the nullity of M-2I (left and right nullities agree for a square matrix). Hence
    c=n-rank_F13(M-2I).
This determines the desired character precisely, not its inverse. In particular no restriction on the other eleven eigenspaces is necessary. For a fully certified group, c=1 proves Sha[13^infty]=0 and c>1 gives the exact nonzero dimension of Sha[13] by the previous identity. Without class-group certification neither conclusion is valid.

Suppose a fully certified class group is presented as direct sum Z/d_j with ideal generators g_j, as in PARI's bnf.cyc and bnf.gen. Only those j with 13 dividing d_j survive modulo 13. For each such j, compute sigma(g_j) by applying the automorphism to the ideal, and use bnfisprincipal to express its class in the generators. Taking only the coordinates with d_i divisible by 13, reduced modulo 13, gives column j of M. This is correct because the remaining cyclic summands have zero quotient modulo 13, regardless of the size of the 13-power orders. The consistency checks are M^12=I, sum of all eigenspace dimensions equals n, all even-character spaces vanish since h_B=1, and the target c is positive and odd.

More generally if one independently certifies that a finite list of ideals generates Cl(F)/13, then only principal relations among their images under sigma minus twice themselves are needed for an upper bound on c. Formally, for generators g_1,...,g_m, any verified linear relations in the target quotient A/(sigma-2)A bound its dimension by m minus their rank. For example an exact ideal identity (a)=prod g_i^e_i implies the corresponding relation, and sigma(g_j) and g_j satisfy [sigma(g_j)]=2[g_j] in that quotient. Such verified relations can be used without knowing the precise orders of every class, but a proved generating set is indispensable. This offers a possible route for a future one-sided character-specific certificate; we do not claim to have generated such a set here.

## 4. PARI driver and distinction between two certification modes

The official PARI documentation (General number fields, https://pari.math.u-bordeaux.fr/dochtml/html-stable/General_number_fields.html , sections bnfcertify, bnfisprincipal, nfgaloisapply, nfcertify, checked this session) confirms that bnfcertify(bnf,1) only proves a quotient bound, whereas bnfcertify(bnf) proves the full class group. An abstract quotient bound alone is not used as a certificate for a matrix computed in a provisional presentation. The documentation of nfgaloisapply also warns that prime-ideal representatives need not compare equal as raw vectors; the driver computes ideal classes, not equality of such raw representatives.

The new opt-in driver bsd/genus-three-cm-class-character.gp does the following:
- checks the known prime factorization and verifies sigma on the absolute defining polynomial, including the recovered i, order twelve, and the involution;
- in character mode only, initializes and certifies the maximal order, checks the expected field discriminant, and obtains bnfinit(nf,1), demanding FULL bnfcertify;
- computes the matrix above, verifies the consistency checks, and prints the exact target dimension only after successful full certification.

Use
    gp -q bsd/genus-three-cm-class-character.gp
for the automorphism preparation, or
    BSD_MODE=character gp -q bsd/genus-three-cm-class-character.gp
for the fully certified calculation. This is an alternative if the cheaper quotient/relative-rank test of the preceding stage is inconclusive, not a claim that full class-group certification is faster. Full certification may be much more expensive. A failed or interrupted run is inconclusive. The GP executable and cypari2 are absent in the current environment, so this driver has NOT been executed or syntax-tested. In particular no value of c has been produced by it. The exact JS regression and the independent SymPy polynomial reductions were executed successfully.

## 5. Handoff and limits

- New mathematical result: explicit doubling automorphism of F, with the correct character eigenvalue 2 and exact low-degree formulas; independent period check in Gaussian rational arithmetic. Exact matrix criterion isolates c even if the other faithful components are large.
- Added exact JS regression (12 iterates, low-degree identities, 52 illustrative dimension instances) and an opt-in fully certified GP character driver. The exact symbolic tests are not a computation of class groups. No GP executable available; no repository-wide test suite or formal proof checker was run.
- The previous upper-bound driver remains useful and cheaper when it succeeds. We did not prove a certified generating set for a character-only relation calculation, or an elliptic-unit index bound. No numerical estimate of runtime or completed class-group computation is claimed.
- Missing: a certified class group or a genuinely character-specific upper bound. Sha[13] of the large curve and its complex analytic rank remain open. No general BSD result or priority claim.
