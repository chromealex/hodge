# PROOF-12 — explicit relative descent fields for the three X(13) targets

## Scope and published reduction
Continue the necessary-condition reduction of Stages 07–11 for (3,4,13). The surviving (F,d) pairs are (864a1,2), (864b1,-6), (864c1,2), (864c1,-6). This stage constructs the genus-2 twists and their number-field towers; it neither computes their Selmer groups nor proves completeness of rational points.

Freitas–Naskrecki–Stoll, *The generalized Fermat equation with exponents 2, 3, n*, Compositio Math. 156 (2020), 77–113, DOI 10.1112/S0010437X19007693, §9 (printed p.37 of https://www.mathe2.uni-bayreuth.de/stoll/papers/genfermat-final.pdf) propose the degree-14 field/genus-2 approach and identify degree-84 class-group arithmetic as the difficulty. Their supplementary Magma file, particularly twist13 and vcoord, is available at https://github.com/MichaelStollBayreuth/Verification/blob/main/GenFermat_2_3_p/X1_13_opt.magma . The formulas below are implemented independently in Python and checked exactly; the published modular interpretation is a dependency. Magma itself was not executed.

For the target F, select a cyclic subgroup of order 13, represented by a point of X0(13) over K. A direct 13-congruence transports this subgroup and its generator modulo sign to the Frey curve over K. The resulting point belongs to the twist of the X1(13) cover of X0(13) determined by the target's generator-modulo-sign torsor. Quadratic twists do not change this torsor, so the two d choices for 864c1 do not require distinct genus-2 models. The source's twist13 formula gives the twist which splits the fiber over the chosen target point. This is a necessary projection: a point on this twist with rational j need not lift to a full direct congruence over Q. No explicit coordinate map from the Stage 11 projective models to these twists has been implemented.

## 1. Base fields and genus-2 models
Write v for the X0(13) parameter of the target and put
P(v)=v^2+3v+9, R(v)=v^4+3v^3+5v^2-4v-4,
J(v)=P(v) R(v)^3/(v-1).
For j0=j(F), let f=P R^3-j0(v-1). This is monic of degree 14. For the three targets respectively, its reductions modulo 5,7,31 are irreducible, independently verified using the Rabin criterion (Frobenius powers and gcds). Hence K=Q[v]/(f) is a field of degree 14. The certificate gives every coefficient. Each f has a real root by an exact sign-change interval, so K has a real embedding and i is not in K.

Use a separate variable x and define
N=v(x^3-3x-1)-9x(x+1),
D=x^3+3x^2-1+v x(x+1),
delta=(v+2)^2+4,
G=(N+2D)^2+4D^2.
The published twist formula is H: y^2=delta G, with map u=N/D to X0(13) and j=J(u). The model contains the K-point (0,delta), for which u=v and j=j0. The order-three transformation x -> -1/(x+1) preserves u; the two-sheeted cover adds the hyperelliptic involution. The untwisted equation and deck transformation identities are checked symbolically. The resultant Res_x(N,D)=-P(v)^3 is nonzero and the sextic discriminant is -2^12*13^2*P(v)^10. Its leading coefficient is delta. Both P(v) and delta are nonzero, verified by exact norms. Thus the hyperelliptic polynomial is separable of degree six and its smooth projective curve has genus 2. This does not give a genus-2 quotient defined over Q.

## 2. Exact relative field tower
Over M=K(i), let C+=N+(2+2i)D and C-=N+(2-2i)D. Then
G=C+ C-,
disc_x(C+)=(3+2i)^2 P(v)^2,
Res_x(C+,C-)=-64i P(v)^3.
The identities hold universally in Q(i)[v], not just at sample values. Since K has a real embedding, [M:Q]=28.

For each model C+ has an irreducible degree-three reduction at a degree-one prime of M. Certificate witnesses (p,v mod p,i mod p) are (17,10,4) for 864a1 and (5,3,2) for both 864b1 and 864c1. The base polynomial has a simple root at that residue and i^2=-1 there, so Hensel gives embeddings into Q_p. The leading cubic coefficient is a unit, and the cubic has no root over F_p. Its monic rescaling is integral over Z_p; irreducibility over F_p implies irreducibility over Q_p and hence M. The independent verifier checks the entire cubic residue set. The nonzero square discriminant proves that the irreducible cubic defines a cyclic cubic extension L/M. It does NOT prove that L/K or L/Q is Galois.

For a root theta of C+, D(theta) is nonzero by the resultant. The relation i=-(N(theta)+2D(theta))/(2D(theta)) shows i belongs to K(theta). Therefore L=K(theta) has degree 6 over K and degree 84 over Q. In particular G is irreducible over K. The field in the ordinary hyperelliptic 2-descent can thus be represented as the tower K (degree 14), M=K(i) (degree 28), L=M(theta) (degree 84), with final relative degree 3. This is a structured presentation, not a reduction of the absolute degree of the class-group problem.

## 3. Ramification support and arithmetic obligations
The computed polynomial discriminants of f and norms N_K/Q(delta), N_K/Q(P(v)) have prime factors only 2,3,13. They are polynomial discriminants, not asserted to be minimal field discriminants. The field K is unramified outside this support. M/K is unramified away from 2. The leading coefficient of C+ is v+2+2i, whose relative norm to K is delta. Outside primes above 2,3,13 this coefficient is a unit and the cubic discriminant is a unit; thus the monic rescaling defines an unramified extension there. L is unramified outside 2,3,13 over Q as well. The model H has smooth reduction outside these primes by the sextic discriminant and leading-coefficient calculation.

Consequently the finite places that can require bad-reduction local descent analysis are above 2,3,13 (archimedean places also require attention). This does not yet enumerate the S-unit squareclasses, class-group 2-torsion or local Kummer images. For finite affine points, putting beta=C+(x)/(v+2+2i) gives N_M/K(beta)=(y/delta)^2. Hilbert 90 implies beta lies in K^* M^{*2} when beta is nonzero: divide by y/delta to obtain a norm-one element gamma/conj(gamma), whose squareclass is represented by 1/N(gamma). This is a relative necessary identity, not a finite global obstruction; it follows from the model equation and alone excludes no points.

## 4. Verification and remaining boundary
The generator executed eleven universal polynomial/cover identities using SymPy and computed all three field certificates. A separate standard-library Python verifier independently reconstructed f, used modular polynomial arithmetic and the Rabin criterion, checked simple roots and all residue classes for the cubics, and evaluated nine exact resultants by Sylvester matrices and fraction-free Bareiss elimination. All tests passed. No Selmer or class-group calculation, relative-unit computation, p-adic Chabauty computation or full rational-point search was performed. No curve/twist pair is globally excluded. The next step is to compute certified relative class-group 2-primary information and S-unit squareclasses (or find a proven alternative avoiding that step), then local Kummer images, followed by a completeness argument for points with rational j and the Stage 09 fourth-power condition. The proof may require substantially more than the field tower. No GRH assumption is introduced here; a future conditional calculation must be labeled as such. External review and Lean formalization remain outstanding.
