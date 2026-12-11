read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp");
C = classset(E8, 19/12, 30);
{for (i = 1, #C, my(U = unitreps(C[i]), Pm = sum(k = 1, #U, rho(U[k], 1, 2))/#U);
  print(i, " #U=", #U, " proj err ", precision(norml2(Pm*Pm - Pm),5), " rank ", matrank(Pm), " trace ", precision(trace(Pm),5));
  my(im = matimage(Pm)); print("   inv err ", precision(sum(k=1,#U, norml2(rho(U[k],1,2)*im - im)),5)))}
