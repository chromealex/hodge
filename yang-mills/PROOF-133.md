# Stage 133 — second-order vacuum/string subtraction and all-defect relative normal form

Scope: actual finite periodic spatial continuous-time SU(2) Hamiltonian K=A+t V1, V1=-2 sum_p s_p, t=kappa lambda, extents >=5, single odd direction i, L=L_i. V denotes spatial vertex count and F=3V face count. Use Stage132's local unitary normal form and flags. Prove a second-order resonant excess-relative inequality and an actual cubic extensive remainder. This is a finite-volume real spectral comparison, not a length-uniform analytic radius or weak-coupling mass gap. Independent analytic review required.

## 1. Second coefficient of the actual first normal form

Use S=sum S_p from Stage132, skew-adjoint, supported termwise on a face, ||S_p||<=4 and [A,S]=-(V1-V_res). Write V0_p for the resonant part of V_p=-2s_p. The second coefficient of exp(-tS) K exp(tS) is
    W=[V1,S]+(1/2)[[A,S],S]
      =(1/2)[V1+V_res,S]=sum_(p,q) W_pq,
    W_pq=(1/2)[V_p+V0_p,S_q].
Only ordered pairs of faces sharing at least one link, including the identical pair, occur. Each W_pq is selfadjoint, gauge and center invariant, supported on the union of the two faces, with norm <=16. Let W0_pq be its Casimir-resonant projection, defined by the same period average as Stage132; it retains all these properties and the norm bound. Write W_res=sum W0_pq. The averaging commutes with individual link signs, and V_p,V0_p,S_p each carry precisely the face parity. In particular W0_pq carries the symmetric difference of the two face parities. All domain statements follow as in Stage132 from local strong integrals and bounded commutators.

## 2. Clean local blocks and exact scalar background

At any free label pattern choose one odd edge per longitudinal plane and mark flags as in Stage132. There are b flags with 3b<=C-3L. Call a pair clean if its union contains no flagged edge. On a clean union every nonzero label is a chosen fundamental i-edge. There is at most one such edge per longitudinal plane, and at most one per face.

For distinct overlapping faces the symmetric difference has six edges, since distinct faces share at most one. A clean union has at most two fundamental edges. A nonzero resonant matrix element must toggle parity on all six symmetric-difference edges. Because the product contains two fundamental multiplications, an edge in the difference changes by +/-1 (zero can only increase), and the shared edge by zero or +/-2 subject to nonnegative labels. At most two toggled edges can initially have label one, so the Casimir gain on the difference is at least 3(6-2*2)=6. The shared label is zero or one and cannot decrease by two. Thus the total increment is positive, and W0_pq kills clean input for p!=q. This uses fusion in each local operation (A conjugations and spectral averages preserve labels), not positivity of amplitudes.

For p=q, on a clean input the local Casimir is either zero or three. The two face operations preserve each edge's parity, and resonance requires preserving the local total Casimir since the operator is local. For the zero input the only possible output is again zero; for one fundamental input the only output labels are the same single fundamental and three zeros. On this label subspace W0_pp is a scalar: at zero the local block is one-dimensional; with one fundamental the independent vertex gauge actions at its two distinct endpoints act irreducibly on the four-dimensional matrix-coefficient block (fundamental tensor dual for the two independent groups). W0_pp commutes with those gauge actions. This reasoning on the raw local block remains valid when arbitrary external intertwiners are present.

The two scalars are computed exactly. For clean labels the first-order local resonant V0_p vanishes. Within such a block the second-order diagonal of (1/2)[V_p+V0_p,S_p] is the sum of squared V_p transition amplitudes divided by initial minus intermediate Casimir, since S_p has matrix elements -V_p/(C-C'). For zero labels the intermediate Casimir is 12 and ||V_p 1||^2=1, giving -1/12. For a single fundamental the two channels have increments 6 and 14 and squared V_p amplitudes 1/4 and 3/4, respectively. These are Stage123's shared-edge Haar fusion weights (the local scalar property permits evaluating them on a winding trace passing through the edge and no other edge of the face; such a trace exists for a clean i-edge). Equivalently integrate the shared Haar edge and the three private edges. The scalar is
    -1/(4*6)-3/(4*14)=-2/21=-1/12-1/84.

Define for each p a diagonal background B_p=-1/12-(1/84) times the number of chosen edges in p, where the chosen edge is counted even when it is flagged. This count is at most one, since a face has at most two i-edges both on the same longitudinal plane. B_p is a scalar on each representation-label block; it commutes with A and is bounded even though the choice of edge can depend on the other labels. The sum is EXACTLY
    sum_p B_p = (-F/12-L/21) I = (-V/4-L/21) I
on the entire odd sector, since there are L chosen edges with four faces per edge. This is a background counting identity, not a subtraction depending on the defect configuration.

For identical pairs W0_pp-B_p kills the clean input, by the local scalar result and unchanged label pattern. For distinct pairs W0_pq kills clean input by fusion. In both cases selfadjointness gives the same on the clean output side. Let D_pq project onto the patterns having at least one flag in the pair union; it commutes with A. For each pair the difference term is of the form D_pq T_pq D_pq, with ||T_pq||<=17 (including the background only when p=q). A raw edge lies in four faces, each overlapping at most thirteen including itself. Hence at most 2*4*13=104 ordered pair unions contain any flagged edge. Summing absolute quadratic forms gives on the full physical odd sector
    -600 N <= W_res+(V/4+L/21) I <=600 N,   N=A-3L.
Indeed 17*104*b <=(1768/3)N <600N. This is valid on every free block and by form closure, with arbitrary intertwiners and arbitrary excess. In particular W_res equals the scalar background on the entire free lowest winding band; there is no mixing out of that band because it commutes with A. It reproduces the known Stage123 coefficient there, and extends the estimate to ALL free levels.

## 3. Second local unitary with explicit actual remainder

At fixed lattice let U1=exp(t S). The second Taylor expansion in bounded commutator remainders gives
    U1* K U1=A+t V_res+t^2 W+R1,
    ||R1|| <=37000 F t^3.
For A the third integral remainder uses [[[A,S],S],S]; its norm is <= F*13*26*4*8*8 by counting connected ordered triples of face supports. After the first commutator the support is two faces, so at most 26 third faces intersect. For t V1 the second remainder uses [[V1,S],S] with norm <=F*13*26*2*8*8. Divide the first by 6 and the second by 2. The sum is below 37000 F. These are exact real-unitary Duhamel bounds, not infinite-volume operator Taylor claims.

Construct for each pair a skew generator T_pq by the same sawtooth integral as Stage132 applied to W_pq and the local kinetic sum on the union. Then ||T_pq||<=32 (pi/2*16<32), [A,T_pq]=-(W_pq-W0_pq) with norm <=32. It preserves gauge, center and the kinetic domain. Sum T over at most 13F pairs and put U2=exp(t^2 T). Its action on the first normal form cancels the nonresonant W at order two:
    (U1 U2)* K (U1 U2)=A+t V_res+t^2 W_res+R2.
The error in conjugating A after its first t^2 commutator is at most (t^4/2)||[[A,T],T]||. A pair union contains at most eight links (we use a loose bound); each raw link is in at most 104 pair unions. Thus at most 832 pair terms can overlap a given pair. The commutator norm bound per overlapping pair is 2*32*32=2048, so the A error is <=13*832*1024 F t^4. The conjugation error for t V_res is <=t^3||[V_res,T]|| <=13*32*128 F t^3 (at most eight times four incident faces per pair, norm 2*2*32). The error for t^2 W is <=t^4||[W,T]|| <=13*832*1024 F t^4 (norm 2*16*32). The conjugated R1 keeps its norm. Combining these estimates, for 0<=t<=1/16,
    ||R2|| <= [37000+53248+2*13*832*1024/16] F t^3
             <= 2*10^6 F t^3.
This is a bound on the actual selfadjoint full Hamiltonian, not an operator restricted to simple ribbon paths. The unitary is defined on the entire physical odd sector and both exponentials preserve D(A) by the bounded graph-norm commutator argument of Stage132.

## 4. Actual spectral separation and limits

Let c=3L-t^2(V/4+L/21) and alpha=1-8t/3-600t^2. The reference A+t V_res+t^2 W_res equals c I on the complete lowest free winding band (rank V/L), and on its free orthogonal complement is >= c I+alpha N, from Stage132 and section2. If alpha>0 then the reference complement starts at >=c+6 alpha. Applying selfadjoint min-max with the bounded actual remainder r=2*10^6 F t^3=6*10^6 V t^3, the actual ordered raw eigenvalues obey
    c-r <= lambda_1 <= lambda_(V/L) <=c+r,
    lambda_(V/L+1)>=c+6 alpha-r.
Therefore
    lambda_(V/L+1)-lambda_(V/L)
        >=max(0,6-16t-3600t^2-12*10^6 V t^3)
for t<=1/16 and alpha>0. The subtraction of the true interacting vacuum energy cancels from the difference, not from the individual raw energies. Divide by 2 kappa for Hamiltonian units. Positive RHS certifies an isolated cluster of exactly V/L eigenvalues. At fixed transverse area the sufficient coupling interval scales as L^-1/3, improving Stage132's L^-1/2 sufficient real interval; no fixed-t large-volume comparison is obtained. The constants are intentionally conservative. The order-two reference has an excess-relative bound independent of length and volume, but the error beyond it remains extensive. No extrapolation to a convergent all-orders normal form or weak coupling follows.

## 5. Next obligation and implementation

The actual second-order resonant coefficient is cleanly separated into vacuum, winding background and excess-relative terms. A natural next target is an all-order connected local resonant estimate after subtracting the two scalar backgrounds; one must additionally control the nonresonant remainder at fixed coupling. Formal finite-order cancellation or a sequence of shrinking analytic intervals is not sufficient. In particular no continuum existence, running scale, or weak-coupling mass gap has been proved. Independent analytic review required; no novelty or formal verification claim.

winding-second-normal-form.mjs checks rational fusion coefficients, explicit commutator budgets, clean pair parity, finite periodic incidence, and a finite diagonal-matrix normal-form identity. These tests are arithmetic and combinatorial diagnostics, not numerical Wilson eigenvalues or independent proof verification.
