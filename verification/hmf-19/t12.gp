read("quat.gp"); read("classes.gp");
C = classset(E8, 100, 30);
for(a=1,#C, for(b=1,#C, if(a!=b && isisom(C[a],C[b])!=0, print("iso ",a," ",b))));
g = totposgen(idealdiv(K, nrdideal(C[3]), nrdideal(C[4]))); L = lcolon(C[3], C[4]);
print(lift(g*eps), "  ", #eltsnorm(L, lift(g*eps)));
G = gramg(L, lift(g*eps)); print(qfminim(G, 2.5, , 2)[1..2]);
