# PROOF-45 — explicit conjugate 3-isogeny and relative Selmer criterion

## Scope

Continue PROOF-44. We construct a degree-three isogeny between
its explicit conjugate elliptic curves, identify both Kummer
fields, and derive an exact relative Mordell-Weil quotient
formula. No new class-group result, global obstruction rank or
numerical upper rank bound is claimed. In particular we assess
the cost of this alternative rather than assume that an elliptic
curve necessarily makes the global computation easier.

## 1. The curve and its degree-three map

Retain K, H, K'=K(d), F=H(d) from PROOF-44, with d^2=13,
[H:K]=3 and [K:Q]=14. Let kappa change d to -d and fix H.
Put

 a=-5-2*d, a'=kappa(a), delta=(v+2)^2+4,
 c=delta*a, c'=delta*a',
 B=-22/d-2, B'=kappa(B)=-B-4, k=a/3.

The elliptic curve in PROOF-44 is

 E: y^2=x^3+c*(3*x-B*c)^2
    =x^3+a2*x^2+a4*x+a6,
 a2=9*c, a4=-6*B*c^2, a6=B^2*c^3.

Its discriminant is -432*c^6*B^3*(B+4), which is nonzero.
Let T=(0,-B*c*sqrt(c)). The line y=sqrt(c)*(3*x-B*c)
has triple contact with E at T, since substituting it leaves
x^3=0. Thus T is a nonidentity point of exact order three
on the elliptic curve with origin at infinity, and the
cyclic subgroup {O,T,-T} is Galois-stable.

For x!=0 define

 n=x^3+2*a4*x+4*a6,
 m=x^3-2*a4*x-8*a6,
 X=n/x^2, Y=y*m/x^3.

The exact polynomial identity

 (x^3+a2*x^2+a4*x+a6)*m^2
   = n^3+a2*n^2*x^2-9*a4*n*x^4
      +(-27*a6-8*a2*a4)*x^6

proves that (X,Y) belongs to the curve

 Y^2=X^3+a2*X^2-9*a4*X-27*a6-8*a2*a4.

The identity is verified by integer polynomial arithmetic
in independent variables x,B,c. Translating X=Z-12*c yields

 Y^2=Z^3-27*c*(Z-(B+4)*c)^2.

Because a*a'=-27, k^2*c'=-3*c and
k^2*B'*c'=3*(B+4)*c, the substitution

 x'=(X+12*c)/k^2, y'=Y/k^3

gives exactly the conjugate curve E'=E^kappa with parameters
c',B'. Hence the displayed formulas define a rational map
phi:E -> E'. It extends uniquely to a morphism between the
smooth projective curves. It sends infinity to infinity,
so it is a group homomorphism. Its only poles of x' are
at O,T,-T, each of order two: at T and -T the coordinate x
is a local parameter since y is nonzero, and the numerator
has nonzero constant term 4*a6. At infinity the leading
term is x/k^2. The pole divisor of x' has degree six, and
the coordinate function x' on E' has degree two. Therefore
the morphism has degree three, with the specified kernel.

The derivative dX/dx=m/x^3 shows that the pullback of
dx'/(2*y') is k*dx/(2*y). The conjugate isogeny phi^kappa
has differential scalar kappa(k). Their product is
k*kappa(k)=-3. The composition is consequently [-3]:
subtracting [-3] gives an elliptic endomorphism with zero
differential, necessarily zero in characteristic zero.
In particular the dual isogeny of phi is -phi^kappa.

This independent construction does not require identification
of the sign of the correspondence eta used in PROOF-44.
Its formula is a specialization of the usual degree-three
quotient construction for y^2=x^3+a(x-b)^2; here all
coordinate and composition identities are proved explicitly.

## 2. Kummer fields and the cost of the new route

The two twist parameters satisfy

 c*c'=-27*delta^2.

Let L_+=K'(sqrt(c)), L_-=K'(sqrt(c')). The latter is exactly
the alternative quartic field L' of PROOF-37 (a there denotes
a different generator). Both are quadratic over K' and
conjugate under kappa. Nonsquareness follows from the
degree-four construction over K in PROOF-37. They remain
quadratic after passing to F, since [F:K']=3 is odd.
Consequently E[phi](F)=0 and E'[phi^kappa](F)=0; the same
holds over K'. Set D_+=F L_+, D_-=F L_-.

Let G be either K' or F, and D=G(sqrt(c)). The Galois
character of E'[phi^kappa] is chi_c'. The identity
c*c'=-27*delta^2 gives chi_c'=chi_-3 * chi_c.
Thus over D this kernel is isomorphic as a Galois module
to mu_3. Inflation-restriction for the index-two subgroup
and Kummer theory give

 H^1(G,E'[phi^kappa]) ~= ker(N:D^*/D^*3 -> G^*/G^*3).

In this identification the extra chi_c twist selects the
anti-invariant classes under Gal(D/G); norm and inclusion
compose to squaring, invertible modulo three. The analogous
statement for H^1(G,E[phi]) uses G(sqrt(c')).

On E the explicit descent function is

 h(x,y)=y-sqrt(c)*(3*x-B*c).

It has divisor 3(T)-3(O), and its norm is x^3. Evaluation
on divisors, using the isogeny pairing, realizes the
Kummer map for the incoming dual isogeny, up to inversion
from the chosen generator of the order-three kernel.
The kernel of this map on E(G) is phi^kappa(E'(G)).
Since sqrt(c) is not in G, neither T nor -T is a
G-rational point, so ordinary point evaluation only needs
the special convention h(O)=1. This is the standard
isogeny descent via a function with divisor 3(T)-3(O);
the norm identity alone is not being used to infer its
kernel. For background see DeLong, A formula for the
Selmer group of a rational three-isogeny, Acta Arithmetica
105 (2002), and the usual isogeny Kummer exact sequence.

At any finite prime of G not over 2,3,13, all coefficients
are integral and the discriminant is a unit. Indeed a*a'=-27,
B*B'=-432/13, and the absolute norm of delta has support
in {2,3,13} by PROOF-12. Thus E and E' have good reduction
and the degree-three isogeny is prime to the residue
characteristic at these places. The Kummer image there is
unramified. In D the corresponding multiplicative classes
have valuations zero modulo three; D/G is unramified there
since c is a unit and the residue characteristic is odd.
It suffices to take the possible support above 2,3,13.
No assertion of complete local image calculations for
this elliptic route is made.

The degrees of the fields involved are:

   base G                 [G:Q]   [G(sqrt(c)):Q]
   K'                         28                  56
   F                          84                 168

The two degree-56 fields are conjugate forms of the
alternative arithmetic field of PROOF-37. The naive
elliptic descent over F requires global arithmetic in
degree 168, not degree 56 or 84. The explicit isogeny
does NOT by itself remove the ongoing BNF bottleneck.

## 3. Exact relative isogeny quotient

For G=K' or F let C_G be the group endomorphism of E(G)
given by phi^kappa composed with kappa. Kappa is an
automorphism of G in both cases. Since phi^kappa and phi
compose to [-3], C_G^2=[-3]. Its kernel on E(G) is trivial
by the nonsquareness statements. In particular C_G is a
bijection of the finite torsion subgroup of E(G). On the
rational Mordell-Weil vector space C_G defines an action
of Q(sqrt(-3)); the rank r_G is even and its determinant
has absolute value 3^(r_G/2). On the free abelian lattice
this determinant gives the index of the injective map.
Thus

 dim_F3 E(G)/phi^kappa(E'(G)) = r_G/2.

Here the quotient is killed by 3 because C_G^2=[-3].
No assumption about the analytic rank or Sha is involved.

The inclusion from K' to F induces an injection of
these isogeny quotients. In fact if P in E(K') has
P=phi^kappa(Q) for Q in E'(F), applying the generator
sigma of Gal(F/K') gives sigma(Q)-Q in E'[phi^kappa](F).
That kernel is zero, so Q belongs to E'(K').
This verifies injectivity even though the extension degree
is divisible by three.

By the isogeny Kummer exact sequence the F quotient
injects into Sel_{phi^kappa}(E'/F). Let I_base be the
image of the *actual* K'-rational point quotient inside
this Selmer group. It has dimension r_{K'}/2. Hence

 dim_F3 ((E(F)/phi^kappa(E'(F)))/I_base)
    = (r_F-r_{K'})/2
    = rank J(K')/2,

using PROOF-44. In particular

 rank J(K) <= rank J(K')
           <= 2*(dim Sel_{phi^kappa}(E'/F)-dim I_base).

A sufficient alternative rank criterion is therefore

 dim Sel_{phi^kappa}(E'/F)-dim I_base <= 6.

If only a certified lower bound b for dim I_base is
available and a certified upper bound s for the Selmer
dimension is available, s-b<=6 suffices. One must not
subtract the dimension of a merely conjectural base Selmer
group, since it can include classes not coming from rational
points. The equality is for the quotient of actual
Mordell-Weil isogeny groups, not for the difference of two
arbitrary Selmer dimensions. This also does not identify
half the rank of J(K') with the rank of J(K).

This formula is compatible with the earlier Stage 38
bound for J(K), but is a separate sufficient criterion.
Neither its Selmer upper bound nor its base-point term
has been calculated numerically in this stage.

## 4. Executed checks and limitations

verify45.mjs contains the exact symbolic calculation
implemented in JavaScript with BigInt polynomial
coefficients in Z[x,B,c] and exact quadratic-field
arithmetic in Q(sqrt(13)). The audit function was
executed in the connector tool environment; all six
polynomial identities and six quadratic-field identities
passed. They include the kernel contact relation,
the isogeny target identity, translated quotient,
discriminant, descent norm, twist products and scaling.
The resulting JSON is results/elliptic45.json.
The Node wrapper was generated from that executed
function; it was not independently run as a Node process.
No local-field arithmetic from prior stages was rerun,
no elliptic Mordell-Weil point search or Selmer dimension
computation was performed. No PARI/Sage rank computation
or BNF was run.

The next mathematical question is whether cyclic cubic
structure allows a rigorous estimate of the relative
Selmer term using arithmetic in the degree-56 base
fields, without computing the full degree-168 groups.
The naive elliptic approach has a larger Kummer field,
and is not yet a computational improvement. The current
ordinary obstruction lower bounds from PROOF-39–43
remain (1,1,0). All four global target/twist cases are
still open. The user's running Mac process and search
checkpoints are unchanged.
