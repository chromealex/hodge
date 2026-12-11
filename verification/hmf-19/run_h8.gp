read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp"); read("eichler.gp"); read("classes2.gp");
r = eichler8(); Eo = r[1];
CK = read("classesE8.txt"); C = CK[1]; KY = CK[2]; print("h = ", #C);
heckemat2(C, KY, Ord, m, s, p, pi) = { my(h = #C, d = 2*m+1, T = matrix(h*d, h*d));
  for (i = 1, h, foreach(neighbours(C[i], Ord, p, pi), J, my(c = classof2(J, C, KY)); if (c == 0, error("class not found"));
      my(R = rho(c[2], m, s)); for (a = 1, d, for (b = 1, d, T[(i-1)*d + a, (c[1]-1)*d + b] += R[a, b]))));
  T };
sp = splitprimes(20);   \\ N(P) = 3,3,5,5,17,17
{for (s = 1, 2,
  Bs = heckesetup(C, 1, s); print("s = ", s, "  dim S = ", #Bs);
  TT = vector(#sp, k, restrictS(heckemat2(C, KY, Eo, 1, s, sp[k][1], sp[k][3]), Bs));
  write("hecke8_s" s ".txt", [sp, TT]);
  print("  saved"));}
