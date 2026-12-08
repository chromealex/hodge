# BSD — parity improvement and a single local logarithm for the reflected Selmer space

Follow-up to theory-constructive-genus-three-cm-reflection.md at 80f3921c. We improve the sufficient class-group bound using the established p-parity theorem, show that one of the two reflected local tests is automatic for the relevant virtual-unit space, and execute an exact mod-169 local Miller evaluation on the actual 51-digit specialization. We do not compute its class-group eigenspace or prove vanishing of Sha[13].

## 1. Parity and a weaker sufficient class-group bound

Keep E_D, K=Q(i), pi=3+2i, pibar=3-2i, F=K(E_D[pi]), F'=K(E_D[pibar]), and the character conventions from the preceding notes. In particular c=dim Hom_G(Cl(F)/13,E_D[pi]) satisfies c>=1 and dim Sha(E_D/Q)[13]=c-1. The curve has algebraic rank two, positive root number, and no rational 13-torsion.

The p-parity theorem over Q (T. and V. Dokchitser, On the Birch–Swinnerton-Dyer quotients modulo squares, Annals of Mathematics 172 (2010), 567–596, DOI 10.4007/annals.2010.172.567, https://annals.math.princeton.edu/2010/172-1/p11 ; published abstract and theorem statement retrieved) gives even corank of Sel_(13^infty). The divisible part of Sha[13^infty] therefore has even corank, since the rank is two. The primary group is cofinitely generated over Z_13 by the standard Selmer finiteness theorem. Its quotient by the maximal divisible subgroup is finite, and the Cassels–Tate pairing on that quotient is nondegenerate and alternating for elliptic curves (Poonen–Stoll, The Cassels–Tate pairing on polarized abelian varieties, Annals of Mathematics 150 (1999), 1109–1149, abstract retrieved; https://mathe2.uni-bayreuth.de/stoll/papers/sha.pdf). A finite primary group with a perfect alternating pairing is a direct sum of paired cyclic groups, by successively splitting off a symplectic pair of maximal order. Its dimension of 13-torsion is thus even. The exact sequence with the divisible subgroup remains exact on 13-torsion because multiplication by 13 is surjective on the divisible subgroup. Hence dim Sha[13] is even, without assuming Sha is finite.

It follows that c is odd. Together with c>=1 and c<=v_13(h_F), the previous sufficient criterion improves to
    v_13(h_F)<=2 => c=1 => Sha[13^infty]=0.
More generally any certified upper bound c<=2 suffices; on the reflected space V of the last note this is dim V<=3. Since dim V=c+1, the possible dimensions are 2,4,6,... . This is a deduction from known parity and the preceding exact Selmer formula, not a new proof of parity. No such upper bound is established here.

## 2. One local condition is automatic in the reflected virtual-unit space

Let chi' be the character on E_D[pibar]. As in the preceding note, V is the chi' eigenspace of the virtual units of F', i.e. elements of F'^*/F'^{*13} with all valuations divisible by 13. It has dimension c+1, by the unit exact sequence and conjugation of the class groups. The reflected space V0 of everywhere-unramified classes has dimension c.

At the place pi of K, the pibar-kernel is etale and unramified, with Frobenius 7 in F_13^*. Its order is 12 (7^6=-1 and 7^4=9 mod 13). Hence F'/K has exactly one place over pi, unramified of residue degree 12. At pibar, F'/K is totally ramified of degree 12, by the conjugate Eisenstein construction. Consequently there is precisely one prime over each place, both fixed by Gal(F'/K). For ANY element of the chi' eigenspace in F'^*/F'^{*13}, its valuation modulo 13 at either of these primes is zero: the valuation is invariant while chi' is nontrivial.

Kummer reflection via L=FF' (as proved previously) sends Sel_phi(E/K) into V. Indeed away from 13 the Selmer condition is unramified, giving divisible valuations; at 13 the preceding invariant-valuation argument supplies them automatically. At pibar the phi-Kummer condition is zero. The reflected image thus consists of elements locally 13th powers at the place of F' over pibar. The map is injective, and dim Sel_phi=c+1=dim V by the previous local calculation and class-group identity. Hence it is onto V. In particular EVERY element of V already satisfies the local power condition at pibar. The only remaining test for V0 is at the unramified place over pi, and its image has dimension exactly one by dim V-dim V0=1. This argument uses the two previous dimension identities, not an independent upper bound for the class group or a general assertion that local units determine class groups.

## 3. Exact local logarithm at pi

Put Q=13^12. The local field F'_pi is the unramified degree-12 extension of Q_13. For a virtual-unit representative a, remove the valuation by dividing by 13^v (v divisible by 13), obtaining a local unit u without changing its local class. The residue field has Q elements. A unit is a 13th power if and only if
    u^(Q-1)=1 mod 13^2.
Indeed the prime-to-13 Teichmueller factor is always a 13th power, and the 13-adic logarithm identifies 1+13 O with 13 O; its 13th powers are exactly 1+13^2 O. Define the additive map ell(u)=(u^(Q-1)-1)/13 mod 13, with values in the residue field. It detects the kernel exactly. Galois equivariance implies that on V the values lie in the Frobenius-7 eigenspace. This eigenspace is one-dimensional over F_13: the linear map of Frobenius on F_(13^12) is the cyclic permutation of a normal basis, and all 12 roots of X^12-1 are distinct in F_13. The image is nonzero by the already proved rank-one localization. Therefore the exact test for V0 is a single scalar linear condition, computable using just one mod-169 residue calculation per representative. No global class-group bound follows merely from the local dimension.

## 4. Actual local Miller computation

The new script evaluates the explicit Miller representatives of P1,P2,P1+P2 from the preceding notes at the unique unramified place over pi, without expanding the degree-24 algebraic numbers globally. Lift i=5 mod 13 to i=70 mod 169, and D=7 mod 169. Work in the free rank-12 ring over Z/169 obtained by adjoining r and y with
    r^6+134*r^4+118*r^2+32=0,
    x=D/r, y^2=x^3-D^2*x.
This is the reduction modulo 169 of the local ring of integers: r is a unit since the constant term is a unit, y is a unit since the nonzero etale 13-torsion point reduces to order 13, and the residue coordinates of (x,y) generate the degree-12 residue field (Frobenius acts as 7 of order 12). The map from the presented free ring to the local integers modulo 169 is surjective by generation modulo 13 and Nakayama, hence is an isomorphism by equal rank. The argument uses the already proved CM kernel polynomial and the etale Frobenius description, not a guessed irreducibility test on a huge polynomial. The code checks the 13-torsion and pibar relations and the Frobenius action directly.

Use the basis (1,r,...,r^5,y,yr,...,yr^5). The rational points P1,P2 and their sum are computed modulo 169 by the exact group law; every inversion in the computation is checked by multiplication. The five-step Miller function from the last note is evaluated for all three points and raised to Q-1 by repeated squaring. Subtract one and divide each coefficient by 13 to obtain the exact residue-field vector. The results are
    P1:     (0,0,0,0,0,0,0,9,0,11,0,12)
    P2:     (0,0,0,0,0,0,0,4,0,2,0,1)
    P1+P2:  (0,0,0,0,0,0,0,0,0,0,0,0).
In particular the first two vectors are opposite and nonzero and the third is zero. These are computations for the actual large D, not a finite-field control curve. The previous formal-point certificate gave local images 1,-1,0 for P1,P2,P1+P2; the result agrees after choosing the nonzero vector for P1 as the basis of the one-dimensional local image. This is a second, explicit realization of the known localization, not a proof of an additional independent unramified radical. The global representatives are in V by section 2 and the Tate/Kummer compatibility in the previous note.

## 5. Handoff and limits

- New sufficient class-group criterion v_13(h_F)<=2, equivalently an eigenspace upper bound c<=2 suffices, via established parity and Cassels–Tate, without assuming finite Sha.
- New reduction of the reflected local tests: the pibar condition is automatic on V and a single residue-field logarithm detects V0. Proof uses the preceding exact Selmer dimensions and prime-to-13 reflection.
- Executed exact mod-169 arithmetic on the large curve: checked ring inverses, torsion, CM relation, Frobenius, point equations, and all three local Miller logarithms. Added reproducible standalone script. No global units, class numbers or complete Selmer group computed.
- The desired upper bound remains open. Local unit independence cannot alone bound the number of global virtual units, since the exact sequence contains the unknown class-group torsion. No repository-wide test suite or formal proof checker was run. No vanishing Sha[13] for the large curve, complex analytic rank certificate, or general BSD proof. No priority claim.
