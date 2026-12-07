# Stage 06 — exact adjacent plaquette matrices and a certified finite-block interacting gap

Scope: an isolated open graph consisting of two elementary square plaquettes sharing one edge, six vertices, seven edges; no outside interactions or periodic identifications. It is the theta graph of three paths of lengths 1,3,3 between the endpoints of the shared edge. Use Stage 04 normalized kinetic convolution L on the gauge invariant Hilbert space and the Wilson transfer T=w L w, w=exp(beta(A+B)/2). This is a finite spatial block, not a conditional block with arbitrary external gauge fields. No infinite volume or novelty claim.

## 1. Haar integration and exact loop basis

Orient the two faces so their common edge is traversed in opposite directions. A=s(P U), B=s(U^-1 Q), C=s(P Q), where U is the common edge and P,Q are oriented holonomies on the two disjoint length-three paths, with consistent endpoints. Then C is the exterior length-six loop. Under product normalized Haar, conditional on U, X=P U and Y=U^-1 Q are independent Haar (P,Q are independent Haar products); X Y=P Q. Consequently A,B,C have the same joint moments as x0,y0,(x y)_0 for independent unit quaternions x,y. This argument also establishes the joint law without selecting a gauge.

For a uniform quaternion, its scalar a has density (2/pi)sqrt(1-a^2). Write its imaginary part sqrt(1-a^2) times an independent uniform unit vector in R^3 (endpoint exceptions are null). For the two quaternions the dot product t of those directions is independent of a,b and uniform on [-1,1]. Hence C=ab-sqrt(1-a^2)sqrt(1-b^2)t. Odd t moments vanish, even moments are 1/(l+1). Define J(m,h)=E[a^m(1-a^2)^h]. For odd m it is zero; for m=2z it is the beta integral B(z+1/2,h+3/2)/B(1/2,3/2). The recurrence used in code follows from B(x+1,y)/B(x,y)=x/(x+y) and B(x,y+1)/B(x,y)=y/(x+y).

For arbitrary nonnegative i,j,k,
    E[A^i B^j C^k] = sum over even l<=k of
      binomial(k,l)/(l+1) J(i+k-l,l/2) J(j+k-l,l/2).
The formula also holds with the weight exp(beta(A+B)) if each J is replaced by J_beta(m,h)=E[a^m(1-a^2)^h exp(beta a)], by independence.

Now define D=AB-C/4. At fixed P,Q, direct integration over U (coordinate covariance I/4) yields E_U[AB]=C/4. In terms of representation labels, AB has fundamental labels on all six outside edges and on the shared edge belongs to V_1 tensor V_1=V_0 plus V_2 (here n=2j). Haar averaging the shared edge extracts precisely the V_0 part, namely C/4. Thus D is wholly in shared-edge label 2, outside labels 1, rather than a mixture. The five functions f=(1,A,B,C,D) are mutually orthogonal and their squared norms under Haar are (1,1/4,1/4,1/4,3/64), by the moment formula. In particular E[ABC]=1/16 and E[(AB)^2]=1/16. The retained physical labels on the three paths (shared, first outside, second outside) are (0,0,0),(1,1,0),(1,0,1),(0,1,1),(2,1,1). This is an exact eigenbasis for L on the retained subspace F. Its eigenvalues are (1,r1^4,r1^4,r1^6,r1^6*r2), using Stage 04 notation r_n=I_(n+1)(beta)/I_1(beta).

The raw Gram and multiplication matrices for A,B,C,A+B,AB are computed by the moment formula, exactly rational. They are bilinear matrices <f_i,V f_j>, not orthonormal-basis matrix entries unless divided by sqrt(norm_i norm_j).

## 2. Bound on all omitted physical kinetic eigenvalues

At each internal degree-two vertex the adjacent labels must agree. At the two degree-three endpoints the three labels (a,b,c) satisfy |b-c|<=a<=b+c and even a+b+c, with exactly one invariant intertwiner at each endpoint (Stage 05). Therefore every allowed label triple contributes exactly one physical state with kinetic eigenvalue r_a r_b^3 r_c^3. There are no additional multiplicity states hidden in the five retained triples.

If b+c<=2, the omitted possibilities are (2,2,0),(2,0,2) only. If b+c>=3 and one of b,c vanishes then a equals the other and is >=3; its eigenvalue is <=r2^4. If both are positive, at least one is >=2, and the eigenvalue is <=r1^3 r2^3 since r_a<=1. By monotonicity of r_n this proves
    ||(I-P_F)L|| <= q_* = max(r2^4,r1^3 r2^3).
No numerical representation enumeration is used to prove this bound; enumeration tests are only checks. In particular this accounts for the entire infinite omitted kinetic sector, not just labels up to a numerical cutoff.

## 3. Full interacting operator with a controlled infinite complement

T and S=L^(1/2) exp(beta V) L^(1/2), V=A+B, share their nonzero eigenvalues with multiplicity (Stage 04's A A* argument). They are compact positive operators; physical vacuum energy is defined by the largest eigenvalue. Let e_i=f_i/sqrt(norm_i) and d_i their kinetic eigenvalues. In this basis the compression of S to F is exactly
    S_ij=sqrt(d_i d_j/(norm_i norm_j)) E[f_i f_j exp(beta V)].
This is the actual full interacting compression, not the exponential of a compressed potential. Multiplication by exp(beta V) has norm at most exp(2 beta). By the variational principle lambda0(S)>=S_00=M_00. By min-max, lambda1(S) is at most the norm of the compression to the orthogonal complement of the constant e_0. Decompose that complement as (F minus e_0) direct sum F^perp. If B is the upper bound on the absolute row sums of the retained 4-by-4 block, Gershgorin (or the symmetric matrix row-sum norm bound) gives its operator norm <=B. The omitted block has norm <=exp(2 beta) q_*. The off-diagonal block norm is <=exp(2 beta) sqrt(r1^4 q_*), using L^(1/2) on both sides and its commuting projections. The norm of the off-diagonal selfadjoint two-block operator is the norm of its cross block. Hence
    lambda1(S) <= max(B,exp(2 beta) q_*) + exp(2 beta) sqrt(r1^4 q_*).
Combine with the vacuum trial lower bound for a rigorous upper bound on lambda1/lambda0. If that upper bound R is strictly below 1, the isolated block's dimensionless mass gap is at least -log(R)>=1-R. This controls the full infinite-dimensional interacting transfer on the isolated graph. It does NOT control arbitrary boundary fields, a lattice composed of these blocks, or the continuum limit.

## 4. Exact interval implementation

For rational beta>=0 the tilted moment J_beta is evaluated through Taylor order K. Odd powers vanish upon Haar integration; every surviving summand is nonnegative, because a^m times a^k is even and (1-a^2)^h>=0. The lower bound is the partial sum. The absolute omitted tail is <= beta^(K+1)/(K+1)! / (1-beta/(K+2)) if beta/(K+2)<1, since |a|<=1. This same tail bounds the exponential series for exp(beta); use argument 2 beta for the operator bound. Products of positive intervals and signed rational coefficients in loop polynomials are propagated outward exactly. Each Bessel ratio is enclosed by Stage 04's positive-series geometric remainder, here implemented for r1,r2. Square roots used in upper bounds are rounded upward to an exact dyadic grid by integer square root of the scaled rational. Every operation in the spectral certificate is rational BigInt arithmetic. The checker replays the computation. A failed bound or arithmetic budget is not evidence that the actual gap vanishes.

The matrix intervals are for the unnormalized basis and the code separately applies metric and kinetic factors to the absolute row bound. The exact numerical certificate is an inequality under these paper derivations; tests are not a formal mathematical proof. This stage does not improve the spatial-volume uniform full-transfer estimate of Stage 03.

## 5. Next direction

Enlarge F using more theta graph labels and derive explicit recoupling coefficients or exact polynomial bases for them. Then add external boundary conditions and prove conditional comparison estimates for overlapping blocks; isolated block gaps alone do not imply a thermodynamic or continuum gap. In the ultraviolet beta tends to infinity. That obstacle remains open.

References: PROOF-04.md (character coefficients and min-max), PROOF-05.md (fusion multiplicities), https://www.claymath.org/millennium/yang-mills-the-maths-gap/
