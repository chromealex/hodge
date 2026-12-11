\\ exact Hecke eigenvalues at T: integer char poly of T_P on the 4-dim Galois-stable space (2 forms x 2 weights), 55 digits
default(realprecision, 57);
E = concat(readvec("eigT_s1.txt"), readvec("eigT_s2.txt"));
K = nfinit(y^2-19);
TP = Set([[e[2], e[3], e[4]] | e <- E]);
{foreach(TP, t, my(v = [e[5] | e <- E, [e[2],e[3],e[4]] == t]);
  my(Pr = prod(i = 1, 4, x - v[i]), Pz = round(Pr, &ex));
  my(F = nffactor(K, Pz));
  print(t, "  charpoly=", Pz, "  rounding err 2^", ex, "  factors over K: ", F[,1]~);
  \\ which K-root is form1(s=1)? embedding sqrt19 -> +sqrt(19.)
  my(rts = nfroots(K, Pz), f1 = E[[i | i <- [1..#E], E[i][1]==1 && [E[i][2],E[i][3],E[i][4]]==t][1]][5]);
  print("     K-roots: ", rts, "   form1(s1) = ", [r | r <- rts, abs(subst(lift(r), y, sqrt(19)) - f1) < 10^-45]));}
