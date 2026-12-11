default(realprecision, 57);
E = concat(readvec("eigT_s1.txt"), readvec("eigT_s2.txt"));
K = nfinit(y^2-19); d = 39*y^2+170*y;  \\ eps*sqrt19
WQ = Map(); \\ exact a_P(W_Q) from U_Q (Mazur labelling): key [p, generator]
mapput(WQ, [3, y-4], -2-y); mapput(WQ, [3, y+4], y-2); mapput(WQ, [5, 2*y-9], 0); mapput(WQ, [5, 2*y+9], 0); mapput(WQ, [7, 7], -245);
mapput(WQ, [31, 7*y+30], -84+30*y); mapput(WQ, [31, 7*y-30], -84-30*y); mapput(WQ, [61, 9*y-40], 168+72*y); mapput(WQ, [61, -9*y-40], 168-72*y);
qch(d,Q) = if(idealval(K,d,Q)>0, 0, if(nfeltpowmodpr(K,d,(idealnorm(K,Q)-1)/2,nfmodprinit(K,Q))==1,1,-1));
{foreach([e | e <- E, e[1] == 2 && e[5] != 0 || e[1]==2 && 1], e, my(key = [e[3], e[4]]); if(!mapisdefined(WQ, key), next);
  my(Q = idealfactor(K, e[4])[1,1]); if(e[3] == 7, Q = idealprimedec(K, 7)[1]);
  if(abs(e[6]) > 10^-40, next);
  my(pol = prod(i = 1, 4, x - [f[5] | f <- E, [f[3],f[4]] == key][i]), Pz = round(pol, &ex)); if(ex > -100, error("rounding"));
  my(r = [z | z <- nfroots(K, Pz), abs(subst(lift(z), y, sqrt(19)) - e[5]) < 10^-45]);
  if(#r != 1 && Pz != x^4, error("ambiguous"));
  my(a = if(Pz == x^4, 0, lift(r[1])));
  print(key, "  s=", (e[1]), " a_P(f)=", a, "  chi=", qch(d, Q), "  chi*a=", qch(d,Q)*a, "  W_Q=", mapget(WQ, key), "  ", if(qch(d,Q)*a == mapget(WQ, key), "OK", "MISMATCH")));}
