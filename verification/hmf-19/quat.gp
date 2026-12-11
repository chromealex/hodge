\\ Quaternionic (Dembele-style) Hilbert modular forms over K = Q(sqrt19), B = (-1,-1)_K (ramified only at infinity).
\\ Elements of B: columns in Q^8 w.r.t. the basis of the maximal order O = Z^8 returned by alginit.
default(realprecision, 60);
K = nfinit(y^2-19); A = alginit(K, [-1,-1]);
bnf = bnfinit(y^2-19, 1);
eps = 170 + 39*y;                    \\ fundamental unit, norm 1, totally positive
E8 = matid(8);
sc(a) = algalgtobasis(A, [a, 0]~);
mul(x, z) = algmul(A, x, z);
cj(x) = sc(algtrace(A, x)) - x;
nrd(x) = lift(algnorm(A, x));
emb(a) = nfeltembed(K, a);           \\ [sigma1(a), sigma2(a)]
\\ Gram of the form Q_g(x) = sum_s sigma_s(nrd x)/sigma_s(g), on lattice with basis matrix Lb
TR = matrix(8, 8, i, j, lift(algtrace(A, mul(E8[,i], cj(E8[,j])))));   \\ trd(e_i conj e_j) in K
gramg(Lb, g) = { my(eg = emb(g), G0 = matrix(8, 8, i, j, my(t = emb(TR[i,j])); t[1]/eg[1]/2 + t[2]/eg[2]/2));
  Lb~ * G0 * Lb };
\\ lattice utilities (columns = basis)
lhnf(M) = { my(d = denominator(M)); mathnf(d*M)/d };
dual(Lb) = (Lb~)^(-1);
lint(L1, L2) = dual(lhnf(concat(dual(L1), dual(L2))));
leftmul(x, Lb) = matconcat(vector(#Lb, i, mul(x, Lb[,i])));
rightmul(Lb, x) = matconcat(vector(#Lb, i, mul(Lb[,i], x)));
\\ product of lattices L1*L2 (Z-span of products)
lprod(L1, L2) = lhnf(matconcat(concat(vector(#L1, i, vector(#L2, j, mul(L1[,i], L2[,j]))))));
\\ left colon (J : I)_L = {x : x I subset J}
lcolon(J, I) = { my(Ji = J^(-1), rows = List());
  for (i = 1, #I, my(R = matconcat(vector(8, k, mul(E8[,k], I[,i])))); listput(rows, Ji*R));
  my(M = matconcat(Vec(rows)~));   \\ (8*#I) x 8 : x -> coords in J
  dual(lhnf(M~)) };
\\ nrd ideal of a lattice
nrdideal(Lb) = { my(I = 0); for (i = 1, #Lb, I = idealadd(K, I, nrd(Lb[,i]));
    for (j = i+1, #Lb, I = idealadd(K, I, lift(algtrace(A, mul(Lb[,i], cj(Lb[,j]))))))); I };
\\ totally positive generator of an ideal, or 0
totposgen(I) = { my(r = bnfisprincipal(bnf, I, 3)); if (r[1] != 0 && r[1] != [], if (#r[1] && r[1] != vector(#r[1])~, return(0)));
  my(g = nfbasistoalg(K, r[2]));
  foreach([1, -1, eps, -eps], u, my(h = lift(Mod(g*u, K.pol)), e = emb(h)); if (e[1] > 0 && e[2] > 0, return(h)));
  0 };
\\ elements x in lattice Lb with nrd(x) = g exactly (Q_g(x) = 2)
eltsnorm(Lb, g) = { my(G = gramg(Lb, g), V = qfminim(G, 2 + 1e-20, , 2)[3], R = List());
  for (k = 1, #V, my(x = Lb*V[,k]); if (nrd(x) == g, listput(R, x); listput(R, -x)));  Vec(R) };
\\ is J = gamma*I ? return gamma or 0
isisom(J, I) = { my(g = totposgen(idealdiv(K, nrdideal(J), nrdideal(I))));
  if (g == 0, return(0)); my(L = lcolon(J, I));
  foreach([g, lift(Mod(g*eps, K.pol))], h, my(V = eltsnorm(L, h)); if (#V, return(V[1]))); 0 };
\\ left order of a right ideal: O_l(I) = (I : I)_L
lorder(I) = lcolon(I, I);
unitindex(I) = { my(Ol = lorder(I)); (#eltsnorm(Ol, 1) + #eltsnorm(Ol, lift(eps)))/2 };
