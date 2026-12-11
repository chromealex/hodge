read("quat.gp"); read("classes.gp"); read("brandt.gp");
C = classset(E8, 100, 30); W = vector(#C, k, unitindex(C[k])); print("w = ", W);
sp = splitprimes(30);
for (s = 1, 3, M = brandt(C, E8, sp[s][1], sp[s][3]); print("p=", sp[s][1], " pi=", sp[s][3]); print(M); print(" sym? ", matrix(#C,#C,i,j, M[i,j]*W[i]) == matrix(#C,#C,i,j, M[j,i]*W[j])));
