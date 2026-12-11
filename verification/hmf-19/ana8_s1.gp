default(realprecision, 60);
\\ numerical common kernel of T5, T5' and eigenvalues of T3, T3', T17, T17' on it
nker(M, tol) = { my(G = conj(M)~*M, ev = mateigen(G, 1)); my(V = List());
  for (k = 1, #ev[1], if (abs(ev[1][k]) < tol, listput(V, ev[2][,k]))); if (#V, matconcat(Vec(V)), 0) };
{for (s = 1, 1, my(D = read(Str("hecke8_s", s, ".txt")), sp = D[1], TT = D[2]);
  my(i5 = [k | k <- [1..#sp], sp[k][1] == 5], M = matconcat([TT[i5[1]]; TT[i5[2]]]));
  my(Kr = nker(M, 1e-20)); if (Kr == 0, print("s=", s, ": no common kernel"); next);
  print("s=", s, ": dim ker(T5)∩ker(T5') = ", #Kr);
  my(Kh = conj(Kr)~, R = k -> matsolve(Kh*Kr, Kh*TT[k]*Kr));
  for (k = 1, #sp, if (sp[k][1] != 5, my(ev = polroots(charpoly(R(k)))); print("  N(P)=", sp[k][1], " gen ", sp[k][3], ": ", apply(z -> precision(z, 12), ev)))));}
