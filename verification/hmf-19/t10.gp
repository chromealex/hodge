read("quat.gp"); read("classes.gp");
C = classset(E8, 100, 30);
r = idealdiv(K, nrdideal(C[3]), nrdideal(C[4])); print("ratio ideal ", r);
print("bnfisprincipal ", bnfisprincipal(bnf, r, 3));
g = totposgen(r); print("g ", g, " emb ", emb(g));
L = lcolon(C[3], C[4]); print("det L ", matdet(L));
G = gramg(L, g); print(qfminim(G, 3, , 2)[1..2]);
v = qfminim(G, 10, , 2); for(k=1,min(#v[3],10), print(nrd(L*v[3][,k]), "  Q=", (v[3][,k]~*G*v[3][,k])));
