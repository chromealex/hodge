\\ D=2, j=8 port (reviewer): kappa=(X-1)^2, X^3=2; superset of Sel^(2)(J/E): local conditions only at places with certified-complete sampled images; real sign added
\\ Reviewer's independent 2-descent check for AR119-127 (Beal D=5 genus-five curve).
\\ Curve y^2 = f(x) = x^11 - 3 a^10 over E=Q(y), y^3=5, eps=1-4y+2y^2, a=12/eps.
\\ Own construction of L, S-units, local squareclass coordinates (idealstar/ideallog),
\\ local images by sampling global x (dimension certified by the local index formula),
\\ global norm condition, and the rank of the constraint map on the 23 S-units of L.
\\ Run with cypari2: pari('read("beal_ar119_127_2descent.gp")').
\\ (stack set by caller)
setrand(20261211);
nfE = bnfinit(y^3-2, 1);
eps = Mod((y-1)^2, y^3-2);
aa = 12/eps;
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
toL(z) = subst(lift(Mod(z, y^3-2)), y, Yin);
\\ primes of E
pE3 = idealprimedec(nfE, 3); pE11 = idealprimedec(nfE, 11); pE2 = idealprimedec(nfE, 2);
print("E primes over 2: ", apply(p->[p.e,p.f], pE2), "  over 3: ", apply(p->[p.e,p.f], pE3), "  over 11: ", apply(p->[p.e,p.f], pE11));
\\ primes of L, grouped over E-primes via norm of a generator of the E-prime ideal
over(pe, p) = { my(lp = idealprimedec(L, p)); if(p == 2 || p == 3, lp, [q | q <- lp, q.f == pe.f]); }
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
COMPLETE = vector(20); ELS = vector(3, i, List());
\\ sample local images
sample(P, ntries) = {
  my(vs = List(), pe = P[1], piE = nfbasistoalg(nfE, pe.gen[2]), M, r = 0, target = expdim(P), cnt = 0);
  if(idealval(nfE, piE, pe) != 1, piE = piE + pe.p);
  for(t = 1, ntries,
    my(B = pe.p^(4+random(8)), xx = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-2) / pe.p^random(8), sh = random(25) - 12, fx);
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
DL = [-1, 2, -2, 3, -3, 6, -6, 5, -5, 10, -10, 7, -7, 14, -14, 11, -11, 22, -22, 33, -33];
QM = vector(#DL, i, my(re = rnfequation(nfE, x^2 - DL[i], 1), M = nfinit(re[1]), Ym = re[2], sd = Mod(x, re[1]) - re[3]*Ym); [M, Ym, sd, DL[i]]);
toM(Q, z) = subst(lift(Mod(z, y^3-2)), y, Q[2]);
sample2(P, ntries, vs0) = {
  my(vs = List(vs0), pe = P[1], piE = nfbasistoalg(nfE, pe.gen[2]), M, target = expdim(P), cnt = 0, r0 = 0);
  if(idealval(nfE, piE, pe) != 1, piE = piE + pe.p);
  if(#vs, M = matrix(#vs[1], #vs, i, j, vs[j][i]); r0 = matrank(M));
  if(r0 == target, return(vs0));
  for(t = 1, ntries,
    my(Q = QM[1 + random(#QM)], B = pe.p^(2+random(6)), sh = random(13) - 6,
       r = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-2) / pe.p^random(5) * piE^sh,
       s = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-2) / pe.p^random(5) * piE^(sh + random(5) - 2),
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
    listput(vs, Mod(locvec(gth, P), 2)); if(pe.p<=3, listput(ELS[pe.p], gth));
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
    my(B = pe.p^(2+random(6)), xx = Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-2) / pe.p^random(5), sh = random(25) - 12, fx);
    xx = xx * piE^sh;
    if(xx == 0, next);
    fx = fE(xx);
    if(fx == 0, next);
    if(!nfislocalpower(nfE, pe, lift(fx), 2), next);
    cnt++;
    listput(vs, Mod(locvec(toL(lift(xx)) - TH, P), 2)); if(pe.p<=3, listput(ELS[pe.p], toL(lift(xx)) - TH));
    if(cnt % 10 == 0, M = matrix(#vs[1], #vs, i, j, vs[j][i]); if(matrank(M) == target, break));
  );
  M = matrix(#vs[1], #vs, i, j, vs[j][i]);
  print("  place p=", pe.p, " f=", pe.f, ": rational points used ", cnt, "  image rank ", matrank(M), "  expected ", target);
  Vec(vs);
}

IMG = vector(#PL, i, my(v1 = samplevs(PL[i], 3000), v2 = sample2(PL[i], 8000, v1), M = matrix(#v2[1], #v2, a, b, v2[b][a])); COMPLETE[i] = (matrank(M) == expdim(PL[i])); if(!COMPLETE[i], print("  !!! local image incomplete at place ", i, " -> condition dropped (superset)")); matimage(M));
QUO = vector(#PL, i, my(n = #locvec(1, PL[i])); if(!COMPLETE[i], matrix(0, n)*Mod(1,2), my(I = IMG[i]); if(#I == 0, matid(n)*Mod(1,2), matker(I~)~)));
SE = concat([pE2, pE3, pE11]);
UE = bnfunits(nfE, SE);
NE(z) = rnfeltnorm(rnf, rnfeltabstorel(rnf, toabs(z)));
ecoords(n) = { my(c = bnfisunit(nfE, n, UE)); if(c == [], error("norm not S'-unit")); Mod(apply(lift, c), 2); }
SL = concat([idealprimedec(L,2), idealprimedec(L,3), idealprimedec(L,11)]);
suL = bnfsunit(Lb, SL);
gens = concat([[Lb.tu[2]], Lb.fu, suL[1]]);
gens = apply(g -> nfbasistoalg(L, g), gens);
print("#S_L = ", #SL, "  #generators = ", #gens);
\\ S-perp conditions (Hilbert pairing, local image maximal isotropic) at incomplete places 2, 3
SB = vector(3, i, List());
{for(i=1, #PL, if(!COMPLETE[i], my(pp = PL[i][1].p, vs = List(), r = 0);
   foreach(ELS[pp], e, my(v = Mod(locvec(e, PL[i]), 2), M2 = matconcat(concat(Vec(vs), [v~]))); if(matrank(M2) > r, r++; listput(vs, v~); listput(SB[pp], e)));
   print("  place p=", pp, ": S basis size ", #SB[pp])));}
hil(a, b, pp) = { my(s = 1); foreach(idealprimedec(L, pp), q, s *= nfhilbert(L, a, b, q)); s; }
{for(pp=2,3, if(#SB[pp], my(bad = 0); for(i=1,#SB[pp], for(j=i,#SB[pp], if(hil(SB[pp][i], SB[pp][j], pp) != 1, bad++))); print("  isotropy of S at ", pp, ": violations ", bad)));}
pairrow(z, pp) = vector(#SB[pp], k, hil(z, SB[pp][k], pp) == -1);
\\ real place of E: y = 2^(1/3); the unique real root of x^11 = c0 gives the real embedding of L; sign must be +
RE = [k | k <- [1..L.r1]];
realsign(z) = { my(v = nfeltembed(L, z)); vector(#RE, k, real(v[RE[k]]) < 0); }
print("real embeddings of L: ", L.r1);
column(z) = {
  my(c = Vec(lift(ecoords(NE(z)))));
  c = concat(c, realsign(z));
  for(pp=2,3, if(#SB[pp], c = concat(c, pairrow(z, pp))));
  for(i=1, #PL, if(COMPLETE[i], c = concat(c, Vec(lift(QUO[i] * Mod(locvec(z, PL[i]), 2)~)))));
  Mod(c, 2)~;
}
TM = matconcat(apply(column, gens));
print("constraint matrix size ", matsize(TM), "  rank ", matrank(TM));
K = matker(TM);
print("kernel dimension (superset of Sel^(2), GRH for Cl(L)) = ", #K);
KEL = vector(2^#K, m, my(b = binary(m-1)); b = concat(vector(#K - #b), b); prod(j=1,#gens, gens[j]^lift(sum(i=1,#K, b[i]*K[j,i]))));
PL2 = [i | i <- [1..#PL], PL[i][1].p == 2];
PROF2 = Set(vector(#KEL, m, concat(vector(#PL2, k, Mod(locvec(KEL[m], PL[PL2[k]]), 2)))));
print("distinct 2-adic profiles of the kernel: ", #PROF2);
zP = toL(lift(aa)) - TH;   \\ placeholder: P has U=1 -> x = a
print("P 2-adic profile in kernel set: ", setsearch(PROF2, concat(vector(#PL2, k, Mod(locvec(zP, PL[PL2[k]]), 2)))) > 0);
