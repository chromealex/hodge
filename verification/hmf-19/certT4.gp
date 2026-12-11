\\ exact a_P(f) for all N(P) <= 230 (p != 3,5) and check a_P(f) = +-a_P(W) (so residual parities agree: BK-17)
default(realprecision, 57);
E = concat(readvec("eigT3_s1.txt"), readvec("eigT3_s2.txt"));
K = nfinit(y^2-19); WJ = readvec("/tmp/wj.txt")[1];
wval(p, g) = { foreach(WJ, w, if(w[1] != p, next); if(w[2] < 0 || (subst(g, y, w[2]) % p == 0), return(w[3] + w[4]*y))); error("no W", p) };
keys = Set([[e[2], e[3], e[4]] | e <- E]); nok = 0; nbad = 0;
{foreach(keys, t, my(v = [e[5] | e <- E, [e[2],e[3],e[4]] == t]); if(#v != 4, print("skip ", t); next);
  my(Pz = round(prod(i = 1, 4, x - v[i]), &ex)); if(ex > -100, error("rounding ", t));
  my(f1 = [e[5] | e <- E, e[1] == 2 && [e[2],e[3],e[4]] == t][1]);   \\ s=1, j=2 comes first in concat
  my(r = [z | z <- nfroots(K, Pz), abs(subst(lift(z), y, sqrt(19)) - f1) < 10^-45]);
  if(#r != 1, error("root ", t)); my(a = lift(r[1]), w = wval(t[2], t[3]));
  if(a == w || a == -w, nok++, nbad++; print("BAD ", t, " ", a, " ", w)));
 print("exact a_P(f) = +-a_P(W): ", nok, " ok, ", nbad, " bad");}
