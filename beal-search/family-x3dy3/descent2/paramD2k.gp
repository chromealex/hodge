\\ Reviewer's independent 2-descent check for AR119-127 (Beal D=5 genus-five curve).
\\ Curve y^2 = f(x) = x^11 - 3 a^10 over E=Q(y), y^3=5, eps=1-4y+2y^2, a=12/eps.
\\ Own construction of L, S-units, local squareclass coordinates (idealstar/ideallog),
\\ local images by sampling global x (dimension certified by the local index formula),
\\ global norm condition, and the rank of the constraint map on the 23 S-units of L.
\\ Run with cypari2: pari('read("beal_ar119_127_2descent.gp")').
\\ (stack set by caller)
setrand(20261211);
nfE = bnfinit(y^3-DD, 1);
eps = Mod(EPS, y^3-DD);
kap = Mod(KAPP, y^3-DD);
aa = 12/kap;
c0 = lift(3*aa^10);
rel = x^11 - c0;
rnf = rnfinit(nfE, rel);
polabs = rnf.polabs;
red = polredbest(polabs, 1);        \\ [P2, Mod(image of old root)]
P2 = red[1]; oldroot = red[2];
Lb = bnfinit(P2, 1);
L = Lb.nf;
inv = modreverse(oldroot);          \\ new root as polynomial in old root (mod polabs)
fromabs(w) = subst(lift(w), x, oldroot);        \\ polabs-element -> P2-element
toabs(z) = subst(lift(z), x, inv);              \\ P2-element -> polabs-element
Yin = fromabs(rnfeltup(rnf, y));
TH = fromabs(rnfeltreltoabs(rnf, x));
print("deg L ", poldegree(P2), "  sign ", L.sign, "  Cl(L) GRH ", Lb.cyc);
print("check theta^11-3a^10 = 0: ", TH^11 - subst(c0, y, Yin) == 0);
\\ embedding E -> L
toL(z) = subst(lift(Mod(z, y^3-DD)), y, Yin);
\\ primes of E
pE3 = idealprimedec(nfE, 3); pE11 = idealprimedec(nfE, 11); pE2 = idealprimedec(nfE, 2);
print("E primes over 2: ", apply(p->[p.e,p.f], pE2), "  over 3: ", apply(p->[p.e,p.f], pE3), "  over 11: ", apply(p->[p.e,p.f], pE11));
\\ primes of L, grouped over E-primes via norm of a generator of the E-prime ideal
over(pe, p) = { my(lp = idealprimedec(L, p)); if(p == 3, lp, [q | q <- lp, q.f == pe.f]); }
\\ squareclass coordinates at an L-prime: [v mod 2] cat (ideallog mod 2 on even cyclic components)

locinit(pr) = {
  my(p = pr.p, k = if(p==2, 2*idealval(L,2,pr)+1, 1), bid, pi, ev);
  bid = idealstar(L, idealpow(L, pr, k), 1);
  ev = [i | i <- [1..#bid.cyc], bid.cyc[i] % 2 == 0];
  pi = nfbasistoalg(L, pr.gen[2]);
  if(idealval(L, pi, pr) != 1, pi = pi + p; if(idealval(L, pi, pr) != 1, error("unif")));
  [bid, ev, pi];
}
sqc(z, pr, D) = {
  my(v = idealval(L, z, pr), u = z / D[3]^v, lg = ideallog(L, u, D[1]));
  concat([v % 2], vector(#D[2], j, lg[D[2][j]] % 2));
}
\\ place data
mkplace(pe, p) = { my(lp = over(pe, p)); [pe, lp, apply(locinit, lp)]; }
PL = concat([apply(q->mkplace(q,2), pE2), apply(q->mkplace(q,3), pE3), apply(q->mkplace(q,11), pE11)]);
for(i=1,#PL, print("E-place p=", PL[i][1].p, " f=", PL[i][1].f, " : L-primes ", apply(q->[q.e,q.f], PL[i][2]), " local sq dims ", apply(D->1+#D[2], PL[i][3])));
locvec(z, P) = { my(w = []); for(j=1, #P[2], w = concat(w, sqc(z, P[2][j], P[3][j]))); w; }
\\ expected local image dimensions: odd p: dim J(K)[2] = (#factors of f over K_v) - 1; p=2: 5*f + 0
expdim(P) = if(P[1].p == 2, 5*P[1].f*P[1].e + #P[2] - 1, #P[2] - 1);
fE(xx) = xx^11 - 3*aa^10;
\\ sample local images
sample(P, ntries) = {
  my(vs = List(), pe = P[1], piE = nfbasistoalg(nfE, pe.gen[2]), M, r = 0, target = expdim(P), cnt = 0);
  if(idealval(nfE, piE, pe) != 1, piE = piE + pe.p);
  for(t = 1, ntries,
    my(B = pe.p^(4+random(8)), xx = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-DD) / pe.p^random(8), sh = random(25) - 12, fx);
    xx = xx * piE^sh;
    if(xx == 0, next);
    fx = fE(xx);
    if(fx == 0, next);
    if(!nfislocalpower(nfE, pe, lift(fx), 2), next);
    cnt++;
    listput(vs, Mod(locvec(toL(lift(xx)) - TH, P), 2));
    if(#vs % 10 == 0, M = matrix(#vs[1], #vs, i, j, vs[j][i]); r = matrank(M); if(r == target, break));
  );
  M = matrix(#vs[1], #vs, i, j, vs[j][i]);
  print("  place p=", pe.p, " f=", pe.f, ": local points used ", cnt, "  image rank ", matrank(M), "  expected ", target);
  matimage(M);
}
\\ quadratic points: divisors Q+Qbar with x(Q) = r + s*sqrt(d), r,s in E; value g(theta), g=(T-x)(T-xbar)
DL = [-1, 2, -2, 3, -3, 6, -6, 5, -5, 10, -10, 7, -7, 14, -14, 11, -11, 22, -22, 33, -33, 13, -13, 15, -15, 17, -17, 21, -21, 26, -26, 30, -30, 34, -34];
QM = vector(#DL, i, my(re = rnfequation(nfE, x^2 - DL[i], 1), M = nfinit(re[1]), Ym = re[2], sd = Mod(x, re[1]) - re[3]*Ym); [M, Ym, sd, DL[i]]);
toM(Q, z) = subst(lift(Mod(z, y^3-DD)), y, Q[2]);
sample2(P, ntries, vs0) = {
  my(vs = List(vs0), pe = P[1], piE = nfbasistoalg(nfE, pe.gen[2]), M, target = expdim(P), cnt = 0, r0 = 0);
  if(idealval(nfE, piE, pe) != 1, piE = piE + pe.p);
  if(#vs, M = matrix(#vs[1], #vs, i, j, vs[j][i]); r0 = matrank(M));
  if(r0 == target, return(vs0));
  for(t = 1, ntries,
    my(Q = QM[1 + random(#QM)], B = pe.p^(2+random(6)), sh = random(13) - 6,
       r = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-DD) / pe.p^random(5) * piE^sh,
       s = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-DD) / pe.p^random(5) * piE^(sh + random(5) - 2),
       x1, fx, ext, ok = 1, lpw);
    if(s == 0, next);
    x1 = toM(Q, lift(r)) + toM(Q, lift(s)) * Q[3];
    fx = x1^11 - toM(Q, lift(3*aa^10));
    if(fx == 0, next);
    ext = idealhnf(Q[1], pe.p, toM(Q, lift(nfbasistoalg(nfE, pe.gen[2]))));
    lpw = [w | w <- idealprimedec(Q[1], pe.p), idealval(Q[1], ext, w) > 0];
    for(k = 1, #lpw, if(!nfislocalpower(Q[1], lpw[k], lift(fx), 2), ok = 0; break));
    if(!ok, next);
    cnt++;
    my(gth = TH^2 - toL(lift(2*r))*TH + toL(lift(r^2 - Q[4]*s^2)));
    listput(vs, Mod(locvec(gth, P), 2));
    if(cnt % 5 == 0, M = matrix(#vs[1], #vs, i, j, vs[j][i]); if(matrank(M) == target, break));
  );
  M = matrix(#vs[1], #vs, i, j, vs[j][i]);
  print("  place p=", pe.p, " f=", pe.f, ": + quadratic divisors used ", cnt, "  image rank ", matrank(M), "  expected ", target);
  Vec(vs);
}
samplevs(P, ntries) = {
  my(vs = List(), pe = P[1], piE = nfbasistoalg(nfE, pe.gen[2]), M, target = expdim(P), cnt = 0);
  if(idealval(nfE, piE, pe) != 1, piE = piE + pe.p);
  for(t = 1, ntries,
    my(B = pe.p^(2+random(6)), xx = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-DD) / pe.p^random(5), sh = random(25) - 12, fx);
    xx = xx * piE^sh;
    if(xx == 0, next);
    fx = fE(xx);
    if(fx == 0, next);
    if(!nfislocalpower(nfE, pe, lift(fx), 2), next);
    cnt++;
    listput(vs, Mod(locvec(toL(lift(xx)) - TH, P), 2));
    if(cnt % 10 == 0, M = matrix(#vs[1], #vs, i, j, vs[j][i]); if(matrank(M) == target, break));
  );
  M = matrix(#vs[1], #vs, i, j, vs[j][i]);
  print("  place p=", pe.p, " f=", pe.f, ": rational points used ", cnt, "  image rank ", matrank(M), "  expected ", target);
  Vec(vs);
}
\\ near-root sampling at the place over 3: theta0 = a*alpha0, alpha0 = (eps/4)^(1/11) in E_3 (11-th power map bijective on units)
near3(P, ntries, vs0) = {
  my(vs = List(vs0), pe = P[1], piE = Mod(y - R3, y^3-DD), N = 3^30, m = lift(Mod(11, 2*3^90)^(-1)), al, th0, M, cnt = 0, target = expdim(P));
  al = Mod(lift(lift(Mod(lift(kap/4) * Mod(1,N), y^3-DD)^m)), y^3-DD);
  th0 = aa * al;
  print("  near3: v_pi f(theta0 approx) = ", idealval(nfE, lift(fE(th0)), pe));
  for(t = 1, ntries,
    my(k = 1 + random(25), u = Mod(1 + random(9) + random(9)*y + random(9)*y^2, y^3-DD), xx = th0 + u * piE^k, fx);
    fx = fE(xx); if(fx == 0, next);
    if(!nfislocalpower(nfE, pe, lift(fx), 2), next);
    cnt++;
    listput(vs, Mod(locvec(toL(lift(xx)) - TH, P), 2));
    if(cnt % 5 == 0, M = matrix(#vs[1], #vs, i, j, vs[j][i]); if(matrank(M) == target, break));
  );
  M = matrix(#vs[1], #vs, i, j, vs[j][i]);
  print("  place p=3: + near-root points used ", cnt, "  image rank ", matrank(M), "  expected ", target);
  Vec(vs);
}
\\ exact 2-torsion images at the place over 3 (Schaefer): x=pi^3 T, g(T)=T^11 - c, c = 3a^10/pi^33 (unit).
\\ For a factor g_i (odd degree d) with global lift G_i(T)=pi^(3d) gbar_i(T/pi^3):
\\   component j != i : (-1)^d G_i(theta);  component i : prod_{j != i} G_j(theta).
\\ In odd residue characteristic only leading terms matter, so these global lifts give the exact local classes.
tors3(P) = {
  my(pi = Mod(y-R3, y^3-DD), cbar, fa, G, comp, vs = List(), lp = P[2]);
  cbar = lift(Mod(lift(3*aa^10/pi^33), y^3-DD));   \\ in E, unit at pi
  \\ residue of cbar mod pi: substitute y=2 (pi=y-2), reduce mod 3
  cbar = Mod(substpol(cbar, y, R3), 3);
  print("  3-adic normalized radicand residue c = ", cbar);
  fa = factormod(x^11 - lift(cbar), 3)[,1];
  print("  factors mod 3: ", fa);
  G = vector(#fa, i, my(g = lift(fa[i]), d = poldegree(g)); sum(k=0, d, polcoeff(g,k) * pi^(3*(d-k)) * TH^k * 1));
  G = vector(#fa, i, my(g = lift(fa[i]), d = poldegree(g)); sum(k=0, d, toL(lift(polcoeff(g,k) * pi^(3*(d-k)))) * TH^k));
  \\ match factors to L-primes: comp[i] = index of the L-prime where G_i(theta) has extra valuation
  comp = vector(#fa, i, my(d = poldegree(fa[i]), jj = 0); for(j=1,#lp, if(idealval(L, G[i], lp[j]) > 3*d, jj = j)); jj);
  print("  factor -> L-prime: ", comp, "  (degrees ", apply(poldegree, fa), "; L-prime f ", apply(q->q.f, lp), ")");
  for(i=1, #fa,
    my(d = poldegree(fa[i]), w = []);
    for(j=1, #lp,
      my(z = if(j == comp[i], prod(k=1,#fa, if(k==i, 1, G[k])), (-1)^d * G[i]));
      w = concat(w, sqc(z, lp[j], P[3][j])));
    print("  2-torsion D_", i, " image ", w);
    listput(vs, Mod(w, 2)));
  Vec(vs);
}
IMG = vector(#PL, i, my(v1 = samplevs(PL[i], if(PL[i][1].p==2,6000,1500)), v1b = if(PL[i][1].p == 3, concat(tors3(PL[i]), near3(PL[i], 500, v1)), v1), v2 = sample2(PL[i], if(PL[i][1].p==2,60000,6000), v1b), M = matrix(#v2[1], #v2, a, b, v2[b][a])); if(matrank(M) != expdim(PL[i]), print("  !!! local image incomplete at place ", i)); matimage(M));
\\ quotient maps: rows annihilating the image
QUO = vector(#PL, i, my(I = IMG[i], n = #locvec(1, PL[i])); if(#I == 0, matid(n)*Mod(1,2), matker(I~)~));
\\ global norm coordinates in E*/E*^2 using S'-units of E (S' = primes over 2,3,11)
SE = concat([pE2, pE3, pE11]);
UE = bnfunits(nfE, SE);
\\ express z (in L = Q[x]/P2) in the relative representation: P2-root -> polabs-root via inverse of polredbest map
NE(z) = rnfeltnorm(rnf, rnfeltabstorel(rnf, toabs(z)));
ecoords(n) = { my(c = bnfisunit(nfE, n, UE)); if(c == [], error("norm not S'-unit")); Mod(apply(lift, c), 2); }
\\ S-units of L for S = primes over 3 and 11
SL = concat([idealprimedec(L,2), idealprimedec(L,3), idealprimedec(L,11)]);
suL = bnfsunit(Lb, SL);
gens = concat([[Lb.tu[2]], Lb.fu, suL[1]]);
gens = apply(g -> nfbasistoalg(L, g), gens);
print("#S_L = ", #SL, "  #generators = ", #gens, " (expected 1+16+6 = 23)");
column(z) = {
  my(c = Vec(lift(ecoords(NE(z)))));
  for(i=1, #PL, c = concat(c, Vec(lift(QUO[i] * Mod(locvec(z, PL[i]), 2)~))));
  c~;
}
TM = Mod(matconcat(apply(column, gens)), 2);
print("constraint matrix size ", matsize(TM), "  rank ", matrank(TM));
K = matker(TM);
print("kernel dimension (Sel^(2) upper bound if Cl_S(L)[2]=0) = ", #K);
\\ the known point P: x = a  (t=-2, U=1)
zP = toL(lift(aa)) - TH;
print("P: N(x-theta) square in E? ", #nfroots(nfE, x^2 - lift(NE(zP))) > 0);
for(i=1,#PL, my(w = locvec(zP, PL[i])); print("  P local vector at p=", PL[i][1].p, " f=", PL[i][1].f, ": ", w, "  in local image: ", QUO[i]*Mod(w,2)~ == 0));
if(#K, kv = prod(j=1,#gens, gens[j]^lift(K[j,1])); for(i=1,#PL, print("  kernel elt local at p=", PL[i][1].p, " f=", PL[i][1].f, ": ", locvec(kv, PL[i]))));
\\ AR127/AR145: images of D(Sel) restricted to bad places: is the kernel element's bad-place profile equal to P's?
if(#K, print("bad-place profile of Sel generator equals P's: ", vector(#PL, i, Mod(locvec(kv,PL[i]),2) == Mod(locvec(zP,PL[i]),2))));
