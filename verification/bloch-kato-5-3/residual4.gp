\\ S3/C3 cubic extensions N/M/K unramified outside {2,19}, tame cubic part; match Frobenius-order-3 with parity of a_P(W)
K = bnfinit(y^2-19, 1);
gens = [-1, 170+39*y, 13+3*y, y];
D = readvec("/tmp/apar.txt")[1];
Kpr(t) = my(dec = idealprimedec(K, t[2])); if(t[1]=="s", [q | q <- dec, nfeltval(K, y - t[3], q) > 0][1], dec[1]);
{forvec(e = vector(4, i, [0,1]),
  my(d = prod(i = 1, 4, gens[i]^e[i]), M, rnf);
  if (e == [0,0,0,0], M = K, rnf = rnfinit(K, x^2 - d); M = bnfinit(rnf.polabs, 1));
  my(mod = 1);
  foreach(concat(idealprimedec(M,2), idealprimedec(M,19)), q, mod = idealmul(M, mod, q));
  my(bnr = bnrinit(M, [mod, vector(M.r1, i, 1)], 1));
  my(L = subgrouplist(bnr, [3], 1));
  print("d=", d, " deg=", poldegree(M.pol), " ray=", bnr.cyc, " #cubic=", #L);
  foreach(L, H,
    my(ok = 0, tot = 0, bad = []);
    foreach(D, t,
      my(P = Kpr(t), qs, o3);
      if (M == K, qs = [P], qs = idealfactor(M, rnfidealup(rnf, P, 1))[,1]);
      if (#qs == 1 && M != K, o3 = 0,
        my(v = bnrisprincipal(bnr, qs[1], 0)); o3 = (denominator(H^-1 * v) != 1));
      tot++; if (o3 == t[4], ok++, if(#bad < 4, bad = concat(bad, [t]))));
    print("   H=", H, " match ", ok, "/", tot, " ", bad)));}
