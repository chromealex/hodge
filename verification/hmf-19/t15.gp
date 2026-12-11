read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp");
C = classset(E8, 19/12, 30);
{for (s = 1, 2, Bs = heckesetup(C, 1, s); print("s=", s, " dim S = ", #Bs);
  sp = splitprimes(20);
  for (k = 1, #sp, T = restrictS(heckemat(C, E8, 1, s, sp[k][1], sp[k][3]), Bs);
    print("  N(P)=", sp[k][1], " gen ", sp[k][3], " eig ", apply(z->precision(real(z),20), polroots(charpoly(T))))));}
