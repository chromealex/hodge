\\ BK-17 redone with S = {2,3,5,7,19} (reviewer cab1092): all C3/S3 cubic extensions N/M/K, M = K(sqrt d), d S-unit,
\\ cubic part unramified outside S: tame (exp 1) at 2,5,7,19; wild at 3 with exponent floor(3e/2)+1 (DGP step 1).
K = bnfinit(y^2-19, 1);
gens = [-1, 170+39*y, 13+3*y, y, 4+y, 4-y, 9+2*y, 9-2*y, 7];
D = readvec("/tmp/apar5.txt")[1];
Kpr(t) = my(dec = idealprimedec(K, t[2])); if(t[1]=="s", [q | q <- dec, nfeltval(K, y - t[3], q) > 0][1], dec[1]);
par = [t[4] | t <- D];
nmatch = 0; ncand = 0;
{forvec(e = vector(#gens, i, [0,1]),
  my(d = prod(i = 1, #gens, gens[i]^e[i]), M, rnf);
  if (e == vector(#gens), M = K,
    rnf = rnfinit(K, x^2 - d); if(poldegree(rnf.polabs) != 4 || !polisirreducible(rnf.polabs), next); M = bnfinit(rnf.polabs, 1));
  if (e != vector(#gens) && #nfisincl(x^2-19, M.pol) == 0, error("K not in M"));
  my(mod = 1);
  foreach([2,5,7,19], p, foreach(idealprimedec(M,p), q, mod = idealmul(M, mod, q)));
  foreach(idealprimedec(M,3), q, mod = idealmul(M, mod, idealpow(M, q, (3*q[3])\2 + 1)));
  my(bnr = bnrinit(M, [mod, vector(M.r1, i, 1)], 1), cyc = bnr.cyc, I3 = [i | i <- [1..#cyc], cyc[i] % 3 == 0], r = #I3);
  if (r == 0, next);
  \\ prime vectors mod 3; inert-in-M primes -> Frob order 2 => never order 3
  my(V = vector(#D), split = vector(#D));
  for (k = 1, #D, my(P = Kpr(D[k]), qs);
    if (M == K, qs = [P], qs = idealfactor(M, rnfidealup(rnf, P, 1))[,1]);
    if (#qs == 1 && M != K, split[k] = 0, split[k] = 1; my(v = bnrisprincipal(bnr, qs[1], 0)); V[k] = vector(r, i, v[I3[i]] % 3)));
  forvec(c = vector(r, i, [0,2]), if(c == vector(r), next);
    my(f = [i | i <- [1..r], c[i] != 0][1]); if(c[f] != 1, next);   \\ c up to sign
    ncand++;
    my(ok = 1); for (k = 1, #D, my(o3 = if(split[k], (V[k]*c~) % 3 != 0, 0)); if (o3 != par[k], ok = 0; break));
    if (ok, nmatch++; print("MATCH d=", d, " cyc=", cyc, " c=", c))));
 print("cubic characters tested: ", ncand, "   matching all ", #D, " primes: ", nmatch);}
