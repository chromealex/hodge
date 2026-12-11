\\ cubic divisors at the 2-adic place: x in M=E(z), z^3=d ; class of -g(theta), g = charpoly_E(x)
CL = [3, 5, 6, 7, 10, 12, 3*4, 5*2, 7*4, 11, 13, 17, 19, 1+2*y, y+3, y^2+1, 2*y+1, y-3, 3*y^2-1];
CM = vector(#CL, i, my(re = rnfequation(nfE, x^3 - CL[i], 1), M = nfinit(re[1])); [M, re[2], Mod(x, re[1]) - re[3]*re[2], CL[i], re[1]]);
sample3(P, ntries, vs0) = {
  my(vs = List(vs0), pe = P[1], piE = nfbasistoalg(nfE, pe.gen[2]), M, target = expdim(P), cnt = 0, r0);
  M = matrix(#vs[1], #vs, i, j, vs[j][i]); r0 = matrank(M); print("  start rank ", r0);
  for(t = 1, ntries,
    my(Q = CM[1 + random(#CM)], B = 2^(2+random(6)), sh = random(13) - 6,
       c = vector(3, k, Mod(random(2*B+1)-B + (random(2*B+1)-B)*y + (random(2*B+1)-B)*y^2, y^3-DD) / 2^random(5) * piE^(sh + random(5) - 2)),
       x1, fx, ok = 1, lpw, g, ext);
    x1 = sum(k=1,3, subst(lift(lift(c[k])), y, Q[2]) * Q[3]^(k-1));
    fx = x1^11 - subst(lift(3*aa^10), y, Q[2]);
    if(fx == 0, next);
    ext = idealhnf(Q[1], 2, subst(lift(nfbasistoalg(nfE, pe.gen[2])), y, Q[2]));
    lpw = [w | w <- idealprimedec(Q[1], 2), idealval(Q[1], ext, w) > 0];
    for(k = 1, #lpw, if(!nfislocalpower(Q[1], lpw[k], lift(fx), 2), ok = 0; break));
    if(!ok, next);
    \\ charpoly of x1 over E: use rnf relative structure via resultant
    cnt++;
    my(dd = Mod(Q[4], y^3-DD), a0 = c[1], a1 = c[2], a2 = c[3], Mt = [a0, dd*a2, dd*a1; a1, a0, dd*a2; a2, a1, a0], rel = charpoly(Mt, x));
    my(gth = - sum(k=0, 3, toL(lift(polcoeff(rel, k, x))) * TH^k));
    listput(vs, Mod(locvec(gth, P), 2));
    if(cnt % 5 == 0, M = matrix(#vs[1], #vs, i, j, vs[j][i]); my(r=matrank(M)); if(r > r0, print("  rank ", r, " after ", cnt); r0 = r); if(r == target, break));
  );
  M = matrix(#vs[1], #vs, i, j, vs[j][i]);
  print("  place p=2: + cubic divisors used ", cnt, "  image rank ", matrank(M), "  expected ", target);
  Vec(vs);
}
