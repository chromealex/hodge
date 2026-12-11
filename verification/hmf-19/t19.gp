read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp");
C = classset(E8, 19/12, 30); sp = splitprimes(5);
{foreach(neighbours(C[2], E8, sp[1][1], sp[1][3]), J, my(c = classof(J, C)); print(c[1], " ", lhnf(leftmul(c[2], C[c[1]])) == J, " nrd ", nrd(c[2])));}
U = unitreps(C[2]); print(#U, " ", vector(#U,k, lhnf(leftmul(U[k], C[2])) == C[2]));
