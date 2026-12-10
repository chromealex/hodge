# BSD-STRING-34 — derived augmentation, Bockstein defect and leading coefficient

Base 337b57c8211fb499fc2c6b2cc071fefef24ac617. We derive an integral augmentation model directly from the actual module X identified in STRING-31/32, retaining all those arithmetic inputs. We do not identify this model with the global Nekovar Selmer complex or construct a motivic zeta element. This stage is an exact algebraic result for the exceptional tower, not a proof of complex BSD.

## 1. Derived specialization at every layer

Let p=61, X=Lambda/(Tg) plus Lambda/(T), g=T²+cT+c, v_p(c)=1 and c/p=39 mod p. Let Y=TX, a free rank-two Z_p-lattice, isomorphic to O=Z_p[pi], pi satisfying g, on which gamma acts by u=1+pi. These are inherited STRING-31/32 results. For n>=0 write gamma_n=gamma^(p^n), S=gamma_n-1, Lambda_n=Z_p[[S]], and D_n=gamma_n-1 acting on X. The earlier norm proof gives D_n X=p^nY. Its kernel K=ker T is independent of n: on X tensor Q_p, T is semisimple with two zero eigenvalues and two distinct nonzero eigenvalues pi and its conjugate, and u is not torsion (log u nonzero as in STRING-33). Thus ker D_n=K integrally. Alternatively D_n=T nu_n(T) with nu_n injective on Y, which implies the same equality.

The restriction of X to Lambda_n has the explicit free resolution in degrees -1,0
    C_n = [ Lambda_n tensor_Zp X --(S I-D_n)--> Lambda_n tensor_Zp X ].
Indeed D_n is topologically nilpotent modulo p, and formal evaluation at D_n gives a surjection to X. The kernel consists of multiples of S I-D_n: for a series use S^k I-D_n^k=(S I-D_n) sum_(j=0)^(k-1) S^(k-1-j) D_n^j; summation converges coefficientwise p-adically. The differential is injective by its nonzero monic determinant and the adjugate identity over the domain Lambda_n. Hence C_n represents X in degree zero and its derived augmentation to Z_p is [X --(-D_n)--> X]. Its cohomology is
    H^-1=K ~= Z_p²,
    H^0=X/p^nY, torsion H^0=Y/p^nY.
By exact control in STRING-31 the latter torsion is the Pontryagin dual of primary Sha at Q_n. The degree -1 group is an abstract kernel here, not yet identified integrally with the Mordell-Weil lattice by global duality.

The connecting map for 0 -> (S)/(S²) -> Lambda_n/(S²) -> Z_p -> 0 gives the augmentation Bockstein beta_n: K -> X/p^nY after identifying S mod S² with 1. Lift k in K to a constant vector in C_n mod S². Its differential is Sk, so beta_n(k)=[k], up to the conventional global sign. This is injective since K intersects Y trivially (T on Y is injective). This elementary computation needs no conjecture on heights.

## 2. Exact Bockstein cokernel and defect on the free part

Composing beta_n with the projection onto H^0/tors=X/Y gives a rank-two injection with cokernel
    X/(K+Y) ~= Y/TY ~= O/pi O ~= F_p.
The isomorphism follows by applying the surjection T:X->Y with kernel K. Thus the elementary divisors on the free part are 1,p, for EVERY n. This is the normalized augmentation Bockstein in this module resolution and generator S, not an asserted integral identification with a Neron-Tate or Nekovar height.

For the full Bockstein,
    coker beta_n = X/(K+p^nY) ~= Y/p^n TY ~= O/pi^(2n+1) O
                 ~= Z/p^n direct sum Z/p^(n+1).
This follows from the same T map and p a unit times pi². The final finite additive group has those elementary divisors, for example by Smith form of pi multiplication, with determinant valuation one and a unit entry. In particular there is an exact sequence
    0 -> Y/p^nY -> coker beta_n -> F_p -> 0.
For n>=1 this sequence is nonsplit as abelian groups: the middle has exponent p^(n+1), while a direct sum of the outside groups has exponent p^n. For n=0 it has only the last nonzero group. This extension retains integral information which is lost in the product of orders. The full cokernel is canonically expressed on the dual side, and its elementary divisors coincide with the previously proved ambiguous Sha for any next layer; no canonical map to the actual ambiguous Sha group or identification of pairings is asserted.

## 3. Exact determinant identity

Over Lambda_n take the characteristic element furnished by this resolution:
    f_n(S)=det(S I-D_n)=S² h_n(S),
    h_n(S)=Norm_(F/Q_p)(S-(u^(p^n)-1)).
The equality uses the rational eigenvalues, with the two trivial ones contributing S². Since the uniformizer valuation of u^(p^n)-1 is 2n+1 (STRING-32), and F/Q_p is ramified quadratic of residue degree one, v_p(h_n(0))=2n+1. Therefore
    v_p(h_n(0))=length_Zp(coker beta_n)
              =length_Zp(H^0_tors)+length_Zp(coker beta_n_free)
              =2n+1.
In ideal notation the leading term generates p^(2n+1) Z_p, and the product of the Fitting ideals of the two finite factors generates exactly the same ideal. The rank-two free defect is p, independent of layer, while the actual finite Sha factor is p^(2n). The monic characteristic element is fixed by the given lattice action, but multiplying by an arbitrary Lambda_n-unit preserves these ideals and changes the leading scalar by a p-adic unit. Hence the determinant identity is an arithmetic leading-term identity at the level of ideals, not a canonical scalar zeta-element formula.

A useful distinction: the shift S=gamma_n-1 is the relative augmentation coordinate; the chosen generator at the base is T. No equality of archimedean or cyclotomic p-adic height matrices after changing fields is inferred from this computation. To identify beta_n with the true normalized height, one needs an integral comparison with the global Selmer complex, including duality, local conditions and its degree-one lattice. The non-Hodge–Tate result of STRING-33 is compatible with this derived model, because it comes from a resolution of an Iwasawa module rather than from an asserted geometric subquotient.

## 4. Prior art and test

Source audit in this turn: Nekovar, Selmer complexes, Asterisque 310 (2006), section 0.16, indexed excerpt https://numdam.org/item/AST_2006__310__R1_0.pdf#page=32 describes the derived Bockstein and pairing; Burns–Kurihara–Sano, On derivatives of Kato's Euler system for elliptic curves, DOI 10.2969/jmsj/90699069, indexed section 5.1.1 at https://nms.kcl.ac.uk/david.burns/web_page/katozeta.pdf#page=28 explicitly constructs the ordinary height by Bockstein and global duality. Their Bockstein regulator and conjectural leading-term comparison are distinguished in Definition 4.10 and Proposition 4.14 (indexed excerpt https://kurihara.math.keio.ac.jp/bks4.pdf#page=28). No full PDF opened; these are established formalism, not a new general Bockstein theorem. The specialized integral nonsplit defect at all levels is a deduction from our inherited X with priority unverified.

Reproduce node bsd/string-61-bockstein-check.mjs. The exact JS checker executed in the connector runtime verifies the four-dimensional companion presentation, image elementary divisors, kernel generator g(T)e0, and leading determinant at seven layers for four synthetic lifts of c/p=39 modulo p. It does not compute actual higher coefficients of c or the true Selmer complex. Total 28 synthetic cases. The theoretical proof applies to every n and every allowed c. No full repository suite, no independent reproof of prior arithmetic inputs, no expert review. No new base Sha closure or complex/p-adic scalar comparison. Next: prove an integral quasi-isomorphism with the appropriate global Selmer complex (or find the necessary correction terms), then address the separate zeta-element normalization, which the characteristic ideal does not determine.
