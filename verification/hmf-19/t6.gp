read("quat.gp"); read("classes.gp");
sp = splitprimes(20); print(sp[1][1], " ", sp[1][3]);
N = neighbours(E8, E8, sp[1][1], sp[1][3]);
for(a=1,#N, print(a, ": nrdideal ", nrdideal(N[a]), " units ", unitindex(N[a]), " iso O? ", isisom(N[a],E8)!=0, " det ", matdet(N[a])));
g = [1,2,0,1,0,1,0,0]~; J2 = lhnf(leftmul(g, N[1])); print("gamma*N1 iso N1? ", isisom(J2, N[1]) != 0);
for(a=1,#N, for(b=a+1,#N, print(a," ",b," ", isisom(N[a],N[b])!=0)));
