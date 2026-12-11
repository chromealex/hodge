read("quat.gp"); read("classes.gp");
C = classset(E8, 100, 30);
for(a=1,#C, print(a, " w=", unitindex(C[a]), " nrd=", nrdideal(C[a]), " tpgen=", totposgen(nrdideal(C[a]))));
for(a=1,#C, for(b=a+1,#C, if(isisom(C[a],C[b])!=0, print("DUP ",a," ",b))));
