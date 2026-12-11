read("quat.gp"); read("classes.gp"); read("brandt.gp"); read("weight.gp"); read("hecke.gp"); read("eichler.gp");
r = eichler8(); Eo = r[1]; print("index ", abs(matdet(Eo)), " x = ", r[2], " nrd ", nrd(r[2]));
print("closed under mult? ", denominator(Eo^(-1)*lprod(Eo, Eo)) == 1, "  contains 1: ", denominator(Eo^(-1)*E8[,1]) == 1);
print("unit index of E: ", unitindex(Eo));
