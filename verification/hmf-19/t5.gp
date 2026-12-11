read("quat.gp");
g = [1,2,0,1,0,1,0,0]~; J = lhnf(leftmul(g, E8));
print("nrd g ", nrd(g), " nrdideal J ", nrdideal(J));
L = lcolon(J, E8); print("g in colon? ", L^(-1)*g);
print(totposgen(idealdiv(K, nrdideal(J), nrdideal(E8))));
print(isisom(J, E8));
