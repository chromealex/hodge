read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp");
C = classset(E8, 19/12, 30);
Bs = heckesetup(C, 1, 2); print(matsize(Bs), " ", precision(norml2(Bs),10));
sp = splitprimes(5); T = heckemat(C, E8, 1, 2, sp[1][1], sp[1][3]); print("norm T ", precision(norml2(T),10));
TS = restrictS(T, Bs); print("norm TS ", precision(norml2(TS),10)); print(precision(norml2(T*Bs - Bs*TS),10));
print(precision(TS[1..3,1..3],8));
