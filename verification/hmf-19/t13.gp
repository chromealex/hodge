read("quat.gp"); read("classes.gp"); read("brandt.gp");
C = classset(E8, 19/12, 30); sp = splitprimes(40);
for (s = 1, #sp, M = brandt(C, E8, sp[s][1], sp[s][3]); print("N(P)=", sp[s][1], " gen ", sp[s][3], " charpoly ", factor(charpoly(M))));
